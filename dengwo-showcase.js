/**
 * ============================================================================
 * DENGWO · Airy Frosted Glass UI Showcase (Zero Black Blocks, Natural Copy)
 * Spliced underneath 拾光公园 (hongsong-xuetang) inside .udl-case-media
 * ============================================================================
 */

const CITY_SHOWCASE_DATA = {
  coast: {
    name: '滨海',
    landmark: '星海湾',
    subtitle: '晴 18°C · 距离 120m',
    quote: '海风很轻，刚好赶上大桥亮灯的日落。',
    cover: 'assets/dengwo-ui/xinghai.jpg',
    model: 'assets/dengwo-ui/xinghai.png',
    distance: '已走到附近 · 可点亮',
    list: [
      { name: '星海湾广场', sub: '120m · 可立即点亮徽章', model: 'assets/dengwo-ui/xinghai.png' },
      { name: '跨海大桥观景台', sub: '1.2km · 傍晚日落机位', model: 'assets/dengwo-ui/bridge.png' },
    ],
  },
  shanghai: {
    name: '上海',
    landmark: '武康大楼',
    subtitle: '多云 21°C · 距离 210m',
    quote: '梧桐树影落下来的时候，整条街都慢了半拍。',
    cover: 'assets/dengwo-ui/venice.jpg',
    model: 'assets/dengwo-ui/wukang.png',
    distance: '已走到附近 · 可点亮',
    list: [
      { name: '武康大楼', sub: '210m · 复古红砖街角', model: 'assets/dengwo-ui/wukang.png' },
      { name: '陆家嘴东方明珠', sub: '3.4km · 浦江天际线', model: 'assets/dengwo-ui/oriental_pearl.png' },
    ],
  },
  beijing: {
    name: '北京',
    landmark: '故宫角楼',
    subtitle: '晴 14°C · 距离 180m',
    quote: '护城河边飘过一阵鸽哨，红墙把下午拉得很长。',
    cover: 'assets/dengwo-ui/boardwalk.jpg',
    model: 'assets/dengwo-ui/forbidden_city.png',
    distance: '已走到附近 · 可点亮',
    list: [
      { name: '故宫角楼', sub: '180m · 护城河光影', model: 'assets/dengwo-ui/forbidden_city.png' },
      { name: '天坛祈年殿', sub: '4.1km · 蓝瓦古建', model: 'assets/dengwo-ui/temple_heaven.png' },
    ],
  },
  chengdu: {
    name: '成都',
    landmark: 'IFS 爬墙熊猫',
    subtitle: '微风 20°C · 距离 95m',
    quote: '街角飘着盖碗茶香，适合慢慢晃荡一整个下午。',
    cover: 'assets/dengwo-ui/venice.jpg',
    model: 'assets/dengwo-ui/panda_ifs.png',
    distance: '已走到附近 · 可点亮',
    list: [
      { name: 'IFS 爬墙熊猫', sub: '95m · 春熙路街口', model: 'assets/dengwo-ui/panda_ifs.png' },
      { name: '201 老电车', sub: '2.8km · 城市漫游线', model: 'assets/dengwo-ui/tram201.png' },
    ],
  },
};

const CONSOLE_SCENES = [
  { id: 'coast', label: '星海', title: '星海湾 · 3D 徽章', model: 'assets/dengwo-ui/xinghai.png', s1: '滨海 4/10', w1: 40, s2: '上海 2/3', w2: 67, s3: '北京 1/5', w3: 20 },
  { id: 'wukang', label: '武康', title: '武康大楼 · 3D 徽章', model: 'assets/dengwo-ui/wukang.png', s1: '滨海 4/10', w1: 40, s2: '上海 3/3', w2: 100, s3: '北京 1/5', w3: 20 },
  { id: 'tram', label: '电车', title: '201 电车 · 3D 徽章', model: 'assets/dengwo-ui/tram201.png', s1: '滨海 7/10', w1: 70, s2: '上海 2/3', w2: 67, s3: '北京 1/5', w3: 20 },
  { id: 'pearl', label: '明珠', title: '东方明珠 · 3D 徽章', model: 'assets/dengwo-ui/oriental_pearl.png', s1: '滨海 4/10', w1: 40, s2: '上海 3/3', w2: 92, s3: '北京 2/5', w3: 40 },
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
      <h2 class="dw-kalan-title">DENGWO · 等我 1.0</h2>
      <span class="dw-kalan-subtag">城市地标点亮与留声小程序</span>
    </header>

    <div class="dw-kalan-stack">
      <!-- BAND 1: Luminous Sky-Glass Arc Hero -->
      <div class="dw-band dw-band-hero">
        <div class="dw-hero-arc a1"></div>
        <div class="dw-hero-arc a2"></div>
        <div class="dw-hero-arc a3"></div>
        <span class="dw-hero-wordmark">DENGWO</span>
      </div>

      <!-- BAND 2: Airy Editorial Overview -->
      <div class="dw-band dw-band-overview">
        <div class="dw-ov-grid">
          <div>
            <h3 class="dw-ov-name">等我 · 城市足迹</h3>
            <p class="dw-ov-en">Dengwo Mini Program</p>
          </div>
          <div class="dw-ov-copy">
            <p class="is-lead">走到现场，才算到过。</p>
            <p>不鼓励隔着屏幕云打卡，只有真正走进 350 米范围内，才能点亮这枚专属的 3D 地标徽章，顺手录下几秒海风或街声，留给下一个路过这里的人。</p>
          </div>
        </div>
        <div class="dw-ov-objectives">
          <span class="dw-objectives-tag">Design Notes</span>
        </div>
      </div>

      <!-- BAND 2B: Concept Statement -->
      <div class="dw-band dw-band-statement">
        <svg class="dw-statement-wire" viewBox="0 0 1200 220" preserveAspectRatio="none" aria-hidden="true">
          <circle cx="960" cy="110" r="140" fill="none" stroke="rgba(54,168,245,0.2)" stroke-width="1" />
          <circle cx="1020" cy="110" r="90" fill="none" stroke="rgba(54,168,245,0.16)" stroke-width="1" />
          <line x1="0" y1="110" x2="1200" y2="110" stroke="rgba(54,168,245,0.1)" stroke-width="1" />
          <line x1="820" y1="0" x2="1100" y2="220" stroke="rgba(54,168,245,0.12)" stroke-width="1" />
        </svg>
        <div class="dw-statement-inner">
          <div class="dw-slash-glyph" aria-hidden="true"><span>/</span><span>/</span></div>
          <p class="dw-statement-line">走近<strong>一点</strong> · 听见<strong>这座城</strong></p>
        </div>
      </div>

      <!-- BAND 2C: 3-Column Pillars -->
      <div class="dw-band dw-band-pillars">
        <div class="dw-pillars-head">
          <h3 class="dw-pillars-title">体验原则<span>（清透 · 轻盈）</span></h3>
          <p class="dw-pillars-sub">大面积通透留白与磨砂玻璃层级，把视觉主角让给城市风景和 3D 地标本身</p>
        </div>
        <div class="dw-pillars-grid">
          <div class="dw-pillar-col">
            <h4>真实抵达</h4>
            <p>走进 350m 范围自动亮起签到入口，每一次收集都有亲临现场的份量</p>
          </div>
          <div class="dw-pillar-col">
            <h4>3D 地标徽章</h4>
            <p>为每座城市定制微缩 3D 纪念标，让走过的每个街角都值得珍藏</p>
          </div>
          <div class="dw-pillar-col">
            <h4>留声卡片</h4>
            <p>录下几秒海风、雨声或一句话，让不同时间经过同一地点的人隔空相遇</p>
          </div>
        </div>
      </div>

      <!-- BAND 3: "Just · be there" Studio Split -->
      <div class="dw-band dw-band-just">
        <div class="dw-just-copy">
          <h3>Just ·<br />be there</h3>
          <p># 轻盈、通透的城市漫游记录</p>
        </div>
        <div class="dw-just-phone-wrap">
          <div class="dw-phone">
            <div class="dw-phone-screen">
              ${statusBarHtml(true)}
              <div class="dw-glass-capsule-screen">
                <img class="dw-capsule-bg" src="assets/dengwo-ui/xinghai.jpg" alt="星海湾日落" />
                <div class="dw-capsule-sky-fade"></div>
                <div class="dw-capsule-body">
                  <div class="dw-capsule-glass-panel">
                    <div class="dw-capsule-row">
                      <div>
                        <h4 class="dw-capsule-title">星海湾</h4>
                        <p class="dw-capsule-loc">林屿 · 刚到现场</p>
                      </div>
                      <span style="font-size:15px;">♡</span>
                    </div>
                    <p class="dw-capsule-quote" style="margin-bottom:0;">海风很轻，刚好赶上日落。</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 4: Luminous Sky-Blue Spotlight (Replaces Black Block!) -->
      <div class="dw-band dw-band-sky">
        <svg class="dw-sky-ribbon" viewBox="0 0 1200 560" preserveAspectRatio="none" aria-hidden="true">
          <line x1="120" y1="360" x2="480" y2="220" stroke="rgba(255,255,255,0.88)" stroke-width="22" stroke-linecap="round" />
          <line x1="680" y1="440" x2="1080" y2="300" stroke="rgba(255,255,255,0.88)" stroke-width="22" stroke-linecap="round" />
          <circle cx="520" cy="240" r="145" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="18" />
        </svg>
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-app-top">
              <span class="dw-app-brand"><span class="dw-brand-bars"><i></i><i></i><i></i><i></i></span>周围</span>
              <img class="dw-avatar-sm" src="assets/dengwo-ui/xinghai.jpg" alt="头像" />
            </div>
            <div class="dw-search-pill">⌕ <span>搜地标、街角或声音</span></div>
            <div class="dw-quick-row">
              <div class="dw-qcard is-sky">
                <img class="dw-q-3d" src="assets/dengwo-ui/xinghai.png" alt="星海湾 3D 地标" />
                <span class="dw-q-title">附近可点亮</span>
                <span class="dw-q-sub">星海湾 · 120m</span>
              </div>
              <div class="dw-qcard is-peach">
                <img class="dw-q-3d" src="assets/dengwo-ui/wukang.png" alt="人气榜" />
                <span class="dw-q-title">扫街榜</span>
              </div>
              <div class="dw-qcard is-mint">
                <img class="dw-q-3d" src="assets/dengwo-ui/tram201.png" alt="足迹" />
                <span class="dw-q-title">我的足迹</span>
              </div>
            </div>
            <div class="dw-sec-lbl"><span>刚刚有人路过</span><span style="font-size:10px;color:#7c8798;">350m 内</span></div>
            <div class="dw-photo-row">
              <div class="dw-pcard">
                <div class="dw-pcard-img">
                  <img src="assets/dengwo-ui/xinghai.jpg" alt="跨海大桥日落" />
                  <span class="dw-pcard-badge">3,284 去过</span>
                </div>
                <span class="dw-pcard-cap">大桥亮灯那一刻，海面像橘子汽水</span>
              </div>
              <div class="dw-pcard">
                <div class="dw-pcard-img">
                  <img src="assets/dengwo-ui/venice.jpg" alt="水城黄昏" />
                  <span class="dw-pcard-badge">2,140 去过</span>
                </div>
                <span class="dw-pcard-cap">石桥边的晚风，顺手录了 45 秒</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 5: Sunlit Butter-Gold Dual-Phone Interactive Showcase -->
      <div class="dw-band dw-band-sunlit">
        <div class="dw-watermark-outline" aria-hidden="true">
          <span>DENGWO</span>
          <span>MEMORY</span>
        </div>

        <!-- Left Interactive Phone -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-app-top">
              <span class="dw-app-brand"><span class="dw-brand-bars"><i></i><i></i><i></i><i></i></span>周围</span>
              <img class="dw-avatar-sm" src="assets/dengwo-ui/xinghai.jpg" alt="头像" />
            </div>
            <div class="dw-search-pill">⌕ <span>点选下方城市切换地标</span></div>
            <div class="dw-quick-row">
              <div class="dw-qcard is-sky">
                <img class="dw-q-3d" data-dw-city-model src="${initCity.model}" alt="3D地标" />
                <span class="dw-q-title" data-dw-city-lm>${initCity.landmark}</span>
                <span class="dw-q-sub">点击下方切换</span>
              </div>
              <div class="dw-qcard is-peach">
                <img class="dw-q-3d" src="assets/dengwo-ui/oriental_pearl.png" alt="热门" />
                <span class="dw-q-title">热门地标</span>
              </div>
              <div class="dw-qcard is-mint">
                <img class="dw-q-3d" src="assets/dengwo-ui/bridge.png" alt="路线" />
                <span class="dw-q-title">步行路线</span>
              </div>
            </div>
            <div class="dw-sec-lbl"><span>切换城市</span></div>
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
            <div class="dw-glass-dock">
              <div class="dw-dock-disc"><img data-dw-dock-model src="${initCity.model}" alt="" /></div>
              <div class="dw-dock-meta">
                <strong data-dw-dock-title>${initCity.landmark}</strong>
                <span data-dw-dock-sub>${initCity.distance}</span>
              </div>
              <button type="button" class="dw-dock-btn" data-dw-play-sync aria-label="播放留声">▶</button>
            </div>
          </div>
        </div>

        <!-- Right Interactive Phone: Translucent Frosted Blue-Glass Voice Card -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(true)}
            <div class="dw-glass-capsule-screen">
              <img class="dw-capsule-bg" data-dw-cap-bg src="${initCity.cover}" alt="现场留声" />
              <div class="dw-capsule-sky-fade"></div>
              <div class="dw-capsule-body">
                <div class="dw-capsule-glass-panel">
                  <div class="dw-capsule-row">
                    <div>
                      <h4 class="dw-capsule-title" data-dw-cap-title>${initCity.landmark}</h4>
                      <p class="dw-capsule-loc" data-dw-cap-sub>${initCity.subtitle}</p>
                    </div>
                    <button type="button" class="dw-heart-btn" data-dw-heart aria-label="喜欢">♡</button>
                  </div>
                  <div class="dw-capsule-pills">
                    <span class="is-gold">3D 徽章</span>
                    <span>海风留声</span>
                    <span>350m</span>
                  </div>
                  <p class="dw-capsule-quote" data-dw-cap-quote>${initCity.quote}</p>
                  <div class="dw-player-controls">
                    <button type="button" class="dw-ctrl-ico" data-dw-prev-city aria-label="上一个">⏮</button>
                    <button type="button" class="dw-play-circle" data-dw-play-main aria-label="播放或暂停">▶</button>
                    <button type="button" class="dw-ctrl-ico" data-dw-next-city aria-label="下一个">⏭</button>
                  </div>
                  <div class="dw-scrubber"><div class="dw-scrubber-fill" data-dw-prog></div></div>
                  <div class="dw-scrubber-times"><span data-dw-cur-time>0:17</span><span>0:45</span></div>
                </div>
              </div>
              <span class="dw-home-ind is-light"></span>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 6: Airy Mist-Gray 4-Phone Staggered Grid (All Light & Glass!) -->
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
                  <span class="dw-pcard-cap">海湾日落</span>
                </div>
                <div class="dw-pcard">
                  <div class="dw-pcard-img"><img src="assets/dengwo-ui/boardwalk.jpg" alt="" /><span class="dw-pcard-badge">1,890</span></div>
                  <span class="dw-pcard-cap">海边木栈道</span>
                </div>
              </div>
              <div class="dw-mini-feed" style="margin-top:6px;">
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/tram201.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>201 老电车</strong><span>叮当声 · 480m</span></div>
                </div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/venice.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>水城石桥</strong><span>晚风 · 920m</span></div>
                </div>
              </div>
              <div class="dw-glass-dock">
                <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-dock-meta"><strong>星海湾</strong><span>120m · 可点亮</span></div>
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
                  <span>已有 3,284 人来过</span>
                </div>
              </div>
              <div class="dw-detail-list">
                <div style="font-size:11px;font-weight:700;color:#18202c;">路过的声音 · 64</div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>苏禾 · 0:32</strong><span>海风比想象中更温柔</span></div>
                </div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/bridge.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>陈序 · 照片</strong><span>大桥亮灯的那一秒</span></div>
                </div>
                <div class="dw-mini-item">
                  <div class="dw-mini-thumb"><img src="assets/dengwo-ui/tram201.png" alt="" /></div>
                  <div class="dw-mini-text"><strong>南风 · 0:24</strong><span>沿着石阶慢慢走到海边</span></div>
                </div>
              </div>
              <div class="dw-glass-dock">
                <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-dock-meta"><strong>点亮这枚徽章</strong><span>距离 120m</span></div>
                <span class="dw-dock-btn">✓</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Phone 3: City Ranking -->
        <div class="dw-grid4-slot">
          <div class="dw-phone">
            <div class="dw-phone-screen">
              ${statusBarHtml(false)}
              <div style="text-align:center;font-size:12px;font-weight:700;padding:4px 0 10px;color:#18202c;">目的地</div>
              <div class="dw-sec-lbl" style="font-size:10.5px;"><span>热门城市</span></div>
              <div class="dw-rank-top3">
                <div class="dw-rank-tile r1"><span>滨海<br/>TOP10</span><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-rank-tile r2"><span>上海<br/>TOP10</span><img src="assets/dengwo-ui/wukang.png" alt="" /></div>
                <div class="dw-rank-tile r3"><span>北京<br/>TOP10</span><img src="assets/dengwo-ui/forbidden_city.png" alt="" /></div>
              </div>
              <div class="dw-sec-lbl" style="font-size:10.5px;"><span>精选地标榜</span></div>
              <div class="dw-rank-rows">
                <div class="dw-rank-row p1">
                  <img src="assets/dengwo-ui/oriental_pearl.png" alt="" />
                  <div><strong>看海日落榜</strong><span>1. 星海湾广场<br/>2. 跨海大桥</span></div>
                </div>
                <div class="dw-rank-row p2">
                  <img src="assets/dengwo-ui/temple_heaven.png" alt="" />
                  <div><strong>老街古建榜</strong><span>1. 武康大楼<br/>2. 故宫角楼</span></div>
                </div>
                <div class="dw-rank-row p3">
                  <img src="assets/dengwo-ui/panda_ifs.png" alt="" />
                  <div><strong>周末漫步榜</strong><span>1. IFS 爬墙熊猫<br/>2. 201 老电车</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Phone 4: Light Map Exploration Screen (1:1 Kalan Touch Maps!) -->
        <div class="dw-grid4-slot is-down">
          <div class="dw-phone">
            <div class="dw-phone-screen">
              ${statusBarHtml(false)}
              <div class="dw-app-top" style="padding-bottom:4px;">
                <span class="dw-app-brand" style="font-size:14px;">地图漫游</span>
                <span style="font-size:10px;color:#2f88ff;font-weight:600;">12 枚</span>
              </div>
              <div class="dw-map-canvas">
                <div class="dw-map-pins">
                  <div class="dw-map-pin" style="left:16%;top:18%;">
                    <img src="assets/dengwo-ui/xinghai.png" alt="" />
                    <span>星海湾</span>
                  </div>
                  <div class="dw-map-pin" style="right:14%;top:28%;">
                    <img src="assets/dengwo-ui/wukang.png" alt="" />
                    <span>武康大楼</span>
                  </div>
                  <div class="dw-map-pin" style="left:38%;top:58%;">
                    <img src="assets/dengwo-ui/tram201.png" alt="" />
                    <span>201 电车</span>
                  </div>
                </div>
                <div class="dw-map-cards">
                  <div class="dw-map-card">
                    <span class="dw-map-tag">TOP 1</span>
                    <strong>星海湾</strong>
                    <span>步行 2 分钟</span>
                    <span class="dw-map-cta">去点亮</span>
                  </div>
                  <div class="dw-map-card">
                    <span class="dw-map-tag">TOP 2</span>
                    <strong>木栈道</strong>
                    <span>步行 8 分钟</span>
                    <span class="dw-map-cta">去听听</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 7: Compact vs Expanded Frosted Glass Check-in Sheet -->
      <div class="dw-band dw-band-sheet">
        <!-- Left Phone: Compact Glass Pill -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-sec-lbl" style="padding-top:10px;"><span>附近地标</span></div>
            <div class="dw-photo-row">
              <div class="dw-pcard">
                <div class="dw-pcard-img"><img src="assets/dengwo-ui/xinghai.jpg" alt="" /><span class="dw-pcard-badge">3,284</span></div>
                <span class="dw-pcard-cap">傍晚橘子海</span>
              </div>
              <div class="dw-pcard">
                <div class="dw-pcard-img"><img src="assets/dengwo-ui/venice.jpg" alt="" /><span class="dw-pcard-badge">2,140</span></div>
                <span class="dw-pcard-cap">水城石桥</span>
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
                <div class="dw-mini-text"><strong>星海湾广场</strong><span>距离 120m · 可点亮</span></div>
              </div>
              <div class="dw-mini-item">
                <div class="dw-mini-thumb"><img src="assets/dengwo-ui/wukang.png" alt="" /></div>
                <div class="dw-mini-text"><strong>武康大楼</strong><span>梧桐街角 · 3D 徽章</span></div>
              </div>
            </div>
            <div class="dw-glass-dock">
              <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
              <div class="dw-dock-meta"><strong>星海湾 · 已到附近</strong><span>轻点展开点亮面板</span></div>
              <span class="dw-dock-btn">↑</span>
            </div>
          </div>
        </div>

        <!-- Right Phone: Expanded Interactive Frosted Glass Sheet -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div style="opacity:0.45;pointer-events:none;">
              <div class="dw-sec-lbl" style="padding-top:10px;"><span>附近地标</span></div>
              <div class="dw-photo-row">
                <div class="dw-pcard"><div class="dw-pcard-img"><img src="assets/dengwo-ui/xinghai.jpg" alt="" /></div></div>
                <div class="dw-pcard"><div class="dw-pcard-img"><img src="assets/dengwo-ui/boardwalk.jpg" alt="" /></div></div>
              </div>
            </div>
            <div class="dw-frost-sheet">
              <div class="dw-sheet-head">
                <div class="dw-dock-disc"><img src="assets/dengwo-ui/xinghai.png" alt="" /></div>
                <div class="dw-dock-meta">
                  <strong>星海湾 · 到达确认</strong>
                  <span data-dw-sheet-status>距离 120m · 可直接点亮徽章</span>
                </div>
              </div>
              <div class="dw-sheet-actions">
                <button type="button" class="dw-sheet-pill is-on" data-dw-sheet-pill="已点亮星海湾 3D 徽章">点亮</button>
                <button type="button" class="dw-sheet-pill" data-dw-sheet-pill="准备录下此刻的海风声">留声</button>
                <button type="button" class="dw-sheet-pill" data-dw-sheet-pill="已收进个人足迹">收藏</button>
                <button type="button" class="dw-sheet-pill" data-dw-sheet-pill="步行约 2 分钟到达">路线</button>
              </div>
              <div class="dw-sheet-slider-card">
                <div class="dw-sheet-slider-top">
                  <span>唤醒范围</span>
                  <span data-dw-fence-val>350m</span>
                </div>
                <div class="dw-sheet-track" data-dw-slider="fence"><div class="dw-sheet-fill" style="width:68%;"></div></div>
              </div>
              <div class="dw-sheet-slider-card" style="margin-bottom:0;">
                <div class="dw-sheet-slider-top">
                  <span>环境海风音量</span>
                  <span data-dw-sound-val>72%</span>
                </div>
                <div class="dw-sheet-track" data-dw-slider="sound"><div class="dw-sheet-fill" style="width:72%;"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 8: Soft Cloud-Blue Glass Spotlight — Desktop Widgets -->
      <div class="dw-band dw-band-widgets">
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-wallpaper-screen">
              <div class="dw-widget-top2">
                <div class="dw-wcard is-cream">
                  <img src="assets/dengwo-ui/xinghai.png" alt="3D地标徽章" />
                  <strong style="font-size:13px;">星海湾</strong>
                  <span class="dw-wcard-lbl">刚刚点亮</span>
                </div>
                <div class="dw-wcard is-mintglass">
                  <div class="dw-wcard-stat">12<small>座</small></div>
                  <div class="dw-wcard-lbl">已走过的城市地标</div>
                </div>
              </div>
              <div class="dw-widget-wide">
                <div class="dw-vinyl-disc" data-dw-widget-disc>
                  <img src="assets/dengwo-ui/xinghai.jpg" alt="海风留声" />
                </div>
                <div>
                  <div class="dw-wide-head">
                    <div>
                      <strong>海风留声</strong>
                      <span>林屿 · 星海湾</span>
                    </div>
                    <button type="button" class="dw-wide-play" data-dw-widget-play aria-label="播放桌面组件">▶</button>
                  </div>
                  <div class="dw-wide-pills">
                    <span class="dw-wide-pill">♡ 喜欢</span>
                    <span class="dw-wide-pill">120m</span>
                  </div>
                  <div class="dw-wide-bar"><i></i></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- BAND 9: Airy Blueprint Frosted Glass 3D Badge Cabinet & Lockscreen -->
      <div class="dw-band dw-band-blueprint">
        <svg class="dw-bp-svg" viewBox="0 0 1200 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <circle cx="380" cy="310" r="240" fill="none" stroke="rgba(47,136,255,0.14)" stroke-width="1" />
          <circle cx="820" cy="310" r="240" fill="none" stroke="rgba(47,136,255,0.14)" stroke-width="1" />
          <line x1="80" y1="70" x2="1120" y2="70" stroke="rgba(47,136,255,0.1)" stroke-width="1" />
          <line x1="80" y1="550" x2="1120" y2="550" stroke="rgba(47,136,255,0.1)" stroke-width="1" />
          <line x1="140" y1="70" x2="620" y2="550" stroke="rgba(47,136,255,0.1)" stroke-width="1" />
          <line x1="580" y1="70" x2="1060" y2="550" stroke="rgba(47,136,255,0.1)" stroke-width="1" />
        </svg>

        <!-- Left Light Glass 3D Badge Cabinet -->
        <div class="dw-phone">
          <div class="dw-phone-screen dw-cabinet-screen">
            ${statusBarHtml(false)}
            <div class="dw-console-body">
              <div class="dw-console-nav">
                <span>←</span>
                <span data-dw-con-title>星海湾 · 3D 徽章</span>
                <span>⋮</span>
              </div>
              <div class="dw-console-stage">
                <img data-dw-con-img src="assets/dengwo-ui/xinghai.png" alt="3D 徽章陈列" />
              </div>
              <div class="dw-console-stats">
                <div class="dw-cstat">
                  <span data-dw-cs1>滨海 4/10</span>
                  <div class="dw-cstat-bar"><i data-dw-cw1 style="width:40%;"></i></div>
                </div>
                <div class="dw-cstat">
                  <span data-dw-cs2>上海 2/3</span>
                  <div class="dw-cstat-bar"><i class="is-sky" data-dw-cw2 style="width:67%;"></i></div>
                </div>
                <div class="dw-cstat">
                  <span data-dw-cs3>北京 1/5</span>
                  <div class="dw-cstat-bar"><i class="is-amber" data-dw-cw3 style="width:20%;"></i></div>
                </div>
              </div>
              <div class="dw-console-card">
                <div class="dw-console-card-hd"><span>切换 3D 徽章</span></div>
                <div class="dw-scene-row" data-dw-scene-row>
                  ${CONSOLE_SCENES.map(
                    (sc, i) => `<button type="button" class="dw-scene-btn${i === 0 ? ' is-active' : ''}" data-dw-scene="${sc.id}">${sc.label}</button>`
                  ).join('')}
                </div>
              </div>
              <div class="dw-console-card">
                <div class="dw-console-card-hd">
                  <span>靠近自动提醒</span>
                  <button type="button" class="dw-toggle-pill" data-dw-toggle aria-label="开关靠近提醒"></button>
                </div>
                <div class="dw-level-row" data-dw-level-row>
                  <button type="button" class="dw-level-btn is-active" data-dw-level="0"><span class="dw-level-dot"></span><span>200m</span></button>
                  <button type="button" class="dw-level-btn" data-dw-level="1"><span class="dw-level-dot"></span><span>350m</span></button>
                  <button type="button" class="dw-level-btn" data-dw-level="2"><span class="dw-level-dot"></span><span>500m</span></button>
                </div>
              </div>
              <div class="dw-console-card" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;">
                <span style="font-size:10.5px;font-weight:600;color:#243040;">现场环境音</span>
                <button type="button" class="dw-toggle-pill" data-dw-toggle aria-label="开关环境音"></button>
              </div>
            </div>
            <span class="dw-home-ind"></span>
          </div>
        </div>

        <!-- Right Light Atmospheric Lockscreen & Frosted Proximity Cards -->
        <div class="dw-phone">
          <div class="dw-phone-screen">
            ${statusBarHtml(false)}
            <div class="dw-lock-screen">
              <div>
                <div class="dw-lock-clock">
                  <strong>9:41</strong>
                  <span>12月26日 · 晴 18°C</span>
                </div>
                <div class="dw-lock-cards">
                  <div class="dw-lock-card">
                    <div class="dw-lock-card-top">
                      <img src="assets/dengwo-ui/xinghai.png" alt="" />
                      <div><strong>星海湾广场</strong><span>你就在附近 · 点亮这枚 3D 徽章</span></div>
                    </div>
                    <div class="dw-sheet-track" style="height:8px;"><div class="dw-sheet-fill" style="width:86%;"></div></div>
                  </div>
                  <div class="dw-lock-card">
                    <div class="dw-lock-card-top">
                      <img src="assets/dengwo-ui/bridge.png" alt="" />
                      <div><strong>跨海大桥观景台</strong><span>距离 1.2km · 步行约 14 分钟</span></div>
                    </div>
                    <div class="dw-sheet-track" style="height:8px;"><div class="dw-sheet-fill" style="width:38%;"></div></div>
                  </div>
                </div>
              </div>
              <div class="dw-lock-dock" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
            </div>
            <span class="dw-home-ind"></span>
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
    if (capBg) capBg.src = d.cover;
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

  // Voice Play/Pause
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

  // Like Heart
  const heartBtn = root.querySelector('[data-dw-heart]');
  heartBtn?.addEventListener('click', () => {
    const liked = heartBtn.classList.toggle('is-liked');
    heartBtn.textContent = liked ? '♥' : '♡';
  });

  // Band 7: Interactive Frosted Sheet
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

  // Band 8: Widget Vinyl Play
  const wPlay = root.querySelector('[data-dw-widget-play]');
  const wDisc = root.querySelector('[data-dw-widget-disc]');
  let wPlaying = false;
  wPlay?.addEventListener('click', () => {
    wPlaying = !wPlaying;
    wPlay.textContent = wPlaying ? '❚❚' : '▶';
    wDisc?.classList.toggle('is-spinning', wPlaying);
  });

  // Band 9: Light Glass 3D Badge Cabinet
  const sceneBtns = Array.from(root.querySelectorAll('[data-dw-scene]'));
  const conImg = root.querySelector('[data-dw-con-img]');
  const conTitle = root.querySelector('[data-dw-con-title]');
  sceneBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const sc = CONSOLE_SCENES.find((s) => s.id === btn.getAttribute('data-dw-scene'));
      if (!sc) return;
      sceneBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      if (conImg) conImg.src = sc.model;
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
