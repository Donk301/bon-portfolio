/**
 * ============================================================================
 * 红松 Design Skill — 视觉优先 × 交互动画驱动案例（零长篇废话 · Titanium iPhone Duo）
 * ============================================================================
 */

export function renderHongsongSoiaCase(relatedHtml, topLabel, relatedLabel) {
  return `
    <!-- HERO · 极简两行定调，零废话 -->
    <div class="soia-hero" style="padding-bottom: 28px;">
      <div class="soia-hero-kicker">
        <span class="soia-hero-case mono">CASE 01</span>
        <span class="soia-hero-tag">设计系统工程 · 红松在线</span>
        <span class="soia-hero-tag mono">2024 — 2026</span>
      </div>

      <h2 class="soia-hero-h1" id="modalTitle" style="line-height: 1.24;">
        红松 Design Skill<br/>80% 核心组件代码化
      </h2>

      <p class="soia-hero-lead" style="margin-bottom: 0;">
        服务 1,180 万银龄用户，将组件库、全量矢量图标与适老约束重构为可执行 Skill。
      </p>
    </div>

    <div class="soia-case-body">
      <!-- STAGE 00 · 60fps 产品动效演示短片 -->
      <div style="margin-bottom: 56px; border-radius: 20px; overflow: hidden; border: 1px solid var(--line); background: #f5f5f7; box-shadow: 0 24px 60px -28px rgba(22,22,24,0.18);">
        <iframe
          src="./motion-reel.html"
          title="红松 Design Skill 60fps 交互动效演示"
          style="display: block; width: 100%; height: clamp(320px, 44vw, 520px); border: 0;"
          loading="eager"
        ></iframe>
      </div>

      <!-- STAGE 01 · TITANIUM IPHONE DUO 实机双机实时交互对比 -->
      <section class="soia-section" id="hsDuo" data-hs-duo>
        <div class="duo-head">
          <div>
            <span class="soia-chapter-num mono">01</span>
            <h3 class="duo-title">iPhone Duo · 实机交互对比</h3>
          </div>
          <div class="duo-tabs" role="tablist" aria-label="切换双机交互场景">
            <button type="button" class="duo-tab is-active" data-duo-scene="voice">语音检索胶囊</button>
            <button type="button" class="duo-tab" data-duo-scene="denoise">信息降噪</button>
            <button type="button" class="duo-tab" data-duo-scene="elder">适老字阶</button>
          </div>
        </div>

        <div class="duo-stage">
          <!-- Left iPhone: Old / Rejected -->
          <div class="iphone-col">
            <div class="iphone-label mono is-bad" data-duo-left-label>✕ 淘汰方案 · 2s 无声自动截断</div>
            <div class="iphone-frame is-left">
              <div class="iphone-bezel">
                <div class="iphone-island"></div>
                <div class="iphone-status mono"><span>19:30</span><span>5G</span></div>
                <div class="iphone-screen" data-duo-left-screen></div>
                <div class="iphone-home-bar"></div>
              </div>
            </div>
          </div>

          <!-- Right iPhone: Shipped Design Skill -->
          <div class="iphone-col">
            <div class="iphone-label mono is-good" data-duo-right-label>✓ 最终落地 · 主动控制悬浮波形胶囊</div>
            <div class="iphone-frame is-right">
              <div class="iphone-bezel">
                <div class="iphone-island"></div>
                <div class="iphone-status mono"><span>19:30</span><span>5G</span></div>
                <div class="iphone-screen" data-duo-right-screen></div>
                <div class="iphone-home-bar"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- STAGE 02 · 上下文注意力衰减 × 按需 Skill 路由动态演练台 -->
      <section class="soia-section" id="hsAct1" data-hs-system>
        <div class="duo-head" style="margin-bottom: 20px;">
          <div>
            <span class="soia-chapter-num mono">02</span>
            <h3 class="duo-title">按需 Skill 路由 vs 全量文档硬塞</h3>
          </div>
          <span class="mono" style="font-size:11.5px;color:var(--ink-muted);">CONTEXT DECAY SIMULATOR</span>
        </div>

        <div class="ctx-sim-shell" data-hs-ctx-sim style="margin-top: 0;">
          <div class="ctx-sim-bar">
            <div class="ctx-sim-modes" role="tablist" aria-label="切换上下文注入模式">
              <button type="button" class="ctx-mode-btn is-active" data-ctx-mode="skill">✓ 按需 Skill 路由 · 3.2K Tokens</button>
              <button type="button" class="ctx-mode-btn" data-ctx-mode="dump">✕ 全量文档硬塞 · 48K Tokens</button>
            </div>
            <span class="ctx-sim-status mono" data-ctx-status>AUTO DEMO · 点击可手动切换</span>
          </div>

          <div class="ctx-sim-grid">
            <div class="ctx-sim-pane">
              <div class="ctx-meter-head">
                <span class="ctx-pane-label">上下文占用与注意力留存</span>
                <span class="mono ctx-meter-val" data-ctx-pct>14% 占用 · 精准聚焦</span>
              </div>
              <div class="ctx-meter-track">
                <div class="ctx-meter-fill" data-ctx-fill style="width:14%"></div>
              </div>
              <div class="ctx-route-list" data-ctx-routes></div>
            </div>

            <div class="ctx-sim-pane ctx-preview-stage">
              <div class="ctx-out-card" data-ctx-card>
                <div class="ctx-out-top">
                  <span class="mono ctx-out-badge" data-ctx-badge>今晚 19:30 · 免费直播</span>
                  <span class="mono ctx-out-audit" data-ctx-audit>✓ 对比度 6.4:1</span>
                </div>
                <div class="ctx-out-title" data-ctx-title>零基础声乐发声精讲</div>
                <div class="ctx-out-desc" data-ctx-desc>名师一对一拆解气息与共鸣，大字阶高对比阅读，支持课后无限回放。</div>
                <div class="ctx-out-cta" data-ctx-cta>一键进入教室（52px 热区）</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- STAGE 03 · 三轨实时脉冲交付管线 + 逐帧还原抽检 -->
      <section class="soia-section" data-soia-pipeline>
        <div class="duo-head" style="margin-bottom: 20px;">
          <div>
            <span class="soia-chapter-num mono">03</span>
            <h3 class="duo-title">三轨脉冲交付与 0→300ms 逐帧还原</h3>
          </div>
          <span class="mono" style="font-size:11.5px;color:var(--ink-muted);">LIVE PIPELINE &amp; FRAME QA</span>
        </div>

        <div class="soia-git-card">
          <svg class="soia-git-svg" viewBox="0 0 680 170" fill="none">
            <text x="6" y="34" font-size="12" font-weight="600" fill="var(--accent-editorial)">Design Skill</text>
            <text x="6" y="92" font-size="12" fill="var(--ink-secondary)">规范走查层</text>
            <text x="6" y="150" font-size="12" fill="var(--ink-secondary)">研发主线</text>
            <line x1="108" y1="30" x2="646" y2="30" stroke="var(--accent-editorial)" stroke-width="1.8" stroke-opacity="0.45"/>
            <line x1="108" y1="146" x2="646" y2="146" stroke="var(--ink)" stroke-width="1.8" stroke-opacity="0.38"/>
            <path d="M 210 146 C 252 146, 256 88, 302 88 L 494 88 C 538 88, 542 146, 584 146" stroke="var(--ink)" stroke-width="1.8" stroke-opacity="0.72" fill="none"/>
            <line x1="302" y1="36" x2="302" y2="82" stroke="var(--accent-editorial)" stroke-width="1.5" stroke-dasharray="4 4"/>
            <path d="M 108 30 L 302 30 L 302 88 L 494 88 C 538 88, 542 146, 584 146 L 646 146" stroke="var(--accent-editorial)" stroke-width="2" stroke-opacity="0.28" fill="none"/>
            <circle r="4.5" fill="var(--accent-editorial)">
              <animateMotion dur="3.6s" repeatCount="indefinite" path="M 108 30 L 302 30 L 302 88 L 494 88 C 538 88, 542 146, 584 146 L 646 146" />
            </circle>
            <circle cx="302" cy="30" r="11" fill="var(--accent-editorial)" fill-opacity="0.18" data-git-halo="0"/>
            <circle cx="302" cy="30" r="5.5" fill="var(--accent-editorial)"/>
            <text x="316" y="54" font-size="11.5" fill="var(--accent-editorial)">01 Skill 组装</text>
            <circle cx="468" cy="88" r="11" fill="var(--ink)" fill-opacity="0.14" data-git-halo="1" style="opacity:0"/>
            <circle cx="468" cy="88" r="5.5" fill="var(--ink)"/>
            <text x="440" y="72" font-size="11.5" fill="var(--ink)">02 设计 Review</text>
            <circle cx="584" cy="146" r="11" fill="var(--accent-editorial)" fill-opacity="0.18" data-git-halo="2" style="opacity:0"/>
            <circle cx="584" cy="146" r="5.5" fill="var(--ink)"/>
            <text x="572" y="128" font-size="11.5" fill="var(--ink)">03 合入主线</text>
          </svg>
          <div class="soia-git-tabs">
            <button type="button" class="soia-git-tab is-active" data-git-step="0">01 Skill 组装</button>
            <button type="button" class="soia-git-tab" data-git-step="1">02 设计 Review</button>
            <button type="button" class="soia-git-tab" data-git-step="2">03 组件合入主线</button>
          </div>
        </div>

        <div class="soia-qa-box" data-qa-scrubber style="margin-top: 20px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <strong style="font-size:13.5px;">0→300ms 动效还原抽检（拖动滑杆比对基准帧与前端采样）</strong>
            <span class="mono" style="font-size:12px;color:var(--accent-editorial);" data-qa-ms>150 ms</span>
          </div>
          <div class="soia-qa-grid">
            <div class="soia-qa-pane">
              <div class="mono" style="font-size:11px;color:var(--ink-muted);margin-bottom:10px;">设计原型 · 基准帧</div>
              <div class="soia-qa-stage"><div class="soia-qa-pill" data-qa-a>红松会员卡</div></div>
              <div class="mono" style="font-size:11px;color:var(--ink-secondary);margin-top:8px;" data-qa-a-meta>Y: 0px · Opacity: 100%</div>
            </div>
            <div class="soia-qa-pane">
              <div class="mono" style="font-size:11px;color:var(--ink-muted);margin-bottom:10px;">正式前端 · 还原采样</div>
              <div class="soia-qa-stage"><div class="soia-qa-pill is-prod" data-qa-b>红松会员卡</div></div>
              <div class="mono" style="font-size:11px;color:var(--accent-editorial);margin-top:8px;" data-qa-b-meta>误差 0px · Token PASS</div>
            </div>
          </div>
          <input type="range" min="0" max="300" value="150" data-qa-range style="width:100%;margin-top:14px;accent-color:var(--accent-editorial);cursor:pointer;" />
        </div>
      </section>

      <!-- OUTCOME · 极简三组数据收尾 -->
      <section class="soia-section" style="padding-bottom: 12px;">
        <div class="duo-metrics">
          <div class="duo-metric">
            <strong class="mono">80%</strong>
            <span>核心组件 Skill 化封装</span>
          </div>
          <div class="duo-metric">
            <strong class="mono">1,180W</strong>
            <span>服务银龄产品用户规模</span>
          </div>
          <div class="duo-metric">
            <strong class="mono">52px</strong>
            <span>适老主热区硬性门禁</span>
          </div>
        </div>
      </section>
    </div>

    <div class="udl-related">
      <div class="udl-related-head">
        <span>${relatedLabel}</span>
        <button type="button" class="udl-more-btn" id="udlScrollTopBtn" style="margin-top:0">${topLabel}</button>
      </div>
      <div class="udl-related-grid">${relatedHtml}</div>
    </div>
  `;
}

export function bindHongsongSoiaInteractions(root) {
  // 1. Titanium iPhone Duo 3-Scene Live Interactive Stage
  const duo = root.querySelector('[data-hs-duo]');
  if (duo) {
    const tabs = Array.from(duo.querySelectorAll('[data-duo-scene]'));
    const leftLbl = duo.querySelector('[data-duo-left-label]');
    const rightLbl = duo.querySelector('[data-duo-right-label]');
    const leftScreen = duo.querySelector('[data-duo-left-screen]');
    const rightScreen = duo.querySelector('[data-duo-right-screen]');

    let activeScene = 'voice';
    let voiceTimer = null;

    const SCENES = {
      voice: {
        leftLabel: '✕ 淘汰方案 · 2s 无声自动截断',
        rightLabel: '✓ 最终落地 · 主动控制悬浮波形胶囊',
        leftHtml: `
          <div class="ip-app">
            <div class="ip-nav">语音搜课</div>
            <div class="ip-search is-err">
              <span data-ip-bad-text>我想找那个……</span>
            </div>
            <div class="ip-toast-err" data-ip-bad-status>2.0s 停顿误判结束 · 仅搜出「那个」</div>
            <div class="ip-empty">
              <div class="ip-empty-dot">!</div>
              <div>未找到相关课程</div>
            </div>
          </div>`,
        rightHtml: `
          <div class="ip-app">
            <div class="ip-nav">语音搜课</div>
            <div class="ip-search is-ok">
              <span data-ip-good-text>我想找那个……</span>
              <span class="ip-voice-pill"><i class="ip-bar"></i><i class="ip-bar"></i><i class="ip-bar"></i></span>
            </div>
            <div class="ip-result-card" data-ip-result>
              <span class="ip-tag mono">今晚 19:30 · 免费</span>
              <div class="ip-card-h">零基础声乐发声课</div>
              <div class="ip-card-cta">一键进入教室</div>
            </div>
          </div>`,
      },
      denoise: {
        leftLabel: '✕ 改造前 · 7 处营销干扰噪音',
        rightLabel: '✓ 改造后 · 3 层聚焦 + 单一主行动',
        leftHtml: `
          <div class="ip-app">
            <div class="ip-nav">课程详情</div>
            <div class="ip-clutter-tags">
              <span>限时特惠</span><span>倒计时 02:14</span><span>分享返现</span><span>VIP 9折</span>
            </div>
            <div class="ip-clutter-card">
              <div class="ip-clutter-h">【全能大师班】中老年声乐气息训练营第18期</div>
              <div class="ip-clutter-sub">原价¥299 · 12,840人已报 · 含录播+社群+乐谱</div>
              <div class="ip-clutter-btns">
                <span>收藏</span><span>转发</span><span>领券</span><span class="hot">立即抢购</span>
              </div>
            </div>
          </div>`,
        rightHtml: `
          <div class="ip-app">
            <div class="ip-nav">课程详情</div>
            <div class="ip-clean-card">
              <span class="ip-tag mono">今晚 19:30 · 免费直播</span>
              <div class="ip-clean-h">零基础声乐发声课</div>
              <div class="ip-clean-sub">跟老师练好呼吸与开嗓，零基础也能轻松学会。</div>
              <div class="ip-card-cta is-pulse">一键免费听课</div>
            </div>
          </div>`,
      },
      elder: {
        leftLabel: '✕ 常规字阶 · 11px 挤版小按钮',
        rightLabel: '✓ 适老规范 · 18px 大字 + 52px 热区',
        leftHtml: `
          <div class="ip-app">
            <div class="ip-nav">我的课堂</div>
            <div class="ip-tiny-card">
              <div style="font-size:12px;font-weight:600;color:#27272a;">声乐基础第3讲：腹式呼吸</div>
              <div style="font-size:11px;color:#71717a;margin:4px 0 8px;">19:30 开播 · 张老师主讲</div>
              <div style="height:30px;border-radius:6px;background:#4a90e2;color:#fff;font-size:11px;display:grid;place-items:center;">进入教室 (30px)</div>
            </div>
            <div class="ip-ruler-bad mono">热区 30px · 对比度 2.6:1</div>
          </div>`,
        rightHtml: `
          <div class="ip-app">
            <div class="ip-nav">我的课堂</div>
            <div class="ip-clean-card">
              <div style="font-size:18px;font-weight:700;color:#161618;line-height:1.3;">声乐第 3 讲：呼吸</div>
              <div style="font-size:14px;color:#52525b;margin:6px 0 14px;">今晚 19:30 · 张老师</div>
              <div class="ip-card-cta is-tall">一键进入教室</div>
            </div>
            <div class="ip-ruler-ok mono">热区 52px · 对比度 6.4:1 ✓</div>
          </div>`,
      },
    };

    const startVoiceLoop = () => {
      clearInterval(voiceTimer);
      if (activeScene !== 'voice') return;
      const badText = duo.querySelector('[data-ip-bad-text]');
      const badStatus = duo.querySelector('[data-ip-bad-status]');
      const goodText = duo.querySelector('[data-ip-good-text]');
      const resCard = duo.querySelector('[data-ip-result]');
      const fullGood = '我想找那个……今晚七点半的声乐课';
      let step = 0;

      const tick = () => {
        if (!document.body.contains(duo) || activeScene !== 'voice') {
          clearInterval(voiceTimer);
          return;
        }
        const s = step % 28;
        if (badText) badText.textContent = s < 10 ? fullGood.slice(0, Math.min(7, s + 2)) : '那个';
        if (badStatus) badStatus.style.opacity = s >= 10 ? '1' : '0.35';

        const gLen = s < 7 ? s + 2 : s < 12 ? 7 : Math.min(fullGood.length, 7 + (s - 11) * 2);
        if (goodText) goodText.textContent = fullGood.slice(0, gLen);
        if (resCard) resCard.classList.toggle('is-in', s >= 18);
        step += 1;
      };
      tick();
      voiceTimer = setInterval(tick, 220);
    };

    const renderScene = (key) => {
      activeScene = key;
      const cfg = SCENES[key];
      if (!cfg) return;
      tabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('data-duo-scene') === key));
      if (leftLbl) leftLbl.textContent = cfg.leftLabel;
      if (rightLbl) rightLbl.textContent = cfg.rightLabel;
      if (leftScreen) leftScreen.innerHTML = cfg.leftHtml;
      if (rightScreen) rightScreen.innerHTML = cfg.rightHtml;
      startVoiceLoop();
    };

    tabs.forEach((t) => {
      t.addEventListener('click', () => renderScene(t.getAttribute('data-duo-scene')));
    });

    renderScene('voice');
  }

  // 2. Context Decay vs On-Demand Skill Routing Simulator
  const ctxSim = root.querySelector('[data-hs-ctx-sim]');
  if (ctxSim) {
    const btns = Array.from(ctxSim.querySelectorAll('[data-ctx-mode]'));
    const fill = ctxSim.querySelector('[data-ctx-fill]');
    const pct = ctxSim.querySelector('[data-ctx-pct]');
    const routes = ctxSim.querySelector('[data-ctx-routes]');
    const card = ctxSim.querySelector('[data-ctx-card]');
    const badge = ctxSim.querySelector('[data-ctx-badge]');
    const audit = ctxSim.querySelector('[data-ctx-audit]');
    const title = ctxSim.querySelector('[data-ctx-title]');
    const desc = ctxSim.querySelector('[data-ctx-desc]');
    const cta = ctxSim.querySelector('[data-ctx-cta]');
    const status = ctxSim.querySelector('[data-ctx-status]');

    let mode = 'skill';
    let manual = false;

    const applyMode = (next) => {
      mode = next;
      const isDump = mode === 'dump';
      btns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-ctx-mode') === mode));
      ctxSim.classList.toggle('is-dump', isDump);
      if (fill) fill.style.width = isDump ? '92%' : '14%';
      if (pct) pct.textContent = isDump ? '92% 拥堵 · 注意力严重稀释' : '14% 占用 · 精准聚焦';
      if (routes) {
        routes.innerHTML = isDump
          ? `
            <div class="ctx-route-item is-miss"><span class="ctx-dot"></span><span>色值幻觉 (#4A90E2)</span><span class="mono">DRIFT</span></div>
            <div class="ctx-route-item is-miss"><span class="ctx-dot"></span><span>正文被压缩至 11px</span><span class="mono">FAIL</span></div>
            <div class="ctx-route-item is-miss"><span class="ctx-dot"></span><span>按钮热区仅 34px</span><span class="mono">FAIL</span></div>
            <div class="ctx-route-item is-miss"><span class="ctx-dot"></span><span>模型现场手画粗劣 SVG</span><span class="mono">DRIFT</span></div>`
          : `
            <div class="ctx-route-item is-hit"><span class="ctx-dot"></span><span>--hs-pine-500 (#16794b)</span><span class="mono">LOCKED</span></div>
            <div class="ctx-route-item is-hit"><span class="ctx-dot"></span><span>ElderType · 正文 ≥16px</span><span class="mono">LOCKED</span></div>
            <div class="ctx-route-item is-hit"><span class="ctx-dot"></span><span>TouchTarget · 按钮 52px</span><span class="mono">LOCKED</span></div>
            <div class="ctx-route-item is-hit"><span class="ctx-dot"></span><span>HsIconRegistry · 官方矢量</span><span class="mono">LOCKED</span></div>`;
      }
      if (card) card.classList.toggle('is-broken', isDump);
      if (badge) badge.textContent = isDump ? '限时特惠 · 立即抢购' : '今晚 19:30 · 免费直播';
      if (audit) audit.textContent = isDump ? '✕ 对比度 2.4:1 · 违规' : '✓ 对比度 6.4:1';
      if (title) title.textContent = isDump ? '【大师班】零基础声乐气息训练营第18期' : '零基础声乐发声精讲';
      if (desc) desc.textContent = isDump ? '原价¥299限时免费领课含录播与社群答疑点击下方马上报名…' : '名师一对一拆解气息与共鸣，大字阶高对比阅读，支持课后无限回放。';
      if (cta) cta.textContent = isDump ? '立即抢购 (34px)' : '一键进入教室（52px 热区）';
    };

    btns.forEach((b) => {
      b.addEventListener('click', () => {
        manual = true;
        if (status) status.textContent = 'MANUAL · 已锁定当前模式';
        applyMode(b.getAttribute('data-ctx-mode'));
      });
    });

    applyMode('skill');
    const timer = setInterval(() => {
      if (!document.body.contains(ctxSim)) { clearInterval(timer); return; }
      if (!manual && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        applyMode(mode === 'skill' ? 'dump' : 'skill');
      }
    }, 4800);
  }

  // 3. 3-Track Pipeline + Frame-by-Frame Scrubber
  const pipe = root.querySelector('[data-soia-pipeline]');
  if (pipe) {
    const tabs = Array.from(pipe.querySelectorAll('[data-git-step]'));
    const halos = Array.from(pipe.querySelectorAll('[data-git-halo]'));
    tabs.forEach((t, idx) => {
      t.addEventListener('click', () => {
        tabs.forEach((x, i) => x.classList.toggle('is-active', i === idx));
        halos.forEach((h, i) => { h.style.opacity = i === idx ? '1' : '0'; });
      });
    });

    const qaRange = pipe.querySelector('[data-qa-range]');
    const qaMs = pipe.querySelector('[data-qa-ms]');
    const qaA = pipe.querySelector('[data-qa-a]');
    const qaB = pipe.querySelector('[data-qa-b]');
    const qaAMeta = pipe.querySelector('[data-qa-a-meta]');
    const qaBMeta = pipe.querySelector('[data-qa-b-meta]');

    const updateQa = () => {
      const ms = Number(qaRange?.value || 0);
      const t = ms / 300;
      const eased = 1 - Math.pow(1 - t, 3);
      const y = Math.round((1 - eased) * 28);
      const op = Math.round((0.35 + eased * 0.65) * 100);
      if (qaMs) qaMs.textContent = `${ms} ms`;
      if (qaA) { qaA.style.transform = `translateY(${y}px)`; qaA.style.opacity = String(op / 100); }
      if (qaB) { qaB.style.transform = `translateY(${y}px)`; qaB.style.opacity = String(op / 100); }
      if (qaAMeta) qaAMeta.textContent = `Y: +${y}px · Opacity: ${op}%`;
      if (qaBMeta) qaBMeta.textContent = `Y: +${y}px · 偏差 0px · PASS ✓`;
    };
    qaRange?.addEventListener('input', updateQa);
    updateQa();
  }
}
