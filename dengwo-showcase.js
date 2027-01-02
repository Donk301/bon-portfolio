/* ============================================================================
   DENGWO · 等我 — Studio 2K UI Showcase (Kalan Editorial Packaging)
   Light, airy frosted-glass & 3D studio showcase spliced below 拾光公园
   ============================================================================ */

import { mediaAttrs } from './image-sources.js?v=1';
const PLATES = [
  {
    id: 'hero',
    src: 'assets/dengwo-ui/hero-cover.jpg?v=3',
    alt: '等我 — 城市足迹与现场留声小程序主视觉',
    afterIntro: true,
  },
  {
    id: 'diy-3d',
    src: 'assets/dengwo-ui/plates/plate-02-diy-3d.jpg?v=4',
    alt: '等我 — 3D 地标点亮与现场印象卡片界面',
  },
  {
    id: 'map',
    src: 'assets/dengwo-ui/plates/plate-03-map.jpg?v=4',
    alt: '等我 — 附近探索与城市街区地图界面',
  },
  {
    id: 'tickets-glass',
    src: 'assets/dengwo-ui/plates/plate-04-tickets-glass.jpg?v=4',
    alt: '等我 — 35 枚足迹票根与冰蓝玻璃态现场留声界面',
  },
  {
    id: 'glass-dashboard',
    src: 'assets/dengwo-ui/plates/plate-05-glass-dashboard.jpg?v=4',
    alt: '等我 — 我的城市探索看板与 3D 武康大楼地标详情',
  },
  {
    id: 'collection-4phones',
    src: 'assets/dengwo-ui/plates/plate-06-collection-4phones.jpg?v=4',
    alt: '等我 — 隐藏彩蛋、老电车专线、邀请同行与全城收集四屏展示',
  },
];

export function renderDengwoShowcaseHtml() {
  const mapReel = `
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="none" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="等我 · 地图探索与 3D 地标点亮动效"
        poster="assets/fast/c18b2046d8ebf8.webp"
        ><source media="(max-width: 700px)" src="./assets/fast/map-loop-854.mp4" type="video/mp4" /><source src="./assets/dengwo-ui/map-loop.mp4?v=4" type="video/mp4"></video>
    </figure>`;
  const footprintsDuoReel = `
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="none" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="35 枚足迹与星海湾广场现场留声 · 双机联动动效"
        poster="assets/fast/2742c1cf116a90.webp"
        ><source media="(max-width: 700px)" src="./assets/fast/footprints-loop-854.mp4" type="video/mp4" /><source src="./assets/dengwo-ui/footprints-loop.mp4?v=3" type="video/mp4"></video>
    </figure>`;
  const motionReels = `
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="none" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="漫游印记 · 卡片交互动效"
        poster="assets/fast/3292c40bab33ca.webp"
        ><source media="(max-width: 700px)" src="./assets/fast/memory-loop-854.mp4" type="video/mp4" /><source src="./assets/dengwo-ui/memory-loop.mp4" type="video/mp4"></video>
    </figure>
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="none" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="周末海风漫游 · 卡片与徽章交互动效"
        poster="assets/fast/d0ac230c116da4.webp"
        ><source media="(max-width: 700px)" src="./assets/fast/weekend-loop-854.mp4" type="video/mp4" /><source src="./assets/dengwo-ui/weekend-loop.mp4?v=2" type="video/mp4"></video>
    </figure>`;
  const heroPlate = PLATES[0];
  const restPlates = PLATES.slice(1);

  return `
    <section class="dw-showcase" data-dw-showcase aria-label="等我小程序 UI 设计展示">
      <div class="dw-route">
        <span class="dw-stop"><sup>01</sup>拾光公园</span>
        <div class="dw-track" aria-hidden="true">
          <svg viewBox="0 0 720 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="dw-ink" x1="0" x2="1" y1="0" y2="0">
                <stop stop-color="#38c995"/><stop offset=".55" stop-color="#649ed2"/><stop offset="1" stop-color="#286aed"/>
              </linearGradient>
            </defs>
            <path d="M0 40 C182 40 211 42 288 50 C413 62 399 5 359 16 C319 27 363 70 454 50 S621 40 720 40"
              pathLength="1" vector-effect="non-scaling-stroke" fill="none" stroke="url(#dw-ink)" stroke-width="1.45"/>
          </svg>
          <svg class="dw-flight" viewBox="0 0 32 32" fill="#306ee6">
            <path d="M2 8.8 30 2 19.5 30l-5-11.1L26 6.2 11.8 16z"/>
          </svg>
        </div>
        <h2 class="dw-stop"><sup>02</sup>等我</h2>
      </div>

      <div class="dw-stack">
        <figure class="dw-plate dw-plate--hero">
          <img ${mediaAttrs(heroPlate.src)} alt="${heroPlate.alt}"  loading="lazy" decoding="async" />
        </figure>

        <div class="dw-intro" style="position:relative;overflow:hidden;background:radial-gradient(ellipse 84% 96% at 76% 18%,#1d232d 0%,#12161d 52%,#0c0e13 100%);padding:clamp(64px,7vw,108px) clamp(32px,6vw,96px) clamp(76px,8vw,118px);border-top:none;border-bottom:1px solid rgba(255,255,255,0.06);">
          <svg aria-hidden="true" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice"
            style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <g fill="none" stroke="rgba(78, 184, 242, 0.28)" stroke-width="1.1">
              <circle cx="430" cy="820" r="520" />
              <circle cx="855" cy="-40" r="470" />
              <circle cx="1185" cy="640" r="390" />
            </g>
          </svg>
          <div aria-hidden="true" style="position:absolute;inset:0;pointer-events:none;opacity:0.04;mix-blend-mode:overlay;background-image:url('data:image/svg+xml,%3Csvg viewBox=%220 0 240 240%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22/%3E%3C/svg%3E');background-size:240px 240px;"></div>
          <div style="position:relative;z-index:1;display:flex;flex-direction:column;justify-content:center;min-height:clamp(420px,44vw,620px);">
            <div style="max-width:720px;">
              <h3 style="margin:0 0 28px;font-size:clamp(28px,3.2vw,44px);font-weight:600;letter-spacing:-0.02em;line-height:1.28;color:#f7faff;">走到现场，才算到过。</h3>
              <p style="margin:0 0 18px;font-size:clamp(15px,1.35vw,18px);font-weight:400;line-height:1.9;color:rgba(222,232,246,0.78);">「等我」是一个给城市漫游准备的小程序。走到地标附近，才能点亮这枚 3D 徽章，不再隔着屏幕云打卡。</p>
              <p style="margin:0;font-size:clamp(15px,1.35vw,18px);font-weight:400;line-height:1.9;color:rgba(218,228,242,0.62);">也可以随手录下 30 秒当下的环境声，留在这个路口，给下一个路过的人听。</p>
            </div>
          </div>
        </div>

        ${restPlates
          .map(
            (plate) =>
              plate.id === 'map'
                ? mapReel
                : plate.id === 'tickets-glass'
                  ? footprintsDuoReel
                  : `
        <figure class="dw-plate" data-dw-plate="${plate.id}">
          <img ${mediaAttrs(plate.src)} alt="${plate.alt}"  loading="lazy" decoding="async" />
        </figure>
        ${plate.id === 'glass-dashboard' ? motionReels : ''}`
          )
          .join('')}
      </div>
    </section>
  `;
}

export function bindDengwoShowcaseInteractions(root) {
  const videos = [...(root?.querySelectorAll('[data-dw-motion] video') || [])];
  if (!videos.length || !window.IntersectionObserver) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const route = root.querySelector('.dw-route');
  let arrival;
  if (route && !reduced.matches && route.animate) {
    const line = route.querySelector('.dw-track path');
    const plane = route.querySelector('.dw-flight');
    const draw = line.animate(
      [{strokeDashoffset: 1}, {strokeDashoffset: 0}],
      {duration: 940, easing: 'cubic-bezier(.32,0,.25,1)', fill: 'backwards'}
    );
    line.style.strokeDasharray = '1 1';
    const land = plane.animate(
      [{opacity: 0, translate: '-9px 3px'}, {opacity: 1, translate: '0 0'}],
      {duration: 260, delay: 690, easing: 'ease-out', fill: 'backwards'}
    );
    draw.pause();
    land.pause();
    arrival = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      arrival.disconnect();
      for (const animation of [draw, land]) {
        if (reduced.matches) animation.cancel();
        else animation.play();
      }
    });
    arrival.observe(route);
  }
  const visibility = new Map(videos.map((v) => [v, false]));
  function syncOne(video) {
    if (visibility.get(video) && !document.hidden && !reduced.matches) {
      video.muted = true;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }
  function syncAll() {
    videos.forEach(syncOne);
  }
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      visibility.set(entry.target, entry.intersectionRatio >= 0.15);
      syncOne(entry.target);
    }
  }, { threshold: [0, 0.15] });
  videos.forEach((v) => observer.observe(v));
  reduced.addEventListener('change', syncAll);
  document.addEventListener('visibilitychange', syncAll);
  const cleanup = new MutationObserver(() => {
    if (videos.some((v) => v.isConnected)) return;
    observer.disconnect();
    arrival?.disconnect();
    cleanup.disconnect();
    reduced.removeEventListener('change', syncAll);
    document.removeEventListener('visibilitychange', syncAll);
  });
  cleanup.observe(root, {childList: true, subtree: true});
}
