// @ts-nocheck
/* Interações da página (lupa, carrossel, abas, animações e formulário).
   Código original da landing page, executado no navegador depois que a página carrega. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { linkWhatsapp } from './site';

export function iniciarInteracoes() {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Textura de pele ampliada (gerada por código) ---------- */
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
  function gerarPele(modo, W, H) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); const r = rng(7); const wood = modo === 'wood';
    g.fillStyle = wood ? '#24123F' : '#E8B4A4'; g.fillRect(0, 0, W, H);
    const manchas = wood ? ['#341B5C', '#1C0E33', '#43267A', '#2C1650', '#3A2066'] : ['#F2CABC', '#DDA090', '#EDC0B0', '#D4968A', '#F6D6CA'];
    for (let i = 0; i < 300; i++) { const x = r() * W, y = r() * H, R = 40 + r() * 170; const gr = g.createRadialGradient(x, y, 0, x, y, R); gr.addColorStop(0, manchas[i % 5] + '66'); gr.addColorStop(1, manchas[i % 5] + '00'); g.fillStyle = gr; g.fillRect(x - R, y - R, R * 2, R * 2) }
    const P = 34, cols = Math.ceil(W / P) + 2, rows = Math.ceil(H / P) + 2, pts = [];
    for (let j = 0; j < rows; j++)for (let i = 0; i < cols; i++)pts.push([i * P + (r() - .5) * P * .8, j * P + (r() - .5) * P * .8]);
    const at = (i, j) => pts[j * cols + i]; g.lineCap = 'round';
    for (const pass of [0, 1]) {
      g.strokeStyle = pass ? (wood ? 'rgba(170,150,255,.10)' : 'rgba(255,238,228,.45)') : (wood ? 'rgba(140,110,255,.32)' : 'rgba(150,80,70,.30)'); g.lineWidth = pass ? 1 : 1.8; g.beginPath();
      for (let j = 0; j < rows - 1; j++)for (let i = 0; i < cols - 1; i++) {
        const [x, y] = at(i, j), o = pass ? 1.4 : 0, a = at(i + 1, j), b = at(i, j + 1), d = (i + j) % 2 ? at(i + 1, j + 1) : null;
        g.moveTo(x + o, y + o); g.lineTo(a[0] + o, a[1] + o); g.moveTo(x + o, y + o); g.lineTo(b[0] + o, b[1] + o); if (d) { g.moveTo(x + o, y + o); g.lineTo(d[0] + o, d[1] + o) }
      }
      g.stroke()
    }
    for (let i = 0; i < 50; i++) {
      const x = r() * W, y = r() * H, R = 8 + r() * 22, n = 5 + (r() * 3 | 0); g.beginPath();
      for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, rr = R * (.6 + r() * .5); k ? g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .7) : g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .7) }
      g.closePath(); g.fillStyle = wood ? 'rgba(190,180,255,.28)' : 'rgba(255,250,244,.62)'; g.fill()
    }
    const F = 86;
    for (let y = -20; y < H + 20; y += F)for (let x = -20; x < W + 20; x += F) {
      const fx = x + (r() - .5) * F * .7, fy = y + (r() - .5) * F * .7;
      const fung = wood && r() < .24; const poro = g.createRadialGradient(fx, fy, 0, fx, fy, 9); poro.addColorStop(0, wood ? 'rgba(10,0,25,.9)' : 'rgba(110,50,45,.85)'); poro.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = poro; g.beginPath(); g.arc(fx, fy, 9, 0, 7); g.fill();
      const n = 1 + (r() * 3 | 0);
      for (let h = 0; h < n; h++) {
        const ang = -1.05 + (r() - .5) * .55, len = 55 + r() * 120, w = 2.6 + r() * 2.6, curv = (r() - .5) * 40;
        const ex = fx + Math.cos(ang) * len, ey = fy + Math.sin(ang) * len, cx = fx + Math.cos(ang) * len * .5 + curv, cy = fy + Math.sin(ang) * len * .5 - curv * .3;
        const tr = (col, lw, ox, oy) => { g.strokeStyle = col; g.lineWidth = lw; g.beginPath(); g.moveTo(fx + ox, fy + oy); g.quadraticCurveTo(cx + ox, cy + oy, ex + ox, ey + oy); g.stroke() };
        if (fung) { g.save(); g.shadowColor = '#7CFF4A'; g.shadowBlur = 14; tr('rgba(160,255,110,.95)', w, 0, 0); g.restore(); tr('rgba(225,255,200,.9)', 1, 0, 0) }
        else if (wood) { tr('rgba(0,0,0,.3)', w + 2, 2, 3); tr('rgba(175,155,255,.75)', w, 0, 0); tr('rgba(230,220,255,.6)', 1, -.8, -.8) }
        else { const tons = ['#E7AE5E', '#DB9A44', '#F0C681', '#C9863A']; tr('rgba(90,40,20,.32)', w + 2, 2, 3); tr(tons[(r() * 4) | 0], w, 0, 0); tr('rgba(255,244,214,.75)', 1, -.9, -.9) }
      }
    }
    return c;
  }

  /* ---------- animação de entrada ----------
     O estado inicial (letras abaixo, hero-base e foto invisíveis) já vem do CSS desde o primeiro quadro,
     via classe .js. Se o fallback de 4s do layout já removeu .js, a página está visível e não há entrada. */
  const temGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  const mover = temGsap && !reduz;
  const entrada = mover && document.documentElement.classList.contains('js');
  if (mover) document.documentElement.classList.add('anim');

  /* ---------- lupa sobre o cão ---------- */
  (function () {
    const box = document.getElementById('heroCao'), lens = document.getElementById('lens'), cv = document.getElementById('lensCanvas'), ctx = cv.getContext('2d'), cao = document.getElementById('cao');
    const TW = 1400, TH = 2100, M = 260, AMOSTRA = 340, ZOOM = 4; let modo = 'video'; const fundo = { video: '#F6EDF2', wood: '#1A0E30' };
    /* a textura é pesada: gerada só quando a lupa liga (depois da entrada), para não travar a animação inicial */
    const tex = {}; const textura = m => tex[m] || (tex[m] = gerarPele(m, TW + 2 * M, TH + 2 * M));
    let pos = { x: .5, y: .6 }, usuario = false, raf, ligada = false, mascara = null;
    function tamanho() { const d = Math.min(2, devicePixelRatio || 1); cv.width = lens.offsetWidth * d; cv.height = lens.offsetWidth * d }
    function desenhar() {
      const r = box.getBoundingClientRect(); lens.style.left = pos.x * r.width + 'px'; lens.style.top = pos.y * r.height + 'px';
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(textura(modo), M + pos.x * TW - AMOSTRA / 2, M + pos.y * TH - AMOSTRA / 2, AMOSTRA, AMOSTRA, 0, 0, cv.width, cv.height);
      if (mascara) {
        /* recorta a pele no formato do cão (a foto usa object-fit: contain) */
        const nw = mascara.naturalWidth, nh = mascara.naturalHeight;
        const ir = cao.getBoundingClientRect(), esc = Math.min(ir.width / nw, ir.height / nh), dw = nw * esc, dh = nh * esc;
        const ox = ir.left + (ir.width - dw) / 2, oy = ir.top + (ir.height - dh), k = 1 / esc, L = lens.offsetWidth / ZOOM;
        const px = r.left + pos.x * r.width, py = r.top + pos.y * r.height;
        ctx.globalCompositeOperation = 'destination-in';
        ctx.drawImage(mascara, (px - L / 2 - ox) * k, (py - L / 2 - oy) * k, L * k, L * k, 0, 0, cv.width, cv.height);
        ctx.globalCompositeOperation = 'destination-over'; ctx.fillStyle = fundo[modo]; ctx.fillRect(0, 0, cv.width, cv.height);
        ctx.globalCompositeOperation = 'source-over';
      }
    }
    function mexer(e) {
      const r = box.getBoundingClientRect(), p = e.touches ? e.touches[0] : e; usuario = true; cancelAnimationFrame(raf);
      pos.x = Math.max(.1, Math.min(.9, (p.clientX - r.left) / r.width)); pos.y = Math.max(.3, Math.min(.8, (p.clientY - r.top) / r.height)); desenhar()
    }
    box.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') mexer(e) });
    box.addEventListener('touchstart', mexer, { passive: true });
    box.addEventListener('pointerleave', e => { if (e.pointerType !== 'mouse' || reduz || !ligada) return; usuario = false; cancelAnimationFrame(raf); raf = requestAnimationFrame(passeio) });
    box.addEventListener('touchmove', e => { mexer(e); e.preventDefault() }, { passive: false });
    const t0 = performance.now();
    function passeio(t) { if (usuario) return; const s = (t - t0) / 1000; pos.x = .52 + .1 * Math.sin(s * .5); pos.y = .62 + .1 * Math.sin(s * .9 + 1); desenhar(); raf = requestAnimationFrame(passeio) }
    window.ligarLupa = () => {
      if (ligada) return; ligada = true; tamanho(); desenhar();
      if (mover) gsap.to(lens, { scale: 1, duration: .8, ease: 'back.out(1.6)' }); else lens.style.transform = 'translate(-50%,-50%) scale(1)';
      if (!reduz) raf = requestAnimationFrame(passeio)
    };
    const modos = document.getElementById('modos'), texto = document.getElementById('exameTexto'), hero = document.querySelector('.hero');
    const msgs = {
      video: 'Pequenas lesões na pele vistas com aumento de 400x',
      wood: 'Luz especial que detecta fungos e descamação da pele'
    };
    modos.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; modo = b.dataset.modo;
      modos.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      const w = modo === 'wood'; modos.classList.toggle('wood', w); box.classList.toggle('wood', w); hero.classList.toggle('wood', w);
      texto.innerHTML = msgs[modo]; if (!ligada) window.ligarLupa(); desenhar()
    });
    /* Máscara do cão: cópia da foto sem srcset. Com srcset, o naturalWidth do <img> é o tamanho de exibição
       (corrigido pela densidade), não os pixels reais, e o recorte sairia na posição errada. Vem do cache. */
    function carregarMascara() {
      const src = cao.currentSrc || cao.src; if (!src || (mascara && mascara.src === src)) return;
      const m = new Image(); m.onload = () => { mascara = m; if (ligada) desenhar() }; m.src = src;
    }
    cao.addEventListener('load', carregarMascara); if (cao.complete) carregarMascara();
    addEventListener('resize', () => { if (ligada) { tamanho(); desenhar() } });
    if (!mover) window.ligarLupa();
  })();

  /* ---------- Entrada da página e header ---------- */
  (function () {
    const h = document.getElementById('header'), barra = document.getElementById('barra'); let ultY = 0;
    const links = [...document.querySelectorAll('.nav ul a')], secs = links.map(a => document.querySelector(a.getAttribute('href')));
    /* menu mobile */
    const mBtn = document.getElementById('menuBtn');
    const menu = aberto => {
      h.classList.toggle('menu-aberto', aberto); mBtn.setAttribute('aria-expanded', aberto);
      mBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
    };
    mBtn.addEventListener('click', () => menu(!h.classList.contains('menu-aberto')));
    links.forEach(a => a.addEventListener('click', () => menu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && h.classList.contains('menu-aberto')) { menu(false); mBtn.focus() } });
    document.addEventListener('click', e => { if (!h.contains(e.target)) menu(false) });
    matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) menu(false) });
    function onScroll() {
      const y = scrollY; h.classList.toggle('rolado', y > 20); h.classList.toggle('oculto', y > ultY && y > 300 && !h.classList.contains('menu-aberto')); ultY = y; barra.classList.toggle('on', y > 500);
      let at = -1; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) at = i });
      links.forEach((a, i) => a.classList.toggle('ativo', i === at));
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  })();

  /* ---------- Botões flutuantes param acima da linha do rodapé ---------- */
  (function () {
    const wa = document.getElementById('barra'), linha = document.querySelector('.copy'), raiz = document.documentElement, FOLGA = 16;
    function ajustar() {
      const base = parseFloat(getComputedStyle(wa).bottom) || 0;
      const sobe = Math.max(0, innerHeight - base - (linha.getBoundingClientRect().top - FOLGA));
      raiz.style.setProperty('--sobe', sobe + 'px');
    }
    addEventListener('scroll', ajustar, { passive: true }); addEventListener('resize', ajustar); ajustar();
  })();

  /* ---------- Revelar no scroll + contadores ---------- */
  (function () {
    const conta = el => {
      const fim = +el.dataset.conta, suf = el.dataset.suf || ''; if (reduz) { el.textContent = fim + suf; return }
      const t0 = performance.now(), d = 1400; (function f(t) { const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(fim * e) + suf; if (p < 1) requestAnimationFrame(f) })(t0)
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; e.target.classList.add('visto');
      e.target.querySelectorAll('[data-conta]').forEach(conta); io.unobserve(e.target)
    }), { threshold: .18, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.rv,.rv-img').forEach(el => io.observe(el));
  })();

  /* ---------- Carrossel do ambiente ---------- */
  (function () {
    const car = document.getElementById('carrossel'), tri = document.getElementById('trilho'), slides = [...tri.children],
      segs = document.getElementById('segs'), num = document.getElementById('carrNum'), N = slides.length, DUR = 5000;
    let i = 0, base = 0, x0 = null, dx = 0, visivel = false;
    const pad = n => String(n).padStart(2, '0');
    slides.forEach((s, k) => {
      const b = document.createElement('button'); b.className = 'seg'; b.type = 'button'; b.setAttribute('aria-label', 'Ir para a foto ' + (k + 1)); b.innerHTML = '<i></i>';
      b.onclick = () => ir(k); segs.appendChild(b); s.addEventListener('click', () => { if (Math.abs(dx) < 6 && k !== i) ir(k) })
    });
    const bs = [...segs.children];
    bs.forEach(b => b.querySelector('i').addEventListener('animationend', () => ir(i + 1)));
    function offset(k) { const s = slides[k]; return s.offsetLeft - (car.clientWidth - s.offsetWidth) / 2 }
    function ir(k) {
      i = (k + N) % N; base = offset(i); tri.style.transform = 'translateX(' + (-base) + 'px)';
      slides.forEach((s, n) => { s.classList.toggle('ativo', n === i); s.setAttribute('aria-hidden', n !== i) });
      bs.forEach((b, n) => { b.classList.remove('atual'); b.classList.toggle('feito', n < i) });
      if (!reduz && visivel) { void bs[i].offsetWidth; bs[i].classList.add('atual') } else bs[i].classList.add('feito');
      num.textContent = pad(i + 1) + ' / ' + pad(N);
    }
    document.getElementById('galProx').onclick = () => ir(i + 1);
    document.getElementById('galAnt').onclick = () => ir(i - 1);
    car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') ir(i + 1); if (e.key === 'ArrowLeft') ir(i - 1) });
    /* pausa temporária (mouse/foco) + pausa fixa pelo botão (WCAG 2.2.2) */
    let parado = false;
    const pausa = p => segs.parentElement.classList.toggle('carrossel-pausado', parado || p);
    const bPausa = document.getElementById('carrPausa');
    bPausa.addEventListener('click', () => {
      parado = !parado; pausa(false);
      bPausa.setAttribute('aria-pressed', parado);
      bPausa.querySelector('use').setAttribute('href', parado ? '#i-play' : '#i-pausa');
    });
    car.addEventListener('mouseenter', () => pausa(true)); car.addEventListener('mouseleave', () => pausa(false));
    car.addEventListener('focusin', () => pausa(true)); car.addEventListener('focusout', () => pausa(false));
    car.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; car.classList.add('arrastando'); car.setPointerCapture(e.pointerId); pausa(true) });
    car.addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; tri.style.transform = 'translateX(' + (-base + dx) + 'px)' });
    const solta = () => {
      if (x0 === null) return; car.classList.remove('arrastando'); x0 = null; pausa(false);
      if (dx < -60) ir(i + 1); else if (dx > 60) ir(i - 1); else ir(i)
    };
    car.addEventListener('pointerup', solta); car.addEventListener('pointercancel', solta);
    new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v !== visivel) { visivel = v; ir(i) } }, { threshold: .4 }).observe(car);
    addEventListener('resize', () => ir(i)); addEventListener('load', () => ir(i));
    ir(0);
  })();

  /* ---------- Abas de serviços ---------- */
  (function () {
    const abas = document.getElementById('abas'), bts = [...abas.querySelectorAll('[role=tab]')], ind = abas.querySelector('.ind');
    function posInd(b) { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = 'translateX(' + b.offsetLeft + 'px)' }
    function ativar(b, foco) {
      bts.forEach(x => { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); p.hidden = !on; p.classList.toggle('ativo', on) });
      posInd(b); if (foco) b.focus(); b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduz ? 'auto' : 'smooth' });
    }
    bts.forEach((b, i) => {
      b.addEventListener('click', () => ativar(b)); b.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') ativar(bts[(i + 1) % bts.length], true); if (e.key === 'ArrowLeft') ativar(bts[(i - 1 + bts.length) % bts.length], true)
      })
    });
    /* setas de rolagem das abas (visíveis no mobile) */
    const ant = document.getElementById('abasAnt'), prox = document.getElementById('abasProx');
    function setas() {
      const max = abas.scrollWidth - abas.clientWidth;
      const ini = abas.scrollLeft <= 2, fim = abas.scrollLeft >= max - 2;
      ant.disabled = ini; prox.disabled = fim;
      abas.classList.toggle('mais-esq', !ini); abas.classList.toggle('mais-dir', !fim);
    }
    /* avança/volta uma aba inteira, alinhando-a à borda esquerda */
    const rolar = d => {
      const x = abas.scrollLeft, alvo = d > 0
        ? bts.find(b => b.offsetLeft - 6 > x + 2)
        : [...bts].reverse().find(b => b.offsetLeft - 6 < x - 2);
      abas.scrollTo({ left: alvo ? alvo.offsetLeft - 6 : (d > 0 ? abas.scrollWidth : 0), behavior: reduz ? 'auto' : 'smooth' });
    };
    ant.addEventListener('click', () => rolar(-1)); prox.addEventListener('click', () => rolar(1));
    abas.addEventListener('scroll', setas, { passive: true }); addEventListener('resize', setas); addEventListener('load', setas); setas();
    addEventListener('resize', () => posInd(abas.querySelector('[aria-selected=true]')));
    addEventListener('load', () => posInd(bts[0])); posInd(bts[0]);
  })();

  /* ---------- Motion graphics (GSAP) ---------- */
  (function () {
    const cit = document.getElementById('citacao');
    cit.innerHTML = cit.textContent.split(' ').map(p => '<span class="pw">' + p + '</span>').join(' ');
    if (!mover) { cit.classList.remove('citacao-pw'); return }
    gsap.registerPlugin(ScrollTrigger);

    /* entrada do hero (parte do estado inicial definido no CSS) */
    if (entrada) gsap.timeline({ defaults: { ease: 'expo.out' }, delay: .15 })
      .to('.hero-titulo .l1 .c', { y: 0, duration: 1.2, stagger: .025 })
      .to('.hero-titulo .l2 .c', { y: 0, duration: 1.2, stagger: .03 }, '-=1')
      .fromTo('.hero-visual', { opacity: 0, y: 140, scale: .9 }, { opacity: 1, y: 0, scale: 1, duration: 1.4 }, '-=1')
      .fromTo('.hero-base>*', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: .1 }, '-=1')
      .add(() => window.ligarLupa());
    else window.ligarLupa();

    document.querySelectorAll('[data-par]').forEach(el => gsap.to(el, { y: +el.dataset.par, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } }));

    /* faixa de serviços: velocidade baixa e constante */
    const tr = document.querySelector('[data-marquee]'), pai = tr.parentElement;
    while (pai.scrollWidth < innerWidth * 2.2) pai.appendChild(tr.cloneNode(true));
    const itens = [...pai.children], w = itens[0].offsetWidth;
    const mq = gsap.to(itens, { x: -w, duration: 70, ease: 'none', repeat: -1, modifiers: { x: gsap.utils.unitize(v => parseFloat(v) % w) } });

    /* fotos com paralaxe interna */
    gsap.utils.toArray('[data-par-img]').forEach(img => gsap.fromTo(img, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
    /* colagem do Sobre: cada foto em uma velocidade */
    [['.colagem .b', -22], ['.colagem .c', 18]].forEach(([sel, y]) => gsap.to(sel, { y, ease: 'none', scrollTrigger: { trigger: '.colagem', start: 'top bottom', end: 'bottom top', scrub: true } }));

    /* citação da Dra. acende palavra por palavra */
    gsap.to('#citacao .pw', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '#citacao', start: 'top 80%', end: 'bottom 50%', scrub: true } });

    /* ícones do contato aparecem com um pulo */
    gsap.from('.info .ic', { scale: 0, rotate: -60, stagger: .1, duration: .8, ease: 'back.out(2)', scrollTrigger: { trigger: '.info', start: 'top 85%' } });

    addEventListener('load', () => ScrollTrigger.refresh());
  })();

  /* ---------- Formulário para WhatsApp ---------- */
  document.getElementById('form').addEventListener('submit', e => {
    e.preventDefault(); const v = id => document.getElementById(id).value.trim(), erro = document.getElementById('fErro');
    ['fNome', 'fPet'].forEach(id => document.getElementById(id).setAttribute('aria-invalid', !v(id)));
    if (!v('fNome') || !v('fPet')) { erro.textContent = 'Preencha o seu nome e o nome do pet para continuar.'; (v('fNome') ? document.getElementById('fPet') : document.getElementById('fNome')).focus(); return }
    erro.textContent = '';
    let txt = 'Olá, Dermabichos! Meu nome é ' + v('fNome') + ', tutor(a) de ' + v('fPet') + ' (' + v('fEsp').toLowerCase() + '). Assunto: ' + v('fServ') + '.';
    if (v('fMsg')) txt += ' ' + v('fMsg');
    window.open(linkWhatsapp(txt), '_blank', 'noopener');
  });
  if (mover) ScrollTrigger.refresh();
}
