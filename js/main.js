/* =========================================================
   ACTINIC LIGHT — V2 interactions
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover)').matches;
  gsap.registerPlugin(ScrollTrigger);
  // the intro is choreographed from the top: never restore a mid-page scroll on reload
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  const IMG = (name, small) => `img/${small ? 'sm/' : ''}${name}.jpg`;

  /* ---------- smooth scroll ---------- */
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: !reduce });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); lenis.scrollTo(t, { duration: 1.6 });
  }));

  /* ---------- cursor ---------- */
  const cur = $('.cursor'), curLabel = $('.cursor__label');
  const mouse = { x: innerWidth / 2, y: innerHeight / 2 };
  const curPos = { x: mouse.x, y: mouse.y };
  addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  gsap.ticker.add(() => {
    curPos.x += (mouse.x - curPos.x) * .35; curPos.y += (mouse.y - curPos.y) * .35;
    cur.style.transform = `translate(${curPos.x}px, ${curPos.y}px)`;
  });
  // hoverWatch (js/guards.js): the label shows only while the pointer is really on a target.
  hoverWatch('[data-cursor]', el => { curLabel.textContent = el.dataset.cursor; cur.classList.add('has-label'); },
    (el, next) => { if (!next) cur.classList.remove('has-label'); });

  /* ---------- clock, counts, year ---------- */
  const clock = $('[data-clock]');
  const tick = () => clock.textContent = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }) + ' IST';
  tick(); setInterval(tick, 30000);
  $('[data-count-total]').textContent = `(${WORK.length})`;
  $('[data-client-count]').textContent = `${CLIENTS.length} BRANDS`;
  $('[data-year]').textContent = new Date().getFullYear();
  if (!fine) {
    $('[data-hint]').textContent = 'TAP TO LIGHT';
    $('[data-archive-hint]').textContent = 'DRAG';
  }

  /* =========================================================
     LOADER — the meter needle settles on a correct exposure
     ========================================================= */
  const heroLit = $('.hero__img--lit');
  const light = { x: innerWidth * .5, y: innerHeight * .38, r: 0 };

  function intro() {
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    const ev = { v: 0 };
    const fmt = v => {
      const n = -4 + v * 4;                       // −4.0 EV underexposed → ±0 correct
      return Math.abs(n) < .05 ? '±0.0' : '−' + Math.abs(n).toFixed(1);
    };
    tl.to('.loader__name', { clipPath: 'inset(0 0% 0 0)', duration: 1.6, ease: 'expo.inOut' }, 0)
      .to(ev, {
        v: 1, duration: reduce ? .2 : 2.2, ease: 'power2.inOut',
        onUpdate: () => {
          $('[data-count]').textContent = fmt(ev.v);
          $('.loader__needle').style.left = (ev.v * 50) + '%';   // the ruler's centre is ±0
        },
      }, 0)
      .to('.loader', { clipPath: 'inset(0 0 100% 0)', duration: 1.2, ease: 'expo.inOut' }, '+=.15')
      .from('.hero__title .line > span', { yPercent: 110, duration: 1.4, stagger: .12 }, '-=.55')
      .to(light, { r: Math.max(innerWidth, innerHeight) * .26, duration: 2, ease: 'power3.out' }, '<')
      .from('.hero__meta span, .hero__hint span', { y: 14, opacity: 0, duration: 1, stagger: .05 }, '<.3')
      .add(() => { document.body.classList.remove('is-loading'); $('.loader').remove(); lenis.start(); ScrollTrigger.refresh(); const __y = window.scrollMemory?.y; if (__y) { lenis ? lenis.scrollTo(__y, { immediate: true, force: true }) : window.scrollTo(0, __y); ScrollTrigger.update(); } }, '<');
    gsap.set('.loader', { clipPath: 'inset(0 0 0% 0)' });
  }
  // wait for the type and the hero photograph, but never longer than 4 s
  const heroReady = new Promise(r => heroLit.complete ? r() : (heroLit.onload = heroLit.onerror = r));
  Promise.race([Promise.all([document.fonts.ready, heroReady]), new Promise(r => setTimeout(r, 4000))]).then(intro);

  /* =========================================================
     HERO — cursor is the key light; light brings the colour
     ========================================================= */
  let lastTap = -1e9, lastMove = -1e9;
  addEventListener('pointerdown', () => (lastTap = performance.now()));
  addEventListener('pointermove', () => (lastMove = performance.now()), { passive: true });
  gsap.ticker.add(() => {
    const now = performance.now();
    const idle = fine ? now - lastMove > 1800 : now - lastTap > 2500;
    const st = $('.hero__stage').getBoundingClientRect();
    const tx = idle ? st.left + st.width * (.5 + Math.sin(now / 1900) * .22) : mouse.x;
    const ty = idle ? st.top + st.height * (.42 + Math.sin(now / 1300) * .12) : mouse.y;
    light.x += (tx - light.x) * .08; light.y += (ty - light.y) * .08;
    const box = heroLit.getBoundingClientRect(), k = heroLit.offsetWidth / (box.width || 1);
    heroLit.style.setProperty('--x', (light.x - box.left) * k + 'px');
    heroLit.style.setProperty('--y', (light.y - box.top) * k + 'px');
    heroLit.style.setProperty('--r', light.r + 'px');
  });
  // scroll: letters drift apart, the frame pushes in, the light closes
  gsap.timeline({ scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.hero__title .line:first-child', { xPercent: -14 }, 0)
    .to('.hero__title .line--r', { xPercent: 14 }, 0)
    .to('.hero__stage', { scale: 1.15, yPercent: 12 }, 0)
    .to('.hero__img--lit', { opacity: 0 }, 0);

  /* =========================================================
     STATEMENT — words expose one at a time
     ========================================================= */
  const st = $('[data-words]');
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${w} </span>`).join('');
  gsap.to('.statement .w', {
    opacity: 1, stagger: .1, ease: 'none',
    scrollTrigger: { trigger: st, start: 'top 80%', end: 'bottom 45%', scrub: true },
  });

  /* =========================================================
     SELECTED WORK — pinned, one project per screen.
     Every project arrives differently: rising out of the
     developer, swinging in on a hinge, falling forward like a
     card, opening as an iris, flying out of the dark, or a
     diagonal shutter wipe. Scrolling back plays each mirrored.
     ========================================================= */
  const frame = $('.work__frame'), imgsBox = $('.work__imgs'), titlesBox = $('.work__titles'), bg = $('.work__bg');
  const slides = WORK.map((w, i) => {
    const s = document.createElement('div'); s.className = 'work__slide';
    s.innerHTML = `<img src="${IMG(w.img)}" alt="${w.title} — ${w.cat.toLowerCase()}, by Chandra Prakash S" style="object-position:${w.pos}" ${i ? 'fetchpriority="low"' : ''} decoding="async">`;   // hidden slides must not lazy-load, or they arrive grey
    imgsBox.appendChild(s);
    gsap.set(s, { autoAlpha: i ? 0 : 1, zIndex: i ? 0 : 20 });
    return { el: s, img: s.firstElementChild };
  });
  const titles = WORK.map((w, i) => {
    const t = document.createElement('div'); t.className = 'work__t';
    t.innerHTML = [...w.title].map(c => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
    titlesBox.appendChild(t);
    if (i) gsap.set(t, { autoAlpha: 0 });
    return t;
  });

  const FULL = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';
  // in(d): incoming slide's start state · img: its photo's start state · out(d): where the old slide goes
  const FX = [
    { // develop: rises from the tray, out of focus and overexposed
      in: d => ({ clipPath: d > 0 ? 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)' : 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)' }),
      to: { clipPath: FULL, filter: 'brightness(1)' },
      img: { scale: 1.35, filter: 'blur(16px) brightness(1.9)' },
      out: d => ({ yPercent: -14 * d, scale: .9, filter: 'brightness(.3)' }),
    },
    { // hinge: swings in like a door from the side it is travelling from
      in: d => ({ rotationY: -82 * d, transformOrigin: d > 0 ? '100% 50%' : '0% 50%', xPercent: 12 * d }),
      to: { rotationY: 0, xPercent: 0, filter: 'brightness(1)' },
      img: { scale: 1.2, filter: 'blur(0px) brightness(.5)' },
      out: d => ({ rotationY: 60 * d, transformOrigin: d > 0 ? '0% 50%' : '100% 50%', xPercent: -18 * d, filter: 'brightness(.25)' }),
    },
    { // card: falls forward from its top edge
      in: d => ({ rotationX: 88 * d, transformOrigin: d > 0 ? '50% 0%' : '50% 100%', yPercent: -8 * d }),
      to: { rotationX: 0, yPercent: 0, filter: 'brightness(1)' },
      img: { scale: 1.25, filter: 'blur(0px) brightness(1.8)' },
      out: d => ({ rotationX: -55 * d, transformOrigin: d > 0 ? '50% 100%' : '50% 0%', yPercent: 16 * d, filter: 'brightness(.25)' }),
    },
    { // iris: an aperture opening, turning as it goes
      in: d => ({ clipPath: 'circle(0% at 50% 50%)', rotation: 10 * d }),
      to: { clipPath: 'circle(75% at 50% 50%)', rotation: 0, filter: 'brightness(1)' },
      img: { scale: 1.55, rotation: -10, filter: 'blur(0px) brightness(1)' },
      out: d => ({ scale: .8, rotation: -6 * d, filter: 'brightness(.25)' }),
    },
    { // depth: flies forward out of the dark at an angle
      in: d => ({ z: -1100, rotationY: 28 * d, rotationX: -14, xPercent: 55 * d }),
      to: { z: 0, rotationY: 0, rotationX: 0, xPercent: 0, filter: 'brightness(1)' },
      img: { filter: 'blur(0px) brightness(.15)' },
      out: d => ({ z: 420, rotationY: -22 * d, xPercent: -70 * d, opacity: 0 }),
    },
    { // shutter: a diagonal blade wipes across
      in: d => ({ clipPath: d > 0 ? 'polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%)' : 'polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%)', xPercent: 10 * d }),
      to: { clipPath: FULL, xPercent: 0, filter: 'brightness(1)' },
      img: { scale: 1.3, xPercent: 8, filter: 'blur(0px) brightness(1)' },
      out: d => ({ xPercent: -22 * d, skewX: 4 * d, filter: 'brightness(.25)' }),
    },
  ];
  // the title letters arrive in a matching way
  const TFX = [
    d => ({ from: { yPercent: 110 * d, opacity: 0 }, stagger: { each: .025, from: d > 0 ? 'start' : 'end' } }),
    d => ({ from: { rotationY: -100 * d, opacity: 0, transformOrigin: '0% 50%' }, stagger: { each: .03, from: d > 0 ? 'start' : 'end' } }),
    d => ({ from: { rotationX: 95 * d, opacity: 0, transformOrigin: '50% 0%' }, stagger: { each: .03, from: 'center' } }),
    d => ({ from: { scale: 0, rotation: 30 * d, opacity: 0 }, stagger: { each: .035, from: 'edges' } }),
    d => ({ from: { z: -600, opacity: 0, filter: 'blur(10px)' }, stagger: { each: .03, from: d > 0 ? 'start' : 'end' } }),
    d => ({ from: { xPercent: 140 * d, skewX: -25 * d, opacity: 0 }, stagger: { each: .02, from: d > 0 ? 'end' : 'start' } }),
  ];
  const TRESET = { yPercent: 0, xPercent: 0, rotationX: 0, rotationY: 0, rotation: 0, scale: 1, skewX: 0, z: 0, filter: 'blur(0px)', opacity: 1 };

  const metaEls = Object.fromEntries($$('[data-w]').map(e => [e.dataset.w, e]));
  let active = -1;

  function setMeta(i) {
    const w = WORK[i];
    metaEls.cat.textContent = w.cat; metaEls.client.textContent = w.client;
    metaEls.role.textContent = w.role;
    metaEls.n.textContent = `${w.frames} FRAMES`;
    metaEls.idx.textContent = `[${String(i + 1).padStart(2, '0')}] / ${String(WORK.length).padStart(2, '0')}`;
    bg.style.backgroundImage = `url(${IMG(w.img, true)})`;
  }

  function show(i) {
    if (i === active) return;
    const d = i > active ? 1 : -1, prev = active; active = i;
    const fx = FX[(d > 0 ? i : prev) % FX.length];   // scrolling back replays the same move, mirrored
    setMeta(i);

    // anything not involved in this change is hidden and reset, so fast scrolling never strands a slide
    slides.forEach((s, k) => {
      if (k === i || k === prev) return;
      gsap.killTweensOf([s.el, s.img]); gsap.set(s.el, { autoAlpha: 0, zIndex: 0 });
    });
    const inc = slides[i];
    gsap.killTweensOf([inc.el, inc.img]);
    gsap.set(inc.el, { clearProps: 'transform,transformOrigin,clipPath,filter,opacity' });
    gsap.set(inc.img, { clearProps: 'transform,filter' });
    gsap.set(inc.el, { autoAlpha: 1, zIndex: 20 });
    gsap.fromTo(inc.el, { filter: 'brightness(1)', ...fx.in(d) }, { ...fx.to, duration: 1.25, ease: 'expo.out' });
    gsap.fromTo(inc.img, fx.img, { scale: 1, rotation: 0, xPercent: 0, filter: 'blur(0px) brightness(1)', duration: 1.5, ease: 'expo.out' });

    if (prev > -1) {
      const old = slides[prev];
      gsap.killTweensOf(old.el);
      gsap.set(old.el, { zIndex: 10 });
      gsap.to(old.el, { ...fx.out(d), duration: 1, ease: 'power3.inOut', onComplete: () => gsap.set(old.el, { autoAlpha: 0 }) });
    }
    // Titles hand over, they never overlap: every other title is hidden at once,
    // the outgoing one clears in .25 s, and only then do the new letters arrive.
    titles.forEach((t, k) => {
      if (k === i || k === prev) return;
      gsap.killTweensOf([t, ...t.children]); gsap.set(t, { autoAlpha: 0 });
    });
    if (prev > -1) {
      const tOut = TFX[(d > 0 ? i : prev) % TFX.length](-d), out = titles[prev];
      gsap.killTweensOf([out, ...out.children]);
      gsap.to(out.children, { ...tOut.from, duration: .25, stagger: { each: .006, from: tOut.stagger.from }, ease: 'power2.in' });
      gsap.to(out, { autoAlpha: 0, duration: .22, ease: 'power1.in' });
    }
    const tIn = TFX[(d > 0 ? i : prev) % TFX.length](d), inc2 = titles[i];
    gsap.killTweensOf([inc2, ...inc2.children]);
    gsap.set(inc2, { autoAlpha: 1 });
    gsap.set(inc2.children, { ...TRESET, transformOrigin: '50% 50%' });
    gsap.fromTo(inc2.children, tIn.from, { ...TRESET, duration: 1, stagger: tIn.stagger, ease: 'expo.out', delay: prev > -1 ? .26 : 0, immediateRender: true });
    gsap.fromTo('.work__meta span', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .6, stagger: .04, overwrite: true });
  }
  setMeta(0); active = 0;
  const workST = ScrollTrigger.create({
    trigger: '.work', pin: '.work__pin', start: 'top top', end: () => `+=${innerHeight * (WORK.length - .2)}`,
    onUpdate: self => {
      $('.work__needle').style.left = (self.progress * 100) + '%';
      show(Math.min(WORK.length - 1, Math.floor(self.progress * WORK.length)));
    },
  });
  // the frame is a print held in the hand: it tilts toward the pointer and leans with scroll speed
  const tiltX = gsap.quickTo(frame, 'rotationX', { duration: 1.1, ease: 'power3' });
  const tiltY = gsap.quickTo(frame, 'rotationY', { duration: 1.1, ease: 'power3' });
  let lean = 0;
  lenis.on('scroll', ({ velocity }) => (lean = gsap.utils.clamp(-16, 16, velocity * .6)));
  gsap.ticker.add(() => {
    if (!workST.isActive) return;
    lean *= .9;
    const mx = fine ? mouse.x / innerWidth - .5 : 0, my = fine ? mouse.y / innerHeight - .5 : 0;
    tiltY(mx * 16); tiltX(-my * 12 + lean);
  });

  /* =========================================================
     INDEX — list of titles, the hovered one lit, peek follows
     ========================================================= */
  const list = $('.index__list'), peek = $('.index__peek'), peekImg = $('img', peek);
  list.innerHTML = WORK.map((w, i) => `
    <li><a href="#work" data-i="${i}" data-cursor="VIEW">
      <span class="t">${w.title}</span><span class="mono c">${w.client}</span><span class="mono f">${w.cat}</span>
    </a></li>`).join('');
  // The preview is centred on the cursor ring (same smoothing, so the ring sits in its middle)
  // and is cut off at the edges of the index section (followWithin, js/guards.js).
  followWithin(peek, $('.index'), { set: () => {} });
  gsap.ticker.add(() => gsap.set(peek, { x: curPos.x - peek.offsetWidth / 2, y: curPos.y - peek.offsetHeight / 2 }));
  WORK.forEach(w => { const im = new Image(); im.src = IMG(w.img, true); });   // preload, so the picture never lags behind the title
  $$('a', list).forEach(a => {
    // jump straight to this project's slot inside the pinned work section
    a.addEventListener('click', e => {
      e.preventDefault();
      const slot = (workST.end - workST.start) / WORK.length;
      lenis.scrollTo(workST.start + slot * (Number(a.dataset.i) + .5), { duration: 1.8 });
    });
  });
  // The preview opens only while the pointer is on a title and closes the moment it is not,
  // including when the page scrolls away under a still mouse (hoverWatch, js/guards.js).
  hoverWatch('.index__list a', a => {
    list.classList.add('is-hovering'); $$('a', list).forEach(x => x.classList.toggle('is-on', x === a));
    const w = WORK[a.dataset.i];
    peekImg.src = IMG(w.img, true); peekImg.style.objectPosition = w.pos;
    gsap.fromTo(peekImg, { scale: 1.3 }, { scale: 1, duration: .9, ease: 'expo.out', overwrite: true });
    openPeek();
  }, (a, next) => { if (!next) closePeek(); });
  // One open/close path, each tween overwriting the other, so a fast flick can
  // never leave a half-finished "open" running after "close".
  let peekOpen = false;
  function openPeek() {
    if (peekOpen) return; peekOpen = true;
    gsap.to(peek, { clipPath: 'inset(0% 0% 0% 0%)', duration: .6, ease: 'expo.out', overwrite: 'auto' });
  }
  function closePeek() {
    list.classList.remove('is-hovering'); $$('a', list).forEach(x => x.classList.remove('is-on'));
    if (!peekOpen) return; peekOpen = false;
    gsap.to(peek, { clipPath: 'inset(50% 50% 50% 50%)', duration: .4, ease: 'power3.in', overwrite: 'auto' });
  }
  gsap.from('.index__list .t', { yPercent: 100, opacity: 0, stagger: .06, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: list, start: 'top 80%' } });

  /* =========================================================
     ARCHIVE — infinite draggable wall, colour only under light
     ========================================================= */
  const ITEMS = [...WORK.map(w => ({ title: w.title, group: w.group, img: w.img })), ...ARCHIVE_EXTRA];
  const groups = ['ALL', ...new Set(ITEMS.map(i => i.group))];
  const filters = $('.archive__filters');
  filters.innerHTML = groups.map(g => {
    const n = g === 'ALL' ? ITEMS.length : ITEMS.filter(i => i.group === g).length;
    return `<button data-g="${g}" class="${g === 'ALL' ? 'is-on' : ''}">${g} <sup>${n}</sup></button>`;
  }).join('');

  const vp = $('.archive__viewport'), wall = $('.archive__wall');
  let TW, TH, GAP, COLS, ROWS, tiles = [];
  function buildWall() {
    TW = Math.round(Math.max(170, Math.min(260, innerWidth / 5.5))); TH = Math.round(TW * 1.25); GAP = 14;
    COLS = Math.ceil(innerWidth / (TW + GAP)) + 2; ROWS = Math.ceil(innerHeight / (TH + GAP)) + 2;
    wall.innerHTML = ''; tiles = [];
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const it = ITEMS[(r * 7 + c * 3) % ITEMS.length];
      const f = document.createElement('figure'); f.className = 'tile'; f.dataset.g = it.group;
      f.style.width = TW + 'px'; f.style.height = TH + 'px';
      f.innerHTML = `<img alt="${it.title}" src="${IMG(it.img, true)}" draggable="false" loading="lazy" decoding="async"><figcaption class="mono">${it.title}</figcaption>`;
      wall.appendChild(f); tiles.push({ el: f, c, r });
    }
    applyFilter();
  }
  const off = { x: 0, y: 0 }, vel = { x: 0, y: 0 }; let drag = null;
  function layout() {
    const SW = TW + GAP, SH = TH + GAP, WW = COLS * SW, WH = ROWS * SH;
    tiles.forEach(t => {
      const stagger = (t.c % 2) * SH * .5;
      const x = gsap.utils.wrap(-SW, WW - SW, t.c * SW + off.x);
      const y = gsap.utils.wrap(-SH, WH - SH, t.r * SH + off.y + stagger);
      t.el.style.transform = `translate(${x}px, ${y}px)`;
    });
  }
  gsap.ticker.add(() => {
    if (!drag) { off.x += vel.x; off.y += vel.y; vel.x *= .93; vel.y *= .93; }
    // idle drift so the wall breathes
    if (!drag && Math.abs(vel.x) < .05) off.x -= .25;
    layout();
  });
  vp.addEventListener('dragstart', e => e.preventDefault());
  vp.addEventListener('pointerdown', e => { e.preventDefault(); getSelection()?.removeAllRanges(); drag = { x: e.clientX, y: e.clientY }; vp.setPointerCapture(e.pointerId); vel.x = vel.y = 0; });
  vp.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    off.x += dx; off.y += dy; vel.x = dx; vel.y = dy; drag = { x: e.clientX, y: e.clientY };
  });
  ['pointerup', 'pointercancel'].forEach(ev => vp.addEventListener(ev, () => (drag = null)));
  function applyFilter() {
    const g = $('.archive__filters .is-on').dataset.g;
    tiles.forEach(t => t.el.classList.toggle('is-out', g !== 'ALL' && t.el.dataset.g !== g));
  }
  filters.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', filters).forEach(x => x.classList.toggle('is-on', x === b)); applyFilter();
  });
  buildWall();
  let rz, lastW = innerWidth;
  addEventListener('resize', () => {
    // phones fire resize when the address bar hides; only rebuild for a real width change
    if (innerWidth === lastW) return; lastW = innerWidth;
    clearTimeout(rz); rz = setTimeout(() => { buildWall(); ScrollTrigger.refresh(); }, 200);
  });
  // on touch there is no hover — light the tile nearest the centre
  if (!fine) gsap.ticker.add(() => {
    let best, bd = 1e9; const cx = innerWidth / 2, cy = innerHeight / 2;
    tiles.forEach(t => { const r = t.el.getBoundingClientRect(); const d = Math.hypot(r.x + r.width / 2 - cx, r.y + r.height / 2 - cy); if (d < bd) { bd = d; best = t.el; } t.el.classList.remove('is-lit'); });
    best && best.classList.add('is-lit');
  });

  /* =========================================================
     CLIENTS, ABOUT, CONTACT
     ========================================================= */
  $('.clients__list').innerHTML = CLIENTS.map(c => `<li>${c}</li>`).join('');
  gsap.from('.clients__list li', {
    opacity: 0, y: 24, duration: 1, ease: 'expo.out', stagger: { each: .025, grid: 'auto', from: 'start' },
    scrollTrigger: { trigger: '.clients__list', start: 'top 80%' },
  });

  gsap.fromTo('.about__img img', { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.about', scrub: true } });
  gsap.from('.about__img', { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: '.about', start: 'top 70%' } });
  gsap.from('.about__copy > *', { y: 30, opacity: 0, stagger: .08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.about__copy', start: 'top 80%' } });
  gsap.from('.contact__cta .line > span', { yPercent: 110, stagger: .12, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.contact__cta', start: 'top 85%' } });

  // created last so their positions account for the pinned work section
  const label = $('[data-section-label]');
  $$('[data-label]').forEach(s => ScrollTrigger.create({
    trigger: s, start: 'top 50%', end: 'bottom 50%',
    onToggle: self => self.isActive && (label.textContent = s.dataset.label),
  }));

})();

/* Section changes: each section rises over the last one (handoff, js/guards.js). */
handoff(['.hero', '.statement', '.work', '.index', '.archive', '.clients', '.about', '.contact'].map(s => document.querySelector(s)));

