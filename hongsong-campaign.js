(() => {
  // The approved original sequence is split between two independently scoped pages.
  const reelMode = document.querySelector('body')?.dataset?.reel || 'full';
  const reelOffset = reelMode === 'campaign' ? 13570 : 0;
  const canvasEl = document.getElementById('heroReelCanvas');
  const bpLayer = document.getElementById('reelBlueprint');
  const bpGuideGroup = document.getElementById('bpGuideGroup');
  const bpArcs = Array.from(document.querySelectorAll('.bp-arc'));
  const bpOuterPath = document.getElementById('bpOuterPath');
  const bpCutoutGroup = document.getElementById('bpCutoutGroup');
  const soloStage = document.getElementById('reelSoloStage');
  const soloCard = document.getElementById('reelSoloCard');
  const studio = document.getElementById('reelStudio');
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

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const turn = document.getElementById('reelTurntable');
  const ctx = turn?.getContext('2d', { alpha: false });
  const columns = 2, rows = 5, sheetCount = 8;
  const framesPerSheet = columns * rows;
  let sheets, loading, useTurn = false, lastFrame = -1;
  function loadTurn() {
    if (!ctx || loading || (reduced.matches && manualSeekMs === null)) return;
    loading = Promise.all(Array.from({ length: sheetCount }, async (_, i) => {
      const img = new Image();
      img.fetchPriority = 'high';
      img.src = `./assets/hongsong-campaign/logos/turn-${i}.jpg?v=10`;
      await img.decode();
      if (img.naturalWidth !== columns * turn.width || img.naturalHeight !== rows * turn.height) {
        throw new Error('Invalid turntable sheet');
      }
      return img;
    })).then(images => {
      sheets = images;
      if (manualSeekMs !== null) syncReel();
    }).catch(() => {
      // Keep the original red material for this visit if any sheet is unavailable.
      sheets = null;
    });
  }

  function paintTurn(t) {
    const count = sheetCount * framesPerSheet;
    const frame = Math.round(count * clamp01((t - 2560) / 1600)) % count;
    if (lastFrame === frame) return;
    const { width: w, height: h } = turn;
    ctx.drawImage(sheets[Math.floor(frame / framesPerSheet)], (frame % columns) * w,
      Math.floor((frame % framesPerSheet) / columns) * h, w, h, 0, 0, w, h);
    lastFrame = frame;
  }

  // Every material uses the same UV space. A single stationary foreground matte
  // contains the four apertures, silhouette, contact shadows and white studio floor.
  const MAT_URLS = Array.from({ length: 20 }, (_, i) =>
    `./assets/hongsong-campaign/logos/surface-${String(i).padStart(2, '0')}.jpg`
  );
  const MATTE_URL = './assets/hongsong-campaign/logos/studio.png';
  const SOLO_SWAP_SEQ = [9, 2, 1, 6, 10, 14, 0];
  const materials = studio ? SOLO_SWAP_SEQ.map((m, i) => {
    const layer = document.createElement('img');
    layer.alt = '';
    layer.fetchPriority = 'high';
    layer.src = MAT_URLS[m];
    layer.style.opacity = i === 0 ? '1' : '0';
    studio.appendChild(layer);
    return layer;
  }) : [];
  if (studio) {
    const matte = document.createElement('img');
    matte.alt = '';
    matte.src = MATTE_URL;
    studio.appendChild(matte);
  }
  // The previous opaque layer stays underneath until its replacement is fully visible.
  function mixSurface(t) {
    const spacing = 2500 / SOLO_SWAP_SEQ.length;
    for (let i = 1; i < materials.length; i++) {
      const center = 4350 + i * spacing;
      const value = easeInOutCubic((t - center + 54) / 108).toFixed(4);
      if (materials[i].style.opacity !== value) materials[i].style.opacity = value;
    }
  }

  // Four columns and two extra rows for the vertical scroll.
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
      el.innerHTML = `<img src="${MAT_URLS[matIdx]}" alt="" /><img src="${MATTE_URL}" alt="" />`;
      gridStage.appendChild(el);
      const col = slotIdx % 4;
      const row = Math.floor(slotIdx / 4);
      matNodes.push({ el, col, row, matIdx });
    });
  }

  // Phase 6: approved interest-course posters, in the same order as the gallery.
  const cardUrl = src => src.replace('/hongsong-campaign/', '/hongsong-campaign/cards/');
  const CORRIDOR_DATA = [
    { src: './assets/hongsong-campaign/corridor-01-vocal.jpg', title: '声乐课堂 · 放声高歌', sub: '舞台光影、真实歌唱情绪与手工变形标题' },
    { src: './assets/hongsong-campaign/corridor-02-calligraphy.jpg', title: '书法课堂 · 一笔一画', sub: '宣纸肌理、笔触细节与书法大字' },
    { src: './assets/hongsong-campaign/corridor-03-painting.jpg', title: '国画课堂 · 山水入画', sub: '青绿色与国画笔墨互相呼应' },
    { src: './assets/hongsong-campaign/corridor-09-guzheng.jpg', title: '古筝课堂 · 一弦一韵', sub: '琴弦线条与现代艺术字相呼应' },
    { src: './assets/hongsong-campaign/corridor-05-tea.jpg', title: '茶艺课堂 · 一盏好茶', sub: '茶汤、器物和暖色光影' },
    { src: './assets/hongsong-campaign/corridor-06-travel.jpg', title: '摄影课堂 · 带上相机', sub: '山野的纵深与沉浸式旅拍摄影' },
    { src: './assets/hongsong-campaign/corridor-10-opera.jpg', title: '戏曲课堂 · 粉墨登场', sub: '精细戏曲头饰、舞台光影与飞白笔触' },
  ];
  const LEARNING_POSTERS = CORRIDOR_DATA.map(item => item.src);
  const CASCADE_POSTERS = [...LEARNING_POSTERS, ...LEARNING_POSTERS];
  const posterNodes = [];
  if (posterViewport) {
    CASCADE_POSTERS.forEach((src, i) => {
      const el = document.createElement('div');
      el.className = 'reel-poster-node';
      el.style.zIndex = String(10 + i);
      el.innerHTML = `<img src="${cardUrl(src)}" alt="红松兴趣学习海报" fetchpriority="low" />`;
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

  const CYCLE_MS = reelMode === 'campaign' ? 23900 - reelOffset : reelMode === 'brand' ? 13920 : 23900;
  const HANDOFF_MS = 7370;
  let manualSeekMs = null;
  let elapsed = 0, lastTick = null, request = 0, visible = true;

  function renderReel(t) {
    const cW = canvasEl.clientWidth;
    const cH = canvasEl.clientHeight;

    // -----------------------------------------------------------------------
    // Phase 1: draw the brand outline and four cutouts.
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
    // Use one source throughout a turn even when decoding finishes mid-spin.
    const solo = t >= 2160 && t < HANDOFF_MS;
    if (soloStage) soloStage.style.opacity = solo ? clamp01((t - 2160) / 300).toFixed(3) : '0';
    if (t <= 2560 || manualSeekMs !== null) useTurn = !!sheets;
    if (solo && soloStage && studio && turn) {
      const spinning = useTurn && t >= 2560 && t <= 4160;
      if (spinning) paintTurn(t);
      turn.hidden = !spinning;
      studio.hidden = spinning;
      if (!spinning) mixSurface(t);
      const shrink = easeInOutCubic((t - 6850) / (HANDOFF_MS - 6850));
      const scale = lerp(1, 0.205 * 1.12 / 0.5, shrink);
      soloCard.style.transform = `scale(${scale.toFixed(5)})`;
    }

    // PHASE 4 (7370 .. 9350ms):
    //   - 7370 .. 8250ms: Center stays (zero-jump handoff!) + Left & Right pop out -> Row of 3 (s_07.jpg)
    //   - 8250 .. 9350ms: Top row of 3 + Bottom row of 3 pop in -> 3x3 Matrix (s_08.jpg)
    // PHASE 5 (9350 .. 13000ms):
    //   - 9350 .. 10450ms: Shifts & expands to 4x4 Matrix (16 materials, s_09.jpg)
    //   - 10500 .. 12250ms: Scrolls upward revealing Row 4 & Row 5 of new materials (s_11..s_13)
    //   - 12250 .. 13000ms: All visible material logos shrink down & disappear simultaneously with Posters!
    // -----------------------------------------------------------------------
    const gridActive = t >= HANDOFF_MS && t <= 13920;
    if (gridStage) gridStage.style.opacity = gridActive ? '1' : '0';

    if (gridActive) {
      const pTrioSide = easeOutBack((t - HANDOFF_MS) / 480);
      const pTo4x4 = easeInOutCubic((t - 9350) / 760);
      const pScrollRows = easeInOutCubic((t - 10500) / 1650);
      const pShrinkOut = t > 13320 ? easeInOutCubic((t - 13320) / 570) : 0;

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
    // Reference reel: build a diagonal stack, then move one poster per beat.
    // Each poster has its own centered scale envelope; the logo phases above
    // are unchanged. The stack position and scale are continuous at handoff.
    const p6Active = t >= 13570;
    if (posterStage) posterStage.style.opacity = p6Active ? '1' : '0';
    if (p6Active && posterViewport) {
      const count = LEARNING_POSTERS.length;
      const starts = [13570, 14420, 15170, 15540, 15990, 16360, 16750];
      const rollStart = 17600;
      const smooth = v => { const q = clamp01(v); return q*q*(3-2*q); };
      const entry = starts.map(start => smooth((t - start + 105) / 310));
      const n = Math.max(1, entry.reduce((total, value) => total + value, 0));
      const fit = amount => Math.min(cW * .273, cW * .90 / (1 + (amount-1)*.78),
        cH * .84 / (1.5 + (amount-1)*.26));
      const zoom = smooth((t - rollStart) / 780);
      const w = lerp(fit(n), Math.min(cW * .196, cH * .40), zoom);
      const h = w * 1.5;
      const dx = w * lerp(.78, .855, zoom);
      const dy = w * lerp(.26, .292, zoom);

      const period = 1370;
      const travel = Math.max(0, t-rollStart) / period;
      const step = Math.floor(travel);
      const fraction = travel-step;
      // Dwell, advance upward-left, dwell; easing leaves zero velocity at
      // each join instead of cutting to a new location.
      const roll = step + smooth((fraction-.12)/.72);
      const focus = t < rollStart ? (n-1)/2 : (count-1)/2 + roll;
      const emphasis = smooth((t-rollStart)/320);
      const fade = 1 - smooth((t-23640)/260);

      posterNodes.forEach(({el,idx}) => {
        const firstPass = idx < count;
        const age = firstPass ? (t-starts[idx])/520 : 1;
        const p = clamp01(age);
        const appear = firstPass ? smooth(age*2.1) : smooth((t-rollStart-580)/150);
        // A local arrival pulse, then a second pulse as a card passes
        // the center of the moving track. All transforms share one origin.
        const arrival = firstPass ? lerp(.84,1,easeOutCubic(p)) + .145*Math.pow(Math.sin(Math.PI*p),2) : 1;
        const distance = Math.abs(idx-focus);
        const centerPulse = Math.pow(Math.max(0,1-distance/.87),2) * .16 * emphasis;
        const scale = arrival*(1+centerPulse);
        const rise = firstPass ? (1-smooth(p))*w*.22 : 0;
        const x = cW/2 + (idx-focus)*dx - w/2 + rise*.50;
        const y = cH/2 + (idx-focus)*dy - h/2 + rise;
        el.style.width = w.toFixed(2)+'px';
        el.style.opacity = (appear*fade).toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
      });
    }

  }

  function tick(now) {
    if (lastTick !== null) elapsed = (elapsed + now - lastTick) % CYCLE_MS;
    lastTick = now;
    renderReel(reelOffset + elapsed);
    request = requestAnimationFrame(tick);
  }
  function syncReel() {
    cancelAnimationFrame(request);
    lastTick = null;
    if (manualSeekMs !== null || reduced.matches) {
      renderReel(manualSeekMs !== null ? reelOffset + manualSeekMs : reelMode === 'campaign' ? 17250 : 9100);
    } else if (visible && !document.hidden) {
      request = requestAnimationFrame(tick);
    }
    loadTurn();
  }
  window.__seekHeroReel = ms => {
    const local = reelMode === 'campaign' && ms >= reelOffset && ms < 23900 ? ms - reelOffset : ms;
    manualSeekMs = Number.isFinite(ms) ? ((local % CYCLE_MS) + CYCLE_MS) % CYCLE_MS : null;
    syncReel();
  };
  function syncSeekFromUrl() {
    const match = location.hash.match(/^#t=(\d+)$/) || location.search.match(/[?&]t=(\d+)/);
    window.__seekHeroReel(match ? Number(match[1]) : null);
  }
  if (canvasEl) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncReel();
    }).observe(canvasEl);
    new ResizeObserver(syncReel).observe(canvasEl);
    window.addEventListener('hashchange', syncSeekFromUrl);
    document.addEventListener('visibilitychange', syncReel);
    reduced.addEventListener('change', syncReel);
    syncSeekFromUrl();

  }

  document.querySelectorAll('video').forEach(video => {
    const isBanner = video.id === 'campaignBannerVideo' || video.hasAttribute('data-passive-video');
    if (isBanner) { video.muted = true; if (reduced.matches) video.pause(); }
    let onScreen = false;
    const update = () => {
      if (onScreen && !document.hidden && !reduced.matches) {
        video.play().catch(() => { if (!isBanner) video.controls = true; });
      } else video.pause();
      if (reduced.matches && !isBanner) video.controls = true;
      if (isBanner) video.controls = false;
    };
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    }).observe(video);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
  });

  // 2. Intro "更多+" Toggle
  const moreBtn = document.querySelector('[data-udl-more]');
  if (moreBtn) {
    let expanded = false;
    moreBtn.addEventListener('click', () => {
      expanded = !expanded;
      moreBtn.setAttribute('aria-expanded', String(expanded));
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
  const rail = document.querySelector('.sticky-chapter-inner');
  let active = -1;
  function updateNav() {
    const line = Math.max(80, innerHeight * 0.25);
    const index = Math.max(0, secEls.filter(section => section.getBoundingClientRect().top <= line).length - 1);
    if (active === index) return;
    active = index;
    navLinks.forEach((link, i) => {
      link.classList.toggle('active', i === index);
      if (i === index) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    const current = navLinks[index];
    if (!current || !rail) return;
    rail.scrollTo({ left: current.offsetLeft + (current.offsetWidth - rail.clientWidth) / 2,
      behavior: reduced.matches ? 'instant' : 'smooth' });
  }
  window.addEventListener('scroll', updateNav, { passive: true });
  window.addEventListener('resize', updateNav);
  updateNav();

  function onSwipe(el, change) {
    if (!el) return;
    let start;
    el.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    el.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.5)) {
        if (e.cancelable) e.preventDefault();
        change(dx < 0 ? 1 : -1);
      }
    }, { passive: false });
  }
  function onArrow(el, change) {
    if (!el) return;
    el.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        change(e.key === 'ArrowRight' ? 1 : -1);
      }
    });
  }

  // 4. 3-Card Spring Fan Deck
  const fanCards = Array.from(document.querySelectorAll('.fan-card'));
  const fanPills = Array.from(document.querySelectorAll('[data-fan-pick]'));
  let fanCenter = 1;

  function renderFan(centerIdx) {
    fanCenter = centerIdx;
    const leftIdx = (centerIdx + 2) % 3;
    fanCards.forEach((card) => {
      const idx = Number(card.dataset.fanIdx);
      const pos = idx === centerIdx ? 'center' : idx === leftIdx ? 'left' : 'right';
      card.setAttribute('data-pos', pos);
    });
    fanPills.forEach((p, i) => {
      p.classList.toggle('is-active', i === centerIdx);
      p.setAttribute('aria-pressed', String(i === centerIdx));
    });
  }

  fanCards.forEach((card) => {
    const idx = Number(card.dataset.fanIdx);
    card.addEventListener('click', () => {
      if (fanCenter === idx) {
        openLightbox(card);
      } else {
        renderFan(idx);
      }
    });
  });
  fanPills.forEach((p) => p.addEventListener('click', () => renderFan(Number(p.dataset.fanPick))));

  const nextFan = dir => renderFan((fanCenter + dir + 3) % 3);
  onSwipe(document.getElementById('fanDeck'), nextFan);
  onArrow(document.querySelector('.fan-stage-box'), dir => {
    nextFan(dir);
    fanCards[fanCenter].focus({preventScroll: true});
  });
  renderFan(fanCenter);

  // 5. Non-interactive 3D poster procession. A continuous phase, no discrete slide changes.
  const courseReel = document.getElementById('courseReel');
  if (courseReel) {
    const cards = Array.from(courseReel.querySelectorAll('.course-reel-card'));
    const n = cards.length;
    let phase = 1, visible = false, raf = 0, last = null, cardW = 0;
    const period = 4200;
    function drawCourseReel() {
      if (!cardW || reduced.matches) return;
      cards.forEach((card, index) => {
        // Wrap only behind the invisible ends, so every poster enters and exits continuously.
        const d = ((index - phase + n / 2) % n + n) % n - n / 2;
        const a = Math.abs(d);
        const x = d * cardW * 1.105;
        const z = -cardW * 0.245 * d * d;
        const angle = Math.max(-68, Math.min(68, 25 * d));
        const opacity = 1 - clamp01((a - 2.65) / 0.55);
        card.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(3)}px, 0, ${z.toFixed(3)}px) rotateY(${angle.toFixed(3)}deg)`;
        card.style.opacity = opacity.toFixed(3);
        card.style.visibility = opacity <= 0 ? 'hidden' : 'visible';
      });
    }
    function measureCourseReel() {
      if (reduced.matches) {
        courseReel.classList.remove('is-motion');
        cards.forEach(card => { card.removeAttribute('style'); });
        return;
      }
      courseReel.classList.add('is-motion');
      const w = courseReel.clientWidth;
      const h = courseReel.clientHeight;
      cardW = Math.min(w * (w < 660 ? .56 : .268), h * .57);
      courseReel.style.setProperty('--course-width', cardW + 'px');
      drawCourseReel();
    }
    function courseTick(now) {
      raf = 0;
      if (!visible || document.hidden || reduced.matches) { last = null; return; }
      if (last !== null) phase = (phase + Math.min(50, now - last) / period) % n;
      last = now;
      drawCourseReel();
      raf = requestAnimationFrame(courseTick);
    }
    function syncCourseMotion() {
      if (visible && !document.hidden && !reduced.matches) {
        if (!raf) { last = null; raf = requestAnimationFrame(courseTick); }
      } else {
        if (raf) cancelAnimationFrame(raf);
        raf = 0; last = null;
      }
    }
    measureCourseReel();
    new ResizeObserver(measureCourseReel).observe(courseReel);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncCourseMotion();
    }).observe(courseReel);
    document.addEventListener('visibilitychange', syncCourseMotion);
    reduced.addEventListener('change', () => { measureCourseReel(); syncCourseMotion(); });
  }

  // Legacy curved coverflow support for earlier previews.

  const corridorViewport = document.getElementById('corridorViewport');
  const corridorTitle = document.getElementById('corridorTitle');
  const corridorSub = document.getElementById('corridorSub');
  let corridorIdx = 0;
  let corridorAuto = null;

  if (corridorViewport) {
    corridorViewport.innerHTML = CORRIDOR_DATA.map(
      (item, i) => `<button type="button" class="corridor-item" data-cidx="${i}" data-original="${item.src}"><img src="${cardUrl(item.src)}" alt="${item.title}" loading="lazy" /></button>`
    ).join('');
    const items = Array.from(corridorViewport.querySelectorAll('.corridor-item'));

    function layoutCorridor() {
      const n = items.length;
      const isNarrow = window.innerWidth < 720;
      const stepX = isNarrow ? Math.min(165, innerWidth * 0.42) : 275;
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
        el.tabIndex = abs === 0 ? 0 : -1;
        el.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      });
      const cur = CORRIDOR_DATA[corridorIdx];
      if (corridorTitle) corridorTitle.textContent = cur.title;
      if (corridorSub) corridorSub.textContent = cur.sub;
    }

    const stage = document.getElementById('corridorStage');
    let within = false, hovered = false, interacted = false;
    function advance(direction, automatic = false) {
      corridorIdx = (corridorIdx + direction + items.length) % items.length;
      if (!automatic) interacted = true;
      layoutCorridor();
      resetAuto();
    }
    function resetAuto() {
      clearTimeout(corridorAuto);
      if (!within || reduced.matches || document.hidden || hovered || interacted ||
          stage.matches(':focus-within') || document.querySelector('.lightbox[open]')) return;
      corridorAuto = setTimeout(() => advance(1, true), 4800);
    }
    items.forEach((el, i) => el.addEventListener('click', () => {
      if (i === corridorIdx) openLightbox(el);
      else advance(i - corridorIdx);
    }));
    document.getElementById('corridorPrev').addEventListener('click', () => advance(-1));
    document.getElementById('corridorNext').addEventListener('click', () => advance(1));
    onSwipe(corridorViewport, advance);
    onArrow(stage, dir => {
      advance(dir);
      items[corridorIdx].focus({preventScroll: true});
    });
    stage.addEventListener('pointerenter', e => { hovered = e.pointerType === 'mouse'; resetAuto(); });
    stage.addEventListener('pointerleave', () => { hovered = false; resetAuto(); });
    stage.addEventListener('focusin', resetAuto);
    stage.addEventListener('focusout', () => requestAnimationFrame(resetAuto));
    document.addEventListener('visibilitychange', resetAuto);
    document.addEventListener('previewchange', resetAuto);
    reduced.addEventListener('change', resetAuto);
    new IntersectionObserver(([entry]) => {
      within = entry.isIntersecting;
      if (!within) interacted = false;
      resetAuto();
    }).observe(stage);
    window.addEventListener('resize', layoutCorridor);
    layoutCorridor();
  }

  // Native modal handles focus containment, Escape and inert background.
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  let opener;
  function openLightbox(el) {
    opener = el;
    const img = el.querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    if (el.dataset.original || img.srcset) {
      const full = new Image();
      full.src = el.dataset.original || img.src;
      full.decode().then(() => {
        if (lb.open && opener === el) lbImg.src = full.src;
      }).catch(() => {}); // Retain the card if the full-size file is unavailable.
    }
    lbImg.alt = img.alt;
    lb.inert = false;
    lb.removeAttribute('aria-hidden');
    lb.showModal();
    document.documentElement.classList.add('preview-open');
    document.dispatchEvent(new Event('previewchange'));
  }
  lb.addEventListener('close', () => {
    lb.inert = true;
    lb.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('preview-open');
    opener?.focus({ preventScroll: true });
    document.dispatchEvent(new Event('previewchange'));
  });
  document.querySelectorAll('[data-zoom]').forEach(el => {
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-haspopup', 'dialog');
    el.addEventListener('click', () => openLightbox(el));
    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(el);
      }
    });
  });
  document.getElementById('lightboxClose').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

  // 7. Editorial "更多 +" Expandable Header Toggle
  document.querySelectorAll('.udl-editorial-block').forEach((block) => {
    const btn = block.querySelector('.udl-more-toggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const expanded = block.classList.toggle('is-expanded');
      btn.setAttribute('aria-expanded', String(expanded));
      btn.textContent = expanded ? '收起 −' : '更多 +';
    });
  });

  // 8. Bottom Scroll-to-Top
  document.getElementById('caseScrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced.matches ? 'instant' : 'smooth' });
  });
})();
