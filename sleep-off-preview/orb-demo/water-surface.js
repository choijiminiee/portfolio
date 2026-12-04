// Original transparent artwork, split into back/front faces around the same plane.
export function createWaterSurface(scene) {
  const smooth=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
  const make=side=>{
    const layer=document.createElement('div');layer.className=`png-water png-water-${side}`;layer.setAttribute('aria-hidden','true');
    for(const tone of ['pastel','blue']) {const img=new Image();img.src=`assets/wave-${tone}.png`;img.alt='';img.className=`wave-${tone}`;img.draggable=false;layer.append(img);}
    scene.append(layer);return layer;
  };
  const glow=document.createElement('div');glow.className='water-light-spill';glow.setAttribute('aria-hidden','true');scene.append(glow);
  const back=make('back'),front=make('front');
  const bounds=scene.getBoundingClientRect();
  return {draw(time,depth,plane,center,contact,submerged=1){
    const immersion=smooth((depth-.22)/.78);
    const lighting=`brightness(${1-.35*immersion}) contrast(${1-.12*immersion}) saturate(${1-.22*immersion})`;
    const ribbon=submerged* (1-smooth((time-9.3)/2.7));
    glow.style.setProperty('--surface-light-y',`${(plane+.045)*100}%`);
    // The broad backdrop light shares the PNG's depth treatment, without a panel edge.
    glow.style.filter=lighting;
    glow.style.opacity=String(submerged*(.62-.25*immersion)*(1-smooth((time-10)/2)));
    const blue=smooth((depth-.18)/.7);
    // No sideways translation that could crop the artwork's two ends. A tiny skew
    // flows the interior laterally while preserving intrinsic 3:1 image dimensions.
    for(const [i,el] of [back,front].entries()){
      el.style.top='0';
      el.style.opacity=String(ribbon*(1-.35*immersion));
      el.style.filter=lighting;
      el.style.setProperty('--lower-water-alpha',String(.65-.38*immersion));
      el.style.transform=`translate3d(0,${plane*bounds.height-bounds.width/6}px,0) skewX(${Math.sin(time*.43)*.4}deg)`;
      el.children[0].style.opacity=String(1-blue);
      el.children[1].style.opacity=String(blue);
    }
  }};
}
