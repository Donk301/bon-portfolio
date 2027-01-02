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
      <header class="dw-header">
        <div class="dw-header-left">
          <span class="dw-eyebrow">DENGWO · 等我 1.0</span>
          <h2 class="dw-title">等我 · 城市地标点亮与留声小程序</h2>
        </div>
        <div class="dw-header-right">
          <span class="dw-meta-pill">微信小程序</span>
          <span class="dw-meta-pill">UI / 3D 徽章 / 玻璃质感</span>
        </div>
      </header>

      <div class="dw-stack">
        <figure class="dw-plate dw-plate--hero">
          <img src="${heroPlate.src}" alt="${heroPlate.alt}" width="1920" height="1080" style="aspect-ratio:16/9" loading="eager" decoding="async" />
        </figure>

        <div class="dw-intro" style="position:relative;overflow:hidden;background:#ffffff;padding:clamp(44px,5.2vw,76px) clamp(28px,5.5vw,76px) clamp(48px,5.6vw,84px);border-top:none;border-bottom:1px solid rgba(20,24,31,0.06);">
          <svg aria-hidden="true" viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice"
            style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <g fill="none" stroke="rgba(46, 110, 230, 0.24)" stroke-width="1.6">
              <circle cx="530" cy="655" r="440" />
              <circle cx="965" cy="-45" r="410" />
              <circle cx="1185" cy="560" r="320" />
            </g>
          </svg>
          <div style="position:relative;z-index:1;display:flex;flex-direction:column;justify-content:space-between;min-height:clamp(260px,28vw,390px);">
            <div>
              <span style="display:inline-flex;align-items:center;padding:8px 22px;border-radius:999px;border:1px solid rgba(20,24,31,0.16);background:rgba(255,255,255,0.86);font-size:14px;font-weight:500;color:#222832;letter-spacing:0.04em;">视觉与体验</span>
            </div>
            <div style="max-width:820px;margin-top:clamp(72px,11vw,148px);">
              <h3 style="margin:0 0 18px;font-size:clamp(20px,2.2vw,28px);font-weight:600;letter-spacing:-0.015em;line-height:1.35;color:#14181f;">等我 · 城市地标点亮与留声小程序</h3>
              <p style="margin:0;font-size:clamp(14px,1.25vw,16px);font-weight:400;line-height:1.85;color:#7a828f;">在产品设计中，我们把“走到现场，才算到过”的仪式感真正还给城市漫游：亲脚走进地标 350 米范围内触发点亮感应，用独立微缩 3D 徽章定格街角光影，把日落海风与老电车旁的 30 秒现场留声装进口袋，留给下一个路过这里的人。</p>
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
