const endpoint = process.argv[2];
if (!/^https:\/\/umto-timeline-voice\.[a-z0-9-]+\.workers\.dev\/voice$/.test(endpoint ?? '')) {
  throw Error('Expected the Timeline Studio workers.dev endpoint.');
}
const origin = 'https://nmjp8989.github.io';

async function call(options) {
  return fetch(endpoint, {
    ...options,
    headers: { Origin: origin, ...options.headers },
    redirect: 'error',
    signal: AbortSignal.timeout(65_000)
  });
}
const preflight = await call({
  method: 'OPTIONS',
  headers: { 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'authorization,content-type' }
});
if (preflight.status !== 204 || preflight.headers.get('Access-Control-Allow-Origin') !== origin) {
  throw Error('The voice endpoint does not accept Timeline Studio cross-origin requests.');
}
const unauthorized = await call({ method: 'POST' });
if (unauthorized.status !== 401) throw Error('The voice endpoint failed the authentication check.');
const samples = [
  { provider: 'gemini', language: 'pa', text: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ।', key: 'GEMINI_API_KEY', mime: 'audio/wav' },
  { provider: 'mimo', language: 'en', text: 'Hello from Umto.', key: 'MIMO_API_KEY', mime: 'audio/mpeg' }
];
for (const { key, mime, ...body } of samples) {
  if (!process.env[key]) continue;
  const result = await call({
    method: 'POST',
    headers: { Authorization: 'Bearer ' + process.env.UMTO_VOICE_TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!result.ok || result.headers.get('Content-Type') !== mime) {
    throw Error(body.provider + ' generation failed with HTTP ' + result.status + '.');
  }
  const audio = new Uint8Array(await result.arrayBuffer());
  const wav = new TextDecoder().decode(audio.subarray(0, 4)) === 'RIFF';
  const mp3 = new TextDecoder().decode(audio.subarray(0, 3)) === 'ID3' ||
    (audio[0] === 255 && (audio[1] & 224) === 224);
  if (audio.length < 100 || (mime === 'audio/wav' ? !wav : !mp3)) {
    throw Error(body.provider + ' returned an invalid audio payload.');
  }
  console.log('Verified ' + body.provider + ' ' + body.language + ' audio.');
}
