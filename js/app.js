(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const Q = new URLSearchParams(location.search);                     // ?still: без движения, ?d=2027-02-01: посмотреть сайт в другой день
  const calm = Q.has('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (calm) document.documentElement.classList.add('still');
  const tall = () => innerWidth <= 820 || innerWidth <= innerHeight;
  const DAY = 864e5, MON = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const many = (n, a, b, c) => { const t = n % 100, u = n % 10; return t > 10 && t < 20 ? c : u === 1 ? a : u > 1 && u < 5 ? b : c; };
  if (!M1.demo) $$('.demo-only').forEach(e => e.remove());

  /* время в Каспийске, сезон */
  const now = () => Q.get('d') ? new Date(Q.get('d') + 'T09:00') : new Date(Date.now() + (new Date().getTimezoneOffset() + 180) * 6e4);
  const today = now(); today.setHours(0, 0, 0, 0);
  const md = (today.getMonth() + 1) * 100 + today.getDate(), winter = md >= 1120 || md <= 114, before = md >= 1120;
  document.documentElement.classList.toggle('winter', winter);
  const openNow = () => { const h = now().getHours(), on = h >= M1.open && h < M1.close, e = $('#openNow'); e.classList.toggle('off', !on); e.textContent = on ? `Открыто до ${M1.close}:00` : `Откроемся в ${M1.open}:00`; };
  openNow(); setInterval(openNow, 6e4);

  /* Яндекс Метрика: включается, когда в config.js вписан номер */
  if (M1.metrika) { window.ym = window.ym || function () { (ym.a = ym.a || []).push(arguments); }; ym.l = +new Date(); document.head.append(el('script', { async: true, src: 'https://mc.yandex.ru/metrika/tag.js' })); ym(M1.metrika, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true }); }
  const goal = n => { if (M1.metrika && window.ym) ym(M1.metrika, 'reachGoal', n); };
  document.addEventListener('click', e => { const g = e.target.closest('[data-goal]'); if (g) goal(g.dataset.goal); });

  /* работает только то, что сейчас на экране */
  const watch = (node, on, off, m = '0px') => new IntersectionObserver(es => { const v = es[es.length - 1].isIntersecting; v ? on() : off(); }, { rootMargin: m }).observe(node);

  /* снег */
  function snow(cv, n) {
    const c = cv.getContext('2d'); let w = 0, h = 0, fl = [], on = false, last = 0;
    const size = () => { const d = Math.min(devicePixelRatio || 1, 1.5), W = cv.clientWidth, H = cv.clientHeight; if (!W || (W === w && H === h)) return; w = W; h = H; cv.width = w * d; cv.height = h * d; c.setTransform(d, 0, 0, d, 0, 0);
      fl = Array.from({ length: Math.round(n * clamp(w * h / 9e5, .45, 1.3)) }, () => ({ x: Math.random() * w, y: Math.random() * h, z: .2 + Math.random() ** 2 * .8, p: Math.random() * 6.3 })); };
    const draw = t => { if (!on) return; const dt = Math.min(50, t - last || 16) / 1000; last = t; c.clearRect(0, 0, w, h); c.fillStyle = '#fff';
      for (const f of fl) { f.y += (24 + f.z * 84) * dt; f.x += Math.sin(t / 1900 + f.p) * 13 * dt; if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        c.globalAlpha = .14 + f.z * .42; c.beginPath(); c.arc(f.x, f.y, .7 + f.z * 2.1, 0, 6.3); c.fill(); }
      if (!calm) requestAnimationFrame(draw); };
    if (!winter) { cv.remove(); return; }
    watch(cv, () => { if (on) return; size(); on = true; requestAnimationFrame(t => { last = t; draw(t); }); }, () => { on = false; });
    addEventListener('resize', size);
  }

  /* снежинка из деталей: собирается, расступается под пальцем, разбирается */
  const IMG = {}; let ready;
  const load = () => ready ||= Promise.all(M1.parts.map(k => new Promise(r => { const i = new Image(); i.onload = () => { IMG[k] = i; r(); }; i.onerror = r; i.src = `img/p-${k}.webp`; })));
  function flake(cv, place, { lamps = true, pull = () => 0, margin = '0px' } = {}) {
    const cx = cv.getContext('2d'), parts = []; let spr = {}, U = 1, CX = 0, CY = 0, on = false, t0 = 0, ex = 0, exTo = 0, exT = 0, mx = -1e4, my = -1e4, W = 0, H = 0;
    const add = (k, r, a, rot, size, o) => { if (k !== 'lamp' || (lamps && winter)) parts.push({ k, r, a, rot, size, o, x: 0, y: 0, vx: 0, vy: 0, s: Math.random() * 2 - 1 }); };
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; (winter ? M1.flake : M1.wheel)(add, a, a + Math.PI / 6); }
    add('disc', 0, 0, 0, .46, 0); add('bearing', 0, 0, 0, .13, 0);
    const bulb = d => { const R = U * .05, G = R * 5, z = Math.ceil(G * 2 * d), mk = () => { const c = el('canvas', { width: z, height: z }), q = c.getContext('2d'); q.scale(d, d); q.translate(G, G); return [c, q]; };
      const [c, q] = mk(), [c2, q2] = mk(), g = q.createRadialGradient(0, 0, 0, 0, 0, G); g.addColorStop(0, 'rgba(255,186,96,.75)'); g.addColorStop(.3, 'rgba(255,170,74,.26)'); g.addColorStop(1, 'rgba(255,160,60,0)'); q.fillStyle = g; q.fillRect(-G, -G, G * 2, G * 2);
      const b = q2.createRadialGradient(0, -R * .1, 0, 0, 0, R * 1.25); b.addColorStop(0, '#fff8e6'); b.addColorStop(.55, '#ffdc98'); b.addColorStop(1, '#f39a31'); q2.fillStyle = b; q2.beginPath(); q2.ellipse(0, -R * .2, R * .86, R * 1.12, 0, 0, 6.3); q2.fill(); return { c: c2, glow: c, w: G * 2, h: G * 2 }; };
    function size() {
      const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W || !IMG.disc) return;
      cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); [CX, CY, U] = place(W, H); spr = {};
      for (const p of parts) { const key = p.k + p.size; if (spr[key]) continue; if (p.k === 'lamp') { spr[key] = bulb(d); continue; } const im = IMG[p.k]; if (!im) continue; const h = p.size * U, w = h * im.width / im.height; let src = im, sw = im.width, sh = im.height; const tw = Math.max(1, Math.round(w * d)), th = Math.max(1, Math.round(h * d));
        while (sw > tw * 2) { const c = el('canvas', { width: Math.ceil(sw / 2), height: Math.ceil(sh / 2) }); c.getContext('2d').drawImage(src, 0, 0, c.width, c.height); src = c; sw = c.width; sh = c.height; }
        const c = el('canvas', { width: tw, height: th }), q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(src, 0, 0, tw, th); spr[key] = { c, w, h }; }
      if (calm) requestAnimationFrame(frame);
    }
    const ease = k => 1 - (1 - k) ** 4;
    function frame(t) {
      if (!on) return; const T = (t - t0) / 1000; cx.clearRect(0, 0, W, H); ex += (Math.max(exTo, calm ? 0 : pull()) - ex) * .09;
      const swing = calm ? 0 : Math.sin(T * .42) * .026, R = U * .3;
      for (const p of parts) {
        const s = spr[p.k + p.size]; if (!s) continue;
        const k = calm ? 1 : ease(clamp((T - .1 - (p.o * .16)) / 1.25)), far = (1 - k) * 2.4, e = ex * (.35 + p.r * .75), a = p.a + swing + (1 - k) * .9 * (p.o % 2 ? 1 : -1);
        const r = (p.r * (1 + e) + far) * U, hx = CX + Math.sin(a) * r, hy = CY - Math.cos(a) * r; let fx = 0, fy = 0;
        const dx = hx + p.x - mx, dy = hy + p.y - my, d = Math.hypot(dx, dy); if (d < R && d > .1 && p.r) { const f = (1 - d / R) * 2.6; fx = dx / d * f; fy = dy / d * f; }
        p.vx = (p.vx + fx - p.x * .045) * .86; p.vy = (p.vy + fy - p.y * .045) * .86; p.x += p.vx; p.y += p.vy;
        cx.save(); cx.globalAlpha = clamp(k * 1.6); cx.translate(hx + p.x, hy + p.y); cx.rotate(p.rot + swing + (1 - k) * 3 * p.s + ex * p.s * 1.1 + p.x * .004); cx.drawImage(s.c, -s.w / 2, -s.h / 2, s.w, s.h);
        if (s.glow) { cx.globalAlpha *= calm ? 1 : .72 + .28 * Math.sin(T * 2.1 + p.a * 3); cx.drawImage(s.glow, -s.w / 2, -s.h / 2, s.w, s.h); } cx.restore();
      }
      if (!calm) requestAnimationFrame(frame);
    }
    const at = e => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    cv.addEventListener('pointermove', at); cv.addEventListener('pointerleave', () => { mx = my = -1e4; });
    cv.addEventListener('click', () => { clearTimeout(exT); exTo = 1; exT = setTimeout(() => { exTo = 0; mx = my = -1e4; }, 1500); });
    watch(cv, async () => { if (on) return; on = true; await load(); if (!on) return; if (!W) size(); if (!t0) t0 = performance.now(); requestAnimationFrame(frame); }, () => { on = false; }, margin);
    let ow = innerWidth; addEventListener('resize', () => { if (tall() && innerWidth === ow) return; ow = innerWidth; size(); });
  }

  /* 1. первый экран */
  const hero = $('#top');
  const layHero = (W, H) => {
    if (!tall()) return [W / 2, H * .44, Math.min(H * .375, W * .22)];
    const o = hero.getBoundingClientRect().top, a = $('h1', hero).getBoundingClientRect().bottom - o + 12, b = $('.say', hero).getBoundingClientRect().top - o - 14;
    return [W / 2, (a + b) / 2, Math.min(W * .48, (b - a) / 2)];
  };

  /* 2. рентген: машина встаёт так, чтобы больной узел был виден целиком */
  const v2 = $('#check'), cam = $('.cam', v2), mult = $('.mult', v2), ray = $('.ray', v2), diag = $('.diag', v2), btn = {}; let sel = null, idleT = 0, idleN = 0;
  const focus = s => { const z = s.zones.flatMap(i => M1_ZONES[i]); return z.reduce((a, q) => a + q[1], 0) / z.length / 100; };
  function look() {
    const ch = cam.offsetWidth * 16 / 9, H = v2.clientHeight; let z = sel ? 1.1 : 1, ty;
    if (tall()) {
      const base = v2.getBoundingClientRect().top, a = $(sel ? 'h2' : '.ask', v2).getBoundingClientRect().bottom - base, b = $(sel ? '.dl' : '.side.l', v2).getBoundingClientRect().top - base;
      const q = sel ? sel.zones.flatMap(i => M1_ZONES[i]) : [[50, 67, 0, 46]], y0 = Math.min(...q.map(e => e[1] - e[3] / 2)) / 100, y1 = Math.max(...q.map(e => e[1] + e[3] / 2)) / 100;
      z = clamp((b - a - 48) / ((y1 - y0) * ch), .58, 1); ty = Math.min(a, (a + b) / 2 - (y0 + y1) / 2 * ch * z);
      v2.style.setProperty('--a', a.toFixed(0) + 'px'); v2.style.setProperty('--b', (H - b).toFixed(0) + 'px');
    } else ty = Math.min(H * .2, H * .56 - (sel ? clamp(focus(sel), .36, .72) : .6) * ch * z);
    cam.style.transform = `translateY(${ty.toFixed(1)}px) scale(${z.toFixed(3)})`;
  }
  function light(ids) {
    mult.replaceChildren(); $$('.spark', ray).forEach(e => e.remove()); mult.classList.toggle('hot', !!ids);
    (ids || []).flatMap(z => M1_ZONES[z]).forEach(([x, y, w, h]) => { const st = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`; mult.append(el('i', { style: st })); ray.append(el('span', { className: 'spark', style: st })); });
  }
  function idle() { if (sel) return; clearInterval(idleT); const go = () => { const s = M1.symptoms[idleN++ % 8]; Object.values(btn).forEach(b => b.classList.remove('hint')); btn[s.id].classList.add('hint'); light(s.zones); }; go(); if (!calm) idleT = setInterval(go, 2000); }
  function stopIdle() { clearInterval(idleT); Object.values(btn).forEach(b => b.classList.remove('hint')); }
  function back() { sel = null; diag.hidden = true; v2.classList.remove('open'); $('h2', v2).textContent = 'Что с\u00a0машиной?'; light(null); look(); idle(); }
  function pick(s) {
    stopIdle(); sel = s; light(s.zones); v2.classList.add('open'); $('h2', v2).textContent = s.name;
    diag.dataset.go = s.go; diag.hidden = false;
    const call = s.go === 'stop' ? el('a', { className: 'btn', href: 'tel:+' + M1.whatsapp, textContent: 'Позвонить' }) : el('button', { className: 'btn', type: 'button', textContent: 'Записаться', onclick: () => book({ what: s.name }) });
    if (s.go === 'stop') call.dataset.goal = 'call';
    diag.replaceChildren(el('div', { className: 'dl' }, el('strong', { textContent: s.say }), el('p', { textContent: s.tip })),
      el('div', { className: 'dr' }, el('p', { textContent: 'Чаще всего это' }), el('ul', {}, ...s.why.map(w => el('li', { textContent: w }))),
        el('div', { className: 'btns' }, call, el('button', { className: 'btn btn-line', type: 'button', textContent: 'Назад', onclick: back }))));
    look();
  }
  M1.symptoms.forEach((s, i) => { btn[s.id] = el('button', { className: 'sy', type: 'button', textContent: s.name, onclick: () => pick(s) }); $(i % 2 ? '.side.r' : '.side.l', v2).append(btn[s.id]); });
  function lamps() {
    const L = $('.lamps', v2), w = L.clientWidth, h = L.clientHeight, n = tall() ? 9 : 17; if (!winter) { L.remove(); return; } if (!w) return; L.replaceChildren();
    const y = x => 4 + (h - 22) * 4 * x * (1 - x) * .8, pts = Array.from({ length: 41 }, (_, i) => `${(i / 40 * w).toFixed(1)} ${y(i / 40).toFixed(1)}`);
    L.innerHTML = `<svg aria-hidden="true"><path d="M${pts.join('L')}" fill="none" stroke="#33383d" stroke-width="2"/></svg>`;
    for (let i = 0; i < n; i++) { const x = (i + .5) / n, e = el('i'); e.style.cssText = `left:${x * 100}%;top:${y(x)}px;--i:${i * 5 % 7}`; L.append(e); }
  }
  let seen2 = false;
  new IntersectionObserver((es, o) => { if (!es[es.length - 1].isIntersecting) return; o.disconnect(); seen2 = true; v2.classList.add('seen'); look(); setTimeout(idle, calm ? 0 : 1900); }, { threshold: .35 }).observe(v2);
  watch(v2, () => { if (seen2 && !sel && !calm) idle(); }, stopIdle);

  /* 3. услуги */
  M1.services.forEach(s => $('#axis').append(el('button', { className: 'sv', type: 'button', onclick: () => book({ price: s }) }, el('span', { className: 'sv-i' }, el('img', { src: `img/${s.img}.webp`, alt: '', loading: 'lazy', decoding: 'async' })), el('b', { textContent: s.name }), el('small', { textContent: s.price || 'Узнать цену' }))));

  /* 4. смета: сумма растёт только от согласия */
  let sum = 0, shown = 0, sumRaf = 0; const rub = n => n.toLocaleString('ru-RU').replace(/\s/g, '\u00a0') + '\u00a0₽';
  function total() {
    const rows = $$('.find'), yes = rows.filter(r => r.dataset.a === 'yes'), left = rows.filter(r => !r.dataset.a).length; sum = yes.reduce((a, r) => a + +r.dataset.p, 0);
    $('#sumT').textContent = !yes.length ? 'Без вашего согласия' : left ? 'Вы согласились на' : 'К оплате, и ни рублём больше';
    cancelAnimationFrame(sumRaf); const from = shown, t0 = performance.now(); const step = t => { const k = calm ? 1 : clamp((t - t0) / 450); shown = Math.round(from + (sum - from) * (1 - (1 - k) ** 3)); $('#sumV').textContent = rub(shown); if (k < 1) sumRaf = requestAnimationFrame(step); }; step(t0);
  }
  M1.estimate.forEach(f => {
    const row = el('article', { className: 'find' }), set = a => { row.dataset.a = row.dataset.a === a ? '' : a; yes.setAttribute('aria-pressed', row.dataset.a === 'yes'); no.setAttribute('aria-pressed', row.dataset.a === 'no'); total(); };
    const yes = el('button', { type: 'button', className: 'yes', textContent: 'Делаем', onclick: () => set('yes') }), no = el('button', { type: 'button', className: 'no', textContent: 'Не надо', onclick: () => set('no') });
    yes.setAttribute('aria-pressed', false); no.setAttribute('aria-pressed', false); row.dataset.p = f.price;
    row.append(el('img', { src: `img/${f.img}.webp`, alt: '', loading: 'lazy', decoding: 'async' }), el('div', { className: 'find-t' }, el('h3', { textContent: f.name }), el('p', { textContent: f.note }), el('b', { textContent: rub(f.price) })), el('div', { className: 'find-b' }, yes, no)); $('#finds').append(row);
  });
  total();

  /* 5–6. работы и отзывы */
  M1.works.forEach(w => $('#wall').append(el('figure', {}, el('img', { src: `img/${w.img}.webp`, alt: w.text, loading: 'lazy', decoding: 'async' }), el('figcaption', { textContent: w.text }))));
  M1.reviews.forEach(r => $('#quotes').append(el('figure', {}, el('h3', { textContent: r.big }), el('blockquote', { textContent: `«${r.text}»` }), el('figcaption', { textContent: `${r.who}, ${r.when}` }))));

  /* 7. двенадцать дней вокруг снежинки. 31 декабря всегда наверху, как двенадцать на часах */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const dates = Array.from({ length: 12 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i)), ny = new Date(today.getFullYear(), 11, 31), leftD = Math.round((ny - today) / DAY);
  const free = (d, s) => +d !== +today || parseInt(s) > now().getHours(), works = d => !M1.closed.includes(iso(d)) && M1.slots.some(s => free(d, s));
  $('#whenH').textContent = before ? 'Соберём к\u00a0Новому году' : 'Соберём, когда удобно';
  $('#whenP').textContent = before && leftD ? `До праздника ${leftD} ${many(leftD, 'день', 'дня', 'дней')}. Нажмите на\u00a0свой` : 'Одна лампочка, один день. Нажмите на\u00a0свой';
  dates.forEach((d, i) => {
    const a = (before ? Math.round((d - ny) / DAY) : i) * Math.PI / 6, b = el('button', { type: 'button', className: 'day', disabled: !works(d), onclick: () => book({ day: d }) }, el('b', { textContent: d.getDate() }), el('small', { textContent: WD[d.getDay()] }));
    b.setAttribute('aria-label', `Записаться на ${d.getDate()} ${MON[d.getMonth()]}`); b.style.cssText = `left:${50 + Math.sin(a) * 43}%;top:${50 - Math.cos(a) * 43}%;--i:${i % 5}`; if (before && +d === +ny) b.classList.add('ny'); if (before && d > ny) b.classList.add('after'); $('#ring').append(b);
  });

  /* запись: день, время, машина. Уходит в WhatsApp */
  const dlg = $('#book'), form = $('#bookForm'), doneBox = $('#bookDone'), err = $('#bErr'); let day, slot, price = null;
  function chips() {
    $('#bDays').replaceChildren(...dates.map(d => { const b = el('button', { type: 'button', disabled: !works(d), onclick: () => { day = d; if (!free(d, slot)) slot = M1.slots.find(s => free(d, s)); chips(); } }, String(d.getDate()), el('small', { textContent: WD[d.getDay()] })); b.setAttribute('aria-pressed', +d === +day); return b; }));
    $('#bSlots').replaceChildren(...M1.slots.map(s => { const b = el('button', { type: 'button', textContent: s, disabled: !free(day, s), onclick: () => { slot = s; chips(); } }); b.setAttribute('aria-pressed', s === slot); return b; }));
  }
  function book(o = {}) {
    price = o.price || null; if (o.day) day = o.day; day ||= dates.find(works); slot = slot && free(day, slot) ? slot : M1.slots.find(s => free(day, s));
    $('#bookH').textContent = price ? price.name : 'Запись в\u00a0М1 Авто'; $('#bWhen').hidden = !!price; $('#bLab').textContent = price ? 'Марка, модель и\u00a0год' : 'Машина и\u00a0что случилось'; form.car.placeholder = price ? 'Audi A6, 2014' : o.what ? 'Audi A6' : 'Audi A6, стучит спереди'; $('#bGo').textContent = price ? 'Узнать цену' : 'Записаться';
    form.dataset.what = o.what || ''; $('#bLab').textContent += o.what ? `: ${o.what.toLowerCase()}` : ''; if (o.what) $('#bLab').textContent = `${o.what}. Какая машина?`;
    err.textContent = ''; form.hidden = false; doneBox.hidden = true; chips(); dlg.showModal(); const p = $('#bDays [aria-pressed=true]'); if (p) p.parentNode.scrollLeft = p.offsetLeft - p.parentNode.clientWidth / 2 + p.offsetWidth / 2;
  }
  document.addEventListener('click', e => { if (e.target.closest('[data-book]')) book(); });
  $('.x', dlg).onclick = () => dlg.close(); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  form.addEventListener('submit', e => {
    e.preventDefault(); const car = form.car.value.trim().replace(/[.\s]+$/, ''); if (car.length < 2) { err.textContent = 'Напишите, какая машина'; form.car.focus(); return; }
    const what = form.dataset.what, text = price ? `Здравствуйте! Сколько стоит ${price.ask}? Машина: ${car}.` : `Здравствуйте! Хочу записаться на ${day.getDate()} ${MON[day.getMonth()]}, ${slot}. ${car}${what ? `, ${what.toLowerCase()}` : ''}.`;
    goal(price ? 'price' : 'book');
    if (!M1.demo) { window.open(`https://wa.me/${M1.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); }
    doneBox.replaceChildren(el('h2', { textContent: price ? 'Вопрос готов' : `${day.getDate()} ${MON[day.getMonth()]}, ${slot}` }), el('p', { textContent: M1.demo ? 'Такое сообщение получит мастер в\u00a0WhatsApp' : 'Отправьте это сообщение в\u00a0WhatsApp, и\u00a0мы подтвердим' }), el('p', { className: 'bubble', textContent: text }),
      ...(M1.demo ? [el('p', { className: 'fine', textContent: 'Это пример сайта, сейчас ничего не отправлено' })] : []), el('button', { className: 'btn', type: 'button', textContent: 'Хорошо', onclick: () => dlg.close() })); form.hidden = true; doneBox.hidden = false;
  });

  /* шапка и нижняя панель */
  const onScroll = () => { const y = scrollY, h = innerHeight; document.body.classList.toggle('moved', y > 24); document.body.classList.toggle('off-top', y > h * .55); };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  document.fonts.ready.then(() => {
    lamps(); look(); let ow = innerWidth; addEventListener('resize', () => { if (tall() && innerWidth === ow) return; ow = innerWidth; lamps(); look(); });
    flake($('#flake'), layHero, { pull: () => clamp((scrollY - innerHeight * .06) / (innerHeight * .6)) * 1.5 });
    flake($('#flake2'), (W, H) => [W / 2, H / 2, W * .335], { lamps: false, margin: '-30% 0px' });
    snow($('#snow1'), 90); snow($('#snow2'), 70);
  });
})();
