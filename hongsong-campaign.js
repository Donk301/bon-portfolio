(() => {
  // 1. Opening 4-Act Hero Motion Stage (1:1 首屏动画.mov)
  const acts = Array.from(document.querySelectorAll('.reel-act'));
  const actBtns = Array.from(document.querySelectorAll('[data-act-btn]'));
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
        const stepY = ((i % 7) - 3) * 26;
        return `<div class="cascade-card" style="--step-y:${stepY}px"><img src="${src}" alt="红松盛典海报" loading="eager" /></div>`;
      })
      .join('');
  }

  const ACT_DURATIONS = [2800, 2200, 3200, 5200];
  let currentAct = 0;
  let actTimer = null;
  let cascadeOffset = 0;

  function setAct(idx) {
    currentAct = idx % acts.length;
    acts.forEach((el, i) => el.classList.toggle('is-active', i === currentAct));
    actBtns.forEach((b, i) => b.classList.toggle('is-active', i === currentAct));
    if (actTimer) clearTimeout(actTimer);
    actTimer = setTimeout(() => setAct(currentAct + 1), ACT_DURATIONS[currentAct]);
  }

  actBtns.forEach((btn) => {
    btn.addEventListener('click', () => setAct(Number(btn.dataset.actBtn)));
  });
  setAct(0);

  let lastTs = performance.now();
  function tickCascade(now) {
    const dt = Math.min(50, now - lastTs);
    lastTs = now;
    if (cascadeTrack && currentAct === 3) {
      cascadeOffset += (dt * 68) / 1000;
      const half = cascadeTrack.scrollWidth / 2;
      if (half > 0 && cascadeOffset >= half) cascadeOffset -= half;
      cascadeTrack.style.transform = `translate3d(${-cascadeOffset}px, 0, 0)`;
    }
    requestAnimationFrame(tickCascade);
  }
  requestAnimationFrame(tickCascade);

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
    { src: './assets/hongsong-campaign/corridor-02-calligraphy.jpg', title: '书画分会场 · 国潮粗陶青瓷风', sub: '博物馆级粗陶泥土 × 青铜绿釉微缩文物 × 石刻国风立体大字' },
    { src: './assets/hongsong-campaign/corridor-03-painting.jpg', title: '国画分会场 · 宋瓷青绿釉面风', sub: '冰裂纹青瓷折扇 × 矿物彩微缩庭院 × 宋韵毛笔雕塑字体' },
    { src: './assets/hongsong-campaign/corridor-04-piano.jpg', title: '电子琴乐坊 · 积木拼搭夜宴风', sub: '璀璨烟花夜空 × 发光积木琴键牌楼 × 斜切动感庆典字体' },
    { src: './assets/hongsong-campaign/corridor-05-tea.jpg', title: '茶道养生场 · 微缩暖灯茶馆风', sub: '夜幕街景剖面 × 屋顶巨型毛绒橘猫 × 双行白色云朵立体字' },
    { src: './assets/hongsong-campaign/corridor-06-travel.jpg', title: '银发旅拍场 · 羊羔绒软陶漫游风', sub: '暖阳微缩山居 × 羊羔绒白发旅拍小人 × 焦糖饼干立体字' },
    { src: './assets/hongsong-campaign/corridor-07-wellness.jpg', title: '八段锦养生 · 晨光玉石丝绒风', sub: '薄雾松林露台 × 温润玉釉太极云纹 × 清雅双行玉雕大字' },
    { src: './assets/hongsong-campaign/corridor-08-gala.jpg', title: '年度松友盛典 · 鎏金毛绒剧场风', sub: '红丝绒剧场聚光灯 × 白发毛绒小人高举金杯 × 鎏金立体大字' },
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
