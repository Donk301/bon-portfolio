(() => {
  // 1. Opening 6-Phase Autonomous Cinema Loop (True 1:1 首屏动画.mov)
  //    Phase 1 (0.0s .. 2.3s): Exact 1:1-scale blueprint arcs + Hongsong 4-petal outline & 4 cutouts draw smoothly
  //    Phase 2 (2.2s .. 4.1s): Exact same-scale 3D Red Lacquer Logo appears in place & spins 360° in 3D
  //    Phase 3 (4.1s .. 6.6s): Still EXACT same scale in center — swaps cleanly through 5 luxury materials
  //    Phase 4 (6.6s .. 8.5s): Shrinks smoothly to center while left & right material logos slide out (3 in a row!)
  //    Phase 5 (8.5s .. 11.8s): Expands into full 4x3 (12-material) grid, holds, then all 12 shrink & fade out
  //    Phase 6 (11.5s .. 19.2s): As logos shrink out, uniform-size posters pop in 3 at first, then cascade
  //                              one by one along a crisp diagonal angle while gliding smoothly -> seamless loop!
  const stageEl = document.getElementById('heroReelStage');
  const bpLayer = document.getElementById('reelBlueprint');
  const bpArcs = Array.from(document.querySelectorAll('.bp-arc'));
  const bpPath = document.querySelector('.bp-logo-path');
  const bpCutouts = Array.from(document.querySelectorAll('.bp-cutout'));
  const soloStage = document.getElementById('reelSoloStage');
  const soloCard = document.getElementById('reelSoloCard');
  const soloImg = document.getElementById('reelSoloImg');
  const gridStage = document.getElementById('reelGridStage');
  const posterStage = document.getElementById('reelPosterStage');

  const MAT_URLS = Array.from({ length: 12 }, (_, i) =>
    `./assets/hongsong-campaign/logos/mat-${String(i).padStart(2, '0')}.jpg`
  );
  // Preload all 12 material logos for zero-flicker swaps
  MAT_URLS.forEach((u) => { const im = new Image(); im.src = u; });

  // Order for Phase 3 same-scale swaps: Lacquer Red -> Sherpa Fur -> Iridescent Glass -> Rose Gold -> Ice Crystal
  const SOLO_SWAP_SEQ = [9, 0, 1, 2, 11];
  // Build 12 grid nodes (4 cols x 3 rows)
  const matNodes = [];
  if (gridStage) {
    for (let i = 0; i < 12; i++) {
      const el = document.createElement('div');
      el.className = 'reel-mat-node';
      el.innerHTML = `<img src="${MAT_URLS[i]}" alt="红松材质图标" />`;
      gridStage.appendChild(el);
      const col = i % 4;
      const row = Math.floor(i / 4);
      matNodes.push({ el, idx: i, col, row });
    }
  }

  // Build 8 uniform-size posters for Phase 6 diagonal cascade
  const CASCADE_POSTERS = [
    './assets/hongsong-campaign/corridor-01-vocal.jpg',
    './assets/hongsong-campaign/corridor-02-calligraphy.jpg',
    './assets/hongsong-campaign/corridor-04-piano.jpg',
    './assets/hongsong-campaign/corridor-05-tea.jpg',
    './assets/hongsong-campaign/corridor-06-travel.jpg',
    './assets/hongsong-campaign/corridor-03-painting.jpg',
    './assets/hongsong-campaign/corridor-07-wellness.jpg',
    './assets/hongsong-campaign/corridor-08-gala.jpg',
  ];
  const posterNodes = [];
  if (posterStage) {
    CASCADE_POSTERS.forEach((src, i) => {
      const el = document.createElement('div');
      el.className = 'reel-poster-node';
      el.style.zIndex = String(10 + i);
      el.innerHTML = `<img src="${src}" alt="红松盛典海报" loading="eager" />`;
      posterStage.appendChild(el);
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
    const c1 = 1.45;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  const CYCLE_MS = 19200;
  let reelStart = null;
  let lastSoloMat = -1;

  function tickHeroReel(now) {
    if (reelStart === null) reelStart = now;
    const t = (now - reelStart) % CYCLE_MS;
    const stageW = stageEl ? stageEl.clientWidth : 1280;
    const stageH = stageEl ? stageEl.clientHeight : 720;

    // -----------------------------------------------------------------------
    // PHASE 1 (0 .. 2450ms): Blueprint Grid draws 1:1 scale Hongsong Logo
    // -----------------------------------------------------------------------
    const p1In = clamp01(t / 300);
    const p1Out = t > 2150 ? 1 - clamp01((t - 2150) / 320) : 1;
    const p1Op = t < 2500 ? p1In * p1Out : 0;
    if (bpLayer) bpLayer.style.opacity = p1Op.toFixed(3);
    const dArc = easeOutCubic(t / 1100);
    const dPath = easeOutCubic((t - 220) / 1350);
    const dCut = easeOutCubic((t - 820) / 1000);
    bpArcs.forEach((el) => { el.style.strokeDashoffset = (540 * (1 - dArc)).toFixed(1); });
    if (bpPath) bpPath.style.strokeDashoffset = (1200 * (1 - dPath)).toFixed(1);
    bpCutouts.forEach((el) => { el.style.strokeDashoffset = (220 * (1 - dCut)).toFixed(1); });

    // -----------------------------------------------------------------------
    // PHASE 2 (2200 .. 4100ms): Same-scale 3D Red Logo appears & spins 360°
    // PHASE 3 (4100 .. 6600ms): Same-scale centered swaps through 5 materials
    // PHASE 4A (6600 .. 7300ms): Shrinks smoothly into center slot of 3-row
    // -----------------------------------------------------------------------
    const soloIn = clamp01((t - 2200) / 280);
    const soloOut = t > 6900 ? 1 - clamp01((t - 6900) / 220) : 1;
    const soloOp = t >= 2200 && t <= 7150 ? soloIn * soloOut : 0;
    if (soloStage) soloStage.style.opacity = soloOp.toFixed(3);

    if (soloCard && soloImg && soloOp > 0) {
      let matIdx = 9;
      let rotY = 0;
      let sc = 1;

      if (t < 4100) {
        // Exact 360° Y-axis rotation at 1:1 scale
        const rT = easeInOutCubic((t - 2550) / 1450);
        rotY = rT * 360;
      } else if (t < 6600) {
        // 5 equal-scale material swaps (500ms each) with crisp 3D flip pulse
        const local = t - 4100;
        const step = Math.min(SOLO_SWAP_SEQ.length - 1, Math.floor(local / 500));
        const sub = (local % 500) / 500;
        matIdx = SOLO_SWAP_SEQ[step];
        rotY = Math.sin(sub * Math.PI) * 28;
        sc = 1 + Math.sin(sub * Math.PI) * 0.04;
      } else {
        // Shrinks smoothly from solo (39% width) down to row-of-3 center size (18.5% * 1.18)
        matIdx = 0; // Sherpa red center anchor
        const sh = easeInOutCubic((t - 6600) / 520);
        sc = lerp(1, 0.56, sh);
      }

      if (lastSoloMat !== matIdx) {
        lastSoloMat = matIdx;
        soloImg.src = MAT_URLS[matIdx];
      }
      soloCard.style.transform = `rotateY(${rotY.toFixed(1)}deg) scale(${sc.toFixed(3)})`;
    }

    // -----------------------------------------------------------------------
    // PHASE 4 (6800 .. 8500ms): Center stays + Left & Right pop out (3 in a row!)
    // PHASE 5 (8500 .. 11800ms): Expands to 4x3 (12-material) grid -> all shrink out
    // -----------------------------------------------------------------------
    const gridActive = t >= 6800 && t <= 11900;
    if (gridStage) gridStage.style.opacity = gridActive ? '1' : '0';

    if (gridActive) {
      // Trio indices: mat-04 (left), mat-00 (center), mat-05 (right)
      const trioMap = { 4: -1, 0: 0, 5: 1 };
      const pTrioIn = easeOutBack((t - 6950) / 650);
      const pExpand = easeInOutCubic((t - 8450) / 780);
      const pShrinkOut = t > 10950 ? easeInOutCubic((t - 10950) / 720) : 0;

      const gxSpan = stageW * 0.21;
      const gySpan = stageH * 0.285;
      const trioSpan = stageW * 0.26;

      matNodes.forEach(({ el, idx, col, row }) => {
        const finalX = (col - 1.5) * gxSpan;
        const finalY = (row - 1) * gySpan;
        let x = finalX;
        let y = finalY;
        let sc = 1;
        let op = 0;

        if (idx in trioMap) {
          const slot = trioMap[idx];
          const tx = slot * trioSpan;
          const ty = 0;
          x = lerp(tx, finalX, pExpand);
          y = lerp(ty, finalY, pExpand);
          const enterSc = slot === 0 ? 1.18 : 1.18 * pTrioIn;
          sc = lerp(enterSc, 0.92, pExpand) * (1 - pShrinkOut * 0.85);
          op = (slot === 0 ? clamp01((t - 6800) / 220) : clamp01((t - 6950) / 300)) * (1 - pShrinkOut);
        } else {
          // Remaining 9 materials pop in row-by-row as the trio expands into the 4x3 grid
          const delay = 8600 + row * 180 + col * 65;
          const pPop = easeOutBack((t - delay) / 520);
          sc = 0.92 * pPop * (1 - pShrinkOut * 0.85);
          op = clamp01((t - delay) / 260) * (1 - pShrinkOut);
        }

        el.style.opacity = clamp01(op).toFixed(3);
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${Math.max(0.01, sc).toFixed(3)})`;
      });
    }

    // -----------------------------------------------------------------------
    // PHASE 6 (11450 .. 19200ms): Uniform-size posters!
    //   - First 3 pop in simultaneously/tightly along diagonal angle (11.45s .. 12.6s)
    //   - Posters 4..8 appear one by one along the EXACT SAME diagonal angle while
    //     the whole diagonal parade glides smoothly up-left so each new poster takes center stage!
    // -----------------------------------------------------------------------
    const p6Active = t >= 11400;
    if (posterStage) posterStage.style.opacity = p6Active ? '1' : '0';

    if (p6Active) {
      const diagX = Math.min(stageW * 0.135, 178);
      const diagY = Math.min(stageH * 0.095, 68);
      const pParade = easeInOutCubic((t - 12750) / 5300);
      const p6EndOut = t > 18450 ? 1 - clamp01((t - 18450) / 650) : 1;

      // Camera pans smoothly along the diagonal from showing cards 0..2 to showing cards 3..7
      const camX = lerp(-diagX * 0.9, -diagX * 4.4, pParade);
      const camY = lerp(-diagY * 0.9, -diagY * 4.4, pParade);

      posterNodes.forEach(({ el, idx }) => {
        // First 3 pop in together in a crisp 3-beat burst (11.45s, 11.72s, 11.98s);
        // Posters 4..8 step in one by one every 720ms along the exact same diagonal!
        const appearAt = idx < 3 ? 11450 + idx * 260 : 12900 + (idx - 3) * 720;
        const pIn = easeOutCubic((t - appearAt) / 480);
        const op = clamp01((t - appearAt) / 260) * p6EndOut;

        const baseX = idx * diagX + camX;
        const baseY = idx * diagY + camY;
        const slideOffset = (1 - pIn) * 44;
        const sc = lerp(0.88, 1, pIn);

        el.style.opacity = op.toFixed(3);
        el.style.transform = `translate3d(calc(-50% + ${(baseX + slideOffset).toFixed(1)}px), calc(-50% + ${(baseY + slideOffset * 0.7).toFixed(1)}px), 0) scale(${sc.toFixed(3)})`;
      });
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
