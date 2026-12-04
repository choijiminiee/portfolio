const tabs=[...document.querySelectorAll('[data-flow]')];
const panel=document.querySelector('#flow-panel');
const content={ease:{title:'Ease into rest.',description:'네이비에서 라벤더로. 하루의 긴장에서 편안한 휴식으로.',outer:'set-navy-wave.jpg',inner:'box-inner-lavender.jpg',front:2,back:3,color:'네이비',innerColor:'라벤더'},settle:{title:'Settle into the night.',description:'라벤더에서 네이비로. 편안한 마음으로 조용히 밤에 머무는 시간.',outer:'set-lavender-type.jpg',inner:'box-inner-navy.png',front:0,back:1,color:'라벤더',innerColor:'네이비'}};
function select(tab){const key=tab.dataset.flow,c=content[key];tabs.forEach(t=>{t.setAttribute('aria-selected',String(t===tab));t.tabIndex=t===tab?0:-1});panel.classList.toggle('settle',key==='settle');panel.setAttribute('aria-labelledby',tab.id);document.querySelector('#flow-title').textContent=c.title;document.querySelector('#flow-description').textContent=c.description;const images={'set-card-front':['brand-card-'+c.front+'.png',c.color+' 브랜드 카드 앞면'],'set-card-back':['brand-card-'+c.back+'.png',c.innerColor+' 브랜드 카드 뒷면'],'outer-art':[c.outer,c.color+' 전체 박스 겉면'],'inner-art':[c.inner,c.innerColor+' 박스 안쪽'],'card-front':['brand-card-'+c.front+'.png',c.color+' 브랜드 카드 앞면'],'card-back':['brand-card-'+c.back+'.png',c.innerColor+' 브랜드 카드 뒷면']};Object.entries(images).forEach(([id,[src,alt]])=>{const img=document.getElementById(id);img.src='assets/'+src;img.alt=alt});}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>select(tab));tab.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const target=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs[1-i];target.focus();select(target)}})});

document.querySelectorAll('.card-switch').forEach(button=>button.addEventListener('click',()=>select(tabs.find(t=>t.getAttribute('aria-selected')!=='true'))));

const nightEnding=document.querySelector('.goodnight');
if(nightEnding && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   nightEnding.classList.add('orb-descending');
   observer.disconnect();
  }
 },{threshold:.35});
 observer.observe(nightEnding);
}

const studioHero = document.querySelector('.studio-hero');
if (studioHero && 'IntersectionObserver' in window) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) {
      studioHero.classList.remove('is-playing-intro');
    } else if (entry.intersectionRatio >= .5) {
      studioHero.classList.add('is-playing-intro');
    }
  }, { threshold: [0, .5] });
  heroObserver.observe(studioHero);
}
