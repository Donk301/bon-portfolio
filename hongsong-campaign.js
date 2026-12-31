(() => {
  // =========================================================================
  // 1. Opening 6-Phase Autonomous Cinema Loop (True 1:1 首屏动画.mov)
  //    - Phase 1 (0.00s .. 2.48s): Architectural CAD blueprint draws exact 1:1 Hongsong logo
  //    - Phase 2 (2.16s .. 4.35s): Exact same-scale C4D glossy red logo appears & spins 360° smoothly
  //    - Phase 3 (4.35s .. 6.85s): Exact same-scale centered swaps across 7 pixel-locked 524x294 C4D materials
  //    - Phase 4 (6.85s .. 9.35s): Shrinks smoothly to center -> 1 horizontal row of 3 -> expands to 3x3
  //    - Phase 5 (9.35s .. 13.00s): Expands to 4x4 -> scrolls upward revealing more material rows -> shrinks & disappears
  //    - Phase 6 (12.30s .. 22.40s): Simultaneously, uniform-size 3:4 posters appear (3 together first,
  //                                  then step out one by one along a fixed diagonal angle) -> seamless loop
  // =========================================================================
  const canvasEl = document.getElementById('heroReelCanvas');
  const bpLayer = document.getElementById('reelBlueprint');
  const bpGuideGroup = document.getElementById('bpGuideGroup');
  const bpArcs = Array.from(document.querySelectorAll('.bp-arc'));
  const bpOuterPath = document.getElementById('bpOuterPath');
  const bpCutoutGroup = document.getElementById('bpCutoutGroup');
  const soloStage = document.getElementById('reelSoloStage');
  const soloCard = document.getElementById('reelSoloCard');
  const soloImg = document.getElementById('reelSoloImg');
  const gridStage = document.getElementById('reelGridStage');
  const posterStage = document.getElementById('reelPosterStage');
  const posterViewport = document.getElementById('reelPosterViewport');
  const blurOverlay = document.querySelector('.gradual-blur-overlay');

  function syncScrollBlur() {
    if (!blurOverlay) return;
    blurOverlay.classList.toggle('is-visible', window.scrollY > 80);
  }
  window.addEventListener('scroll', syncScrollBlur, { passive: true });
  syncScrollBlur();

  // Populate exact pixel-traced SVG outer contour & 4 oval cutouts from logo3d-data.js
  const logoData = window.__HONGSONG_LOGO_DATA;
  const bpCutouts = [];
  if (logoData && bpOuterPath && bpCutoutGroup) {
    bpOuterPath.setAttribute('d', logoData.outerPath);
    logoData.cutoutPaths.forEach((d) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('class', 'bp-cutout');
      p.setAttribute('pathLength', '1000');
      p.setAttribute('d', d);
      bpCutoutGroup.appendChild(p);
      bpCutouts.push(p);
    });
  }

  // Preload all 20 pixel-locked 524x294 pure-white C4D material logos
  const MAT_URLS = Array.from({ length: 20 }, (_, i) =>
    `./assets/hongsong-campaign/logos/mat-${String(i).padStart(2, '0')}.jpg?v=8`
  );
  MAT_URLS.forEach((u) => { const im = new Image(); im.src = u; });
  if (soloImg) soloImg.src = MAT_URLS[9];

  // Phase 3 Equal-Scale Material Swap Sequence: every single image has identical 524x294 bounds centered at (400, 300)
  // Lacquer Red -> Rose Gold -> Iridescent Glass -> Sugar Gummy -> Stitched Leather -> 24K Champagne Gold -> Sherpa Red
  const SOLO_SWAP_SEQ = [9, 2, 1, 6, 10, 14, 0];

  // Phase 4 & 5 Multi-Material Grid (6 rows x 4 cols = 24 slots using our 20 pixel-locked pure-white materials)
  const GRID_MAT_LAYOUT = [
    15,  1,  2,  3,
     4,  0,  5,  6,
     8, 14,  9, 10,
    12, 13, 16, 11,
     7, 17, 18, 19,
     2, 12,  1,  9,
  ];

  const matNodes = [];
  if (gridStage) {
    GRID_MAT_LAYOUT.forEach((matIdx, slotIdx) => {
      const el = document.createElement('div');
      el.className = 'reel-mat-node';
      el.innerHTML = `<img src="${MAT_URLS[matIdx]}" alt="红松材质图标" />`;
      gridStage.appendChild(el);
      const col = slotIdx % 4;
      const row = Math.floor(slotIdx / 4);
      matNodes.push({ el, col, row, matIdx });
    });
  }

  // Phase 6 Uniform-Size Campaign Posters
  const CASCADE_POSTERS = [
    './assets/hongsong-campaign/corridor-01-vocal.jpg',
    './assets/hongsong-campaign/corridor-02-calligraphy.jpg',
    './assets/hongsong-campaign/corridor-04-piano.jpg',
    './assets/hongsong-campaign/corridor-05-tea.jpg',
    './assets/hongsong-campaign/corridor-06-travel.jpg',
    './assets/hongsong-campaign/corridor-03-painting.jpg',
    './assets/hongsong-campaign/corridor-07-wellness.jpg',
    './assets/hongsong-campaign/corridor-08-gala.jpg',
    './assets/hongsong-campaign/fan-01-spring.jpg',
    './assets/hongsong-campaign/fan-02-summer.jpg',
    './assets/hongsong-campaign/fan-03-autumn.jpg',
  ];
  const posterNodes = [];
  if (posterViewport) {
    CASCADE_POSTERS.forEach((src, i) => {
      const el = document.createElement('div');
      el.className = 'reel-poster-node';
      el.style.zIndex = String(10 + i);
      el.innerHTML = `<img src="${src}" alt="红松盛典海报" loading="eager" />`;
      posterViewport.appendChild(el);
      posterNodes.push({ el, idx: i });
    });
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
  const easeInOutCubic = (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeOutBack = (t) => {
    const x = clamp01(t);
    const c1 = 1.25;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  const CYCLE_MS = 22400;
  const HANDOFF_MS = 7370; // Exact instant when soloCard finishes shrinking to sc = 0.4592 == gridStage center mat-00!
  let reelStart = null;
  let lastSoloMat = 9;
  let manualSeekMs = null;

  function tickHeroReel(now) {
    if (reelStart === null) reelStart = now;
    const t = manualSeekMs !== null ? ((manualSeekMs % CYCLE_MS) + CYCLE_MS) % CYCLE_MS : (now - reelStart) % CYCLE_MS;
    const cW = canvasEl ? canvasEl.clientWidth : 1280;
    const cH = canvasEl ? canvasEl.clientHeight : 720;

    // -----------------------------------------------------------------------
    // PHASE 1 (0 .. 2480ms): Architectural CAD Blueprint draws exact 1:1 Logo
    // -----------------------------------------------------------------------
    const p1In = clamp01(t / 260);
    const p1Out = t > 2160 ? 1 - clamp01((t - 2160) / 320) : 1;
    const p1Op = t < 2520 ? p1In * p1Out : 0;
    if (bpLayer) bpLayer.style.opacity = p1Op.toFixed(3);
    if (p1Op > 0) {
      const dGuide = clamp01((t - 120) / 850);
      const dOuter = easeInOutCubic((t - 260) / 1380);
      const dCut = easeOutCubic((t - 780) / 960);
      if (bpGuideGroup) bpGuideGroup.style.opacity = dGuide.toFixed(3);
      bpArcs.forEach((el) => { el.style.strokeDashoffset = (1000 * (1 - dGuide)).toFixed(1); });
      if (bpOuterPath) bpOuterPath.style.strokeDashoffset = (1000 * (1 - dOuter)).toFixed(1);
      bpCutouts.forEach((el) => { el.style.strokeDashoffset = (1000 * (1 - dCut)).toFixed(1); });
    }

    // -----------------------------------------------------------------------
    // PHASE 2 (2160 .. 4350ms): Exact Same-Scale C4D Red Logo Appears & Spins 360°
    // PHASE 3 (4350 .. 6850ms): Exact Same-Scale Centered Swaps Across 7 Materials (Zero Size Jump!)
    // PHASE 4A (6850 .. 7370ms): Shrinks smoothly to exact center size of 3-in-a-row -> clean handoff at 7370ms
    // -----------------------------------------------------------------------
    const soloIn = clamp01((t - 2160) / 300);
    const soloOp = t >= 2160 && t < HANDOFF_MS ? soloIn : 0;
    if (soloStage) soloStage.style.opacity = soloOp.toFixed(3);

    if (soloCard && soloImg && soloOp > 0) {
      let matIdx = 9;
      let sc = 1.0;
      let rotY = 0.0;

      if (t < 4350) {
        matIdx = 9;
        sc = 1.0;
        if (t >= 2560 && t <= 4160) {
          rotY = easeInOutCubic((t - 2560) / 1600) * 360.0;
        }
      } else if (t < 6850) {
        sc = 1.0;
        rotY = 0.0;
        const local = t - 4350;
        const stepDur = 2500 / SOLO_SWAP_SEQ.length;
        const step = Math.min(SOLO_SWAP_SEQ.length - 1, Math.floor(local / stepDur));
        matIdx = SOLO_SWAP_SEQ[step];
      } else {
        // Shrinks smoothly from solo width (50% of canvas) down to 3-row center width (20.5% * 1.12 = 22.96% -> ratio 0.4592)
        matIdx = 0;
        rotY = 0.0;
        const sh = easeInOutCubic((t - 6850) / (HANDOFF_MS - 6850));
        sc = lerp(1.0, 0.4592, sh);
      }

      if (lastSoloMat !== matIdx) {
        lastSoloMat = matIdx;
        soloImg.src = MAT_URLS[matIdx];
      }
      soloCard.style.transform = `rotateY(${rotY.toFixed(1)}deg) scale(${sc.toFixed(4)})`;
    }

    // -----------------------------------------------------------------------
    // PHASE 4 (7370 .. 9350ms):
    //   - 7370 .. 8250ms: Center stays (zero-jump handoff!) + Left & Right pop out -> Row of 3 (s_07.jpg)
    //   - 8250 .. 9350ms: Top row of 3 + Bottom row of 3 pop in -> 3x3 Matrix (s_08.jpg)
    // PHASE 5 (9350 .. 13000ms):
    //   - 9350 .. 10450ms: Shifts & expands to 4x4 Matrix (16 materials, s_09.jpg)
    //   - 10500 .. 12250ms: Scrolls upward revealing Row 4 & Row 5 of new materials (s_11..s_13)
    //   - 12250 .. 13000ms: All visible material logos shrink down & disappear simultaneously with Posters!
    // -----------------------------------------------------------------------
    const gridActive = t >= HANDOFF_MS && t <= 13050;
    if (gridStage) gridStage.style.opacity = gridActive ? '1' : '0';

    if (gridActive) {
      const pTrioSide = easeOutBack((t - HANDOFF_MS) / 480);
      const pTo4x4 = easeInOutCubic((t - 9350) / 760);
      const pScrollRows = easeInOutCubic((t - 10500) / 1650);
      const pShrinkOut = t > 12250 ? easeInOutCubic((t - 12250) / 680) : 0;

      const spanX3 = cW * 0.255;
      const spanY3 = cH * 0.285;
      const spanX4 = cW * 0.205;
      const spanY4 = cH * 0.228;
      const scrollOffsetPx = -pScrollRows * (2.0 * spanY4);

      matNodes.forEach(({ el, col, row }) => {
        const isMiddleTrio = row === 1 && col <= 2;
        const is3x3Ring = row <= 2 && col <= 2 && !isMiddleTrio;
        const is4x4Edge = (row === 3 && col <= 3) || (col === 3 && row <= 2);
        const isScrollExtra = row >= 4;

        const x3 = (col - 1.0) * spanX3;
        const y3 = (row - 1.0) * spanY3;
        const x4 = (col - 1.5) * spanX4;
        const y4 = (row - 1.5) * spanY4 + scrollOffsetPx;

        const x = lerp(x3, x4, pTo4x4);
        const y = lerp(y3, y4, pTo4x4);
        const baseSc = lerp(1.12, 0.90, pTo4x4);
        let pop = 0;
        let op = 0;

        if (isMiddleTrio) {
          if (col === 1) {
            // Exact 1:1 zero-jump handoff from soloCard at t === HANDOFF_MS!
            pop = 1.0;
            op = 1.0;
          } else {
            pop = pTrioSide;
            op = clamp01((t - HANDOFF_MS) / 220);
          }
        } else if (is3x3Ring) {
          const delay = 8250 + col * 75 + (row === 0 ? 0 : 90);
          pop = easeOutBack((t - delay) / 440);
          op = clamp01((t - delay) / 220);
        } else if (is4x4Edge) {
          const delay = 9500 + row * 70 + col * 55;
          pop = easeOutBack((t - delay) / 440);
          op = clamp01((t - delay) / 240);
        } else if (isScrollExtra) {
          pop = 1.0;
          op = t >= 10400 ? 1.0 : 0.0;
        }

        const finalSc = Math.max(0.01, baseSc * pop * (1.0 - pShrinkOut * 0.92));
        const finalOp = clamp01(op * (1.0 - pShrinkOut));

        el.style.opacity = finalOp.toFixed(3);
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${finalSc.toFixed(3)})`;
      });
    }

    // -----------------------------------------------------------------------
    // PHASE 6 (12300 .. 22400ms): Uniform-Size Campaign Posters!
    //   - 12300ms (simultaneous with material logos shrinking out): FIRST 3 POSTERS appear TOGETHER!
    //   - 13450ms .. 21200ms: Posters 4..11 step out ONE BY ONE along fixed diagonal vector (stepX, stepY)
    // -----------------------------------------------------------------------
    const p6Active = t >= 12280;
    if (posterStage) posterStage.style.opacity = p6Active ? '1' : '0';

    if (p6Active && posterViewport) {
      const vpW = posterViewport.clientWidth || cW * 0.93;
      const vpH = posterViewport.clientHeight || cH;

      const stepX = vpW * 0.126;
      const stepY = vpH * 0.068;
      const startX = vpW * 0.045;
      const startY = vpH * 0.065;

      const STEP_MS = 760;
      const FIRST_SINGLE_MS = 13450;

      let slotShift = -1.15;
      if (t > FIRST_SINGLE_MS) {
        const fillT = easeInOutCubic((t - FIRST_SINGLE_MS) / (STEP_MS * 2.6));
        slotShift = lerp(-1.15, 0.0, fillT);

        for (let k = 6; k < CASCADE_POSTERS.length; k++) {
          const trig = FIRST_SINGLE_MS + (k - 3) * STEP_MS;
          if (t > trig) {
            slotShift += easeInOutCubic((t - trig) / (STEP_MS * 0.82));
          }
        }
      }

      const p6EndOut = t > 21550 ? 1 - clamp01((t - 21550) / 720) : 1;

      posterNodes.forEach(({ el, idx }) => {
        const appearAt = idx < 3 ? 12300 : FIRST_SINGLE_MS + (idx - 3) * STEP_MS;
        const pEnter = easeOutCubic((t - appearAt) / 380);
        const op = clamp01((t - appearAt) / 220) * p6EndOut;

        const slot = idx - slotShift + (1 - pEnter) * 0.22;
        const x = startX + slot * stepX;
        const y = startY + slot * stepY;

        el.style.opacity = op.toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    }

    if (manualSeekMs === null) {
      requestAnimationFrame(tickHeroReel);
    }
  }

  window.__seekHeroReel = (ms) => {
    manualSeekMs = ms;
    tickHeroReel(ms);
  };
  function syncSeekFromUrl() {
    const hm = window.location.hash.match(/t=(\d+)/);
    const qm = window.location.search.match(/[?&]t=(\d+)/);
    const raw = hm ? hm[1] : qm ? qm[1] : null;
    if (raw !== null) {
      window.__seekHeroReel(Number(raw));
    }
  }
  window.addEventListener('hashchange', syncSeekFromUrl);
  syncSeekFromUrl();
  if (manualSeekMs === null) {
    requestAnimationFrame(tickHeroReel);
  }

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

  // 4. 3-Card Spring Fan Deck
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

  // 5. 8-Venue 3D Curved Coverflow Gallery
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

    const cStageEl = document.getElementById('corridorStage');
    cStageEl?.addEventListener('mouseenter', () => corridorAuto && clearInterval(corridorAuto));
    cStageEl?.addEventListener('mouseleave', resetAuto);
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
