/* ============================================================================
   DENGWO · 等我 — Studio 2K UI Showcase (Kalan Editorial Packaging)
   Light, airy frosted-glass & 3D studio showcase spliced below 拾光公园
   ============================================================================ */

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
      <video muted loop playsinline preload="metadata" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="等我 · 地图探索与 3D 地标点亮动效"
        poster="./assets/dengwo-ui/map-poster.jpg?v=4"
        src="./assets/dengwo-ui/map-loop.mp4?v=4"></video>
    </figure>`;
  const footprintsDuoReel = `
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="metadata" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="35 枚足迹与星海湾广场现场留声 · 双机联动动效"
        poster="./assets/dengwo-ui/footprints-poster.jpg?v=3"
        src="./assets/dengwo-ui/footprints-loop.mp4?v=3"></video>
    </figure>`;
  const motionReels = `
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="metadata" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="漫游印记 · 卡片交互动效"
        poster="./assets/dengwo-ui/memory-poster.jpg"
        src="./assets/dengwo-ui/memory-loop.mp4"></video>
    </figure>
    <figure class="dw-plate" data-dw-motion>
      <video muted loop playsinline preload="metadata" width="1920" height="1080"
        style="display:block;width:100%;height:auto;aspect-ratio:16/9"
        aria-label="周末海风漫游 · 卡片与徽章交互动效"
        poster="./assets/dengwo-ui/weekend-poster.jpg?v=2"
        src="./assets/dengwo-ui/weekend-loop.mp4?v=2"></video>
    </figure>`;
  const heroPlate = PLATES[0];
  const restPlates = PLATES.slice(1);

  return `
    <section class="dw-showcase" data-dw-showcase aria-label="等我小程序 UI 设计展示">
      <div aria-hidden="true" style="display:flex;align-items:center;justify-content:center;gap:22px;padding:clamp(64px,7vw,96px) clamp(24px,5vw,64px);background:#ffffff;">
        <span style="flex:1;max-width:220px;height:1px;background:linear-gradient(90deg,rgba(20,24,31,0) 0%,rgba(20,24,31,0.14) 100%);"></span>
        <div style="display:inline-flex;align-items:center;gap:14px;padding:10px 20px;border-radius:999px;background:#fafbfd;border:1px solid rgba(20,24,31,0.08);box-shadow:0 6px 20px rgba(20,24,31,0.04);">
          <span style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;letter-spacing:0.12em;color:#8a94a6;">01</span>
          <svg width="86" height="22" viewBox="0 0 86 22" fill="none" style="display:block;">
            <!-- Case 01: 拾光公园 mint 4-point star -->
            <path d="M11 3.5L12.9 9.1L18.5 11L12.9 12.9L11 18.5L9.1 12.9L3.5 11L9.1 9.1L11 3.5Z" fill="#3EE09B"/>
            <!-- Editorial double-slash chapter bridge -->
            <path d="M37 16.5L43 5.5" stroke="#14181F" stroke-opacity="0.28" stroke-width="1.4" stroke-linecap="round"/>
            <path d="M44 16.5L50 5.5" stroke="#14181F" stroke-opacity="0.28" stroke-width="1.4" stroke-linecap="round"/>
            <!-- Subtle arc linking 01 -> 02 -->
            <path d="M21 11C28 4 58 4 65 11" stroke="rgba(46,110,230,0.22)" stroke-width="1.2" stroke-dasharray="2.5 3" stroke-linecap="round"/>
            <!-- Case 02: 等我 cobalt scalloped badge dot -->
            <path d="M75 4.2C76.2 4.2 77 5.2 78 5.6C79 6 80.2 5.7 81 6.5C81.8 7.3 81.5 8.5 81.9 9.5C82.3 10.5 83.2 11.2 83.2 12.4C83.2 13.6 82.3 14.3 81.9 15.3C81.5 16.3 81.8 17.5 81 18.3C80.2 19.1 79 18.8 78 19.2C77 19.6 76.2 20.6 75 20.6C73.8 20.6 73 19.6 72 19.2C71 18.8 69.8 19.1 69 18.3C68.2 17.5 68.5 16.3 68.1 15.3C67.7 14.3 66.8 13.6 66.8 12.4C66.8 11.2 67.7 10.5 68.1 9.5C68.5 8.5 68.2 7.3 69 6.5C69.8 5.7 71 6 72 5.6C73 5.2 73.8 4.2 75 4.2Z" transform="translate(0 -1.4)" fill="#2E6EE6"/>
            <circle cx="77.2" cy="8.5" r="1.4" fill="#FFD633"/>
          </svg>
          <span style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;letter-spacing:0.12em;color:#2E6EE6;font-weight:600;">02</span>
        </div>
        <span style="flex:1;max-width:220px;height:1px;background:linear-gradient(90deg,rgba(20,24,31,0.14) 0%,rgba(20,24,31,0) 100%);"></span>
      </div>

      <div class="dw-stack">
        <figure class="dw-plate dw-plate--hero">
          <img src="${heroPlate.src}" alt="${heroPlate.alt}" width="1920" height="1080" style="aspect-ratio:16/9" loading="eager" decoding="async" />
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
          <div style="position:relative;z-index:1;display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(420px,44vw,620px);">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;">
              <span style="display:inline-flex;align-items:center;padding:8px 22px;border-radius:999px;border:1px solid rgba(255,255,255,0.20);background:rgba(255,255,255,0.04);font-size:13.5px;font-weight:500;color:rgba(245,248,252,0.92);letter-spacing:0.08em;">DENGWO · 视觉与体验</span>
              <span style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11.5px;letter-spacing:0.16em;color:rgba(218,228,242,0.34);">CASE 02</span>
            </div>
            <div style="max-width:780px;margin-top:clamp(96px,13vw,184px);">
              <h3 style="margin:0 0 26px;font-size:clamp(26px,3.1vw,42px);font-weight:600;letter-spacing:-0.02em;line-height:1.28;color:#f7faff;">走到现场，才算真正到过。</h3>
              <p style="margin:0 0 18px;font-size:clamp(14.5px,1.3vw,17.5px);font-weight:400;line-height:1.88;color:rgba(222,232,246,0.78);">「等我」是一款围绕城市漫游打造的地标点亮与现场留声小程序。我们把轻快的空间仪式感还给每一次出发——当脚步走入地标 350 米范围内，即可触发近场感应，点亮专属微缩 3D 徽章。</p>
              <p style="margin:0;font-size:clamp(14.5px,1.3vw,17.5px);font-weight:400;line-height:1.88;color:rgba(218,228,242,0.62);">你也可以录下海风、老电车与街角的 30 秒现场声景，将此刻的光影与温度留在原地，等待下一位路过的同行者轻触聆听。</p>
              <div style="display:flex;flex-wrap:wrap;gap:24px;margin-top:36px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.08);font-family:'JetBrains Mono','Noto Sans SC',monospace;font-size:12px;letter-spacing:0.08em;color:rgba(168,214,248,0.62);">
                <span>350M 近场点亮</span>
                <span>微缩 3D 徽章</span>
                <span>30S 现场留声</span>
                <span>城市漫游足迹</span>
              </div>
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
          <img src="${plate.src}" alt="${plate.alt}" width="1920" height="1080" style="aspect-ratio:16/9" loading="lazy" decoding="async" />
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
