const projects = [
  {id:'trace-me', title:'TRACE ME', type:'Visual system · Interaction · Web', color:'#30223d', lead:'An interactive project that uses the life cycle of a flower to explore how emotions captured in photos change over time.', sections:[['Emotions in Bloom','Six stages of a flower, from bud to fade, represent emotional cues in photos. The same visual language carries into emotion cards and a calendar, bringing individual days into view across the month.'],['Explore the Bloom','Move the cursor to watch the flower bloom and fade. In the live demo, changes in facial expression drive the flower’s movement.']], links:[['Project Website','https://trace-me-jimin.civil-fig-0955.chatgpt.site/'],['Photo Booth Archive','https://trace-me-tablet-booth.civil-fig-0955.chatgpt.site/single-row']]},
  {id:'sleep-off', title:'Sleep Off', type:'Brand identity · Packaging · Digital ritual', color:'#aaa1cd', lead:'A sleep wellness brand that helps you unwind and let go of the day.', sections:[['A Moment to Unwind','Sleep Off turns the moments before bed into a small ritual. It begins with the scent of a pillow mist and continues from the packaging into a digital experience.'],['A Place for Your Thoughts','Scan the QR code on the packaging to jot down a lingering thought. An orb sinks into water and sends ripples across the surface, giving you a quiet moment to end the day.']], links:[['Project Website','./sleep-off-preview/revised/outputs/sleep-off-night-preview/index.html#experience']]},
  {id:'afterimage', title:'Placeholder 03', type:'Placeholder project', color:'#29292d', lead:'Reserved for a future project.', sections:[['Project Overview','Project details will be added here.']]},
  {id:'soft-signal', title:'Placeholder 04', type:'Placeholder project', color:'#29292d', lead:'Reserved for a future project.', sections:[['Project Overview','Project details will be added here.']]},
  {id:'field-notes', title:'Placeholder 05', type:'Placeholder project', color:'#29292d', lead:'Reserved for a future project.', sections:[['Project Overview','Project details will be added here.']]}
];
const main = document.querySelector('main');
const page = new URLSearchParams(location.search).get('page');
const project = projects.find(item => item.id === page);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const scene = item => `<div class="scene" style="--scene:${item.color}">${item.links ? `<canvas data-art="${item.id}" aria-hidden="true"></canvas>` : '<span class="scene-label">PLACEHOLDER</span>'}</div>`;
const story = (title, content) => `<section class="story"><h2>${title}</h2><div>${content}</div></section>`;
const cardScene = item => {
  if (item.id === 'sleep-off') {
    return `<div class="scene source-preview sleep-preview" aria-hidden="true">
      <img class="sleep-preview-photo" src="./sleep-off-preview/assets/signature-landscape.jpg" alt="" loading="lazy">
      <span class="studio-breeze"><img src="./sleep-off-preview/assets/signature-landscape.jpg" alt="" loading="lazy"></span>
      <span class="sleep-preview-copy" lang="en"><span class="sleep-preview-wordmark">Sleep O<img class="sleep-preview-ff" src="./sleep-off-preview/assets/sleep-off-pointed-ff.svg" alt=""></span><small>Calm your flow.</small></span>
      <span class="sleep-preview-discover">Discover Sleep Off <span>↓</span></span>
      <div class="sleep-night-scene">
        <div class="sleep-night-content">
          <div class="sleep-night-orb"><img src="./media/sleep-night-orb.png" alt="" width="462" height="454" loading="lazy"></div>
          <span class="sleep-night-title" data-glimmer="Good night.">Good night.</span>
          <span class="sleep-night-line">Calm your flow.</span>
          <span class="sleep-night-rest">Relax.</span>
        </div>
      </div>
    </div>`;
  }
  if (item.id === 'trace-me') {
    return `<div class="scene source-preview trace-preview" aria-hidden="true">
      <video class="trace-preview-flower" muted playsinline preload="none" poster="./media/trace-loader-poster.jpg" data-src="./media/trace-loader.mp4"></video>
      <span class="trace-preview-title" lang="en"><span>TRACE</span> <span>ME<b>.</b></span></span>
    </div>`;
  }
  return scene(item);
};
function workHeading(item) {
  let characterIndex = 0;
  const words = item.type.toUpperCase().split(' ').map(word =>
    `<span class="work-info-word">${[...word].map(char =>
      `<span style="--char-index:${characterIndex++}">${char}</span>`
    ).join('')}</span>`
  ).join(' ');
  return `<div class="work-heading" style="--info-duration:${(characterIndex-1)*13+95}ms">
    <span class="work-type work-heading-info" aria-label="${item.type}"><span aria-hidden="true">${words}</span></span>
    <h3 id="work-${item.id}"><a class="work-heading-title" href="./?page=${item.id}"><span class="work-heading-arrow" aria-hidden="true">→</span><span class="work-heading-name">${item.title}</span></a></h3>
  </div>`;
}
const renderWork = (item, index) => `<article class="work-item" aria-labelledby="work-${item.id}">
  <div class="work-index"><span aria-hidden="true">${String(index+1).padStart(2,'0')}</span></div>
  <a class="card work-media" href="./?page=${item.id}" aria-labelledby="work-${item.id}">${cardScene(item)}</a>
  <div class="work-caption">
    <div>${workHeading(item)}<p>${item.lead}</p></div>
  </div>
</article>`;
function projectLinks(item) {
  return `<div class="links">${item.links.map(([label,url])=>`<a class="pill" href="${url}" target="_blank" rel="noopener">${label} ↗</a>`).join('')}</div>`;
}

function traceOpening(item) {
  const [[noteTitle,noteBody]] = item.sections;
  return `<article class="trace-opening" id="top" aria-labelledby="trace-title">
    <div class="trace-stage">
      <a class="trace-back" href="./#work" aria-label="Back to Work"><span aria-hidden="true">←</span> Back to Work</a>
      <div class="trace-stage-copy">
        <h1 id="trace-title">TRACE <br>ME<span>.</span></h1>
        <section class="trace-notes"><h2>${noteTitle}</h2><p>${noteBody}</p></section>
      </div>
      ${projectLinks(item)}
      <figure class="trace-figure daily-slider" aria-label="Daily Emotion Cards">
        <div class="daily-window">
          <div class="daily-track">
            ${[['Calm','./media/cards/card01.png'],['Excited','./media/cards/card02.png'],['Bright','./media/cards/card03.png'],['Good','./media/cards/card04.png'],['Low','./media/cards/card05.png'],['Quiet','./media/cards/card06.png']].map(([mood,image],index)=>{
              const number = String(index+1).padStart(2,'0');
              return `<button class="daily-card" type="button" aria-label="Daily Emotion Card ${number}: ${mood} day" aria-pressed="${index===0}"><img src="${image}" alt="" draggable="false"></button>`;
            }).join('')}
          </div>
        </div>
      </figure>
    </div>
  </article>`;
}


function sleepOpening(item) {
  return `<article class="trace-opening sleep-opening" id="top" aria-labelledby="sleep-off-title">
    <div class="trace-stage">
      <a class="trace-back" href="./#work" aria-label="Back to Work"><span aria-hidden="true">←</span> Back to Work</a>
      <div class="trace-stage-copy">
        <h1 id="sleep-off-title">sleep off</h1>
        ${item.sections.map(([title, body]) => `<section class="trace-notes"><h2>${title}</h2><p>${body}</p></section>`).join('')}
      </div>
      ${projectLinks(item)}
      <figure class="trace-figure sleep-case-preview" aria-label="Sleep Off orb interaction">
        <iframe class="sleep-orb-demo" src="./sleep-off-preview/orb-demo/index.html" title="Sleep Off orb and water animation"></iframe>
      </figure>
      <div class="demo-controls sleep-case-controls"><button class="pill" type="button" data-sink-orb>Sink the Orb ↓</button></div>
    </div>
  </article>`;
}

if (!project) {
  const header = document.querySelector('header');
  header.classList.add('portfolio-header');
  header.insertAdjacentHTML('afterbegin', '<a href="./">Jimin Choi</a>');
  const nav = header.querySelector('nav');
  const contact = header.querySelector('.contact');
  contact.textContent = 'Contact';
  contact.setAttribute('href', '#contact');
  nav.querySelector('a[href*="about"]').setAttribute('href', '#about');
  nav.querySelector('[data-work]').setAttribute('href', '#work');
  nav.append(contact);
}

if (project) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  document.title = project.title + ' — CHOI JIMIN';
  if (project.id === 'trace-me' || project.id === 'sleep-off') {
    document.querySelector('header').remove();
    document.querySelector('footer').remove();
    main.innerHTML = project.id === 'trace-me' ? traceOpening(project) : sleepOpening(project);
  } else {
    main.innerHTML = `<article class="case" id="top">
      <div class="page-intro"><a class="eyebrow" href="./#work">← SELECTED WORK</a><h1>${project.title}<span class="accent">.</span></h1><p class="eyebrow">${project.type}</p><p class="lede">${project.lead}</p></div>
      ${scene(project)}
      ${project.sections.map(([title, body]) => story(title, `<p>${body}</p>`)).join('')}
      ${project.links ? story('Explore the Project',projectLinks(project)) : ''}
      <a class="next" href="./?page=${next.id}"><span>NEXT PROJECT</span><strong>${next.title} ↗</strong></a>
    </article>`;
  }
} else {
  document.body.classList.add('editorial-home');
  const footer = document.querySelector('footer');
  const featured = projects.filter(item => item.links);
  footer.classList.add('portfolio-footer');
  footer.id = 'contact';
  footer.innerHTML = `
    <section><h2>Contact</h2><ul class="portfolio-contact"><li><a href="mailto:emily030503@gmail.com">emily030503@gmail.com</a></li><li><a href="tel:+821046748767">010-4674-8767</a></li></ul></section>
    <section><h2>Selected Work</h2><ul>${featured.map(item => `<li><a href="./?page=${item.id}">${item.title}</a></li>`).join('')}</ul></section>
    <section><h2>Project Sites</h2><ul>${featured.map(item => `<li><a href="${item.links[0][1]}">${item.title} ↗</a></li>`).join('')}</ul></section>
    <section><h2>Info</h2><ul><li><a href="#about">About</a></li><li><a href="#top" data-top>Back to top ↑</a></li><li>© 2026 Jimin Choi</li></ul></section>`;
  main.innerHTML = `<section class="explore" id="top" aria-labelledby="explore-title">
    <div class="editorial-intro">
      <div class="opening-track">
        <div class="opening-stage">
          <div class="editorial-stage opening-title" data-editorial>
            <h1 class="editorial-type" id="explore-title" aria-label="Exploratory" lang="en"><span class="editorial-word">EXPLOR</span><span class="editorial-word">ATORY<b>.</b></span></h1>
          </div>
          <div class="opening-intro"><div class="opening-intro-copy"><p class="opening-statement" lang="en">I’m Jimin Choi, a visual designer exploring everyday experiences through branding, packaging, and interactive design.</p><p class="opening-detail" lang="en">I’m interested in everyday rituals, how we notice changes in our emotions, and what brings back a childhood feeling. I design small experiences that invite people to pause, play, and reflect.</p></div></div>
        </div>
      </div>
    </div>
  </section><section class="work work-exhibition" id="work" aria-labelledby="work-title">
    <div class="work-intro">
      <div class="work-marker" aria-hidden="true"><span></span></div>
      <h2 id="work-title" aria-label="Work">${[...'WORK'].map((letter,index)=>`<span aria-hidden="true" style="--letter-index:${index}">${letter}</span>`).join('')}</h2>
    </div>
    ${projects.map(renderWork).join('')}
  </section>
  <section class="about about-editorial" lang="en" id="about" aria-labelledby="about-title">
    <div class="about-intro">
      <p class="eyebrow">VISUAL COMMUNICATION DESIGN</p>
      <h2 id="about-title">CHOI JIMIN<span>.</span></h2>
      <p class="about-lead">I design brands, packaging, and interactive experiences around everyday rituals and the feelings they bring up.</p>
    </div>
    <div class="work-marker" aria-hidden="true"><span></span></div>
    <div class="about-details">
      ${story('What I Explore', '<p>I’m drawn to the routines we repeat, the small shifts in how we feel, and the things that bring back a childhood feeling.</p>')}
      ${story('How I Work', '<p>In Sleep Off, a thought from the day becomes an orb that sinks into water. In TRACE ME, six stages of a flower reflect emotions captured in photos.</p>')}
      <p class="about-education">Sungkyunkwan University · Visual Communication Design · 2026</p>
    </div>
  </section>`;
  if (page === 'about') {
    const url = new URL(location.href);
    url.searchParams.delete('page');
    url.hash = 'about';
    history.replaceState(history.state, '', url);
    document.getElementById('about').scrollIntoView({behavior:'instant'});
  }

}

// Daily Emotion Card only. Fixed-size deck, interruptible damped spring transforms.
(() => {
  const viewport = document.querySelector('.trace-figure .daily-window');
  if (!viewport) return;
  const track = viewport.querySelector('.daily-track');
  const cards = [...track.querySelectorAll('.daily-card')];
  const hover = matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const moods = [
      ['CALM DAY', '잠시 호흡을 고르며 머무는 순간이에요.', '차분하게 에너지를 모으며 다음 순간을 기다리는 상태'],
      ['EXCITED DAY', '새로운 순간을 향해 조금씩 열리고 있어요.', '작은 변화가 피어나며 기대가 서서히 커지는 상태'],
      ['BRIGHT DAY', '표정의 변화가 밝게 피어나는 순간이에요.', '에너지가 퍼지며 자신의 모습을 자유롭게 드러내는 상태'],
      ['GOOD DAY', '꽃이 활짝 펼쳐진 풍성한 순간이에요.', '변화의 흐름이 가장 크게 펼쳐져 만개한 상태'],
      ['LOW DAY', '꽃잎이 내려앉으며 쉬어가는 순간이에요.', '펼쳐진 에너지를 정리하며 천천히 쉬어가는 상태'],
      ['QUIET DAY', '조용히 여운을 남기는 순간이에요.', '변화의 끝에서 잠시 멈추고 휴식을 준비하는 상태']
    ];
  const count = cards.length;
  const wrap = n => (n + count) % count;
  let selected = 0, expanded = false, spacing = 45, drop = 10, stackStep = 2, raf = 0, previous = 0;
  let pointer = null, drag = 0, navigationUntil = 0, suppressClickUntil = 0;
  const motion = cards.map(() => ({p:[0,0,0],v:[0,0,0],target:[0,0,0],leaving:false,openAt:0}));
  function offset(i) {
    let d = wrap(i - selected);
    if (d > count / 2) d -= count;
    return d;
  }
  function paint(i) {
    const [x,y,r] = motion[i].p;
    const depth = 1 - Math.min(.07, Math.abs(r) * .008);
    cards[i].style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) rotate(${r}deg) scale(${depth})`;
  }
  function tick(now) {
    const dt = previous ? Math.min(.032, (now - previous) / 1000) : 1/60;
    previous = now;
    let moving = false;
    motion.forEach((m,i) => {
      if (now < m.openAt) {
        moving = true;
        return;
      }
      m.p.forEach((p,j) => {
        // Critically damped spring (mass 1, stiffness 64, damping 16): no bounce.
        m.v[j] += ((m.target[j] - p) * 64 - m.v[j] * 16) * dt;
        m.p[j] += m.v[j] * dt;
        if (Math.abs(m.target[j]-m.p[j]) > .025 || Math.abs(m.v[j]) > .025) moving = true;
        else { m.p[j] = m.target[j]; m.v[j] = 0; }
      });
      if (m.leaving && Math.abs(m.target[0] - m.p[0]) <= Math.max(1, spacing * .28)) {
        m.leaving = false;
        cards[i].style.zIndex = String(20 - Math.abs(offset(i)));
      }
      paint(i);
    });
    raf = moving ? requestAnimationFrame(tick) : 0;
    if (!moving) previous = 0;
  }
  function render(instant = false, stagger = false) {
    const now = performance.now();
    track.style.setProperty("--deck-spread", `${spacing * 2 + 40}px`);
    cards.forEach((card,i) => {
      const d = offset(i);
      motion[i].target = expanded
        ? [d * spacing + drag, Math.abs(d) * drop, d * 4]
        : [d * stackStep, Math.abs(d) * stackStep * .6, d * .7];
      card.style.zIndex = String(!instant && motion[i].leaving ? 21 : 20 - Math.abs(d));
      const revealDelay = stagger && d !== 0 ? (2 * (Math.abs(d) - 1) + Number(d > 0)) * 65 : 0;
      motion[i].openAt = now + revealDelay;
      card.style.transitionDelay = `0ms, ${revealDelay}ms`;
      card.style.opacity = expanded || d === 0 ? '1' : '0';
      card.style.pointerEvents = expanded || d === 0 ? '' : 'none';
      card.style.filter = `brightness(${d === 0 ? 1 : Math.max(.48, .78 - (Math.abs(d) - 1) * .15)})`;
      card.setAttribute('aria-pressed', String(i === selected));
      if (instant || reduced.matches) {
        motion[i].p = [...motion[i].target]; motion[i].v = [0,0,0]; motion[i].leaving = false; paint(i);
      }
    });
    if (instant || reduced.matches) { cancelAnimationFrame(raf); raf = 0; previous = 0; }
    else if (!raf) raf = requestAnimationFrame(tick);
  }
  let autoTimer = 0;
  let autoplay = false;
  let previewObserver;
  function stopAutoplay() {
    clearTimeout(autoTimer);
    autoplay = false;
    previewObserver?.disconnect();
  }
  function advancePreview() {
    step(1);
    if (selected < count - 1) autoTimer = setTimeout(advancePreview, 1450);
    else stopAutoplay();
  }
  if ('IntersectionObserver' in window && !reduced.matches) {
    previewObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      previewObserver.disconnect();
      autoplay = true;
      autoTimer = setTimeout(() => {
        expanded = true;
        render(false, true);
        autoTimer = setTimeout(advancePreview, 1350);
      }, 350);
    }, {threshold:.35});
    previewObserver.observe(viewport);
    reduced.addEventListener('change', stopAutoplay);
  }
  function step(direction, from = selected, keyboard = false) {
    if (performance.now() < navigationUntil) return;
    const front = selected;
    const outgoing = autoplay ? cards.findIndex((_, i) => offset(i) === -Math.floor((count - 1) / 2)) : -1;
    selected = wrap(from + Math.sign(direction));
    if (outgoing >= 0) {
      // Recycle the far-left card behind the deck instead of sliding it across the front.
      const d = offset(outgoing);
      motion[outgoing].p = [d * spacing, Math.abs(d) * drop, d * 4];
      motion[outgoing].v = [0,0,0];
      paint(outgoing);
      if (!reduced.matches) cards[outgoing].animate(
        [{opacity:0},{opacity:1}],
        {duration:320, delay:140, easing:'ease-out', fill:'backwards'}
      );
    }
    if (!keyboard && !reduced.matches && expanded && front !== selected) {
      motion[front].leaving = true;
    }
    navigationUntil = performance.now() + 560;
    expanded = true; drag = 0; render(keyboard);
  }
  viewport.addEventListener('pointerenter', () => {
    if (!autoplay && hover.matches) { expanded = true; render(); }
  });
  viewport.addEventListener('pointerleave', () => {
    if (!autoplay && !pointer) { expanded = false; drag = 0; render(); }
  });
  viewport.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    stopAutoplay();
    pointer = {id:event.pointerId,x:event.clientX,y:event.clientY,index:selected,axis:null};
    expanded = true; render();
  });
  viewport.addEventListener('pointermove', event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX-pointer.x, dy = event.clientY-pointer.y;
    if (!pointer.axis && Math.hypot(dx,dy)>7) pointer.axis = Math.abs(dx)>Math.abs(dy) ? 'x' : 'y';
    if (pointer.axis !== 'x') return;
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('is-dragging');
    const limit = cards[0].offsetWidth * .45;
    drag = Math.max(-limit, Math.min(limit, dx)); render();
  });
  function release(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    const gesture = pointer; pointer = null;
    if (gesture.axis || event.type === 'pointercancel') suppressClickUntil = performance.now() + 400;
    viewport.classList.remove('is-dragging'); drag = 0;
    const delta = event.clientX - gesture.x;
    if (event.type === 'pointerup' && gesture.axis === 'x' && Math.abs(delta)>35)
      step(delta < 0 ? 1 : -1, gesture.index);
    if (viewport.hasPointerCapture(event.pointerId)) viewport.releasePointerCapture(event.pointerId);
    if (hover.matches && !viewport.matches(':hover')) expanded = false;
    render();
  }
  viewport.addEventListener('pointerup', release);
  viewport.addEventListener('pointercancel', release);
  cards.forEach((card, i) => {
    card.addEventListener('click', () => {
      if (performance.now() < suppressClickUntil) return;
      // Side cards move one step toward that side; the front card advances.
      step(offset(i) < 0 ? -1 : 1);
    });
    card.addEventListener('focus', () => {
      if (card.matches(':focus-visible')) { stopAutoplay(); expanded = true; render(true); }
    });
  });
  // A trackpad gesture may deliver many wheel events, including momentum.
  // Unlock only after its tail has stopped; never advance repeatedly in one swipe.
  let wheelTimer = 0, wheelDelta = 0, wheelMoved = false;
  viewport.addEventListener('wheel', event => {
    if (pointer || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    event.preventDefault();
    clearTimeout(wheelTimer);
    wheelDelta += event.deltaX * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1);
    if (!wheelMoved && Math.abs(wheelDelta) > 35) {
      wheelMoved = true;
      stopAutoplay();
      step(wheelDelta > 0 ? 1 : -1);
    }
    wheelTimer = setTimeout(() => { wheelDelta = 0; wheelMoved = false; }, 200);
  }, {passive:false});
  viewport.addEventListener('keydown', event => {
    if (['ArrowLeft','ArrowRight'].includes(event.key)) {
      stopAutoplay();
      event.preventDefault(); step(event.key === 'ArrowRight' ? 1 : -1, selected, true);
    } else if (event.key === 'Escape') { stopAutoplay(); expanded = false; render(true); }
  });
  viewport.addEventListener('focusout', e => {
    if (!autoplay && !viewport.contains(e.relatedTarget)) { expanded = false; render(); }
  });
  viewport.addEventListener('dragstart', e => e.preventDefault());
  document.addEventListener('pointerdown', e => {
    if (!autoplay && !viewport.contains(e.target)) { expanded = false; render(); }
  });
  new ResizeObserver(() => {
    const rect = track.getBoundingClientRect();
    const {offsetWidth: width, offsetHeight: height, offsetLeft: center} = cards[0];
    const pivot = height * .85;
    const leftRoom = (center - width / 2 - pivot * Math.sin(8 * Math.PI / 180) - 8) / 2;
    const rightRoom = (rect.width - center - width / 2 - pivot * Math.sin(12 * Math.PI / 180) - 8) / 3;
    spacing = Math.max(0, Math.min(width * .22, leftRoom, rightRoom));
    drop = height * .028;
    stackStep = width * .012;
    render();
  }).observe(track);
  // Raster card copy is replaced with crisp text on every card, not just captures.
  const stageNames = ['봉오리', '발아', '개화', '만개', '낙화', '시듦'];
  const stageScores = [3.8, 5.3, 7.8, 9.3, 2.6, 0.7];
  cards.forEach((card, index) => {
    const info = document.createElement('span');
    info.className = 'captured-info daily-readable-details';
    const [day, caption, description] = moods[index];
    info.innerHTML = `<span class="captured-heading">TODAY’S MOOD SCORE</span>
      <span class="captured-score-row"><span class="captured-score">${stageScores[index].toFixed(1)}</span><small>/ 10</small></span>
      <span class="captured-mood"><span class="captured-day">${day}</span><span class="captured-day-copy">${caption}</span><span class="captured-day-bar"><i style="width:${stageScores[index]*10}%"></i></span></span>
      <span class="captured-heading">TODAY’S SPECTRUM</span><span class="captured-state-name">${stageNames[index]}</span><span class="captured-spectrum-copy">${description}</span>
      <span class="captured-spectrum"><span class="captured-spectrum-line"><span class="spectrum-stops" aria-hidden="true"><em style="left:0%"></em><em style="left:20%"></em><em style="left:40%"></em><em style="left:60%"></em><em style="left:80%"></em><em style="left:100%"></em><small style="left:10%"></small><small style="left:30%"></small><small style="left:50%"></small><small style="left:70%"></small><small style="left:90%"></small></span><i style="width:${index*20}%"></i><b style="left:${index*20}%"></b></span><span class="captured-spectrum-labels">${stageNames.map((name,i)=>`<span class="${i===index?'is-current':''}">${name}</span>`).join('')}</span></span>`;
    card.append(info);
  });
  render(true);
})();

for (const workMarker of document.querySelectorAll('.work-marker')) {
  const square = workMarker.querySelector('span');
  const workTitle = workMarker.closest('.work-intro')?.querySelector('#work-title');
  let reachedEnd = false;
  let pending = false;
  function positionSquare() {
    pending = false;
    const {top,height} = workMarker.getBoundingClientRect();
    const travel = Math.max(0,height-square.offsetHeight);
    const progress = Math.max(0,Math.min(1,(innerHeight*.68-top)/Math.max(1,travel)));
    square.style.transform = `translate(-50%,${reduced.matches ? travel : progress*travel}px)`;
    if (!workTitle) return;
    if (reduced.matches || progress < .93) {
      reachedEnd = false;
      workTitle.classList.remove('work-title-bounce');
    } else if (progress === 1 && !reachedEnd) {
      reachedEnd = true;
      workTitle.classList.add('work-title-bounce');
    }
  }
  function scheduleSquare() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(positionSquare);
  }
  window.addEventListener('scroll',scheduleSquare,{passive:true});
  window.addEventListener('resize',scheduleSquare);
  reduced.addEventListener('change',scheduleSquare);
  positionSquare();
}

function bindEditorialMask(stage,panel,maskId,readProgress,onProgress) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns,'svg');
  svg.setAttribute('width','0');
  svg.setAttribute('height','0');
  svg.setAttribute('aria-hidden','true');
  svg.style.position = 'absolute';
  const clip = document.createElementNS(ns,'clipPath');
  clip.id = maskId;
  clip.setAttribute('clipPathUnits','objectBoundingBox');
  svg.append(clip);
  stage.append(svg);
  let rows = 0;
  let strips = [];
  let frame = 0;

  function paintMask() {
    frame = 0;
    if (reduced.matches) {
      panel.style.removeProperty('clip-path');
      return;
    }
    const progress = Math.max(0,Math.min(1,readProgress()));
    if (onProgress) onProgress(progress);
    if (progress === 1) {
      panel.style.clipPath = 'none';
      return;
    }
    const count = Math.max(4,Math.min(32,Math.round(stage.clientHeight/(stage.clientWidth/16))));
    if (rows !== count) {
      rows = count;
      strips = Array.from({length:rows*2},(_,index)=>{
        const row = Math.floor(index/2);
        const side = index%2;
        const rect = document.createElementNS(ns,'rect');
        rect.setAttribute('y',row/rows);
        rect.setAttribute('height',1/rows+.001);
        return {rect,side,offset:((row*7+side*3)%5)*.045};
      });
      clip.replaceChildren(...strips.map(({rect})=>rect));
    }
    for (const {rect,side,offset} of strips) {
      const amount = Math.max(0,Math.min(1,(progress-offset)/.8));
      const width = Math.floor(amount*8)/16;
      rect.setAttribute('width',width);
      rect.setAttribute('x',side ? 1-width : 0);
    }
    panel.style.clipPath = `url(#${maskId})`;
  }
  function scheduleMask() {
    if (!frame) frame = requestAnimationFrame(paintMask);
  }
  window.addEventListener('scroll',scheduleMask,{passive:true});
  window.addEventListener('resize',scheduleMask);
  reduced.addEventListener('change',scheduleMask);
  paintMask();
}

const openingTrack = document.querySelector('.opening-track');
if (openingTrack) {
  const stage = openingTrack.querySelector('.opening-stage');
  const panel = stage.querySelector('.opening-intro');
  let letterIndex = 0;
  for (const line of panel.querySelectorAll('.opening-statement, .opening-detail')) {
    const lineText = line.textContent;
    const readable = document.createElement('span');
    readable.className = 'opening-copy-readable';
    readable.textContent = lineText;
    const letters = document.createElement('span');
    letters.setAttribute('aria-hidden', 'true');
    for (const [index, word] of lineText.split(' ').entries()) {
      if (index) letters.append(' ');
      const group = document.createElement('span');
      group.className = 'opening-copy-word';
      for (const character of word) {
        const letter = document.createElement('span');
        letter.style.setProperty('--letter-index', letterIndex++);
        letter.textContent = character;
        group.append(letter);
      }
      letters.append(group);
    }
    line.replaceChildren(readable, letters);
    letterIndex += 7;
  }
  bindEditorialMask(stage,panel,'opening-step-mask',()=>{
    const {top,height} = openingTrack.getBoundingClientRect();
    const introHold = Math.min(420, stage.offsetHeight * .45);
    return -top / Math.max(1, height - stage.offsetHeight - introHold);
  },progress=>{
    const fullyRevealed = progress === 1;
    panel.classList.toggle('opening-copy-shown',fullyRevealed);
  });

  const header = document.querySelector('.portfolio-header');
  const sectionLinks = [...header.querySelectorAll('nav a')].map(link => [link, document.querySelector(link.getAttribute('href'))]);
  let headerFrame = 0;
  function updateHeaderTheme() {
    headerFrame = 0;
    const edge = header.offsetHeight;
    const openingIsLight = reduced.matches
      ? panel.getBoundingClientRect().top <= edge
      : panel.classList.contains('opening-copy-shown');
    const isLight = openingIsLight || openingTrack.getBoundingClientRect().bottom <= edge;
    header.classList.toggle('is-light', isLight);
    const atBottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight - 2;
    const active = atBottom ? sectionLinks.at(-1) : sectionLinks.findLast(([, section]) =>
      section.getBoundingClientRect().top <= edge + 2
    );
    for (const entry of sectionLinks) {
      const [link] = entry;
      if (entry === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  function scheduleHeaderTheme() {
    if (!headerFrame) headerFrame = requestAnimationFrame(updateHeaderTheme);
  }
  window.addEventListener('scroll', scheduleHeaderTheme, {passive:true});
  window.addEventListener('resize', scheduleHeaderTheme);
  window.addEventListener('pageshow', scheduleHeaderTheme);
  reduced.addEventListener('change', scheduleHeaderTheme);
  updateHeaderTheme();
}

const editorialStages = [...document.querySelectorAll('[data-editorial]')];
if (editorialStages.length) {
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const scenes = editorialStages.map(stage => ({
    stage,
    words: [...stage.querySelectorAll('.editorial-word')]
  }));
  for (const {stage,words} of scenes) {
    function resetWords() {
      words.forEach(word=>word.style.removeProperty('transform'));
    }
    stage.addEventListener('pointermove',event=>{
      if (reduced.matches || !finePointer.matches || event.pointerType==='touch') return;
      const {left,width} = stage.getBoundingClientRect();
      const drift = ((event.clientX-left)/width-.5)*Math.min(52,width*.065);
      words.forEach((word,index)=>word.style.transform=`translateX(${drift*(index%2===0 ? 1 : -1)}px)`);
    });
    stage.addEventListener('pointerleave',resetWords);
    reduced.addEventListener('change',resetWords);
  }

}

const TAU = Math.PI * 2;
function sphere(ctx, x, y, r, color) {
  const glow = ctx.createRadialGradient(x-r*.3,y-r*.45,r*.05,x,y,r);
  glow.addColorStop(0,'#fcf0ff');
  glow.addColorStop(.25,color);
  glow.addColorStop(.67,'#705c9c');
  glow.addColorStop(.88,'#322648');
  glow.addColorStop(1,'#b7a3ed');
  ctx.fillStyle = glow;
  ctx.beginPath(); ctx.arc(x,y,r,0,TAU); ctx.fill();
}
function drawFlower(ctx, x, y, size, bloom, rotation) {
  for(let i=0;i<7;i++){
    ctx.save();ctx.translate(x,y);ctx.rotate(i*TAU/7+rotation);
    const r=size*bloom;
    const petal=ctx.createLinearGradient(-r*.32,0,r*.45,-r);
    petal.addColorStop(0,'#9275ba');petal.addColorStop(.42,i%2?'#f0b9ca':'#c4bdea');petal.addColorStop(.79,'#fff0e2');petal.addColorStop(1,'#998cc8');
    ctx.fillStyle=petal;ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-r*.65,-r*.39,-r*.61,-r,r*.04,-r);ctx.bezierCurveTo(r*.59,-r,r*.58,-r*.43,0,0);ctx.fill();
    ctx.strokeStyle='#fdf0f78c';ctx.lineWidth=.75;
    for(let j=-2;j<=2;j++){ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(j*r*.19,-r*.56,j*r*.12,-r*.89);ctx.stroke();}
    ctx.restore();
  }
  sphere(ctx,x,y,size*.115,'#ffd8ac');
}

function artwork(ctx, w, h, kind, t, input, offset) {
  const s = Math.min(w,h);
  const x = w*.5;
  const y = h*.5;
  ctx.clearRect(0,0,w,h);
  if (kind === 'about') {
    ctx.save(); ctx.translate(x,y); ctx.rotate(-.42+input*.28);
    for(let row=0;row<48;row++){
      const k = row/47;
      ctx.beginPath();
      for(let j=0;j<=120;j++){
        const a=j/120*TAU;
        const r=s*(.19+.083*Math.cos(3*a+t+k*3)+.085*k);
        const px=Math.cos(a)*r*1.31 + Math.sin(k*TAU+t)*s*.055;
        const py=Math.sin(a)*r + (k-.5)*s*.29 + Math.sin(a*4-t)*s*.039;
        if(j===0)ctx.moveTo(px,py);else ctx.lineTo(px,py);
      }
      ctx.strokeStyle=`hsla(${261+k*68},80%,${55+k*31}%,${.25+k*.55})`;
      ctx.lineWidth=k>.86?1.35:.8;ctx.stroke();
    }
    ctx.restore();
    sphere(ctx,x+s*.15,y-s*.19,s*.037,'#df9eee');
  } else if(kind==='sleep-off'){
    const bg=ctx.createLinearGradient(0,0,w,h);bg.addColorStop(0,'#ebe4ee');bg.addColorStop(.55,'#a9a1c9');bg.addColorStop(1,'#484365');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
    for(let i=0;i<7;i++){
      const r=s*(.12+i*.11+offset*.12);
      ctx.beginPath();ctx.ellipse(x,y+s*.21,r,r*.19,0,0,TAU);ctx.strokeStyle=`rgba(255,245,255,${.37-i*.045})`;ctx.stroke();
    }
    sphere(ctx,x,y-s*.07+offset*s*.23,s*.195,'#c1abd9');
  } else if(kind==='trace-me'){
    const halo=ctx.createRadialGradient(x,y,0,x,y,s*.65);halo.addColorStop(0,'#46314e');halo.addColorStop(1,'#15121d');ctx.fillStyle=halo;ctx.fillRect(0,0,w,h);
    drawFlower(ctx,x,y,s*.34,.68+.24*input+.37*offset,t*.23);
  } else {
    ctx.save();ctx.translate(x,y);ctx.rotate(-.28+input*.16);
    const palette=kind==='afterimage'?['#ffbc8c','#6b2e5e']:kind==='soft-signal'?['#9eafff','#d3b6f9']:['#cdd1a5','#283728'];
    for(let i=0;i<15;i++){
      ctx.rotate(.11);ctx.strokeStyle=palette[i%2];ctx.lineWidth=kind==='soft-signal'?1.5:3;
      const r=s*(.08+i*.016);ctx.strokeRect(-r,-r,r*2,r*2);
    }
    ctx.restore();
  }
}

const sinkButton = document.querySelector('[data-sink-orb]');
if (sinkButton) {
  const demo = document.querySelector('.sleep-orb-demo');
  sinkButton.disabled = true;
  demo.addEventListener('load', () => { sinkButton.disabled = false; });
  sinkButton.addEventListener('click', () => {
    demo.contentWindow.postMessage('sleepoff:play-orb', new URL(demo.src).origin);
  });
}

for (const canvas of document.querySelectorAll('canvas[data-art]')) {
  const ctx=canvas.getContext('2d');
  if(!ctx)continue;
  const kind=canvas.dataset.art;
  const surface=canvas.parentElement;
  const play=project?.id===kind ? main.querySelector('[data-play]') : null;
  let input=0, offset=0, frame=0, visible=true, start=0;
  function render(now=performance.now()){
    frame=0;
    const {clientWidth:w,clientHeight:h}=canvas;
    if(!w||!h)return;
    const ratio=Math.min(devicePixelRatio||1,2);
    const bw=Math.round(w*ratio),bh=Math.round(h*ratio);
    if(canvas.width!==bw||canvas.height!==bh){canvas.width=bw;canvas.height=bh;}
    ctx.setTransform(ratio,0,0,ratio,0,0);
    if(start)offset=Math.max(0,1-(now-start)/1300);
    if(!offset)start=0;
    artwork(ctx,w,h,kind,0,input,offset);
    if(visible&&start&&!frame)frame=requestAnimationFrame(render);
  }
  function refresh(){if(!frame)frame=requestAnimationFrame(render);}
  new ResizeObserver(refresh).observe(surface);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)refresh();}).observe(surface);
  surface.addEventListener('pointermove',event=>{
    if(reduced.matches||event.pointerType==='touch')return;
    const bounds=surface.getBoundingClientRect();
    input=(event.clientX-bounds.left)/bounds.width*2-1;
    if(kind==='sleep-off')offset=Math.max(.15,(input+1)*.38);
    refresh();
  });
  surface.addEventListener('pointerleave',()=>{input=0;if(!start)offset=0;refresh();});
  if(play) {
    play.addEventListener('click',()=>{
      if(reduced.matches){offset=offset?0:1;}else{start=performance.now();offset=1;}
      refresh();
    });
  }
  refresh();
}

if ('IntersectionObserver' in window) {
  const shadowObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('is-breezing', entry.isIntersecting);
  });
  document.querySelectorAll('.sleep-preview').forEach(preview => shadowObserver.observe(preview));
}

if ('IntersectionObserver' in window) {
  const visibleMedia = new Map();
  const settle = 'cubic-bezier(.16,1,.3,1)';
  const mediaObserver = new IntersectionObserver(entries => {
    for (const {target,isIntersecting} of entries) {
      const media = target.querySelector('.scene');
      if (!isIntersecting) {
        for (const animation of visibleMedia.get(media) || []) animation.cancel();
        visibleMedia.delete(media);
        media.style.removeProperty('clip-path');
        continue;
      }
      if (reduced.matches || !media.animate) continue;
      const direction = Number(target.dataset.entrySide);
      const slide = Math.min(68,window.innerWidth*.05)*direction;
      const entrance = media.animate([
        {transform:`translateX(${slide}px) rotate(${direction*2.85}deg) scale(.70)`},
        {transform:'translateX(0) rotate(0) scale(1)'}
      ],{duration:1500,easing:settle});
      const depth = [...media.querySelectorAll('img:not(.sleep-preview img), video, canvas, .trace-preview-title')].map(layer=>
        layer.animate([{scale:1.16},{scale:1}],{duration:1100,easing:settle})
      );
      visibleMedia.set(media,[entrance,...depth]);
      if (!rippleFrame) rippleFrame = requestAnimationFrame(paintRipple);
    }
  },{threshold:0});
  document.querySelectorAll('.work-media').forEach((link,index)=>{
    link.dataset.entrySide = index%2 ? '1' : '-1';
    mediaObserver.observe(link);
  });

  let lastY = window.scrollY;
  let ripple = 0;
  let rippleFrame = 0;
  function paintRipple() {
    ripple *= .76;
    let entering = false;
    for (const [media,[entrance]] of visibleMedia) {
      const progress = Math.min(1,(entrance.currentTime ?? 0)/850);
      const entryBend = 72*(1-progress)**2;
      entering ||= progress < 1;
      const distortion = entryBend+ripple;
      if (distortion < .35 || reduced.matches) {
        media.style.removeProperty('clip-path');
        continue;
      }
      const w = media.clientWidth;
      const h = media.clientHeight;
      const r = Math.min(25,Math.max(12,w*.016),h/4);
      const d = Math.min(distortion,w*.095);
      media.style.clipPath = `path("M ${r} 0 H ${w-r} Q ${w} 0 ${w} ${r} Q ${w-d} ${h/2} ${w} ${h-r} Q ${w} ${h} ${w-r} ${h} H ${r} Q 0 ${h} 0 ${h-r} Q ${d} ${h/2} 0 ${r} Q 0 0 ${r} 0 Z")`;
    }
    rippleFrame = (entering || ripple >= .35) && visibleMedia.size && !reduced.matches ? requestAnimationFrame(paintRipple) : 0;
  }
  window.addEventListener('scroll',()=>{
    const y = window.scrollY;
    const delta = Math.abs(y-lastY);
    lastY = y;
    if (!visibleMedia.size || reduced.matches) return;
    ripple = Math.min(48,Math.max(ripple,delta*.36));
    if (!rippleFrame) rippleFrame = requestAnimationFrame(paintRipple);
  },{passive:true});
  reduced.addEventListener('change',()=>{
    if (!reduced.matches) return;
    for (const [media,animations] of visibleMedia) {
      for (const animation of animations) animation.cancel();
      media.style.removeProperty('clip-path');
    }
    visibleMedia.clear();
  });
}

for (const preview of document.querySelectorAll('.trace-preview')) {
  const video = preview.querySelector('video');
  const wordmark = preview.querySelector('.trace-preview-title');
  const [trace, me] = wordmark.children;
  const spatialPointer = matchMedia('(hover: hover) and (pointer: fine)');
  function resetDepth() {
    video.style.removeProperty('transform');
    wordmark.style.removeProperty('transform');
  }
  preview.addEventListener('pointermove', event => {
    if (!spatialPointer.matches || reduced.matches || event.pointerType === 'touch') return;
    const {left,top,width,height} = preview.getBoundingClientRect();
    const x = Math.max(-1,Math.min(1,(event.clientX-left)/width*2-1));
    const y = Math.max(-1,Math.min(1,(event.clientY-top)/height*2-1));
    video.style.transform = `translate(-50%,-50%) perspective(660px) translate3d(${x*42}px,${y*28}px,58px) rotateX(${-y*18}deg) rotateY(${x*24}deg) rotateZ(${x*5}deg)`;
    wordmark.style.transform = `perspective(660px) translate3d(${-x*25}px,${-y*15}px,-30px) rotateX(${y*11}deg) rotateY(${-x*16}deg)`;
  });
  preview.addEventListener('pointerleave',resetDepth);
  reduced.addEventListener('change',resetDepth);
  spatialPointer.addEventListener('change',resetDepth);
  let inView = false;
  let frame = 0;
  let replay = 0;
  let maskWidth = 0;

  function resetPreview() {
    clearTimeout(replay);
    cancelAnimationFrame(frame);
    video.pause();
    if (video.readyState >= 2) video.currentTime = 0;
    video.style.removeProperty('opacity');
    wordmark.style.removeProperty('opacity');
    wordmark.style.removeProperty('mask-image');
    wordmark.style.removeProperty('-webkit-mask-image');
  }

  function measureWordmark() {
    const center = wordmark.clientWidth/2;
    maskWidth = Math.max(center-trace.offsetLeft,me.offsetLeft+me.offsetWidth-center)*1.2;
  }

  function paintPreview() {
    const progress = Math.min(1,video.currentTime/(video.duration || 4));
    const fade = Math.max(0,Math.min(1,(progress-.5)/.48));
    video.style.opacity = String(1-fade*fade*(3-2*fade));
    const reveal = Math.max(0,Math.min(1,(progress-.12)/.88));
    const radius = Math.max(.1,reveal*reveal*(3-2*reveal)*maskWidth);
    const mask = `radial-gradient(circle ${radius}px at 50% 50%,transparent 92%,#000 100%)`;
    wordmark.style.setProperty('mask-image',mask);
    wordmark.style.setProperty('-webkit-mask-image',mask);
    if (!video.paused && !video.ended) frame = requestAnimationFrame(paintPreview);
  }

  function playPreview() {
    resetPreview();
    if (!inView || reduced.matches || document.hidden) return;
    if (!video.hasAttribute('src')) video.src = video.dataset.src;
    video.play().catch(resetPreview);
  }

  video.addEventListener('playing', () => {
    if (!inView || reduced.matches || document.hidden) return;
    measureWordmark();
    cancelAnimationFrame(frame);
    paintPreview();
  });
  video.addEventListener('ended', () => {
    video.style.opacity = '0';
    wordmark.style.opacity = '0';
    if (inView && !reduced.matches && !document.hidden) replay = setTimeout(playPreview,800);
  });
  video.addEventListener('error', resetPreview);
  reduced.addEventListener('change', playPreview);
  window.addEventListener('resize',measureWordmark);
  document.addEventListener('visibilitychange', playPreview);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    playPreview();
  }, {threshold:.35}).observe(preview);
}

if (!reduced.matches && 'IntersectionObserver' in window) {
  const textObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.remove('work-heading-pending');
      entry.target.classList.add('text-revealed');
      textObserver.unobserve(entry.target);
    }
  }, {threshold:.12});
  for (const element of document.querySelectorAll(
    '.work-heading'
  )) {
    if (element.matches('.work-heading')) element.classList.add('work-heading-pending');
    textObserver.observe(element);
  }
}
