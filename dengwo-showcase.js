/* ============================================================================
   DENGWO · 等我 — Investor-Grade Immersive UI & Motion Showcase
   - Silent auto-looping 1080p Omni 1.2 Flash motion plates (zero control bars)
   - Live interactive 350m radar + 3D miniature landmark sculpture showcase
   - Scroll-driven spring reveals & cursor-reactive glass sheen
   ============================================================================ */

const LANDMARKS = [
  {
    id: 'xinghai',
    name: '星海湾大桥',
    city: '滨海',
    distance: '120m',
    voice: '海风留声 · 0:30',
    img: 'assets/dengwo-ui/xinghai.png',
    tint: 'rgba(59, 130, 246, 0.14)',
    accent: '#2563EB',
  },
  {
    id: 'wukang',
    name: '武康大楼',
    city: '上海',
    distance: '85m',
    voice: '梧桐街声 · 0:24',
    img: 'assets/dengwo-ui/wukang.png',
    tint: 'rgba(224, 122, 95, 0.14)',
    accent: '#D96B4F',
  },
  {
    id: 'tram201',
    name: '201 老电车',
    city: '滨海',
    distance: '210m',
    voice: '叮当轨道 · 0:18',
    img: 'assets/dengwo-ui/tram201.png',
    tint: 'rgba(234, 179, 8, 0.14)',
    accent: '#CA8A04',
  },
  {
    id: 'oriental_pearl',
    name: '东方明珠',
    city: '上海',
    distance: '310m',
    voice: '江畔晚风 · 0:28',
    img: 'assets/dengwo-ui/oriental_pearl.png',
    tint: 'rgba(236, 72, 153, 0.13)',
    accent: '#DB2777',
  },
  {
    id: 'forbidden_city',
    name: '故宫角楼',
    city: '北京',
    distance: '140m',
    voice: '护城河畔 · 0:22',
    img: 'assets/dengwo-ui/forbidden_city.png',
    tint: 'rgba(194, 65, 12, 0.13)',
    accent: '#C2410C',
  },
  {
    id: 'panda_ifs',
    name: 'IFS 熊猫',
    city: '成都',
    distance: '60m',
    voice: '春熙街景 · 0:19',
    img: 'assets/dengwo-ui/panda_ifs.png',
    tint: 'rgba(16, 185, 129, 0.13)',
    accent: '#059669',
  },
];

const CHAPTERS = [
  {
    num: '01',
    kicker: 'DISCOVERY & ARRIVAL',
    title: '抵达与点亮',
    desc: '轻盈通透的 3D 地标卡与街区探索地图，把每一次线下出行变成可收集的惊喜。',
    plates: [
      {
        type: 'image',
        id: 'diy-3d',
        src: 'assets/dengwo-ui/plates/plate-02-diy-3d.jpg?v=4',
        alt: '等我 — 3D 地标点亮与现场印象卡片界面',
      },
      {
        type: 'image',
        id: 'map',
        src: 'assets/dengwo-ui/plates/plate-03-map.jpg?v=4',
        alt: '等我 — 附近探索与城市街区地图界面',
      },
    ],
  },
  {
    num: '02',
    kicker: 'TICKETS, VOICE & 3D LIGHT',
    title: '票根、留声与 3D 光影',
    desc: '把走过的地标压成实体票根，用清透玻璃态承载现场语音与 3D 微缩建筑光影变化。',
    plates: [
      {
        type: 'image',
        id: 'tickets-glass',
        src: 'assets/dengwo-ui/plates/plate-04-tickets-glass.jpg?v=4',
        alt: '等我 — 35 枚足迹票根与冰蓝玻璃态现场留声界面',
      },
      {
        type: 'video',
        id: 'glass-dashboard-motion',
        src: 'assets/dengwo-ui/plates/plate-05-wukang-loop.mp4?v=6',
        poster: 'assets/dengwo-ui/plates/plate-05-glass-dashboard.jpg?v=4',
        alt: '等我 — 我的城市探索看板与 3D 武康大楼动态光影',
      },
    ],
  },
  {
    num: '03',
    kicker: 'MEMORY TRACE & COLLECTION',
    title: '漫游印记与全城图鉴',
    desc: '同行纪念手账、限定徽章盲盒与 16/16 全城收集闭环，让城市漫游天然自带分享欲。',
    plates: [
      {
        type: 'image',
        id: 'memory-trace',
        src: 'assets/dengwo-ui/plates/plate-07-memory-trace.jpg?v=5',
        alt: '等我 — 漫游印记与周末海风纪念手账界面',
      },
      {
        type: 'image',
        id: 'collection-4phones',
        src: 'assets/dengwo-ui/plates/plate-06-collection-4phones.jpg?v=4',
        alt: '等我 — 隐藏彩蛋、老电车专线、邀请同行与全城收集四屏展示',
      },
    ],
  },
];

function renderPlateCard(plate) {
  if (plate.type === 'video') {
    return `
      <figure class="dw-plate-card dw-reveal" data-dw-plate="${plate.id}" data-dw-sheen>
        <div class="dw-plate-media">
          <video
            class="dw-video"
            autoplay
            muted
            loop
            playsinline
            disablepictureinpicture
            disableremoteplayback
            preload="auto"
            poster="${plate.poster}"
            aria-label="${plate.alt}"
          >
            <source src="${plate.src}" type="video/mp4" />
          </video>
          <span class="dw-sheen-layer" aria-hidden="true"></span>
        </div>
      </figure>
    `;
  }
  return `
    <figure class="dw-plate-card dw-reveal" data-dw-plate="${plate.id}" data-dw-sheen>
      <div class="dw-plate-media">
        <img src="${plate.src}" alt="${plate.alt}" loading="lazy" decoding="async" />
        <span class="dw-sheen-layer" aria-hidden="true"></span>
      </div>
    </figure>
  `;
}

export function renderDengwoShowcaseHtml() {
  const first = LANDMARKS[0];

  return `
    <section class="dw-showcase" data-dw-showcase aria-label="等我小程序 UI 与动效展示">
      <header class="dw-header dw-reveal">
        <div class="dw-header-left">
          <span class="dw-eyebrow"><i class="dw-live-dot" aria-hidden="true"></i>DENGWO · 等我 1.0</span>
          <h2 class="dw-title">等我 · 城市地标点亮与留声小程序</h2>
        </div>
        <div class="dw-header-right">
          <span class="dw-meta-pill">微信小程序</span>
          <span class="dw-meta-pill">玻璃质感 · 3D 徽章 · 沉浸动效</span>
        </div>
      </header>

      <!-- Silent Auto-Looping 1080p Hero Motion Stage (Zero Controls) -->
      <div class="dw-hero-stage dw-reveal" data-dw-sheen>
        <div class="dw-hero-frame">
          <video
            class="dw-video"
            autoplay
            muted
            loop
            playsinline
            disablepictureinpicture
            disableremoteplayback
            preload="auto"
            poster="assets/dengwo-ui/plates/plate-01-hero.jpg?v=4"
            aria-label="等我 — 城市足迹与留声 3D 玻璃动态主屏"
          >
            <source src="assets/dengwo-ui/plates/plate-01-hero-loop.mp4?v=6" type="video/mp4" />
          </video>
          <span class="dw-sheen-layer" aria-hidden="true"></span>
        </div>
      </div>

      <!-- Airy Editorial Statement + Interactive 350m 3D Landmark Stage -->
      <div class="dw-spotlight dw-reveal">
        <div class="dw-spotlight-grid">
          <div class="dw-spotlight-copy">
            <span class="dw-kicker">等我 · 城市足迹</span>
            <h3 class="dw-headline">走到现场，<br />才算到过。</h3>
            <p class="dw-lead">
              围绕「真实抵达」重新设计年轻人的城市探索方式——走进地标 350 米自动感应点亮，收藏专属 3D 微缩雕塑，并在现场留下一段 30 秒语音给下一个路过的人。
            </p>

            <div class="dw-mini-pillars">
              <div class="dw-mini-pillar">
                <span class="dw-mini-num">350m</span>
                <span class="dw-mini-label">真实抵达感应</span>
              </div>
              <div class="dw-mini-pillar">
                <span class="dw-mini-num">3D</span>
                <span class="dw-mini-label">城市微缩徽章</span>
              </div>
              <div class="dw-mini-pillar">
                <span class="dw-mini-num">30s</span>
                <span class="dw-mini-label">现场海风留声</span>
              </div>
            </div>
          </div>

          <!-- Interactive 3D Landmark Radar Stage -->
          <div class="dw-radar-card" data-dw-radar style="--dw-tint:${first.tint};--dw-accent:${first.accent};">
            <div class="dw-radar-top">
              <span class="dw-radar-pill">
                <i class="dw-radar-dot" aria-hidden="true"></i>
                <span data-dw-city>${first.city}</span> · <span data-dw-dist>${first.distance}</span> 内已感应
              </span>
              <span class="dw-radar-index" data-dw-idx>01 / 06</span>
            </div>

            <div class="dw-radar-stage" data-dw-tilt>
              <div class="dw-radar-rings" aria-hidden="true">
                <span class="dw-ring dw-ring-1"></span>
                <span class="dw-ring dw-ring-2"></span>
                <span class="dw-ring dw-ring-3"></span>
              </div>
              <div class="dw-badge-float" data-dw-badge-wrap>
                <img
                  class="dw-badge-img"
                  data-dw-badge-img
                  src="${first.img}"
                  alt="${first.name} 3D 微缩地标"
                  decoding="async"
                />
              </div>
              <div class="dw-voice-pill" aria-hidden="true">
                <span class="dw-eq">
                  <i></i><i></i><i></i><i></i><i></i><i></i><i></i>
                </span>
                <span class="dw-voice-text" data-dw-voice>${first.voice}</span>
              </div>
            </div>

            <div class="dw-dock" role="tablist" aria-label="切换 3D 城市地标">
              ${LANDMARKS.map(
                (item, idx) => `
                <button
                  type="button"
                  class="dw-dock-btn ${idx === 0 ? 'is-active' : ''}"
                  role="tab"
                  aria-selected="${idx === 0 ? 'true' : 'false'}"
                  data-dw-landmark="${idx}"
                >
                  <img src="${item.img}" alt="" aria-hidden="true" loading="lazy" />
                  <span>${item.name}</span>
                </button>`
              ).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Curated 3-Chapter Gallery -->
      <div class="dw-chapters">
        ${CHAPTERS.map(
          (ch) => `
          <div class="dw-chapter">
            <div class="dw-chapter-head dw-reveal">
              <div class="dw-chapter-meta">
                <span class="dw-chapter-num">${ch.num}</span>
                <span class="dw-chapter-kicker">${ch.kicker}</span>
              </div>
              <div class="dw-chapter-copy">
                <h3 class="dw-chapter-title">${ch.title}</h3>
                <p class="dw-chapter-desc">${ch.desc}</p>
              </div>
            </div>
            <div class="dw-chapter-plates">
              ${ch.plates.map(renderPlateCard).join('')}
            </div>
          </div>`
        ).join('')}
      </div>
    </section>
  `;
}

export function bindDengwoShowcaseInteractions(root = document) {
  const showcase = root.querySelector('[data-dw-showcase]');
  if (!showcase || showcase.dataset.dwBound === '1') return;
  showcase.dataset.dwBound = '1';

  // 1. Scroll-driven spring reveal
  const revealEls = Array.from(showcase.querySelectorAll('.dw-reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  // 2. Ensure silent seamless videos autoplay cleanly whenever visible
  const videos = Array.from(showcase.querySelectorAll('video.dw-video'));
  videos.forEach((vid) => {
    vid.muted = true;
    vid.loop = true;
    vid.playsInline = true;
    vid.removeAttribute('controls');
    const tryPlay = () => {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    tryPlay();
    vid.addEventListener('canplay', tryPlay, { once: true });
  });

  if ('IntersectionObserver' in window && videos.length) {
    const vio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const v = entry.target;
          if (entry.isIntersecting) {
            const p = v.play();
            if (p && typeof p.catch === 'function') p.catch(() => {});
          } else {
            v.pause();
          }
        });
      },
      { threshold: 0.1 }
    );
    videos.forEach((v) => vio.observe(v));
  }

  // 3. Interactive 3D Landmark Radar Stage (auto-cycle + hover/click + 3D tilt)
  const radarCard = showcase.querySelector('[data-dw-radar]');
  if (radarCard) {
    const imgEl = radarCard.querySelector('[data-dw-badge-img]');
    const wrapEl = radarCard.querySelector('[data-dw-badge-wrap]');
    const cityEl = radarCard.querySelector('[data-dw-city]');
    const distEl = radarCard.querySelector('[data-dw-dist]');
    const voiceEl = radarCard.querySelector('[data-dw-voice]');
    const idxEl = radarCard.querySelector('[data-dw-idx]');
    const tiltStage = radarCard.querySelector('[data-dw-tilt]');
    const dockBtns = Array.from(radarCard.querySelectorAll('[data-dw-landmark]'));

    let currentIdx = 0;
    let paused = false;

    const activate = (nextIdx) => {
      if (nextIdx === currentIdx || !LANDMARKS[nextIdx]) return;
      currentIdx = nextIdx;
      const item = LANDMARKS[nextIdx];

      dockBtns.forEach((btn, i) => {
        const active = i === nextIdx;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      radarCard.style.setProperty('--dw-tint', item.tint);
      radarCard.style.setProperty('--dw-accent', item.accent);

      if (wrapEl) {
        wrapEl.classList.add('is-switching');
        setTimeout(() => {
          if (imgEl) {
            imgEl.src = item.img;
            imgEl.alt = `${item.name} 3D 微缩地标`;
          }
          if (cityEl) cityEl.textContent = item.city;
          if (distEl) distEl.textContent = item.distance;
          if (voiceEl) voiceEl.textContent = item.voice;
          if (idxEl) idxEl.textContent = `${String(nextIdx + 1).padStart(2, '0')} / ${String(LANDMARKS.length).padStart(2, '0')}`;
          requestAnimationFrame(() => wrapEl.classList.remove('is-switching'));
        }, 160);
      }
    };

    dockBtns.forEach((btn) => {
      const idx = Number(btn.getAttribute('data-dw-landmark'));
      btn.addEventListener('click', () => activate(idx));
      btn.addEventListener('mouseenter', () => activate(idx));
    });

    radarCard.addEventListener('mouseenter', () => {
      paused = true;
    });
    radarCard.addEventListener('mouseleave', () => {
      paused = false;
      if (wrapEl) {
        wrapEl.style.setProperty('--tilt-x', '0deg');
        wrapEl.style.setProperty('--tilt-y', '0deg');
      }
    });

    // Pointer-reactive 3D perspective tilt
    if (tiltStage && wrapEl) {
      tiltStage.addEventListener('pointermove', (e) => {
        const rect = tiltStage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        wrapEl.style.setProperty('--tilt-x', `${(-ny * 14).toFixed(2)}deg`);
        wrapEl.style.setProperty('--tilt-y', `${(nx * 16).toFixed(2)}deg`);
      });
      tiltStage.addEventListener('pointerleave', () => {
        wrapEl.style.setProperty('--tilt-x', '0deg');
        wrapEl.style.setProperty('--tilt-y', '0deg');
      });
    }

    const timer = window.setInterval(() => {
      if (!document.body.contains(radarCard)) {
        window.clearInterval(timer);
        return;
      }
      if (!paused) {
        activate((currentIdx + 1) % LANDMARKS.length);
      }
    }, 4200);
  }

  // 4. Cursor-reactive subtle glass sheen on plates
  const sheenCards = Array.from(showcase.querySelectorAll('[data-dw-sheen]'));
  sheenCards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  });
}
