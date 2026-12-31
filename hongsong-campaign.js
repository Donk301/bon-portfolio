(() => {
  // 1. Opening 4-Act Autonomous Cinema Loop (1:1 首屏动画.mov — ZERO buttons, pure rAF continuous timeline)
  //    0.0s .. 2.8s : Act 1 — Blueprint arcs & exact Hongsong 4-petal outline + 4 oval cutouts draw smoothly
  //    2.6s .. 5.2s : Act 2 — 3D Red Lacquer Hongsong Logo inflates with spring overshoot & gentle breathing
  //    5.0s .. 9.6s : Act 3 — 12-Material 3D Hongsong Logo Matrix glides continuously upward
  //    9.3s .. 15.2s: Act 4 — Diagonal Cascade Campaign Poster Waterfall glides smoothly left -> seamless wrap!
  const act0 = document.querySelector('[data-act="0"]');
  const act1 = document.querySelector('[data-act="1"]');
  const act2 = document.querySelector('[data-act="2"]');
  const act3 = document.querySelector('[data-act="3"]');
  const bpArcs = Array.from(document.querySelectorAll('.bp-arc'));
  const bpPath = document.querySelector('.bp-logo-path');
  const bpCutouts = Array.from(document.querySelectorAll('.bp-cutout'));
  const singleImg = document.getElementById('actSingleImg');
  const matrixStrip = document.getElementById('matrixScrollStrip');
  const cascadeTrack = document.getElementById('cascadeTrack');

  const CASCADE_POSTERS = [
    './assets/hongsong-campaign/corridor-01-vocal.jpg',
    './assets/hongsong-campaign/corridor-02-calligraphy.jpg',
    './assets/hongsong-campaign/corridor-04-piano.jpg',
    './assets/hongsong-campaign/corridor-05-tea.jpg',
    './assets/hongsong-campaign/corridor-06-travel.jpg',
    './assets/hongsong-campaign/corridor-03-painting.jpg',
    './assets/hongsong-campaign/corridor-08-gala.jpg',
  ];

  if (cascadeTrack) {
    const doubled = [...CASCADE_POSTERS, ...CASCADE_POSTERS];
    cascadeTrack.innerHTML = doubled
      .map((src, i) => {
        const stepY = ((i % 7) - 3) * 24;
        return `<div class="cascade-card" style="--step-y:${stepY}px"><img src="${src}" alt="红松盛典海报" loading="eager" /></div>`;
      })
      .join('');
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
  const easeOutBack = (t) => {
    const x = clamp01(t);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  const CYCLE_MS = 15200;
  let reelStart = null;

  function tickHeroReel(now) {
    if (reelStart === null) reelStart = now;
    const t = (now - reelStart) % CYCLE_MS;

    // Act 1: 0 .. 2800ms
    const a1In = clamp01(t / 350);
    const a1Out = t > 2400 ? 1 - clamp01((t - 2400) / 450) : 1;
    const a1Op = t < 2900 ? a1In * a1Out : 0;
    if (act0) act0.style.opacity = a1Op.toFixed(3);
    const drawArc = easeOutCubic(t / 1300);
    const drawPath = easeOutCubic((t - 250) / 1500);
    const drawCut = easeOutCubic((t - 900) / 1100);
    bpArcs.forEach((el) => { el.style.strokeDashoffset = (560 * (1 - drawArc)).toFixed(1); });
    if (bpPath) bpPath.style.strokeDashoffset = (1200 * (1 - drawPath)).toFixed(1);
    bpCutouts.forEach((el) => { el.style.strokeDashoffset = (220 * (1 - drawCut)).toFixed(1); });

    // Act 2: 2500 .. 5200ms
    const a2In = clamp01((t - 2500) / 450);
    const a2Out = t > 4750 ? 1 - clamp01((t - 4750) / 450) : 1;
    const a2Op = t >= 2500 && t <= 5300 ? a2In * a2Out : 0;
    if (act1) act1.style.opacity = a2Op.toFixed(3);
    if (singleImg && a2Op > 0) {
      const pop = easeOutBack((t - 2500) / 750);
      const breathe = 1 + Math.sin(((t - 2500) / 1000) * 2.4) * 0.025;
      singleImg.style.transform = `scale(${(0.55 + 0.45 * pop) * breathe})`;
    }

    // Act 3: 4950 .. 9600ms (continuous upward drift of 12-material logo matrix)
    const a3In = clamp01((t - 4950) / 500);
    const a3Out = t > 9100 ? 1 - clamp01((t - 9100) / 500) : 1;
    const a3Op = t >= 4950 && t <= 9650 ? a3In * a3Out : 0;
    if (act2) act2.style.opacity = a3Op.toFixed(3);
    if (matrixStrip && a3Op > 0) {
      const p3 = clamp01((t - 4950) / 4650);
      const singleH = matrixStrip.firstElementChild ? matrixStrip.firstElementChild.offsetHeight : 420;
      matrixStrip.style.transform = `translate3d(0, ${(-p3 * singleH * 0.72).toFixed(1)}px, 0)`;
    }

    // Act 4: 9300 .. 15200ms (diagonal cascade poster waterfall sliding smoothly left)
    const a4In = clamp01((t - 9300) / 550);
    const a4Out = t > 14650 ? 1 - clamp01((t - 14650) / 550) : 1;
    const a4Op = t >= 9300 ? a4In * a4Out : 0;
    if (act3) act3.style.opacity = a4Op.toFixed(3);
    if (cascadeTrack && a4Op > 0) {
      const p4 = clamp01((t - 9300) / 5900);
      const halfW = cascadeTrack.scrollWidth / 2 || 1200;
      cascadeTrack.style.transform = `translate3d(${(-p4 * halfW * 0.75).toFixed(1)}px, 0, 0)`;
    }

    requestAnimationFrame(tickHeroReel);
  }
  requestAnimationFrame(tickHeroReel);

  // 2. Intro "更多+" Toggle
  const moreBtn = document.querySelector('[data-udl-more]');
  if (moreBtn) {
    let expanded = false;
    moreBtn.addEventListener('click', () => {
      expanded = !expanded;
      document.querySelectorAll('[data-udl-extra]').forEach((el) => {
        el.style.display = expanded ? 'block' : 'none';
      });
      document.querySelectorAll('[data-udl-extra-meta]').forEach((el) => {
        el.style.display = expanded ? 'flex' : 'none';
      });
      moreBtn.textContent = expanded ? '收起-' : '更多+';
    });
  }

  // 3. Sticky Chapter Scroll-Spy
  const navLinks = Array.from(document.querySelectorAll('.chapter-link'));
  const secEls = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
        }
      });
    },
    { rootMargin: '-22% 0px -65% 0px' }
  );
  secEls.forEach((s) => spy.observe(s));

  // 4. 3-Card Spring Fan Deck (1:1 Reference Video 1)
  const fanCards = Array.from(document.querySelectorAll('.fan-card'));
  const fanPills = Array.from(document.querySelectorAll('[data-fan-pick]'));
  let fanCenter = 1;

  function renderFan(centerIdx) {
    fanCenter = centerIdx;
    const leftIdx = (centerIdx + 2) % 3;
    const rightIdx = (centerIdx + 1) % 3;
    fanCards.forEach((card) => {
      const idx = Number(card.dataset.fanIdx);
      const pos = idx === centerIdx ? 'center' : idx === leftIdx ? 'left' : 'right';
      card.setAttribute('data-pos', pos);
    });
    fanPills.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.fanPick) === centerIdx));
  }

  fanCards.forEach((card) => {
    const idx = Number(card.dataset.fanIdx);
    card.addEventListener('mouseenter', () => renderFan(idx));
    card.addEventListener('click', () => {
      if (fanCenter === idx) {
        openLightbox(card.querySelector('img').src);
      } else {
        renderFan(idx);
      }
    });
  });
  fanPills.forEach((p) => p.addEventListener('click', () => renderFan(Number(p.dataset.fanPick))));

  // 5. 8-Venue 3D Curved Coverflow Gallery (1:1 Reference Video 3 Motion)
  const CORRIDOR_DATA = [
    { src: './assets/hongsong-campaign/corridor-01-vocal.jpg', title: '声乐分会场 · 蓝粉毛绒剧场风', sub: '高饱和暖光毛绒舞台 × 撞色手写艺术字 · 白发萌系银龄二重唱' },
    { src: './assets/hongsong-campaign/corridor-02-calligraphy.jpg', title: '书画分会场 · 国潮粗陶青瓷风', sub: '博物馆级粗陶端砚 × 狼毫毛笔与青瓷笔山 × 石刻国风立体大字' },
    { src: './assets/hongsong-campaign/corridor-03-painting.jpg', title: '国画分会场 · 宋瓷青绿釉面风', sub: '冰裂纹青瓷折扇 × 矿物彩微缩庭院 × 宋韵毛笔雕塑字体' },
    { src: './assets/hongsong-campaign/corridor-04-piano.jpg', title: '电子琴乐坊 · 积木拼搭夜宴风', sub: '璀璨烟花夜空 × 发光积木琴键牌楼 × 斜切动感庆典字体' },
    { src: './assets/hongsong-campaign/corridor-05-tea.jpg', title: '茶道养生场 · 微缩暖灯茶馆风', sub: '夜幕茶馆剖面 × 巨型青瓷茶壶倾茶入盏 × 双行云朵立体字' },
    { src: './assets/hongsong-campaign/corridor-06-travel.jpg', title: '银发旅拍场 · 羊羔绒软陶漫游风', sub: '暖阳微缩山居 × Q版白发旅拍小人 × 焦糖饼干立体字' },
    { src: './assets/hongsong-campaign/corridor-07-wellness.jpg', title: '八段锦养生 · 晨光玉石丝绒风', sub: '薄雾松林露台 × 温润玉釉太极云纹 × 清雅双行玉雕大字' },
    { src: './assets/hongsong-campaign/corridor-08-gala.jpg', title: '年度松友盛典 · 鎏金剧场风', sub: '红丝绒剧场聚光灯 × 白发Q版松友共举金杯 × 鎏金立体大字' },
  ];

  const corridorViewport = document.getElementById('corridorViewport');
  const corridorTitle = document.getElementById('corridorTitle');
  const corridorSub = document.getElementById('corridorSub');
  let corridorIdx = 0;
  let corridorAuto = null;

  if (corridorViewport) {
    corridorViewport.innerHTML = CORRIDOR_DATA.map(
      (item, i) => `<div class="corridor-item" data-cidx="${i}"><img src="${item.src}" alt="${item.title}" loading="lazy" /></div>`
    ).join('');
    const items = Array.from(corridorViewport.querySelectorAll('.corridor-item'));

    function layoutCorridor() {
      const n = items.length;
      const isNarrow = window.innerWidth < 720;
      const stepX = isNarrow ? 165 : 275;
      items.forEach((el, i) => {
        let diff = i - corridorIdx;
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;
        const abs = Math.abs(diff);
        const tx = diff * stepX;
        const tz = -abs * abs * (isNarrow ? 55 : 78);
        const rotY = -diff * (isNarrow ? 14 : 18);
        const sc = Math.max(0.72, 1 - abs * 0.08);
        const op = abs > 3 ? 0 : Math.max(0.28, 1 - abs * 0.22);
        el.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${rotY}deg) scale(${sc})`;
        el.style.opacity = op.toFixed(2);
        el.style.zIndex = String(20 - abs);
        el.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      });
      const cur = CORRIDOR_DATA[corridorIdx];
      if (corridorTitle) corridorTitle.textContent = cur.title;
      if (corridorSub) corridorSub.textContent = `${cur.sub} · 点击居中海报放大查看 2K 原图`;
    }

    items.forEach((el) => {
      el.addEventListener('click', () => {
        const i = Number(el.dataset.cidx);
        if (i === corridorIdx) {
          openLightbox(CORRIDOR_DATA[i].src);
        } else {
          corridorIdx = i;
          layoutCorridor();
          resetAuto();
        }
      });
    });

    document.getElementById('corridorPrev')?.addEventListener('click', () => {
      corridorIdx = (corridorIdx - 1 + CORRIDOR_DATA.length) % CORRIDOR_DATA.length;
      layoutCorridor();
      resetAuto();
    });
    document.getElementById('corridorNext')?.addEventListener('click', () => {
      corridorIdx = (corridorIdx + 1) % CORRIDOR_DATA.length;
      layoutCorridor();
      resetAuto();
    });

    function resetAuto() {
      if (corridorAuto) clearInterval(corridorAuto);
      corridorAuto = setInterval(() => {
        corridorIdx = (corridorIdx + 1) % CORRIDOR_DATA.length;
        layoutCorridor();
      }, 3600);
    }

    const stageEl = document.getElementById('corridorStage');
    stageEl?.addEventListener('mouseenter', () => corridorAuto && clearInterval(corridorAuto));
    stageEl?.addEventListener('mouseleave', resetAuto);
    window.addEventListener('resize', layoutCorridor);

    layoutCorridor();
    resetAuto();
  }

  // 6. Full-Screen 2K Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  function openLightbox(src) {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('[data-zoom]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.getAttribute('data-zoom')));
  });
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // 7. Bottom Scroll-to-Top
  document.getElementById('caseScrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
