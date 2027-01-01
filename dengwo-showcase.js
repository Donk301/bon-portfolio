/**
 * ============================================================================
 * DENGWO 1.0 · Kalan-Style Interactive UI Showcase Module
 * Renders inside 拾光公园 (hongsong-xuetang) right beneath the master showcase
 * ============================================================================
 */

const CITY_SHOWCASE_DATA = {
  coast: {
    name: '滨海',
    landmark: '星海湾广场',
    subtitle: '海岸线日落 · 350m 围栏',
    quote: '「海风经过的地方，总有人为它停留。」',
    badge: '📍 3,284 抵达',
    cover: 'assets/dengwo-ui/xinghai.jpg',
    cover2: 'assets/dengwo-ui/boardwalk.jpg',
    model: 'assets/dengwo-ui/xinghai.png',
    distance: '已进入 350m 围栏',
    list: [
      { name: '星海湾广场', sub: '距离 120m · 可立即点亮', model: 'assets/dengwo-ui/xinghai.png' },
      { name: '跨海大桥观景台', sub: '距离 1.2km · 橘子海机位', model: 'assets/dengwo-ui/bridge.png' },
    ],
  },
  shanghai: {
    name: '上海',
    landmark: '武康大楼',
    subtitle: '梧桐街角 · 350m 围栏',
    quote: '「梧桐树影落下来的时候，整条街都慢了半拍。」',
    badge: '📍 5,120 抵达',
    cover: 'assets/dengwo-ui/venice.jpg',
    cover2: 'assets/dengwo-ui/xinghai.jpg',
    model: 'assets/dengwo-ui/wukang.png',
    distance: '已进入 210m 围栏',
    list: [
      { name: '武康大楼', sub: '距离 210m · 复古红砖地标', model: 'assets/dengwo-ui/wukang.png' },
      { name: '陆家嘴东方明珠', sub: '距离 3.4km · 浦江天际线', model: 'assets/dengwo-ui/oriental_pearl.png' },
    ],
  },
  beijing: {
    name: '北京',
    landmark: '故宫角楼',
    subtitle: '红墙雪落 · 350m 围栏',
    quote: '「护城河畔的鸽哨声，是六百年的慢时间。」',
    badge: '📍 4,690 抵达',
    cover: 'assets/dengwo-ui/boardwalk.jpg',
    cover2: 'assets/dengwo-ui/venice.jpg',
    model: 'assets/dengwo-ui/forbidden_city.png',
    distance: '已进入 180m 围栏',
    list: [
      { name: '故宫角楼', sub: '距离 180m · 紫禁城光影', model: 'assets/dengwo-ui/forbidden_city.png' },
      { name: '天坛祈年殿', sub: '距离 4.1km · 古建苍穹', model: 'assets/dengwo-ui/temple_heaven.png' },
    ],
  },
  chengdu: {
    name: '成都',
    landmark: 'IFS 爬墙熊猫',
    subtitle: '太古里午后 · 350m 围栏',
    quote: '「盖碗茶和银杏风，把日子过成慢慢摇晃的下午。」',
    badge: '📍 3,910 抵达',
    cover: 'assets/dengwo-ui/venice.jpg',
    cover2: 'assets/dengwo-ui/boardwalk.jpg',
    model: 'assets/dengwo-ui/panda_ifs.png',
    distance: '已进入 95m 围栏',
    list: [
      { name: 'IFS 爬墙熊猫', sub: '距离 95m · 城市潮流坐标', model: 'assets/dengwo-ui/panda_ifs.png' },
      { name: '201 老电车专线', sub: '距离 2.8km · 怀旧漫游', model: 'assets/dengwo-ui/tram201.png' },
    ],
  },
};

const CONSOLE_SCENES = [
  { id: 'coast', label: '星海', title: '星海湾 · 3D 徽章', model: 'assets/dengwo-ui/xinghai.png', s1: '滨海 40%', w1: 40, s2: '上海 67%', w2: 67, s3: '北京 20%', w3: 20 },
  { id: 'wukang', label: '武康', title: '武康大楼 · 3D 徽章', model: 'assets/dengwo-ui/wukang.png', s1: '滨海 40%', w1: 40, s2: '上海 85%', w2: 85, s3: '北京 20%', w3: 20 },
  { id: 'tram', label: '电车', title: '201 电车 · 3D 徽章', model: 'assets/dengwo-ui/tram201.png', s1: '滨海 72%', w1: 72, s2: '上海 67%', w2: 67, s3: '北京 20%', w3: 20 },
  { id: 'pearl', label: '明珠', title: '东方明珠 · 3D 徽章', model: 'assets/dengwo-ui/oriental_pearl.png', s1: '滨海 40%', w1: 40, s2: '上海 92%', w2: 92, s3: '北京 35%', w3: 35 },
];

function statusBarHtml(overlay = false) {
  return `
    <div class="dw-status-bar${overlay ? ' is-overlay' : ''}">
      <span>9:41</span>
      <span class="dw-island" aria-hidden="true"></span>
      <span class="dw-status-icons" aria-hidden="true">
        <span class="dw-signal-bars"><i></i><i></i><i></i><i></i></span>
        <span class="dw-battery"></span>
      </span>
    </div>
  `;
}

export function renderDengwoShowcaseHtml() {
  const initCity = CITY_SHOWCASE_DATA.coast;
  return `
  <section class="dw-kalan-root" data-dw-showcase>
    <header class="dw-kalan-header">
      <h2 class="dw-kalan-title">DENGWO GEO-SOCIAL 1.0</h2>
      <span class="dw-kalan-subtag">等我 · 城市地理围栏打卡与 3D 时空社交小程序</span>
    </header>

    <div class="dw-kalan-stack">
      <!-- BAND 1: Luminous Translucent Arc Hero -->
      <div class="dw-band dw-band-hero">
        <div class="dw-hero-arc a1"></div>
        <div class="dw-hero-arc a2"></div>
        <div class="dw-hero-arc a3"></div>
        <span class="dw-hero-wordmark">DENGWO</span>
      </div>

      <!-- BAND 2: Editorial Overview & Objectives -->
      <div class="dw-band dw-band-overview">
        <div class="dw-ov-grid">
          <div>
            <h3 class="dw-ov-name">等我 · 城市地理社交</h3>
            <p class="dw-ov-en">Dengwo Geo-Social Mini Program</p>
          </div>
          <div class="dw-ov-copy">
            <p>真实抵达驱动的城市记忆重构：<br />当多数社交产品陷入“云打卡与算法信息流”的同质化疲惫，我们回归“物理空间真实抵达”这一最朴素的浪漫。以 350m 地理围栏校验与一次性签到凭证为核心，只有当你真正站在那片海风与街角前，才能点亮专属 3D 地标徽章并留下声音与文字。</p>
            <p class="is-sub">Built on Apple Obsidian × Liquid Glass design tokens with Haversine geo-fence verification, 3D landmark collectibles, and spatial voice capsules—turning every real-world arrival into a calm, lasting city memory.</p>
          </div>
        </div>
        <div class="dw-ov-objectives">
          <span class="dw-objectives-tag">Objectives</span>
        </div>
      </div>

      <!-- BAND 2B: Geometric Wireframe & Dual-Tone Statement -->
      <div class="dw-band dw-band-statement">
        <svg class="dw-statement-wire" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="960" cy="110" r="140" fill="none" stroke="rgba(41,182,246,0.22)" stroke-width="1" />
          <circle cx="1020" cy="110" r="92" fill="none" stroke="rgba(41,182,246,0.18)" stroke-width="1" />
          <line x1="0" y1="110" x2="1200" y2="110" stroke="rgba(41,182,246,0.12)" stroke-width="1" />
          <line x1="820" y1="0" x2="1100" y2="220" stroke="rgba(41,182,246,0.14)" stroke-width="1" />
        </svg>
        <div class="dw-statement-inner">
          <div class="dw-slash-glyph" aria-hidden="true"><span>/</span><span>/</span></div>
          <p class="dw-statement-line">抵达<strong>一点</strong> · 让城市记忆<strong>真实留存</strong></p>
        </div>
      </div>

      <!-- BAND 2C: 3-Column Design Pillars -->
      <div class="dw-band dw-band-pillars">
        <div class="dw-pillars-head">
          <h3 class="dw-pillars-title">記憶<span>（高品質感）</span></h3>
          <p class="dw-pillars-sub">Apple Obsidian 暗黑层级 × 液态玻璃材质 × WCAG AA 户外强光可读性基线</p>
        </div>
        <div class="dw-pillars-grid">
          <div class="dw-pillar-col">
            <h4>真实抵达的地理围栏建立</h4>
            <p>350m 围栏测距、5 分钟频控与跨城瞬移风控，守护每一枚点亮徽章的真实含金量</p>
          </div>
          <div class="dw-pillar-col">
            <h4>3D 地标的时空留声流转</h4>
            <p>原创 3D 城市微缩模型与语音图文胶囊，让不同时间抵达同一坐标的人隔空相遇</p>
          </div>
          <div class="dw-pillar-col">
            <h4>一致的极简轻盈交互体验</h4>
            <p>统一 1.55px 光学描边图标与悬浮胶囊底栏，户外步行单手即可完成探索与签到</p>
          </div>
        </div>
      </div>

      <!-- BAND 3: "Just · real arrival" Editorial Split -->
      <div class="dw-band dw-band-just">
        <div class="dw-just-copy">
          <h3>Just ·<br />real arrival</h3>
          <p># 高品质、轻量的城市地理记忆工具</p>
        </div>
        <div class="dw-just-phone-wrap">
          <div class="dw-phone">
            <div class="dw-phone-screen is-dark">
              ${statusBarHtml(true)}
              <div class="dw-capsule-screen">
                <img class="dw-capsule-bg" src="assets/dengwo-ui/xinghai.jpg" alt="星海湾日落" />
                <div class="dw-capsule-grad"></div>
                <div class="dw-capsule-body">
                  <div class="dw-capsule-row">
                    <div>
                      <h4 class="dw-capsule-title">星海湾</h4>
                      <p class="dw-capsule-loc">林屿 · 真实抵达</p>
                    </div>
                    <span style="font-size:16px;opacity:.8;">♡</span>
                  </div>
                  <p class="dw-capsule-quote">海风经过的地方，总有人为它停留</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 4: Pure #000000 Dark Spotlight — "周围" Home Screen -->
      <div class="dw-band dw-band-spotlight">
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-app-top">
              <span class="dw-app-brand"><span class="dw-brand-bars"><i></i><i></i><i></i><i></i></span>周围</span>
              <img class="dw-avatar-sm" src="assets/dengwo-ui/xinghai.jpg" alt="林屿头像" />
            </div>
            <div class="dw-search-pill">⌕ <span>搜索城市地标、街角与声音</span></div>
            <div class="dw-quick-row">
              <div class="dw-qcard is-hero">
                <img class="dw-q-3d" src="assets/dengwo-ui/xinghai.png" alt="星海湾 3D 地标" />
                <span class="dw-q-title">今日围栏</span>
                <span class="dw-q-sub">星海湾 · 350m</span>
              </div>
              <div class="dw-qcard is-coral">
                <img class="dw-q-3d" src="assets/dengwo-ui/wukang.png" alt="扫街榜" />
                <span class="dw-q-title">扫街榜</span>
              </div>
              <div class="dw-qcard is-sand">
                <img class="dw-q-3d" src="assets/dengwo-ui/tram201.png" alt="3D足迹" />
                <span class="dw-q-title">足迹图</span>
              </div>
            </div>
            <div class="dw-sec-lbl"><span>附近正在发生</span><span style="font-size:10px;color:#8e939d;">350m 内</span></div>
            <div class="dw-photo-row">
              <div class="dw-pcard">
                <div class="dw-pcard-img">
                  <img src="assets/dengwo-ui/xinghai.jpg" alt="跨海大桥日落" />
                  <span class="dw-pcard-badge">📍 3,284</span>
                </div>
                <span class="dw-pcard-cap">跨海大桥亮灯的那一秒，整片海湾像电影</span>
              </div>
              <div class="dw-pcard">
                <div class="dw-pcard-img">
                  <img src="assets/dengwo-ui/venice.jpg" alt="水城黄昏" />
                  <span class="dw-pcard-badge">📍 2,140</span>
                </div>
                <span class="dw-pcard-cap">黄昏的石桥与倒影，留下一段 45 秒海风</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 5: Signature Vibrant Dual-Phone Interactive Showcase -->
      <div class="dw-band dw-band-vibrant">
        <div class="dw-watermark-text" aria-hidden="true">
          <span>DENGWO</span>
          <span>ARRIVAL</span>
        </div>

        <!-- Left Interactive Phone: City Filter + Discovery Feed + Docked Capsule -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-app-top">
              <span class="dw-app-brand"><span class="dw-brand-bars"><i></i><i></i><i></i><i></i></span>周围</span>
              <img class="dw-avatar-sm" src="assets/dengwo-ui/xinghai.jpg" alt="头像" />
            </div>
            <div class="dw-search-pill">⌕ <span>切换下方城市体验联动</span></div>
            <div class="dw-quick-row">
              <div class="dw-qcard is-hero">
                <img class="dw-q-3d" data-dw-city-model src="${initCity.model}" alt="3D地标" />
                <span class="dw-q-title" data-dw-city-lm>${initCity.landmark}</span>
                <span class="dw-q-sub">3D 徽章可点亮</span>
              </div>
              <div class="dw-qcard is-coral">
                <img class="dw-q-3d" src="assets/dengwo-ui/oriental_pearl.png" alt="地标" />
                <span class="dw-q-title">热门榜</span>
              </div>
              <div class="dw-qcard is-sand">
                <img class="dw-q-3d" src="assets/dengwo-ui/bridge.png" alt="路线" />
                <span class="dw-q-title">漫游线</span>
              </div>
            </div>
            <div class="dw-sec-lbl"><span>城市坐标补给站</span></div>
            <div class="dw-city-pills" data-dw-city-tabs>
              <button type="button" class="dw-city-pill is-active" data-dw-city="coast">滨海</button>
              <button type="button" class="dw-city-pill" data-dw-city="shanghai">上海</button>
              <button type="button" class="dw-city-pill" data-dw-city="beijing">北京</button>
              <button type="button" class="dw-city-pill" data-dw-city="chengdu">成都</button>
            </div>
            <div class="dw-mini-feed" data-dw-city-list>
              ${initCity.list
                .map(
                  (it) => `
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="${it.model}" alt="${it.name}" /></div>
                  <div class="dw-mini-text"><strong>${it.name}</strong><span>${it.sub}</span></div>
                </div>`
                )
                .join('')}
            </div>
            <div class="dw-dock-bar">
              <div class="dw-dock-disc"><img data-dw-dock-model src="${initCity.model}" alt="" /></div>
              <div class="dw-dock-meta">
                <strong data-dw-dock-title>${initCity.landmark}</strong>
                <span data-dw-dock-sub>${initCity.distance}</span>
              </div>
              <button type="button" class="dw-dock-btn" data-dw-play-sync aria-label="播放语音胶囊">▶</button>
            </div>
          </div>
        </div>

        <!-- Right Interactive Phone: Immersive Voice Time Capsule -->
        <div class="dw-phone">
          <div class="dw-phone-screen is-dark">
            ${statusBarHtml(true)}
            <div class="dw-capsule-screen">
              <img class="dw-capsule-bg" data-dw-cap-bg src="${initCity.cover}" alt="时空胶囊" />
              <div class="dw-capsule-grad"></div>
              <div class="dw-capsule-body">
                <div class="dw-capsule-row">
                  <div>
                    <h4 class="dw-capsule-title" data-dw-cap-title>${initCity.landmark}</h4>
                    <p class="dw-capsule-loc" data-dw-cap-sub>${initCity.subtitle}</p>
                  </div>
                  <button type="button" class="dw-heart-btn" data-dw-heart aria-label="点赞">♡</button>
                </div>
                <p class="dw-capsule-quote" data-dw-cap-quote>${initCity.quote}</p>
                <div class="dw-player-controls">
                  <button type="button" class="dw-ctrl-ico" data-dw-prev-city aria-label="切换上一城市">↺</button>
                  <button type="button" class="dw-ctrl-ico" data-dw-prev-city aria-label="上一个">⏮</button>
                  <button type="button" class="dw-play-circle" data-dw-play-main aria-label="播放或暂停">▶</button>
                  <button type="button" class="dw-ctrl-ico" data-dw-next-city aria-label="下一个">⏭</button>
                  <button type="button" class="dw-ctrl-ico" aria-label="列表">☰</button>
                </div>
                <div class="dw-scrubber"><div class="dw-scrubber-fill" data-dw-prog></div></div>
                <div class="dw-scrubber-times"><span data-dw-cur-time>0:17</span><span>0:45</span></div>
                <div class="dw-capsule-foot">
                  <span>350m</span>
                  <span>3D 徽章</span>
                  <span>语音信</span>
                  <span>•••</span>
                </div>
              </div>
              <span class="dw-home-ind is-light"></span>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 6: Neutral Light-Gray 4-Phone Staggered Grid -->
      <div class="dw-band dw-band-grid4">
        <!-- Phone 1: Around Home -->
        <div class="dw-grid4-slot">
          <div class="dw-phone">
            <div class="dw-phone-screen">
              ${statusBarHtml(false)}
              <div class="dw-app-top">
                <span class="dw-app-brand" style="font-size:15px;"><span class="dw-brand-bars"><i></i><i></i><i></i></span>周围</span>
                <img class="dw-avatar-sm" src="assets/dengwo-ui/xinghai.jpg" alt="" />
              </div>
              <div class="dw-photo-row" style="margin-top:6px;">
                <div class="dw-pcard">
                  <div class="dw-pcard-img"><img src="assets/dengwo-ui/xinghai.jpg" alt="" /><span class="dw-pcard-badge">3,284</span></div>
                  <span class="dw-pcard-cap">海湾落日与海风</span>
                </div>
                <div class="dw-pcard">
                  <div class="dw-pcard-img"><img src="assets/dengwo-ui/boardwalk.jpg" alt="" /><span class="dw-pcard-badge">1,890</span></div>
                  <span class="dw-pcard-cap">悬崖木栈道漫行</span>
                </div>
              </div>
              <div class="dw-mini-feed" style="margin-top:6px;">
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/tram201.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>201 老电车</strong><span>百年叮当声 · 480m</span></div>
                </div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/venice.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>东方水城</strong><span>落日石桥 · 920m</span></div>
                </div>
              </div>
              <div class="dw-dock-bar">
                <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-dock-meta"><strong>星海湾</strong><span>围栏已就绪</span></div>
                <span class="dw-dock-btn">▶</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Phone 2: Landmark Detail (Staggered Down) -->
        <div class="dw-grid4-slot is-down">
          <div class="dw-phone">
            <div class="dw-phone-screen">
              ${statusBarHtml(true)}
              <div class="dw-detail-hero">
                <img src="assets/dengwo-ui/xinghai.jpg" alt="星海湾详情" />
                <div class="dw-detail-hero-txt">
                  <strong>星海湾广场</strong>
                  <span>北纬 38.88° · 已点亮 3,284 次</span>
                </div>
              </div>
              <div class="dw-detail-list">
                <div style="font-size:11px;font-weight:700;color:#161618;">时空留言 64</div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>苏禾 · 语音 0:32</strong><span>海风比想象中更温柔</span></div>
                </div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/bridge.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>陈序 · 图文打卡</strong><span>跨海大桥亮灯瞬间</span></div>
                </div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/tram201.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>南风知意 · 语音 0:24</strong><span>沿着白色石阶向海走去</span></div>
                </div>
              </div>
              <div class="dw-dock-bar">
                <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-dock-meta"><strong>立即地理签到</strong><span>350m 围栏内</span></div>
                <span class="dw-dock-btn">✓</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Phone 3: Destination / City Ranking -->
        <div class="dw-grid4-slot">
          <div class="dw-phone">
            <div class="dw-phone-screen">
              ${statusBarHtml(false)}
              <div style="text-align:center;font-size:12px;font-weight:700;padding:4px 0 10px;">目的地榜单</div>
              <div class="dw-sec-lbl" style="font-size:10.5px;"><span>推荐城市</span></div>
              <div class="dw-rank-top3">
                <div class="dw-rank-tile r1"><span>滨海<br/>TOP10</span><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-rank-tile r2"><span>上海<br/>TOP10</span><img src="assets/dengwo-ui/wukang.png" alt="" /></div>
                <div class="dw-rank-tile r3"><span>北京<br/>TOP10</span><img src="assets/dengwo-ui/forbidden_city.png" alt="" /></div>
              </div>
              <div class="dw-sec-lbl" style="font-size:10.5px;"><span>官方地标榜</span></div>
              <div class="dw-rank-rows">
                <div class="dw-rank-row p1">
                  <img src="assets/dengwo-ui/oriental_pearl.png" alt="" />
                  <div><strong>人气地标榜</strong><span>1. 星海湾广场<br/>2. 武康大楼</span></div>
                </div>
                <div class="dw-rank-row p2">
                  <img src="assets/dengwo-ui/temple_heaven.png" alt="" />
                  <div><strong>古建人文榜</strong><span>1. 故宫角楼<br/>2. 天坛祈年殿</span></div>
                </div>
                <div class="dw-rank-row p3">
                  <img src="assets/dengwo-ui/panda_ifs.png" alt="" />
                  <div><strong>周末漫游榜</strong><span>1. IFS 爬墙熊猫<br/>2. 201 老电车</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Phone 4: Dark Immersive Voice Transcript (Staggered Down) -->
        <div class="dw-grid4-slot is-down">
          <div class="dw-phone">
            <div class="dw-phone-screen is-dark">
              ${statusBarHtml(false)}
              <div style="padding:8px 18px 4px;display:flex;align-items:center;gap:9px;">
                <img class="dw-avatar-sm" src="assets/dengwo-ui/xinghai.jpg" alt="" />
                <div>
                  <div style="font-size:11px;font-weight:600;">星海湾 · 时空留声</div>
                  <div style="font-size:9px;color:rgba(255,255,255,0.5);">苏禾 · 2026.12.26</div>
                </div>
              </div>
              <div class="dw-lyrics-body">
                <div class="dw-lyrics-line is-now">今天终于来到星海湾，海风比想象中还要温柔。</div>
                <div class="dw-lyrics-line">跨海大桥亮灯的那一秒，整片海湾像电影画面。</div>
                <div class="dw-lyrics-line">沿着白色石阶向海走去，城市喧嚣自然退后。</div>
                <div class="dw-lyrics-line">把这一刻留在北纬 38° 的坐标里，等下一个路过的人听见。</div>
              </div>
              <span class="dw-home-ind is-light"></span>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 7: Compact vs Expanded Interactive Geo-Fence Sheet -->
      <div class="dw-band dw-band-sheet">
        <!-- Left Phone: Compact Docked Pill -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-sec-lbl" style="padding-top:10px;"><span>城市坐标补给站</span></div>
            <div class="dw-photo-row">
              <div class="dw-pcard">
                <div class="dw-pcard-img"><img src="assets/dengwo-ui/xinghai.jpg" alt="" /><span class="dw-pcard-badge">3,284</span></div>
                <span class="dw-pcard-cap">海湾落日：橘子海漫游</span>
              </div>
              <div class="dw-pcard">
                <div class="dw-pcard-img"><img src="assets/dengwo-ui/venice.jpg" alt="" /><span class="dw-pcard-badge">2,140</span></div>
                <span class="dw-pcard-cap">水城黄昏：石桥倒影</span>
              </div>
            </div>
            <div class="dw-city-pills">
              <span class="dw-city-pill is-active">滨海</span>
              <span class="dw-city-pill">上海</span>
              <span class="dw-city-pill">北京</span>
            </div>
            <div class="dw-mini-feed">
              <div class="dw-mini-item">
                <div class="dw-mini-thumb"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-mini-text"><strong>星海湾广场</strong><span>距离 120m · 围栏内</span></div>
              </div>
              <div class="dw-mini-item">
                <div class="dw-mini-thumb"><img src="assets/dengwo-ui/wukang.png" alt="" /></div>
                <div class="dw-mini-text"><strong>武康大楼</strong><span>梧桐街角 · 3D 徽章</span></div>
              </div>
            </div>
            <div class="dw-dock-bar">
              <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
              <div class="dw-dock-meta"><strong>星海湾 · 已进入围栏</strong><span>点击展开签到面板</span></div>
              <span class="dw-dock-btn">↑</span>
            </div>
          </div>
        </div>

        <!-- Right Phone: Expanded Interactive Dark Charcoal Control Sheet -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div style="opacity:0.45;pointer-events:none;">
              <div class="dw-sec-lbl" style="padding-top:10px;"><span>附近正在发生</span></div>
              <div class="dw-photo-row">
                <div class="dw-pcard"><div class="dw-pcard-img"><img src="assets/dengwo-ui/xinghai.jpg" alt="" /></div></div>
                <div class="dw-pcard"><div class="dw-pcard-img"><img src="assets/dengwo-ui/boardwalk.jpg" alt="" /></div></div>
              </div>
            </div>
            <div class="dw-dark-sheet">
              <div class="dw-sheet-head">
                <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-dock-meta">
                  <strong>星海湾 · 一次性签到凭证</strong>
                  <span data-dw-sheet-status>Haversine 围栏已通过 · 120m</span>
                </div>
              </div>
              <div class="dw-sheet-actions">
                <button type="button" class="dw-sheet-pill is-on" data-dw-sheet-pill="点亮 3D 徽章已就绪">点亮</button>
                <button type="button" class="dw-sheet-pill" data-dw-sheet-pill="语音时空信录音就绪">留声</button>
                <button type="button" class="dw-sheet-pill" data-dw-sheet-pill="已收藏至个人足迹">收藏</button>
                <button type="button" class="dw-sheet-pill" data-dw-sheet-pill="已生成步行导航路线">导航</button>
              </div>
              <div class="dw-sheet-slider-card">
                <div class="dw-sheet-slider-top">
                  <span>地理围栏精度</span>
                  <span data-dw-fence-val>350m</span>
                </div>
                <div class="dw-sheet-track" data-dw-slider="fence"><div class="dw-sheet-fill" style="width:68%;"></div></div>
              </div>
              <div class="dw-sheet-slider-card" style="margin-bottom:0;">
                <div class="dw-sheet-slider-top">
                  <span>环境海风留声</span>
                  <span data-dw-sound-val>72%</span>
                </div>
                <div class="dw-sheet-track" data-dw-slider="sound"><div class="dw-sheet-fill" style="width:72%;"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 8: Pure #000000 Dark Spotlight — System Widgets -->
      <div class="dw-band dw-band-widgets">
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-wallpaper-screen">
              <div class="dw-widget-top2">
                <div class="dw-wcard is-cream">
                  <img src="assets/dengwo-ui/xinghai.png" alt="3D地标徽章" />
                  <strong style="font-size:13px;">星海湾</strong>
                  <span class="dw-wcard-lbl" style="color:#6f6a5c;">真实抵达 · 3D 徽章</span>
                </div>
                <div class="dw-wcard is-emerald">
                  <div class="dw-wcard-stat">12<small>座</small></div>
                  <div class="dw-wcard-lbl">已点亮城市地标</div>
                </div>
              </div>
              <div class="dw-widget-wide">
                <div class="dw-vinyl-disc" data-dw-widget-disc>
                  <img src="assets/dengwo-ui/xinghai.jpg" alt="海风时空信" />
                </div>
                <div>
                  <div class="dw-wide-head">
                    <div>
                      <strong>海风时空信</strong>
                      <span>林屿 · 星海湾</span>
                    </div>
                    <button type="button" class="dw-wide-play" data-dw-widget-play aria-label="播放桌面组件">▶</button>
                  </div>
                  <div class="dw-wide-pills">
                    <span class="dw-wide-pill">♡ 收藏</span>
                    <span class="dw-wide-pill">◎ 350m</span>
                  </div>
                  <div class="dw-wide-bar"><i data-dw-widget-bar></i></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 9: Cool-Gray Blueprint 3D Landmark & Anti-Cheat Console -->
      <div class="dw-band dw-band-blueprint">
        <svg class="dw-bp-svg" viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="380" cy="310" r="240" fill="none" stroke="rgba(22,22,24,0.12)" stroke-width="1" />
          <circle cx="820" cy="310" r="240" fill="none" stroke="rgba(22,22,24,0.12)" stroke-width="1" />
          <line x1="80" y1="70" x2="1120" y2="70" stroke="rgba(22,22,24,0.09)" stroke-width="1" />
          <line x1="80" y1="550" x2="1120" y2="550" stroke="rgba(22,22,24,0.09)" stroke-width="1" />
          <line x1="140" y1="70" x2="620" y2="550" stroke="rgba(22,22,24,0.09)" stroke-width="1" />
          <line x1="580" y1="70" x2="1060" y2="550" stroke="rgba(22,22,24,0.09)" stroke-width="1" />
        </svg>

        <!-- Left Dark Console Phone (1:1 TicPods Free Layout) -->
        <div class="dw-phone">
          <div class="dw-phone-screen is-dark">
            ${statusBarHtml(false)}
            <div class="dw-console-body">
              <div class="dw-console-nav">
                <span>←</span>
                <span data-dw-con-title>星海湾 · 3D 徽章</span>
                <span>⋮</span>
              </div>
              <div class="dw-console-stage">
                <img data-dw-con-img src="assets/dengwo-ui/xinghai.png" alt="3D 地标控制台" />
              </div>
              <div class="dw-console-stats">
                <div class="dw-cstat">
                  <span data-dw-cs1>滨海 40%</span>
                  <div class="dw-cstat-bar"><i data-dw-cw1 style="width:40%;"></i></div>
                </div>
                <div class="dw-cstat">
                  <span data-dw-cs2>上海 67%</span>
                  <div class="dw-cstat-bar"><i class="is-amber" data-dw-cw2 style="width:67%;"></i></div>
                </div>
                <div class="dw-cstat">
                  <span data-dw-cs3>北京 20%</span>
                  <div class="dw-cstat-bar"><i data-dw-cw3 style="width:20%;"></i></div>
                </div>
              </div>
              <div class="dw-console-card">
                <div class="dw-console-card-hd"><span>3D 地标切换</span></div>
                <div class="dw-scene-row" data-dw-scene-row>
                  ${CONSOLE_SCENES.map(
                    (sc, i) => `<button type="button" class="dw-scene-btn${i === 0 ? ' is-active' : ''}" data-dw-scene="${sc.id}">${sc.label}</button>`
                  ).join('')}
                </div>
              </div>
              <div class="dw-console-card">
                <div class="dw-console-card-hd">
                  <span>防作弊围栏引擎</span>
                  <button type="button" class="dw-toggle-pill" data-dw-toggle aria-label="开关防作弊"></button>
                </div>
                <div class="dw-level-row" data-dw-level-row>
                  <button type="button" class="dw-level-btn is-active" data-dw-level="0"><span class="dw-level-dot"></span><span>L0 正常</span></button>
                  <button type="button" class="dw-level-btn" data-dw-level="1"><span class="dw-level-dot"></span><span>L2 频控</span></button>
                  <button type="button" class="dw-level-btn" data-dw-level="2"><span class="dw-level-dot"></span><span>L3 瞬移</span></button>
                </div>
              </div>
              <div class="dw-console-card" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:10.5px;color:rgba(255,255,255,0.86);">空间环境音效</span>
                <button type="button" class="dw-toggle-pill" data-dw-toggle aria-label="开关空间音效"></button>
              </div>
            </div>
            <span class="dw-home-ind is-light"></span>
          </div>
        </div>

        <!-- Right Dark Lockscreen / Multi-Landmark Proximity Cards -->
        <div class="dw-phone">
          <div class="dw-phone-screen is-dark">
            ${statusBarHtml(true)}
            <div class="dw-lock-screen">
              <div class="dw-lock-cards">
                <div class="dw-lock-card">
                  <div class="dw-lock-card-top">
                    <img src="assets/dengwo-ui/xinghai.png" alt="" />
                    <div><strong>星海湾广场</strong><span>已进入 350m 围栏 · 一次性凭证有效</span></div>
                  </div>
                  <div class="dw-sheet-track" style="height:10px;"><div class="dw-sheet-fill" style="width:86%;"></div></div>
                </div>
                <div class="dw-lock-card">
                  <div class="dw-lock-card-top">
                    <img src="assets/dengwo-ui/bridge.png" alt="" />
                    <div><strong>跨海大桥观景台</strong><span>距离 1.2km · 步行 14 分钟</span></div>
                  </div>
                  <div class="dw-sheet-track" style="height:10px;"><div class="dw-sheet-fill" style="width:38%;"></div></div>
                </div>
              </div>
              <div class="dw-lock-dock" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
            </div>
            <span class="dw-home-ind is-light"></span>
          </div>
        </div>
      </div>
    </div>
  </section>
  `;
}

export function bindDengwoShowcaseInteractions(container) {
  const root = container ? container.querySelector('[data-dw-showcase]') : null;
  if (!root || root.dataset.dwBound === '1') return;
  root.dataset.dwBound = '1';

  const cityKeys = Object.keys(CITY_SHOWCASE_DATA);
  let activeCityIdx = 0;

  const cityBtns = Array.from(root.querySelectorAll('[data-dw-city]'));
  const cityModel = root.querySelector('[data-dw-city-model]');
  const cityLm = root.querySelector('[data-dw-city-lm]');
  const cityList = root.querySelector('[data-dw-city-list]');
  const dockModel = root.querySelector('[data-dw-dock-model]');
  const dockTitle = root.querySelector('[data-dw-dock-title]');
  const dockSub = root.querySelector('[data-dw-dock-sub]');

  const capBg = root.querySelector('[data-dw-cap-bg]');
  const capTitle = root.querySelector('[data-dw-cap-title]');
  const capSub = root.querySelector('[data-dw-cap-sub]');
  const capQuote = root.querySelector('[data-dw-cap-quote]');

  function applyCity(key) {
    const d = CITY_SHOWCASE_DATA[key];
    if (!d) return;
    activeCityIdx = Math.max(0, cityKeys.indexOf(key));
    cityBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-dw-city') === key));
    if (cityModel) cityModel.src = d.model;
    if (cityLm) cityLm.textContent = d.landmark;
    if (dockModel) dockModel.src = d.model;
    if (dockTitle) dockTitle.textContent = d.landmark;
    if (dockSub) dockSub.textContent = d.distance;
    if (cityList) {
      cityList.innerHTML = d.list
        .map(
          (it) => `
          <div class="dw-mini-item">
            <div class="dw-mini-thumb"><img src="${it.model}" alt="${it.name}" /></div>
            <div class="dw-mini-text"><strong>${it.name}</strong><span>${it.sub}</span></div>
          </div>`
        )
        .join('');
    }
    if (capBg) {
      capBg.src = d.cover;
      capBg.style.opacity = '1';
    }
    if (capTitle) capTitle.textContent = d.landmark;
    if (capSub) capSub.textContent = d.subtitle;
    if (capQuote) capQuote.textContent = d.quote;
  }

  cityBtns.forEach((btn) => {
    btn.addEventListener('click', () => applyCity(btn.getAttribute('data-dw-city')));
  });

  root.querySelectorAll('[data-dw-prev-city]').forEach((b) => {
    b.addEventListener('click', () => {
      activeCityIdx = (activeCityIdx - 1 + cityKeys.length) % cityKeys.length;
      applyCity(cityKeys[activeCityIdx]);
    });
  });
  root.querySelectorAll('[data-dw-next-city]').forEach((b) => {
    b.addEventListener('click', () => {
      activeCityIdx = (activeCityIdx + 1) % cityKeys.length;
      applyCity(cityKeys[activeCityIdx]);
    });
  });

  // Voice Capsule Play/Pause + Animated Scrubber
  const playMain = root.querySelector('[data-dw-play-main]');
  const playSync = root.querySelector('[data-dw-play-sync]');
  const progFill = root.querySelector('[data-dw-prog]');
  const curTime = root.querySelector('[data-dw-cur-time]');
  let playing = false;
  let secs = 17;
  let timer = null;

  function setPlayState(next) {
    playing = next;
    const glyph = playing ? '❚❚' : '▶';
    if (playMain) playMain.textContent = glyph;
    if (playSync) playSync.textContent = glyph;
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
    if (playing) {
      timer = setInterval(() => {
        secs = secs >= 45 ? 0 : secs + 1;
        if (progFill) progFill.style.width = `${Math.round((secs / 45) * 100)}%`;
        if (curTime) curTime.textContent = `0:${String(secs).padStart(2, '0')}`;
      }, 1000);
    }
  }
  playMain?.addEventListener('click', () => setPlayState(!playing));
  playSync?.addEventListener('click', () => setPlayState(!playing));

  // Like Heart Toggle
  const heartBtn = root.querySelector('[data-dw-heart]');
  heartBtn?.addEventListener('click', () => {
    const liked = heartBtn.classList.toggle('is-liked');
    heartBtn.textContent = liked ? '♥' : '♡';
  });

  // Band 7: Interactive Dark Sheet Action Pills & Clickable Sliders
  const sheetStatus = root.querySelector('[data-dw-sheet-status]');
  const sheetPills = Array.from(root.querySelectorAll('[data-dw-sheet-pill]'));
  sheetPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      sheetPills.forEach((p) => p.classList.toggle('is-on', p === pill));
      if (sheetStatus) sheetStatus.textContent = pill.getAttribute('data-dw-sheet-pill') || '';
    });
  });

  root.querySelectorAll('[data-dw-slider]').forEach((track) => {
    track.addEventListener('click', (e) => {
      const rect = track.getBoundingClientRect();
      const pct = Math.max(12, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
      const fill = track.querySelector('.dw-sheet-fill');
      if (fill) fill.style.width = `${pct}%`;
      const kind = track.getAttribute('data-dw-slider');
      if (kind === 'fence') {
        const v = root.querySelector('[data-dw-fence-val]');
        if (v) v.textContent = `${Math.round(100 + pct * 4)}m`;
      } else if (kind === 'sound') {
        const v = root.querySelector('[data-dw-sound-val]');
        if (v) v.textContent = `${pct}%`;
      }
    });
  });

  // Band 8: Desktop Widget Vinyl Play Toggle
  const wPlay = root.querySelector('[data-dw-widget-play]');
  const wDisc = root.querySelector('[data-dw-widget-disc]');
  let wPlaying = false;
  wPlay?.addEventListener('click', () => {
    wPlaying = !wPlaying;
    wPlay.textContent = wPlaying ? '❚❚' : '▶';
    wDisc?.classList.toggle('is-spinning', wPlaying);
  });

  // Band 9: Dark 3D Landmark Console Scene & Anti-Cheat Controls
  const sceneBtns = Array.from(root.querySelectorAll('[data-dw-scene]'));
  const conImg = root.querySelector('[data-dw-con-img]');
  const conTitle = root.querySelector('[data-dw-con-title]');
  sceneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sc = CONSOLE_SCENES.find((s) => s.id === btn.getAttribute('data-dw-scene'));
      if (!sc) return;
      sceneBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (conImg) {
        conImg.src = sc.model;
        conImg.style.opacity = '1';
        conImg.style.transform = 'scale(1)';
      }
      if (conTitle) conTitle.textContent = sc.title;
      const setStat = (sSel, wSel, txt, w) => {
        const s = root.querySelector(sSel);
        const b = root.querySelector(wSel);
        if (s) s.textContent = txt;
        if (b) b.style.width = `${w}%`;
      };
      setStat('[data-dw-cs1]', '[data-dw-cw1]', sc.s1, sc.w1);
      setStat('[data-dw-cs2]', '[data-dw-cw2]', sc.s2, sc.w2);
      setStat('[data-dw-cs3]', '[data-dw-cw3]', sc.s3, sc.w3);
    });
  });

  const levelBtns = Array.from(root.querySelectorAll('[data-dw-level]'));
  levelBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      levelBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
    });
  });

  root.querySelectorAll('[data-dw-toggle]').forEach((tg) => {
    tg.addEventListener('click', () => tg.classList.toggle('is-off'));
  });
}
