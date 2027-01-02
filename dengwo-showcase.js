/* ============================================================================
   DENGWO · 等我 — Studio 2K UI Showcase (Kalan Editorial Packaging)
   Light, airy frosted-glass & 3D studio showcase spliced below 拾光公园
   ============================================================================ */

const PLATES = [
  {
    id: 'hero',
    src: 'assets/dengwo-ui/plates/plate-01-hero.jpg?v=4',
    alt: '等我 — 城市足迹与留声 3D 玻璃视觉主屏',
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

        <div class="dw-intro">
          <div class="dw-intro-inner">
            <div class="dw-intro-head">
              <span class="dw-intro-kicker">等我 · 城市足迹</span>
              <h3 class="dw-intro-headline">走到现场，才算到过。</h3>
              <p class="dw-intro-sub">走近一点，听见这座城。把真实抵达的街角光影、3D 微缩地标与现场留声装进口袋。</p>
            </div>
            <div class="dw-pillars">
              <article class="dw-pillar">
                <span class="dw-pillar-num">01</span>
                <h4 class="dw-pillar-title">真实抵达</h4>
                <p class="dw-pillar-desc">走进地标 350 米范围内触发感应，亲脚踏上那条街才算真正点亮。</p>
              </article>
              <article class="dw-pillar">
                <span class="dw-pillar-num">02</span>
                <h4 class="dw-pillar-title">3D 地标徽章</h4>
                <p class="dw-pillar-desc">每座城市地标定制独立微缩 3D 雕塑，点亮即可收入专属图鉴。</p>
              </article>
              <article class="dw-pillar">
                <span class="dw-pillar-num">03</span>
                <h4 class="dw-pillar-title">留声卡片</h4>
                <p class="dw-pillar-desc">在日落海风与老电车旁录下一段 30 秒语音，留给下一个路过的人。</p>
              </article>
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
