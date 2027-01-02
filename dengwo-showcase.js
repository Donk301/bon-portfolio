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
      <div class="dw-chapter-cut" aria-label="从 01 拾光公园 切换至 02 等我">
        <style>
          .dw-chapter-cut {
            position: relative;
            width: 100%;
            height: clamp(220px, 24vw, 340px);
            overflow: hidden;
            background: #F6F8FB;
            border-top: 1px solid rgba(16, 20, 28, 0.08);
            border-bottom: 1px solid rgba(16, 20, 28, 0.08);
            display: grid;
            grid-template-columns: 1fr 1fr;
            align-items: center;
            font-family: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
            -webkit-font-smoothing: antialiased;
            user-select: none;
          }
          /* Bold diagonal chapter-shift split backdrop: Shiguang Mint mist -> Dengwo Cobalt mist */
          .dw-cc-bg-left {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, #F3FAF7 0%, #F7FAF9 100%);
            clip-path: polygon(0 0, 54% 0, 46% 100%, 0 100%);
            pointer-events: none;
          }
          .dw-cc-bg-right {
            position: absolute;
            inset: 0;
            background: linear-gradient(135deg, #F2F6FE 0%, #EBF2FE 100%);
            clip-path: polygon(54% 0, 100% 0, 100% 100%, 46% 100%);
            pointer-events: none;
          }
          /* Razor-sharp diagonal architectural slash locked 1:1 to polygon(54% 0 -> 46% 100%) */
          .dw-cc-slash-svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 3;
          }
          .dw-cc-side {
            position: relative;
            z-index: 2;
            height: 100%;
            padding: 0 clamp(28px, 6.5vw, 112px);
            display: flex;
            align-items: center;
          }
          .dw-cc-left {
            justify-content: flex-start;
            gap: clamp(16px, 2.4vw, 36px);
          }
          .dw-cc-right {
            justify-content: flex-end;
            gap: clamp(16px, 2.4vw, 36px);
            text-align: right;
          }
          .dw-cc-num {
            font-size: clamp(64px, 9.6vw, 148px);
            font-weight: 300;
            letter-spacing: -0.05em;
            line-height: 0.9;
            font-variant-numeric: tabular-nums;
          }
          .dw-cc-num-01 { color: rgba(20, 28, 36, 0.14); }
          .dw-cc-num-02 { color: #11151C; font-weight: 500; }
          .dw-cc-info {
            display: flex;
            flex-direction: column;
            gap: clamp(6px, 0.8vw, 12px);
          }
          .dw-cc-dir {
            font-family: 'JetBrains Mono', ui-monospace, monospace;
            font-size: clamp(10px, 0.9vw, 13px);
            letter-spacing: 0.14em;
            color: rgba(20, 28, 36, 0.42);
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .dw-cc-right .dw-cc-dir {
            justify-content: flex-end;
            color: #2E6EE6;
            font-weight: 600;
          }
          .dw-cc-name {
            font-size: clamp(18px, 2.2vw, 32px);
            font-weight: 600;
            letter-spacing: -0.015em;
            display: inline-flex;
            align-items: center;
            gap: clamp(8px, 1vw, 14px);
          }
          .dw-cc-left .dw-cc-name { color: rgba(20, 28, 36, 0.48); }
          .dw-cc-right .dw-cc-name { color: #11151C; justify-content: flex-end; }
          .dw-cc-arrow-down {
            display: inline-block;
            animation: dwCcBob 2.2s cubic-bezier(0.45, 0.05, 0.55, 0.95) infinite;
          }
          @keyframes dwCcBob {
            0%, 100% { transform: translateY(0); }
            50%      { transform: translateY(4px); }
          }
          @media (prefers-reduced-motion: reduce) {
            .dw-cc-arrow-down { animation: none; }
          }
        </style>
        <div class="dw-cc-bg-left" aria-hidden="true"></div>
        <div class="dw-cc-bg-right" aria-hidden="true"></div>
        <svg class="dw-cc-slash-svg" aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100">
          <defs>
            <linearGradient id="dwCcSlashGrad" x1="54" y1="0" x2="46" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#3EE09B" stop-opacity="0.32" />
              <stop offset="50%" stop-color="#14181F" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#2E6EE6" stop-opacity="0.45" />
            </linearGradient>
          </defs>
          <line x1="54" y1="0" x2="46" y2="100" stroke="url(#dwCcSlashGrad)" stroke-width="1.5" vector-effect="non-scaling-stroke" />
        </svg>

        <div class="dw-cc-side dw-cc-left">
          <span class="dw-cc-num dw-cc-num-01">01</span>
          <div class="dw-cc-info">
            <span class="dw-cc-dir">↑ PREV</span>
            <span class="dw-cc-name">
              <svg width="20" height="20" viewBox="0 0 22 22" fill="none" style="flex-shrink:0;">
                <path d="M11 2L13.3 8.7L20 11L13.3 13.3L11 20L8.7 13.3L2 11L8.7 8.7L11 2Z" fill="#3EE09B"/>
              </svg>
              拾光公园
            </span>
          </div>
        </div>

        <div class="dw-cc-side dw-cc-right">
          <div class="dw-cc-info">
            <span class="dw-cc-dir">NEXT <span class="dw-cc-arrow-down">↓</span></span>
            <span class="dw-cc-name">
              等我
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;">
                <path d="M12 2.2C13.5 2.2 14.5 3.4 15.8 3.9C17.1 4.4 18.6 4.1 19.6 5.1C20.6 6.1 20.3 7.6 20.8 8.9C21.3 10.2 22.5 11.2 22.5 12.7C22.5 14.2 21.3 15.2 20.8 16.5C20.3 17.8 20.6 19.3 19.6 20.3C18.6 21.3 17.1 21 15.8 21.5C14.5 22 13.5 23.2 12 23.2C10.5 23.2 9.5 22 8.2 21.5C6.9 21 5.4 21.3 4.4 20.3C3.4 19.3 3.7 17.8 3.2 16.5C2.7 15.2 1.5 14.2 1.5 12.7C1.5 11.2 2.7 10.2 3.2 8.9C3.7 7.6 3.4 6.1 4.4 5.1C5.4 4.1 6.9 4.4 8.2 3.9C9.5 3.4 10.5 2.2 12 2.2Z" transform="translate(0 -0.7)" fill="#2E6EE6"/>
                <circle cx="15.2" cy="8.2" r="1.8" fill="#FFD633"/>
              </svg>
            </span>
          </div>
          <span class="dw-cc-num dw-cc-num-02">02</span>
        </div>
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
    cleanup.disconnect();
    reduced.removeEventListener('change', syncAll);
    document.removeEventListener('visibilitychange', syncAll);
  });
  cleanup.observe(root, {childList: true, subtree: true});
}
