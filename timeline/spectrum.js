// Periodic deep-water spectrum. Each complex travelling mode contributes
// its real part to the surface. The imaginary component is not displayed.
export function oceanSpectrum() {
  const size=128, count=size*size, extent=48, tau=Math.PI*2;
  const vec=()=>new Float32Array(count);
  const phase=vec(), gain=vec(), omega=vec(), dx=vec(), dz=vec();
  const real=vec(), imag=vec(), a=vec(), b=vec(), c=vec(), d=vec();
  const disp=new Uint8ClampedArray(count*4), slopes=new Uint8ClampedArray(count*4);
  let seed=731;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/4294967296;
  const freq=i=>tau*(i<size/2?i:i-size)/extent;
  let energy=0;
  for(let i=1;i<count;i++){
    const x=freq(i%size),z=freq(i>>7),k=Math.hypot(x,z);
    const align=(.46*x+.89*z)/k;
    // Phillips spectrum with short-wave damping and directional spreading.
    const variance=Math.exp(-1/(k*k*25)-k*k*.024)*(.09+align**2)*(align<0?.18:1)/k**4;
    gain[i]=Math.sqrt(-2*Math.log(rand())*variance);
    energy+=gain[i]**2*.5;
    phase[i]=tau*rand();
    omega[i]=Math.sqrt(9.81*k);
    dx[i]=x/k; dz[i]=z/k;
  }
  const scale=.365/Math.sqrt(energy);
  const cos=vec(),sin=vec(),rev=new Uint8Array(size);
  for(let i=0;i<size;i++){
    cos[i]=Math.cos(tau*i/size);sin[i]=Math.sin(tau*i/size);
    rev[i]=(rev[i>>1]>>1)|((i&1)<<6);
  }
  // In-place radix-2 inverse transform. Normalization is folded into gain.
  function fft(re,im,stride,offset){
    for(let r=0;r<size;r++){
      const base=r*offset;
      for(let j=0;j<size;j++)if(j<rev[j]){
        const u=base+j*stride,v=base+rev[j]*stride;
        let tmp=re[u];re[u]=re[v];re[v]=tmp;
        tmp=im[u];im[u]=im[v];im[v]=tmp;
      }
      for(let half=1;half<size;half*=2){
        const step=size/(2*half);
        for(let j=0;j<size;j+=2*half)for(let l=0;l<half;l++){
          const u=base+(j+l)*stride,v=u+half*stride,q=l*step;
          const x=re[v]*cos[q]-im[v]*sin[q],y=im[v]*cos[q]+re[v]*sin[q];
          re[v]=re[u]-x;im[v]=im[u]-y;re[u]+=x;im[u]+=y;
        }
      }
    }
  }
  function transform(re,im){fft(re,im,1,size);fft(re,im,size,1)}
  function sample(seconds){
    for(let i=0;i<count;i++){
      const angle=phase[i]-omega[i]*seconds,h=gain[i]*scale;
      const x=real[i]=Math.cos(angle)*h,y=imag[i]=Math.sin(angle)*h;
      a[i]=-y*dx[i];b[i]=x*dx[i];c[i]=-y*dz[i];d[i]=x*dz[i];
    }
    transform(real,imag);transform(a,b);transform(c,d);
    const m=.5*size/extent;
    for(let i=0;i<count;i++){
      const l=(i&~127)|((i-1)&127),r=(i&~127)|((i+1)&127);
      const u=(i-size)&(count-1),v=(i+size)&(count-1);
      const xx=1+1.65*m*(a[r]-a[l]), zz=1+1.65*m*(c[v]-c[u]);
      const xz=1.65*m*(a[v]-a[u]),jacobian=xx*zz-xz*xz;
      const j=i*4;
      disp[j]=128+80*a[i];disp[j+1]=128+70*real[i];disp[j+2]=128+80*c[i];disp[j+3]=255;
      slopes[j]=128+160*m*(real[r]-real[l]);
      slopes[j+1]=128+160*m*(real[v]-real[u]);
      slopes[j+2]=255*(1-jacobian);
      slopes[j+3]=disp[j+1];
    }
    return {disp,slopes};
  }
  return {sample,size,extent};
}
