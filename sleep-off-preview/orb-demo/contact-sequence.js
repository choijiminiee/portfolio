import {createWaterSurface} from './water-surface.js';
// One clock continues the preserved contact sequence into the underwater finale.
const rippleImage=new Image();
rippleImage.src='assets/contact-ripple.png';
const rippleReady=rippleImage.decode();
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
export async function runContactSequence(scene,orb,thought,reduced=false){
 await rippleReady;
 const stage=scene.getBoundingClientRect(),r=orb.getBoundingClientRect();
 const W=786,H=Math.round(W*stage.height/stage.width);
 const x=(r.x-stage.x)/stage.width*W,y=(r.y-stage.y)/stage.height*H;
 const w=r.width/stage.width*W,h=w*454/462,cx=x+w*.462,radius=w*.385;
 const approach=H*.009,plane=y+h*.465+radius+approach;
 // One monotone trajectory includes approach, soft contact and immersion.
 // Small positive travel during the contact hold avoids a stop/restart handoff.
 const times=[0,1,2,4.5,6.3,11];
 const positions=[0,approach,approach+radius*.04,approach+radius,approach+radius+H*.11,approach+radius+H*.31];
 const speeds=times.slice(1).map((t,i)=>(positions[i+1]-positions[i])/(t-times[i]));
 // Weighted harmonic tangents preserve monotonicity and a shared velocity.
 const slopes=[0];
 for(let i=1;i<times.length-1;i++){
  const before=times[i]-times[i-1],after=times[i+1]-times[i];
  const a=2*after+before,b=after+2*before;
  slopes.push((a+b)/(a/speeds[i-1]+b/speeds[i]));
 }
 slopes.push(0);
 function descent(t){
  if(t<=0)return 0;if(t>=11)return positions.at(-1);
  let i=0;while(t>times[i+1])i++;
  const dt=times[i+1]-times[i],p=(t-times[i])/dt,p2=p*p,p3=p2*p;
  return (2*p3-3*p2+1)*positions[i]+(p3-2*p2+p)*dt*slopes[i]+(-2*p3+3*p2)*positions[i+1]+(p3-p2)*dt*slopes[i+1];
 }
 const make=(name,z)=>{const c=document.createElement('canvas');c.width=W;c.height=H;c.className=`contact-layer ${name}`;c.style.zIndex=z;c.setAttribute('aria-hidden','true');scene.append(c);return c.getContext('2d')};
 const back=make('contact-back',0),front=make('contact-front',2),reflection=make('contact-reflection',3);
 const glass=document.createElement('div');glass.className='contact-glass';orb.append(glass);
 const text=document.createElement('p');text.className='contact-caption';scene.append(text);
 const bg=scene.querySelector('.night-background');
 const surface=createWaterSurface(scene),night=scene.querySelector('.good-night');
 const depthField=document.createElement('div');
 Object.assign(depthField.style,{position:'absolute',inset:'0',zIndex:'-1',opacity:'0',pointerEvents:'none',background:'linear-gradient(180deg,#07132e 0%,#102653 36%,#1a3572 49%,#07132f 72%,#010413)'});
 scene.append(depthField);
 const captions=[
  ['이제, 잠시 여기 둘게요.',0,4,35.5],
  ['서두르지 않아도 괜찮아요.',4,8,35.5],
  ['오늘의 생각은 여기 두고 가요.',8,13,28],
  ['지금은 아무것도 하지 않아도 돼요.',13,18,28],
  ['이제, 편안히 쉬어도 괜찮아요.',18,22,28]
 ];
 // Non-uniform pacing: a contact pause, a full four-second half-submersion,
 // then a slower deep descent. Hermite slopes keep velocity continuous.
 const beats=[0,1,4,8,13,18,22,25],visual=[0,1,2,4.5,7.7,9.3,11,12];
 const rates=beats.slice(1).map((b,i)=>(visual[i+1]-visual[i])/(b-beats[i]));
 const tangents=[rates[0],...rates.slice(1).map((v,i)=>2/(1/rates[i]+1/v)),rates.at(-1)];
 function visualTime(seconds){
  let i=0;while(i<beats.length-2&&seconds>beats[i+1])i++;
  const dt=beats[i+1]-beats[i],p=(seconds-beats[i])/dt,p2=p*p,p3=p2*p;
  return (2*p3-3*p2+1)*visual[i]+(p3-2*p2+p)*dt*tangents[i]+(-2*p3+3*p2)*visual[i+1]+(p3-p2)*dt*tangents[i+1];
 }

 scene.dataset.waterDrop='contact';
 Object.assign(orb.style,{translate:'none',left:`${x/W*100}%`,top:`${y/H*100}%`,width:`${w/W*100}%`,transform:'none',opacity:'1',maskImage:'none',transition:'none',willChange:'transform,translate,opacity'});
 if(thought){thought.getAnimations().forEach(a=>a.cancel());thought.style.opacity='0';thought.setAttribute('aria-hidden','true')}
 bg.style.background='radial-gradient(ellipse at 5% 38%,#e7efff,transparent 65%),linear-gradient(160deg,#fafaff 0%,#efeafa 45%,#d1d4fa 78%,#e8dff2 100%)';
 function water(ctx,time,forward,cy){
  ctx.clearRect(0,0,W,H);if(time<=1)return;
  const age=time-1,fade=1-ease((age-2.2)/3.8)*.55;
  ctx.save();ctx.beginPath();ctx.rect(0,forward?plane:0,W,forward?H-plane:plane);ctx.clip();
  // The supplied transparent ripple artwork is shared by two clipped faces.
  // Its luminous center is at 57% of image height (not the PNG bounds' center).
  // A single expanding front avoids the pause between two growth curves.
  const spread=1-Math.exp(-age/2.4);
  const size=W*(.28+1.48*spread);
  const imageHeight=size*rippleImage.naturalHeight/rippleImage.naturalWidth;
  ctx.globalAlpha=ease(age/.2)*fade;
  ctx.drawImage(rippleImage,cx-size/2,plane-imageHeight*.57,size,imageHeight);
  ctx.restore();ctx.filter='none';
  if(!forward){
   // Explicitly remove the orb silhouette from back water: transparent pixels in
   // orb.png cannot let an un-refracted rear ring shine through its upper hemisphere.
   ctx.save();ctx.globalCompositeOperation='destination-out';
   const mask=ctx.createRadialGradient(cx,cy,radius-2,cx,cy,radius+3);mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000');ctx.fillStyle=mask;ctx.beginPath();ctx.arc(cx,cy,radius+3,0,Math.PI*2);ctx.fill();ctx.restore();
  }
 }
 return new Promise(resolve=>{let start,contactSoundSent=false;function render(now){
  start??=now;const elapsed=Math.min(25,(now-start)/1000*(reduced?6:1)),t=visualTime(elapsed);
  // One interpolated scene clock: geometry, masks and water share the orb's
  // progress instead of accelerating the orb separately for each caption.
  const displacement=descent(t);
  const travel=Math.max(0,displacement-approach);
  const top=y+displacement,cy=top+h*.465;
  const half=ease(travel/radius),full=ease((travel-radius)/(H*.11)),deep=ease((travel-radius-H*.11)/(H*.20));
  if(t>1&&!contactSoundSent){contactSoundSent=true;scene.dispatchEvent(new CustomEvent('sleepoff:water-contact'));}
  scene.dispatchEvent(new CustomEvent('sleepoff:water-progress',{detail:{elapsed,depth:Math.min(1,(half+full+deep)/3)}}));
  const underwaterAlpha=1-.10*half-.12*full-.255*deep;
  orb.style.opacity=String(underwaterAlpha*(1-ease((elapsed-18)/4)));
  orb.style.filter=`brightness(${1-.10*full-.12*deep}) contrast(${1-.04*full-.06*deep}) saturate(${1-.06*full-.10*deep}) blur(${(.15*half+.25*full+.8*deep).toFixed(3)}px)`;
  orb.style.translate=`0 ${(top-y)/H*stage.height}px`;
  bg.style.opacity=String(ease(t/.7));
  scene.querySelector('.descent-copy').style.opacity=String(1-ease(t/.45));
  scene.querySelector('.landing-ring').style.opacity=String(1-ease(t/.45));
  const cut=(plane-top)/h*100;
  glass.style.setProperty('--wet-start',`${cut}%`);glass.style.opacity=String(ease((t-1)/.7));
  if(t<8.3){water(back,t,false,cy);water(front,t,true,cy);}
  reflection.clearRect(0,0,W,H);
  if(t>1&&t<8.3){reflection.save();reflection.beginPath();reflection.arc(cx,cy,radius,0,Math.PI*2);reflection.clip();const light=reflection.createLinearGradient(0,plane-5,0,plane+22);light.addColorStop(0,'#eef4ff00');light.addColorStop(.25,'#edf1ff88');light.addColorStop(.48,'#d5e3ff40');light.addColorStop(1,'#b6caff00');reflection.fillStyle=light;reflection.fillRect(cx-radius,plane-5,radius*2,27);reflection.restore()}
  scene.dataset.contactTime=elapsed.toFixed(2);
  if(t>4.5){
   const depth=ease((t-4.5)/6.5),fully=ease((t-6.3)/2);
   const fade=1-fully;
   for(const ctx of [back,front,reflection])ctx.canvas.style.opacity=String(fade);
   // The plane recedes upwards only once the orb has passed beneath it.
   const surfaceY=plane/H+(.49-plane/H)*ease((t-6.3)/5.7);
   surface.draw(t,depth,surfaceY,cx/W,plane/H,fully);
   const scale=1-.10*ease((travel-radius)/(H*.31));
   orb.style.transform=`scale(${scale})`;

   const mix=(a,b,p)=>a.map((v,i)=>(v+(b[i]-v)*p).toFixed(3)).join(',');
   const tone=(a,b,c)=>depth<.5?mix(a,b,depth*2):mix(b,c,(depth-.5)*2);
   depthField.style.opacity=String(ease((t-4.5)/.5));
   depthField.style.background=`linear-gradient(180deg,rgb(${tone([248,247,255],[196,198,248],[7,19,46])}) 0%,rgb(${tone([229,230,251],[121,139,229],[26,53,114])}) 49%,rgb(${tone([230,223,246],[49,66,147],[1,4,19])}) 100%)`;
   glass.style.opacity=String(1-.68*ease((t-5.5)/1));
   const reveal=ease((elapsed-22)/3);
   scene.querySelector('.water-waves').style.opacity=String(ease((t-9.3)/2.7)*.8);
   night.style.opacity='1';
   night.querySelector('.night-line').style.opacity=String(reveal);
   night.querySelector('h2').style.opacity=String(reveal);
   night.querySelector('p').style.opacity=String(ease((elapsed-23)/2));
   const ink=Math.round(38+(245-38)*ease((depth-.4)/.6));
   for(const name of ['.brand-two','.clock'])scene.querySelector(name).style.color=`rgb(${ink},${ink},${Math.min(255,ink+14)})`;
   scene.querySelector('.status-icons').style.filter=`invert(${ease((depth-.4)/.6)})`;
   scene.querySelector('.home-indicator').style.background=`rgb(${ink},${ink},${Math.min(255,ink+30)})`;
   scene.dataset.contactStage=t<6.4?'submerging':t<10.7?'underwater':'good-night';
  }
  const caption=captions.find(([,a,b])=>elapsed>=a&&elapsed<b);
  if(caption){
   const [words,a,b,position]=caption;
   text.textContent=words;text.style.top=`${position}%`;
   text.style.color=elapsed<8?'#898eaf':'#d9def5';
   text.style.opacity=String(ease((elapsed-a-.12)/.85)*ease((b-.12-elapsed)/.85));
  }else text.style.opacity='0';
  if(elapsed<25)requestAnimationFrame(render);else {orb.style.willChange='auto';scene.dispatchEvent(new CustomEvent('sleepoff:sound-finish'));resolve();}
 }requestAnimationFrame(render)});
}
