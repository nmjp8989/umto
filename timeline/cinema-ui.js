import { flights, moves, isFlight, climates, lighting, weather, ranges, flightPose } from './cinematography.js?v=2';
import { createLandscape, loadPanorama } from './landscape.js?v=2';
import { stills } from './flight-stills.js?v=2';

function element(tag, text='') {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

export function shotLibrary(root, labels, choose) {
  root.replaceChildren();
  function group(title, entries, render) {
    root.append(element('h3', title));
    for (const [key, value] of Object.entries(entries)) {
      const button = element('button');
      button.type = 'button';
      button.className = 'choice';
      render(button, key, value);
      root.append(button);
    }
  }
  group('3D landscapes · full-frame cutaways', flights, (button, key, [name,,,,,seconds]) => {
    const image = new Image();
    image.src = stills[key];
    image.alt = '';
    button.classList.add('flight-card');
    button.append(image, element('span',name), element('small',seconds+' s'));
    button.onclick = () => choose(key);
  });
  group('Character moves', moves, (button, key, label) => {
    button.textContent = label;
    button.onclick = () => choose(['hero-push','sweep-in'].includes(key) ? 'medium' : 'wide', key);
  });
  group('Framing', Object.fromEntries(Object.entries(labels).filter(([key]) => !isFlight(key))), (button,key,label) => {
    button.textContent = label;
    button.onclick = () => choose(key);
  });
}

export function flightControls(root, update) {
  const inputs = {};
  const choices = { land: climates, light: lighting, weather };
  root.append(element('small','Full-frame cutaway. Character audio continues.'));
  for (const [key, title] of Object.entries({
    land:'Landscape', light:'Light', weather:'Weather', low:'Start height (m)', high:'End height (m)',
    speed:'Speed (%)', reveal:'Reveal timing (%)', intensity:'Intensity (%)', sound:'Wind & swell'
  })) {
    const label = element('label', title);
    const input = inputs[key] = element(choices[key] ? 'select' : 'input');
    input.id = 'flight-'+key;
    if (choices[key]) {
      for (const [value, name] of Object.entries(choices[key])) input.add(new Option(name,value));
    } else if (key === 'sound') {
      input.type = 'checkbox';
      label.className = 'check-field';
    } else {
      const [min,max] = ranges[key];
      Object.assign(input,{type:'number', min, max, step:'any'});
    }
    input.onchange = () => {
      if (ranges[key]) {
        const [min,max] = ranges[key];
        input.value = Math.max(min, Math.min(max, Number(input.value)));
        update(key,input.valueAsNumber);
      } else update(key, key === 'sound' ? input.checked : input.value);
    };
    label.append(input);
    root.append(label);
  }
  return (flight, kind) => {
    const painted = kind === 'painted-reveal';
    inputs.light.disabled = inputs.land.disabled = painted;
    root.querySelector('small').textContent = painted
      ? 'Painted sunrise uses fixed dawn lighting and an ocean setting.'
      : 'Full-frame cutaway. Character audio continues.';
    root.hidden = !flight;
    if (flight) for (const [key,input] of Object.entries(inputs)) {
      if (key === 'sound') input.checked = flight[key];
      else input.value = flight[key];
    }
  };
}

// The motion is frame-based. Audio follows the same lift curve, even after a seek.
function atmosphere() {
  const ctx = new AudioContext();
  const wind = ctx.createBufferSource();
  wind.buffer = ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
  const samples = wind.buffer.getChannelData(0);
  for (let i=0;i<samples.length;i++) samples[i] = Math.random()*2-1;
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain(), chord = ctx.createGain();
  gain.gain.value = chord.gain.value = 0;
  wind.loop = true;
  wind.connect(filter).connect(gain).connect(ctx.destination);
  wind.start();
  chord.connect(ctx.destination);
  for (const hz of [110,165,220.3,329.8]) {
    const tone = ctx.createOscillator();
    tone.frequency.value = hz;
    tone.connect(chord);
    tone.start();
  }
  return {
    resume: () => ctx.resume(),
    set(lift=0, level=0) {
      filter.frequency.setTargetAtTime(420+1350*(1-lift),ctx.currentTime,.1);
      gain.gain.setTargetAtTime(level*(.37-.22*lift),ctx.currentTime,.05);
      chord.gain.setTargetAtTime(level*.045*lift,ctx.currentTime,.07);
    }
  };
}

export function cinemaStage(canvas, error) {
  let render, audio, failed = false;
  let image, loading, lastShot, imageError;
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    failed = true;
    error.textContent = 'Waiting for graphics to reconnect…';
    error.hidden = canvas.hidden;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    render = null;
    failed = false;
    error.hidden = true;
  });
  return {
    enableSound() {
      if (!window.AudioContext) return;
      audio ??= atmosphere();
      audio.resume().catch(() => {});
    },
    mute() { audio?.set(); },
    paint(shot,playing) {
      lastShot = shot;
      const { kind, flight, t, seconds } = shot;
      canvas.hidden = !flight;
      error.hidden = !flight || !failed;
      if (!flight || failed) {
        audio?.set();
        return;
      }
      try {
        if (kind === 'painted-reveal' && !image) {
          audio?.set();
          error.hidden = false;
          error.textContent = imageError || 'Loading painted mountains…';
          loading ??= loadPanorama().then(result => {
            image = result;
            if (lastShot.kind === 'painted-reveal') this.paint(lastShot,false);
          }, () => {
            imageError = 'Mountain artwork unavailable. Reload to retry.';
            if (lastShot.kind === 'painted-reveal') error.textContent = imageError;
          });
          return;
        }
        if (!render) {
          if (matchMedia('(max-width: 700px)').matches) {
            canvas.width = 640;
            canvas.height = 360;
          }
          render = createLandscape(canvas);
        }
        render(kind,flight,t,seconds,image);
        canvas.setAttribute('aria-label',flights[kind][0]);
        if (audio && playing && flight.sound) {
          const fade = Math.min(1,seconds*3,(1-t)*5);
          audio.set(flightPose(kind,flight,t).lift,fade*flight.intensity/100);
        } else audio?.set();
      } catch (e) {
        failed = true;
        audio?.set();
        error.hidden = false;
        error.textContent = e.message;
      }
    }
  };
}
