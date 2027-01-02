/**
 * ============================================================================
 * 红松 Design Skill — 20 模块高维动效展台（4 部 60fps 导演剪辑长片 + 16 组高维物理/光学微动效）
 * ============================================================================
 */

export function renderHongsongSoiaCase(footerHtml) {
  const frameWrapStyle =
    'border-radius: 20px; overflow: hidden; border: 1px solid var(--line); background: #f5f5f7; box-shadow: 0 24px 60px -28px rgba(22,22,24,0.18);';
  const iframeStyle =
    'display: block; width: 100%; height: clamp(250px, 56vw, 520px); border: 0;';

  return `
    <style>
      .soia-case-body[data-kml-root] {
        max-width: 100% !important;
        width: 100% !important;
        min-width: 0 !important;
        overflow-x: hidden !important;
        padding: 0 0 clamp(64px, 7vw, 108px) !important;
        gap: 0 !important;
      }
      .udl-bleed-stage {
        position: relative;
        width: 100%;
        margin: 0;
        padding: 0;
        border-radius: 0;
        overflow: hidden;
        background: #ece9e3;
      }
      .udl-editorial-block {
        width: 100%;
        padding: clamp(48px, 5.2vw, 84px) clamp(24px, 3.6vw, 56px) clamp(56px, 6vw, 96px);
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(32px, 4vw, 64px);
        align-items: start;
      }
      @media (max-width: 820px) {
        .udl-editorial-block { grid-template-columns: 1fr; gap: 36px; }
      }
      .udl-ed-title {
        font-size: clamp(28px, 3.1vw, 44px);
        font-weight: 400;
        line-height: 1.34;
        letter-spacing: -0.02em;
        color: var(--ink, #161618);
        margin: 0 0 clamp(28px, 3.2vw, 44px);
      }
      .udl-meta-stack {
        display: flex;
        flex-direction: column;
        gap: 18px;
      }
      .udl-meta-group {
        display: flex;
        flex-direction: column;
        gap: 3px;
      }
      .udl-meta-label {
        font-size: 12px;
        font-weight: 400;
        color: var(--ink-muted, #8e8e93);
        line-height: 1.5;
      }
      .udl-meta-val {
        font-size: 13px;
        font-weight: 400;
        color: var(--ink, #161618);
        line-height: 1.65;
      }
      .udl-ed-prose {
        display: flex;
        flex-direction: column;
        gap: 28px;
      }
      .udl-ed-prose p {
        font-size: clamp(17px, 1.55vw, 22px);
        font-weight: 400;
        line-height: 1.78;
        color: var(--ink, #161618);
        margin: 0;
        letter-spacing: 0.01em;
      }
      .udl-more-toggle {
        align-self: flex-start;
        background: none;
        border: none;
        padding: 0;
        font-size: 14px;
        font-weight: 400;
        color: var(--ink-muted, #8e8e93);
        cursor: pointer;
      }
      .udl-more-toggle:hover { color: var(--ink, #161618); }
      .udl-media-stack {
        display: flex;
        flex-direction: column;
        gap: clamp(16px, 2vw, 28px);
        min-width: 0;
        width: 100%;
      }
      .udl-lab-wrap {
        width: 100%;
        padding: clamp(20px, 2.4vw, 32px) clamp(24px, 3.6vw, 56px) 0;
      }
      .udl-credits-wrap {
        width: 100%;
        padding: 20px clamp(24px, 3.6vw, 56px) clamp(64px, 8vw, 120px);
      }
      .udl-credits {
        font-size: 11.5px;
        line-height: 1.85;
        color: var(--ink-muted, #8e8e93);
      }
      .udl-outcome-block {
        width: 100%;
        padding: 0 clamp(24px, 3.6vw, 56px) clamp(48px, 6vw, 84px);
      }
      .udl-outcome-h {
        font-size: clamp(28px, 3vw, 42px);
        font-weight: 400;
        line-height: 1.25;
        letter-spacing: -0.02em;
        color: var(--ink, #161618);
        margin: 0 0 22px;
      }
      .udl-outcome-line {
        font-size: clamp(16px, 1.45vw, 21px);
        font-weight: 400;
        line-height: 1.75;
        color: var(--ink, #161618);
      }
      /* ===== Architectural System Diagram, E2E Component Case, Measurement & Adoption ===== */
      .ds-sec-wrap {
        width: 100%;
        padding: clamp(44px, 5vw, 76px) clamp(24px, 3.6vw, 56px);
      }
      .ds-sec-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 16px;
        flex-wrap: wrap;
        margin-bottom: clamp(24px, 2.8vw, 36px);
      }
      .ds-sec-title {
        font-size: clamp(22px, 2.2vw, 30px);
        font-weight: 400;
        letter-spacing: -0.02em;
        color: var(--ink, #161618);
        margin: 0;
      }
      .ds-sec-kicker {
        font-size: 11px;
        letter-spacing: 0.1em;
        color: var(--ink-muted, #8e8e93);
        text-transform: uppercase;
      }
      /* 01. Opening Interactive Animated System Architecture Flow */
      .ds-arch-plate {
        width: 100%;
        background: #f4f2ee;
        background-image:
          linear-gradient(to right, rgba(22, 22, 24, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(22, 22, 24, 0.04) 1px, transparent 1px);
        background-size: 32px 32px;
        border-top: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
        padding: clamp(28px, 3.6vw, 48px) clamp(24px, 3.6vw, 56px);
      }
      [data-theme="dark"] .ds-arch-plate {
        background-color: #19191c;
        background-image:
          linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
      }
      .ds-arch-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1.15fr) 56px minmax(0, 1fr);
        align-items: center;
      }
      @media (max-width: 900px) {
        .ds-arch-grid { grid-template-columns: 1fr; gap: 10px; }
      }
      .ds-arch-node {
        background: var(--surface, #ffffff);
        border: 1px solid var(--line);
        border-radius: 4px;
        padding: 18px 20px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        min-width: 0;
        cursor: pointer;
        transition: border-color 240ms ease, transform 280ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 240ms ease;
      }
      .ds-arch-node.is-active {
        border-color: rgba(221, 22, 21, 0.55);
        transform: translateY(-2px);
        box-shadow: 0 16px 36px -24px rgba(221, 22, 21, 0.3);
      }
      .ds-arch-step {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 10.5px;
        letter-spacing: 0.08em;
        color: var(--ink-muted, #8e8e93);
      }
      .ds-arch-node.is-active .ds-arch-step { color: #dd1615; }
      .ds-arch-h {
        font-size: 17px;
        font-weight: 500;
        color: var(--ink, #161618);
        margin: 0;
      }
      .ds-arch-chips {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .ds-chip {
        padding: 4px 9px;
        border-radius: 3px;
        background: rgba(22, 22, 24, 0.045);
        font-size: 11px;
        color: var(--ink, #161618);
      }
      [data-theme="dark"] .ds-chip { background: rgba(255, 255, 255, 0.07); }
      .ds-arch-node.is-active .ds-chip.is-hi {
        background: rgba(221, 22, 21, 0.1);
        color: #dd1615;
      }
      .ds-arch-wire {
        position: relative;
        height: 2px;
        background: rgba(22, 22, 24, 0.12);
        overflow: visible;
      }
      [data-theme="dark"] .ds-arch-wire { background: rgba(255, 255, 255, 0.14); }
      .ds-arch-pulse {
        position: absolute;
        top: 50%;
        left: 0;
        width: 14px;
        height: 4px;
        border-radius: 99px;
        background: #dd1615;
        box-shadow: 0 0 10px rgba(221, 22, 21, 0.7);
        transform: translateY(-50%);
        animation: dsWireFlow 2.2s cubic-bezier(0.4, 0, 0.2, 1) infinite;
      }
      @keyframes dsWireFlow {
        0% { left: 0%; opacity: 0; }
        15% { opacity: 1; }
        85% { opacity: 1; }
        100% { left: calc(100% - 14px); opacity: 0; }
      }
      @media (max-width: 900px) {
        .ds-arch-wire { width: 2px; height: 22px; margin: 0 auto; }
        .ds-arch-pulse { width: 4px; height: 10px; left: 50%; top: 0; transform: translateX(-50%); animation: dsWireFlowY 1.8s ease infinite; }
      }
      @keyframes dsWireFlowY {
        0% { top: 0%; opacity: 0; }
        20% { opacity: 1; }
        80% { opacity: 1; }
        100% { top: calc(100% - 10px); opacity: 0; }
      }
      /* 02. Interactive 4-Stage Live Component Morph (<HsCourseCard />) */
      .ds-e2e-tabs {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 16px;
      }
      @media (max-width: 760px) {
        .ds-e2e-tabs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      .ds-e2e-tab {
        appearance: none;
        border: 1px solid var(--line);
        background: var(--surface, #ffffff);
        border-radius: 4px;
        padding: 12px 14px;
        text-align: left;
        cursor: pointer;
        display: flex;
        flex-direction: column;
        gap: 4px;
        transition: border-color 200ms ease, background 200ms ease;
      }
      .ds-e2e-tab.is-active {
        border-color: #dd1615;
        background: rgba(221, 22, 21, 0.04);
      }
      .ds-e2e-tab-n { font-size: 10.5px; color: var(--ink-muted, #8e8e93); }
      .ds-e2e-tab.is-active .ds-e2e-tab-n { color: #dd1615; }
      .ds-e2e-tab-t { font-size: 13.5px; font-weight: 500; color: var(--ink, #161618); }
      .ds-e2e-stage {
        border: 1px solid var(--line);
        border-radius: 4px;
        background: #f5f4f0;
        padding: clamp(22px, 3vw, 38px);
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: clamp(20px, 3vw, 40px);
        align-items: center;
      }
      [data-theme="dark"] .ds-e2e-stage { background: #19191c; }
      @media (max-width: 820px) {
        .ds-e2e-stage { grid-template-columns: 1fr; }
      }
      .ds-e2e-code {
        padding: 16px 18px;
        border-radius: 4px;
        background: var(--surface, #ffffff);
        border: 1px solid var(--line);
        font-family: var(--font-mono);
        font-size: 12px;
        line-height: 1.75;
        color: var(--ink, #161618);
        overflow-x: auto;
      }
      .ds-live-card {
        position: relative;
        background: #ffffff;
        border: 1px solid rgba(22, 22, 24, 0.1);
        border-radius: 16px;
        padding: 20px;
        box-shadow: 0 20px 44px -26px rgba(22, 22, 24, 0.16);
        display: flex;
        flex-direction: column;
        gap: 12px;
        color: #161618;
        transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms ease, border-color 260ms ease;
      }
      .ds-live-cta {
        height: 52px;
        border-radius: 12px;
        background: #dd1615;
        color: #ffffff;
        font-size: 17px;
        font-weight: 600;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: height 320ms cubic-bezier(0.22, 1, 0.36, 1), background 240ms ease;
      }
      .ds-caliper-row {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 4px;
      }
      .ds-caliper-tag {
        padding: 3px 8px;
        border-radius: 3px;
        background: rgba(221, 22, 21, 0.09);
        color: #dd1615;
        font-family: var(--font-mono);
        font-size: 10.5px;
      }
      /* 03 & 04. Zero-Fluff Compact Spec & Cycle Strip */
      .ds-ledger-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        border-top: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
      }
      .ds-ledger-grid.cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      @media (max-width: 960px) {
        .ds-ledger-grid, .ds-ledger-grid.cols-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      }
      @media (max-width: 600px) {
        .ds-ledger-grid, .ds-ledger-grid.cols-3 { grid-template-columns: 1fr; }
      }
      .ds-ledger-cell {
        padding: 20px 18px;
        border-right: 1px solid var(--line);
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-width: 0;
      }
      .ds-ledger-cell:last-child { border-right: none; }
      @media (max-width: 960px) {
        .ds-ledger-cell { border-right: none; border-bottom: 1px solid var(--line); }
        .ds-ledger-cell:last-child { border-bottom: none; }
      }
      .ds-ledger-metric {
        font-size: clamp(22px, 2vw, 28px);
        font-weight: 400;
        letter-spacing: -0.02em;
        color: var(--ink, #161618);
      }
      .ds-ledger-label { font-size: 11px; color: #dd1615; letter-spacing: 0.06em; }
      .ds-kv {
        display: flex;
        flex-direction: column;
        gap: 4px;
        font-size: 12px;
        color: var(--ink-muted, #626268);
      }
      .ds-kv strong { color: var(--ink, #161618); font-weight: 500; }
      .ds-cycle-bar {
        height: 6px;
        border-radius: 99px;
        background: rgba(22, 22, 24, 0.08);
        overflow: hidden;
        margin-top: 4px;
      }
      [data-theme="dark"] .ds-cycle-bar { background: rgba(255, 255, 255, 0.1); }
      .ds-cycle-fill {
        height: 100%;
        width: 34%;
        border-radius: 99px;
        background: #dd1615;
      }
      .kml-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: clamp(16px, 2vw, 28px);
      }
      @media (max-width: 760px) {
        .kml-grid { grid-template-columns: 1fr; gap: 16px; }
      }
      .kml-card {
        position: relative;
        border-radius: 4px;
        border: 1px solid var(--line);
        background: var(--surface, #ffffff);
        padding: 20px 22px 22px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition: border-color 220ms ease, box-shadow 220ms ease;
      }
      .kml-card.is-live {
        border-color: rgba(221, 22, 21, 0.28);
        box-shadow: 0 18px 42px -24px rgba(22, 22, 24, 0.14);
      }
      .kml-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .kml-idx {
        font-family: var(--font-mono, ui-monospace, monospace);
        font-size: 11px;
        font-weight: 700;
        color: #8e8e93;
        letter-spacing: 0.06em;
        display: inline-flex;
        align-items: center;
        gap: 6px;
        transition: color 200ms ease;
      }
      .kml-card.is-live .kml-idx { color: #dd1615; }
      .kml-live-dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: #d4d4dc;
        transition: background 200ms ease;
      }
      .kml-card.is-live .kml-live-dot { background: #16794b; }
      .kml-title {
        font-size: 14.5px;
        font-weight: 700;
        color: var(--ink, #161618);
        letter-spacing: -0.01em;
      }
      .kml-stage {
        position: relative;
        height: 224px;
        border-radius: 2px;
        background:
          linear-gradient(to right, rgba(22,22,24,0.03) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(22,22,24,0.03) 1px, transparent 1px),
          #f5f5f7;
        background-size: 32px 32px;
        border: 1px solid rgba(22,22,24,0.06);
        overflow: hidden;
        display: flex;
        align-items: center;
        justify-content: center;
        perspective: 900px;
      }
      .kml-sub {
        font-size: 12px;
        color: var(--ink-muted, #626268);
        line-height: 1.45;
      }
      .kml-pill {
        padding: 4px 10px;
        border-radius: 99px;
        font-family: var(--font-mono, ui-monospace, monospace);
        font-size: 10.5px;
        font-weight: 700;
        background: rgba(221,22,21,0.1);
        color: #dd1615;
      }
      .kml-glass-card {
        width: 210px;
        height: 112px;
        border-radius: 18px;
        background: linear-gradient(135deg, rgba(255,255,255,0.92), rgba(242,245,243,0.78));
        border: 1px solid rgba(255,255,255,0.9);
        box-shadow: 0 22px 40px -16px rgba(22,22,24,0.22);
        padding: 16px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        position: relative;
        overflow: hidden;
      }
      .kml-sheen {
        position: absolute;
        inset: -20%;
        background: linear-gradient(115deg, transparent 36%, rgba(255,255,255,0.85) 50%, transparent 64%);
        pointer-events: none;
      }
      .kml-track-bar {
        width: 230px;
        height: 8px;
        border-radius: 99px;
        background: rgba(22,22,24,0.08);
        position: relative;
      }
      .kml-ball {
        position: absolute;
        top: 50%;
        width: 18px;
        height: 18px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
      }
      .kml-wave-wrap {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 12px 18px;
        border-radius: 99px;
        background: #161618;
        box-shadow: 0 14px 28px -12px rgba(22,22,24,0.35);
      }
      .kml-wbar {
        width: 3.5px;
        border-radius: 99px;
        background: #f87171;
      }
      .kml-swatches {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
        width: 86%;
      }
      .kml-swatch {
        height: 74px;
        border-radius: 12px;
        border: 1px solid rgba(22,22,24,0.08);
        display: flex;
        align-items: flex-end;
        padding: 7px;
        font-family: var(--font-mono, ui-monospace, monospace);
        font-size: 9.5px;
        font-weight: 700;
      }
      .kml-heat {
        display: grid;
        grid-template-columns: repeat(10, 1fr);
        gap: 5px;
        width: 82%;
      }
      .kml-hcell {
        height: 18px;
        border-radius: 4px;
      }
      .kml-cur {
        position: absolute;
        top: 0;
        left: 0;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        pointer-events: none;
      }
      .kml-cur-tag {
        padding: 2px 7px;
        border-radius: 99px;
        font-size: 9.5px;
        font-weight: 700;
        color: #fff;
      }
    </style>

    <div class="soia-case-body" data-kml-root>
      <!-- HERO FULL-BLEED · Space Black MacBook Pro 影棚真机直接开场（UDL 规范） -->
      <div class="udl-bleed-stage" style="background:#ece9e3;">
        <img
          data-fast sizes="(max-width: 700px) min(96vw, 410px), 94vw" srcset="assets/fast/20bc3e8e0ba8ab.webp 828w, assets/fast/8d4c7534abba86.webp 1376w" src="./assets/ai-design-system/studio-macbook-front.png" decoding="async"
          alt="Space Black MacBook Pro 影棚真机样机"
          style="display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; pointer-events: none;"
          loading="lazy"
        />
        <div style="position: absolute; left: 30.8%; top: 28.0%; width: 38.4%; height: 43.1%; border-radius: 2px; overflow: hidden; background: #f5f5f7;">
          <iframe
            data-reel-iframe
            src="./motion-reel.html?v=11"
            title="红松 Design Skill 60fps 导演剪辑总片"
            style="display: block; width: 100%; height: 100%; border: 0;"
            loading="lazy"
          ></iframe>
        </div>
      </div>

      <!-- UDL 50/50 经典双栏文案排版（左：常规字重两行标题 + 元信息；右：舒展大行距正文 + 更多+） -->
      <section class="udl-editorial-block">
        <div>
          <h2 class="udl-ed-title" id="modalTitle">
            红松 Design Skill<br/>可执行设计系统与动效工程
          </h2>

          <div class="udl-meta-stack" data-udl-extra-meta style="display:none;">
            <div class="udl-meta-group">
              <span class="udl-meta-label">核心交付</span>
              <span class="udl-meta-val">AI 设计系统架构 / 可执行组件 Skill 封装 / 适老化视觉与动效工程</span>
            </div>
            <div class="udl-meta-group">
              <span class="udl-meta-label">业务结果</span>
              <span class="udl-meta-val">服务 1,180W 银龄用户 · 常规业务需求隔日上线 · 跨端体验高度稳定</span>
            </div>
          </div>
        </div>

        <div class="udl-ed-prose">
          <p>深耕 1,180 万银龄用户市场，我们对中老年群体的视觉习惯、阅读节奏与交互预期有着长期且真实的一手沉淀。当业务进入高频迭代期，传统的静态规范与人工走查已难以守住体验下限；我们需要一套真正融入产研工作流的可执行设计系统，让每一次交付都兼顾速度与克制。</p>
          <p data-udl-extra style="display:none;">我们将多年沉淀的银龄体验方法论与品牌视觉标准，转化为 AI 可直接理解与调用的组件 Skill。无论是新功能探索还是多端并行迭代，界面都能在清晰的层级秩序、稳定的视觉语言与高容错的易用体验之间保持一致，不再因协作链路拉长或节奏加快而出现品质滑坡。</p>
          <p data-udl-extra style="display:none;">从需求构想到开发落地，设计判断得以从静态文档升级为可复用的团队生产力——核心产品项目实现隔日高效上线，同时将设计师的精力从重复还原中解放出来，持续聚焦于更有价值的体验创新。</p>
          <button type="button" class="udl-more-toggle" data-udl-more>更多+</button>
        </div>
      </section>

      <!-- 首屏动态交互架构图：设计师 × Design Skill × 研发（零废话，实时信号脉冲） -->
      <section class="ds-arch-plate" aria-label="红松 Design Skill 系统架构图">
        <div class="ds-sec-head" style="margin-bottom:20px;">
          <h3 class="ds-sec-title">系统架构 · 设计师 × Design Skill × 研发</h3>
          <span class="ds-sec-kicker mono">LIVE SIGNAL FLOW · CLICK NODE</span>
        </div>

        <div class="ds-arch-grid">
          <div class="ds-arch-node" data-arch-node="0">
            <div class="ds-arch-step mono"><span>01 / DESIGNER</span><span>定义契约</span></div>
            <h4 class="ds-arch-h">设计师</h4>
            <div class="ds-arch-chips mono">
              <span class="ds-chip is-hi">#DD1615</span>
              <span class="ds-chip">18px 字阶</span>
              <span class="ds-chip">52px 热区</span>
              <span class="ds-chip">320 SVGs</span>
            </div>
          </div>

          <div class="ds-arch-wire"><span class="ds-arch-pulse"></span></div>

          <div class="ds-arch-node is-active" data-arch-node="1">
            <div class="ds-arch-step mono"><span>02 / DESIGN SKILL</span><span>可执行中间件</span></div>
            <h4 class="ds-arch-h">红松 Design Skill</h4>
            <div class="ds-arch-chips mono">
              <span class="ds-chip is-hi">42 Tokens</span>
              <span class="ds-chip is-hi">AST 组件</span>
              <span class="ds-chip">按需路由</span>
              <span class="ds-chip">6-Gate Lint</span>
            </div>
          </div>

          <div class="ds-arch-wire"><span class="ds-arch-pulse" style="animation-delay:0.8s;"></span></div>

          <div class="ds-arch-node" data-arch-node="2">
            <div class="ds-arch-step mono"><span>03 / ENGINEERING</span><span>直出上线</span></div>
            <h4 class="ds-arch-h">研发主线</h4>
            <div class="ds-arch-chips mono">
              <span class="ds-chip">Prompt → AST</span>
              <span class="ds-chip is-hi">0px Diff</span>
              <span class="ds-chip">PR Merge</span>
            </div>
          </div>
        </div>
      </section>

      <!-- UDL 纯净全幅影像流：人文实拍 → 双机实测 → 浅色 iPad → 深岩 Studio Display → 设计总监桌面 -->
      <div class="udl-media-stack">
        <!-- Editorial Plate 01: Kinfolk-grade silver-age human photography -->
        <div class="udl-bleed-stage" style="background:#e9e4db;">
          <img
            data-fast sizes="(max-width: 700px) min(96vw, 410px), 94vw" srcset="assets/fast/2f74a3352b338a.webp 828w, assets/fast/b140e33a00c0fc.webp 1376w" src="./assets/ai-design-system/editorial-silver-craft.png" decoding="async"
            alt="红松银龄用户在自然晨光下使用自然钛金属手机"
            style="display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover;"
            loading="lazy"
          />
        </div>

        <!-- Hardware Stage 02: Straight-On Titanium iPhone 16 Pro Duo (Interactive Click + Auto) -->
        <div class="udl-bleed-stage" id="hsDuo" style="background:#e6e4de;">
          <iframe data-reel-iframe src="./reel-01-iphone-duo.html?v=10" title="iPhone Duo 正视真机影棚样机对比" style="display: block; width: 100%; aspect-ratio: 16 / 9; border: 0;" loading="lazy"></iframe>
        </div>

        <!-- Hardware Stage 03: Light Travertine iPad Pro Flat-Lay -->
        <div class="udl-bleed-stage" id="hsAct1" style="background:#e5e1d8;">
          <img
            data-fast sizes="(max-width: 700px) min(96vw, 410px), 94vw" srcset="assets/fast/46d641a5b74237.webp 828w, assets/fast/874f53e3f01639.webp 1376w" src="./assets/ai-design-system/studio-ipad-front.png" decoding="async"
            alt="iPad Pro 俯拍洞石影棚样机"
            style="display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; pointer-events: none;"
            loading="lazy"
          />
          <div style="position: absolute; left: 27.0%; top: 19.6%; width: 46.0%; height: 62.5%; border-radius: 10px; overflow: hidden; background: #f5f5f7;">
            <iframe data-reel-iframe src="./reel-02-context-routing.html?v=9" title="按需 Skill 路由" style="display: block; width: 100%; height: 100%; border: 0;" loading="lazy"></iframe>
          </div>
        </div>

        <!-- Hardware Stage 04: Dark Basalt Studio Display (High-Contrast Architectural Rhythm) -->
        <div class="udl-bleed-stage" style="background:#242426;">
          <img
            data-fast sizes="(max-width: 700px) min(96vw, 410px), 94vw" srcset="assets/fast/f0c25c9c5f202f.webp 828w, assets/fast/972d53a56f5e68.webp 1376w" src="./assets/ai-design-system/studio-display-dark.png" decoding="async"
            alt="深岩台面 Studio Display 影棚样机"
            style="display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover; pointer-events: none;"
            loading="lazy"
          />
          <div style="position: absolute; left: 27.9%; top: 21.8%; width: 44.2%; height: 46.5%; border-radius: 2px; overflow: hidden; background: #f5f5f7;">
            <iframe data-reel-iframe src="./reel-03-pipeline-qa.html?v=9" title="三轨交付与像素核验" style="display: block; width: 100%; height: 100%; border: 0;" loading="lazy"></iframe>
          </div>
        </div>

        <!-- Editorial Plate 02: Design Director Desk Still-Life with PANTONE #DD1615 Swatch -->
        <div class="udl-bleed-stage" style="background:#e7e4de;">
          <img
            data-fast sizes="(max-width: 700px) min(96vw, 410px), 94vw" srcset="assets/fast/f2a8e7d6d62667.webp 828w, assets/fast/1a1000fb266a72.webp 1376w" src="./assets/ai-design-system/editorial-design-desk.png" decoding="async"
            alt="设计总监桌面静物与红松品牌红 #DD1615 色卡"
            style="display: block; width: 100%; aspect-ratio: 16 / 9; object-fit: cover;"
            loading="lazy"
          />
        </div>
      </div>

      <!-- 真实组件交互式全链路演示：<HsCourseCard /> 点击或自动演进 01→04 -->
      <section class="ds-sec-wrap" aria-label="真实组件从需求到上线交互演示">
        <div class="ds-sec-head">
          <h3 class="ds-sec-title">&lt;HsCourseCard /&gt; · 需求 → 规范 → 生成 → 上线</h3>
          <span class="ds-sec-kicker mono">INTERACTIVE PIPELINE · CLICK STAGE</span>
        </div>

        <div class="ds-e2e-tabs">
          <button type="button" class="ds-e2e-tab is-active" data-e2e-step="0">
            <span class="ds-e2e-tab-n mono">01 / INTENT</span>
            <span class="ds-e2e-tab-t">自然语言需求</span>
          </button>
          <button type="button" class="ds-e2e-tab" data-e2e-step="1">
            <span class="ds-e2e-tab-n mono">02 / SPEC</span>
            <span class="ds-e2e-tab-t">Skill 规范锁定</span>
          </button>
          <button type="button" class="ds-e2e-tab" data-e2e-step="2">
            <span class="ds-e2e-tab-n mono">03 / AST</span>
            <span class="ds-e2e-tab-t">组件代码直出</span>
          </button>
          <button type="button" class="ds-e2e-tab" data-e2e-step="3">
            <span class="ds-e2e-tab-n mono">04 / SHIP</span>
            <span class="ds-e2e-tab-t">门禁核验上线</span>
          </button>
        </div>

        <div class="ds-e2e-stage">
          <div class="ds-e2e-code" data-e2e-code>
            "生成今晚 19:30 零基础声乐免费直播卡，<br/>一键进入教室，屏蔽营销角标"
          </div>

          <div class="ds-live-card" data-e2e-card>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span style="display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:99px;background:rgba(221,22,21,0.09);color:#dd1615;font-size:12px;font-weight:600;">● 今晚 19:30 · 免费直播</span>
              <span class="mono" data-e2e-badge style="font-size:11px;color:#8e8e93;">01 / INTENT</span>
            </div>
            <div style="font-size:21px;font-weight:600;line-height:1.35;color:#161618;">零基础声乐发声课</div>
            <div style="font-size:15px;line-height:1.55;color:#525258;">跟老师练好呼吸与开嗓，零基础轻松学会。</div>
            <div class="ds-live-cta" data-e2e-cta>一键进入教室</div>
            <div class="ds-caliper-row" data-e2e-tags>
              <span class="ds-caliper-tag">Prompt 解析</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 05–20 · 静默画廊式高维动效矩阵（悬停或滚入焦点时单卡 60fps 激活，零视觉噪音） -->
      <div class="udl-lab-wrap">
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:16px;margin-bottom:24px;flex-wrap:wrap;">
          <h3 style="font-size:clamp(22px,2.2vw,30px);font-weight:400;letter-spacing:-0.02em;color:var(--ink,#161618);margin:0;">Motion Engineering</h3>
          <span class="mono" style="font-size:11.5px;color:var(--ink-muted,#8e8e93);">HOVER OR FOCUS TO INSPECT · 16 KINETIC MODULES</span>
        </div>

        <div class="kml-grid">
          <!-- 05 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">3D 光学玻璃卡片折射</span><span class="kml-idx">05 / OPTICS</span></div>
            <div class="kml-stage">
              <div class="kml-glass-card" data-k="glass">
                <div class="kml-sheen" data-k="sheen"></div>
                <span class="kml-pill" style="width:fit-content;">LIQUID GLASS</span>
                <div style="font-size:15px;font-weight:700;color:#161618;">红松适老表面材质</div>
                <div class="mono" style="font-size:10px;color:#626268;">blur(24px) · specular sweep</div>
              </div>
            </div>
            <p class="kml-sub">3D 空间透视微倾配合镜面扫光，模拟真实玻璃折射层次。</p>
          </article>

          <!-- 06 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">临界阻尼弹簧 vs 僵硬缓入</span><span class="kml-idx">06 / SPRING</span></div>
            <div class="kml-stage" style="flex-direction:column;gap:26px;">
              <div style="display:flex;flex-direction:column;gap:6px;">
                <span class="mono" style="font-size:10px;color:#dd1615;font-weight:700;">SPRING ζ=0.86 (APPLE FLUID)</span>
                <div class="kml-track-bar"><div class="kml-ball" data-k="spGood" style="background:#dd1615;box-shadow:0 4px 12px rgba(221,22,21,0.4);"></div></div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                <span class="mono" style="font-size:10px;color:#8a5a10;font-weight:700;">LINEAR / EASE-IN (BANNED)</span>
                <div class="kml-track-bar"><div class="kml-ball" data-k="spBad" style="background:#8a5a10;"></div></div>
              </div>
            </div>
            <p class="kml-sub">同起点出发对比起手响应速度与末端无多余晃动的临界阻尼停稳。</p>
          </article>

          <!-- 07 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">前沿/后沿双弹簧液态胶囊</span><span class="kml-idx">07 / LIQUID</span></div>
            <div class="kml-stage">
              <div style="position:relative;display:inline-flex;padding:5px;border-radius:99px;background:#e8e8ee;width:258px;height:42px;">
                <div data-k="liqBg" style="position:absolute;top:5px;height:32px;border-radius:99px;background:#161618;"></div>
                <div data-k="liq0" style="position:relative;z-index:1;flex:1;display:grid;place-items:center;font-size:12px;font-weight:600;">Token</div>
                <div data-k="liq1" style="position:relative;z-index:1;flex:1;display:grid;place-items:center;font-size:12px;font-weight:600;">组件</div>
                <div data-k="liq2" style="position:relative;z-index:1;flex:1;display:grid;place-items:center;font-size:12px;font-weight:600;">走查</div>
              </div>
            </div>
            <p class="kml-sub">前沿与后沿绑定不同频率弹簧，切换瞬间自然拉伸出液态弹性张力。</p>
          </article>

          <!-- 08 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">12 频段银龄语音声纹波带</span><span class="kml-idx">08 / ACOUSTIC</span></div>
            <div class="kml-stage">
              <div class="kml-wave-wrap" data-k="waveBox">
                ${Array.from({ length: 12 }, (_, i) => `<span class="kml-wbar" data-wbar="${i}" style="height:14px;"></span>`).join('')}
              </div>
            </div>
            <p class="kml-sub">多频正弦叠加实时驱动声纹柱，给长辈清晰直观的收音反馈。</p>
          </article>

          <!-- 09 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">深浅色语义 Token 连续桥接</span><span class="kml-idx">09 / TOKENS</span></div>
            <div class="kml-stage" data-k="tokStage">
              <div class="kml-swatches">
                <div class="kml-swatch" data-k="sw0">BG</div>
                <div class="kml-swatch" data-k="sw1">SURF</div>
                <div class="kml-swatch" data-k="sw2">INK</div>
                <div class="kml-swatch" data-k="sw3">RED</div>
              </div>
            </div>
            <p class="kml-sub">4 组核心语义变量在浅色与深曜石主题间连续插值，杜绝硬切闪烁。</p>
          </article>

          <!-- 10 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">52px 适老触控热区光学卡尺</span><span class="kml-idx">10 / CALIPER</span></div>
            <div class="kml-stage" style="gap:18px;">
              <div data-k="calBtn" style="padding:0 22px;border-radius:12px;background:#dd1615;color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center;">一键进入教室</div>
              <div class="mono" data-k="calVal" style="font-size:13px;font-weight:800;color:#dd1615;">52px · PASS</div>
            </div>
            <p class="kml-sub">动态比对 30px 常规按钮与 52px 适老安全热区的触控冗余空间。</p>
          </article>

          <!-- 11 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">WCAG AA+ 对比度实时光谱仪</span><span class="kml-idx">11 / CONTRAST</span></div>
            <div class="kml-stage" style="flex-direction:column;gap:12px;">
              <div data-k="conCard" style="width:220px;padding:12px 16px;border-radius:12px;background:#fff;border:1px solid var(--line);display:flex;justify-content:space-between;align-items:center;">
                <span data-k="conTxt" style="font-size:15px;font-weight:700;">适老正文 Aa</span>
                <span class="mono" data-k="conRatio" style="font-size:12px;font-weight:800;">6.4:1</span>
              </div>
              <div style="width:220px;height:8px;border-radius:99px;background:linear-gradient(90deg,#d4d4dc,#626268,#161618);position:relative;">
                <div data-k="conDot" style="position:absolute;top:50%;width:14px;height:14px;border-radius:50%;background:#dd1615;border:2px solid #fff;transform:translate(-50%,-50%);"></div>
              </div>
            </div>
            <p class="kml-sub">自动拦截低于 4.5:1 的灰字漂移，确保弱光环境下长辈一眼读清。</p>
          </article>

          <!-- 12 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">1.85px 官方双色图标路径描边</span><span class="kml-idx">12 / SVG PATH</span></div>
            <div class="kml-stage" style="gap:20px;">
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#dd1615" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path data-svg-draw d="M12 21c-4.5-3.6-8-6.8-8-11a4.8 4.8 0 018-3.4A4.8 4.8 0 0120 10c0 4.2-3.5 7.4-8 11z"/></svg>
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#161618" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path data-svg-draw d="M12 3l7.5 3.2v5.3c0 5.1-3.2 8.7-7.5 10-4.3-1.3-7.5-4.9-7.5-10V6.2L12 3z"/></svg>
              <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#dd1615" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><circle data-svg-draw cx="12" cy="12" r="9"/><path data-svg-draw d="M9 12l2 2 4-4"/></svg>
            </div>
            <p class="kml-sub">全量 320 枚官方图标锁死 1.85px 圆头描边，杜绝模型临场乱画。</p>
          </article>

          <!-- 13 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">Blur Content Swap 短模糊蜕变</span><span class="kml-idx">13 / BLUR SWAP</span></div>
            <div class="kml-stage">
              <div style="padding:14px 22px;border-radius:14px;background:#fff;border:1px solid var(--line);min-width:220px;text-align:center;">
                <div data-k="blurTxt" style="font-size:17px;font-weight:700;color:#161618;">语义 Token 锁定</div>
              </div>
            </div>
            <p class="kml-sub">文字切换瞬间注入 4px 光学短模糊，肉眼自动合并成丝滑变形。</p>
          </article>

          <!-- 14 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">等宽数字零抖动滚动里程表</span><span class="kml-idx">14 / ODOMETER</span></div>
            <div class="kml-stage" style="gap:24px;">
              <div style="text-align:center;"><div class="mono" data-k="odA" style="font-size:28px;font-weight:800;color:#161618;">11.8M</div><div style="font-size:10.5px;color:#626268;">服务用户</div></div>
              <div style="text-align:center;"><div class="mono" data-k="odB" style="font-size:28px;font-weight:800;color:#dd1615;">6.4:1</div><div style="font-size:10.5px;color:#626268;">对比度</div></div>
              <div style="text-align:center;"><div class="mono" data-k="odC" style="font-size:28px;font-weight:800;color:#161618;">0px</div><div style="font-size:10.5px;color:#626268;">像素偏差</div></div>
            </div>
            <p class="kml-sub">全站数据强制开启 tabular-nums，滚动递增时字宽纹丝不动。</p>
          </article>

          <!-- 15 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">人类 × AI 双光标协同编排</span><span class="kml-idx">15 / MULTIPLAYER</span></div>
            <div class="kml-stage">
              <div style="width:170px;height:76px;border-radius:14px;background:#fff;border:1.5px dashed rgba(221,22,21,0.45);display:grid;place-items:center;font-size:12px;font-weight:700;color:#dd1615;">LIVE CANVAS</div>
              <div class="kml-cur" data-k="curH"><span class="kml-cur-tag" style="background:#16794b;">Bon</span></div>
              <div class="kml-cur" data-k="curA"><span class="kml-cur-tag" style="background:#161618;">Skill Agent</span></div>
            </div>
            <p class="kml-sub">设计师给意图，Skill Agent 实时接力完成规范校验与代码落盘。</p>
          </article>

          <!-- 16 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">非对称长按防误触蓄力环</span><span class="kml-idx">16 / HOLD GATE</span></div>
            <div class="kml-stage" style="gap:16px;">
              <svg width="64" height="64" viewBox="0 0 64 64">
                <circle cx="32" cy="32" r="25" fill="none" stroke="rgba(22,22,24,0.1)" stroke-width="5"/>
                <circle data-k="holdRing" cx="32" cy="32" r="25" fill="none" stroke="#dd1615" stroke-width="5" stroke-linecap="round" transform="rotate(-90 32 32)" stroke-dasharray="157" stroke-dashoffset="157"/>
              </svg>
              <div>
                <div style="font-size:13px;font-weight:700;">长按确认支付</div>
                <div class="mono" data-k="holdTxt" style="font-size:11px;color:#dd1615;">0.0s / 2.0s</div>
              </div>
            </div>
            <p class="kml-sub">高危操作采用 2s 线性蓄力留出反悔窗，松手 180ms 瞬时弹回。</p>
          </article>

          <!-- 17 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">iOS 抽屉橡皮筋阻尼回弹</span><span class="kml-idx">17 / RUBBERBAND</span></div>
            <div class="kml-stage" style="align-items:flex-end;">
              <div data-k="drawerBox" style="width:210px;height:112px;border-radius:18px 18px 0 0;background:#fff;border:1px solid var(--line);box-shadow:0 -10px 28px rgba(22,22,24,0.08);padding:12px 16px;">
                <div style="width:36px;height:4px;border-radius:99px;background:#d4d4dc;margin:0 auto 12px;"></div>
                <div style="font-size:13px;font-weight:700;">课程详情抽屉</div>
                <div style="font-size:11px;color:#626268;margin-top:4px;">cubic-bezier(0.32, 0.72, 0, 1)</div>
              </div>
            </div>
            <p class="kml-sub">底抽屉采用 Apple 物理阻尼曲线，到顶渐进缓冲绝不撞墙死停。</p>
          </article>

          <!-- 18 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">上下文注意力热力脉冲波</span><span class="kml-idx">18 / HEATMAP</span></div>
            <div class="kml-stage" style="flex-direction:column;gap:12px;">
              <div class="kml-heat">${Array.from({ length: 20 }, (_, i) => `<div class="kml-hcell" data-hcell="${i}"></div>`).join('')}</div>
              <span class="mono" data-k="heatLbl" style="font-size:11px;font-weight:700;color:#dd1615;">ON-DEMAND ROUTING · LOCKED</span>
            </div>
            <p class="kml-sub">可视化按需加载如何避免长上下文中段遗忘导致的样式幻觉。</p>
          </article>

          <!-- 19 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">组件树 AST 实时弹簧组装</span><span class="kml-idx">19 / AST TREE</span></div>
            <div class="kml-stage" style="flex-direction:column;gap:8px;">
              <div data-k="ast0" style="padding:5px 12px;border-radius:8px;background:#161618;color:#fff;font-family:var(--font-mono);font-size:11px;">&lt;HsCourseCard&gt;</div>
              <div style="display:flex;gap:8px;">
                <div data-k="ast1" style="padding:5px 10px;border-radius:8px;background:#fff;border:1px solid var(--line);font-family:var(--font-mono);font-size:10.5px;">&lt;LiveTag/&gt;</div>
                <div data-k="ast2" style="padding:5px 10px;border-radius:8px;background:#fff;border:1px solid var(--line);font-family:var(--font-mono);font-size:10.5px;">&lt;ElderTitle/&gt;</div>
                <div data-k="ast3" style="padding:5px 10px;border-radius:8px;background:rgba(221,22,21,0.12);color:#dd1615;font-family:var(--font-mono);font-size:10.5px;font-weight:700;">&lt;Cta52/&gt;</div>
              </div>
            </div>
            <p class="kml-sub">自然语言直接编译为结构化红松组件树，杜绝散装 div 拼凑。</p>
          </article>

          <!-- 20 -->
          <article class="kml-card">
            <div class="kml-head"><span class="kml-title">0px 光学像素叠影 Diff 核验</span><span class="kml-idx">20 / PIXEL DIFF</span></div>
            <div class="kml-stage">
              <div data-k="pdA" style="position:absolute;padding:12px 22px;border-radius:12px;background:rgba(22,22,24,0.85);color:#fff;font-size:13px;font-weight:700;">红松会员卡</div>
              <div data-k="pdB" style="position:absolute;padding:12px 22px;border-radius:12px;background:rgba(221,22,21,0.85);color:#fff;font-size:13px;font-weight:700;">红松会员卡</div>
              <div data-k="pdLaser" style="position:absolute;top:0;bottom:0;width:2px;background:#dd1615;box-shadow:0 0 12px rgba(221,22,21,0.75);"></div>
              <span class="mono" style="position:absolute;bottom:10px;font-size:10.5px;font-weight:700;color:#dd1615;">ΔX 0.0px · ΔY 0.0px · MATCH</span>
            </div>
            <p class="kml-sub">设计基准与前端采样叠合扫描，确保交付还原误差归零。</p>
          </article>
        </div>
      </div>

      <!-- 极简数据口径与团队落地（纯参数标签，零废话） -->
      <section class="ds-sec-wrap" style="padding-bottom:0;" aria-label="核心数据测量方法与适用范围">
        <div class="ds-sec-head">
          <h3 class="ds-sec-title">数据口径与适用边界</h3>
          <span class="ds-sec-kicker mono">MEASUREMENT &amp; SCOPE</span>
        </div>

        <div class="ds-ledger-grid">
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">PIXEL DIFF</span>
            <div class="ds-ledger-metric">0px</div>
            <div class="ds-kv">
              <span><strong>测量：</strong>Figma × Playwright Diff</span>
              <span><strong>范围：</strong>Skill 标准组件集</span>
            </div>
          </div>
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">MOTION</span>
            <div class="ds-ledger-metric">60fps</div>
            <div class="ds-kv">
              <span><strong>测量：</strong>DevTools 合成层采样</span>
              <span><strong>范围：</strong>桌面 · 主流 iOS / Android</span>
            </div>
          </div>
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">CONTRAST</span>
            <div class="ds-ledger-metric">6.4:1</div>
            <div class="ds-kv">
              <span><strong>测量：</strong>WCAG 2.1 亮度比</span>
              <span><strong>范围：</strong>正文与主按钮路径</span>
            </div>
          </div>
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">TOUCH</span>
            <div class="ds-ledger-metric">52px</div>
            <div class="ds-kv">
              <span><strong>测量：</strong>Lint 静态门禁校验</span>
              <span><strong>范围：</strong>高频主行动按钮</span>
            </div>
          </div>
        </div>
      </section>

      <section class="ds-sec-wrap" style="padding-bottom:12px;" aria-label="团队协同、交付周期与采用情况">
        <div class="ds-sec-head">
          <h3 class="ds-sec-title">团队协同与采用</h3>
          <span class="ds-sec-kicker mono">TEAM · CYCLE · ADOPTION</span>
        </div>

        <div class="ds-ledger-grid cols-3">
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">TEAM SCALE</span>
            <div class="ds-ledger-metric">产 · 研 · 设</div>
            <div class="ds-kv"><span>设计定义契约 · 产研 IDE 直调</span></div>
          </div>
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">DELIVERY CYCLE</span>
            <div class="ds-ledger-metric">多轮 → 单轮</div>
            <div class="ds-cycle-bar"><div class="ds-cycle-fill"></div></div>
            <div class="ds-kv"><span>规范直出 · 自动门禁 · 单轮终审</span></div>
          </div>
          <div class="ds-ledger-cell">
            <span class="ds-ledger-label mono">ADOPTION SCOPE</span>
            <div class="ds-ledger-metric">核心主域落地</div>
            <div class="ds-kv"><span>高频组件已采用 · 异形营销页手工保留</span></div>
          </div>
        </div>
      </section>

      <!-- UDL 底部左对齐双语注记 + 极简 Outcome 收尾 -->
      <div class="udl-credits-wrap">
        <div class="udl-credits">
          · 全部 60fps 交互动效与真机样机均由红松 Design Skill 实时驱动演示。<br/>
          · All 60fps motion stages and hardware showcases are rendered live by Hongsong Design Skill.
        </div>
      </div>

      <section class="udl-outcome-block">
        <h3 class="udl-outcome-h">Impact</h3>
        <div class="udl-outcome-line">服务 1,180W 银龄用户 / 常规业务需求隔日上线 / 跨端视觉与体验高度稳定</div>
      </section>
    </div>

    ${footerHtml || ''}
  `;
}

export function bindHongsongSoiaInteractions(root) {
  const host = root.querySelector('[data-kml-root]');
  if (!host) return;

  // UDL "更多+ / 收起-" editorial toggle (reveals remaining prose + left Service block together)
  const moreBtn = host.querySelector('[data-udl-more]');
  const extraPs = Array.from(host.querySelectorAll('[data-udl-extra]'));
  const extraMeta = host.querySelector('[data-udl-extra-meta]');
  if (moreBtn && (extraPs.length || extraMeta)) {
    moreBtn.addEventListener('click', () => {
      const open = moreBtn.dataset.open === '1';
      const next = !open;
      moreBtn.dataset.open = next ? '1' : '0';
      extraPs.forEach((p) => { p.style.display = next ? 'block' : 'none'; });
      if (extraMeta) extraMeta.style.display = next ? 'flex' : 'none';
      moreBtn.textContent = next ? '收起-' : '更多+';
    });
  }

  // Interactive Architecture Flow nodes (auto-cycle + click takeover)
  const archNodes = Array.from(host.querySelectorAll('[data-arch-node]'));
  if (archNodes.length) {
    let archIdx = 1;
    let archHoldUntil = 0;
    const setArch = (idx) => {
      archIdx = idx;
      archNodes.forEach((n, k) => n.classList.toggle('is-active', k === idx));
    };
    archNodes.forEach((n, k) => {
      n.addEventListener('click', () => { setArch(k); archHoldUntil = performance.now() + 8000; });
    });
    setInterval(() => {
      if (performance.now() < archHoldUntil) return;
      setArch((archIdx + 1) % archNodes.length);
    }, 2600);
  }

  // Interactive 4-Stage Real Component Morph (<HsCourseCard />)
  const e2eTabs = Array.from(host.querySelectorAll('[data-e2e-step]'));
  const e2eCode = host.querySelector('[data-e2e-code]');
  const e2eBadge = host.querySelector('[data-e2e-badge]');
  const e2eCard = host.querySelector('[data-e2e-card]');
  const e2eCta = host.querySelector('[data-e2e-cta]');
  const e2eTags = host.querySelector('[data-e2e-tags]');
  if (e2eTabs.length && e2eCode && e2eCard) {
    const E2E_STATES = [
      {
        code: '"生成今晚 19:30 零基础声乐免费直播卡，<br/>一键进入教室，屏蔽营销角标"',
        badge: '01 / INTENT',
        ctaH: '42px',
        ctaBg: '#161618',
        border: 'rgba(22,22,24,0.1)',
        tags: ['Prompt 解析', '意图提取'],
      },
      {
        code: 'brand: #DD1615<br/>bodySize: 18px<br/>ctaHeight: 52px<br/>contrast: ≥ 6.4:1',
        badge: '02 / SPEC LOCKED',
        ctaH: '52px',
        ctaBg: '#dd1615',
        border: 'rgba(221,22,21,0.45)',
        tags: ['#DD1615', '18px', '52px 热区', '6.4:1 AA+'],
      },
      {
        code: '&lt;HsCourseCard<br/>&nbsp;&nbsp;badge="今晚 19:30 · 免费直播"<br/>&nbsp;&nbsp;title="零基础声乐发声课"<br/>&nbsp;&nbsp;cta="一键进入教室" /&gt;',
        badge: '03 / AST OUTPUT',
        ctaH: '52px',
        ctaBg: '#dd1615',
        border: 'rgba(22,22,24,0.12)',
        tags: ['AST 组件直出', '320 SVG 索引', '0 Hardcode'],
      },
      {
        code: '✓ Contrast 6.4:1 AA+<br/>✓ TouchTarget 52px<br/>✓ Pixel Diff 0.0px<br/>→ PR Merged · Shipped',
        badge: '04 / SHIPPED ✓',
        ctaH: '52px',
        ctaBg: '#dd1615',
        border: 'rgba(22,121,75,0.45)',
        tags: ['6-Gate PASS ✓', '0.0px Diff', '已合入主线'],
      },
    ];
    let e2eIdx = 0;
    let e2eHoldUntil = 0;
    const setE2E = (idx) => {
      e2eIdx = idx;
      const s = E2E_STATES[idx];
      e2eTabs.forEach((b, k) => b.classList.toggle('is-active', k === idx));
      e2eCode.innerHTML = s.code;
      if (e2eBadge) e2eBadge.textContent = s.badge;
      e2eCard.style.borderColor = s.border;
      if (e2eCta) { e2eCta.style.height = s.ctaH; e2eCta.style.background = s.ctaBg; }
      if (e2eTags) e2eTags.innerHTML = s.tags.map((t) => `<span class="ds-caliper-tag">${t}</span>`).join('');
    };
    e2eTabs.forEach((b, k) => {
      b.addEventListener('click', () => { setE2E(k); e2eHoldUntil = performance.now() + 9000; });
    });
    setInterval(() => {
      if (performance.now() < e2eHoldUntil) return;
      setE2E((e2eIdx + 1) % E2E_STATES.length);
    }, 3000);
  }

  const q = (k) => host.querySelector(`[data-k="${k}"]`);
  const wbars = Array.from(host.querySelectorAll('[data-wbar]'));
  const hcells = Array.from(host.querySelectorAll('[data-hcell]'));
  const drawPaths = Array.from(host.querySelectorAll('[data-svg-draw]'));
  const pathLens = drawPaths.map((p) => {
    const l = p.getTotalLength ? p.getTotalLength() : 80;
    p.style.strokeDasharray = `${l}`;
    return l;
  });

  const spring = (t, t0, w = 14, z = 0.86) => {
    if (t <= t0) return 0;
    const dt = t - t0;
    const wd = w * Math.sqrt(1 - z * z);
    return 1 - Math.exp(-z * w * dt) * (Math.cos(wd * dt) + (z * w / wd) * Math.sin(wd * dt));
  };
  const clamp = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, p) => a + (b - a) * p;
  const mix = (c1, c2, p) => {
    const k = clamp(p);
    return `rgb(${Math.round(lerp(c1[0], c2[0], k))},${Math.round(lerp(c1[1], c2[1], k))},${Math.round(lerp(c1[2], c2[2], k))})`;
  };

  // 1. Viewport-aware playback for all 4 hardware studio iframes (zero offscreen GPU/battery waste)
  const reelFrames = Array.from(host.querySelectorAll('iframe[data-reel-iframe]'));
  if ('IntersectionObserver' in window && reelFrames.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        try {
          entry.target.contentWindow?.postMessage({ type: 'visibility', visible: entry.isIntersecting }, '*');
        } catch (_) {}
      });
    }, { threshold: 0.18 });
    reelFrames.forEach((f) => io.observe(f));
  }

  // 2. Quiet-Gallery Kinetic Lab: cards rest on hero freeze frame, ONLY hovered (desktop) or centered (mobile) card animates at 60fps
  const cards = Array.from(host.querySelectorAll('.kml-card'));
  cards.forEach((c) => {
    const idxEl = c.querySelector('.kml-idx');
    if (idxEl && !idxEl.querySelector('.kml-live-dot')) {
      const dot = document.createElement('span');
      dot.className = 'kml-live-dot';
      idxEl.prepend(dot);
    }
  });

  const isTouch = window.matchMedia('(hover: none)').matches;
  let activeIndex = -1;
  const setActiveCard = (idx) => {
    activeIndex = idx;
    cards.forEach((c, i) => c.classList.toggle('is-live', i === idx));
  };

  if (!isTouch) {
    cards.forEach((c, i) => {
      c.addEventListener('pointerenter', () => setActiveCard(i));
      c.addEventListener('pointerleave', () => { if (activeIndex === i) setActiveCard(-1); });
    });
  } else if ('IntersectionObserver' in window) {
    const cardIo = new IntersectionObserver((entries) => {
      let bestIdx = activeIndex;
      let bestRatio = 0;
      entries.forEach((en) => {
        if (en.isIntersecting && en.intersectionRatio > bestRatio) {
          bestRatio = en.intersectionRatio;
          bestIdx = cards.indexOf(en.target);
        }
      });
      if (bestRatio > 0.45) setActiveCard(bestIdx);
    }, { threshold: [0.2, 0.5, 0.8] });
    cards.forEach((c) => cardIo.observe(c));
  }

  const BLUR_WORDS = ['语义 Token 锁定', '52px 适老热区', '6.4:1 对比度门禁', '零漂移直出代码'];
  let rafId = 0;
  const cardTimes = cards.map(() => 1.55); // Crisp hero freeze-frame at rest
  let lastNow = performance.now();

  const renderCard = (i, t) => {
    const cyc = t % 4.0;
    if (i === 0) {
      const glass = q('glass'), sheen = q('sheen');
      if (glass && sheen) {
        glass.style.transform = `rotateX(${(Math.sin(t * 1.4) * 9).toFixed(2)}deg) rotateY(${(Math.cos(t * 1.1) * 11).toFixed(2)}deg)`;
        sheen.style.transform = `translateX(${lerp(-110, 120, (t % 2.8) / 2.8).toFixed(1)}%)`;
      }
    } else if (i === 1) {
      const spGood = q('spGood'), spBad = q('spBad');
      if (spGood && spBad) {
        spGood.style.left = `${lerp(8, 92, spring(cyc, 0.3, 13, 0.84)).toFixed(1)}%`;
        spBad.style.left = `${lerp(8, 92, Math.pow(clamp((cyc - 0.3) / 1.4), 2.4)).toFixed(1)}%`;
      }
    } else if (i === 2) {
      const liqBg = q('liqBg');
      if (liqBg) {
        const c6 = t % 6.0;
        const l1 = spring(c6, 1.8, 20, 0.82), tr1 = spring(c6, 1.87, 14, 0.88);
        const l2 = spring(c6, 3.8, 20, 0.82), tr2 = spring(c6, 3.87, 14, 0.88);
        const l3 = spring(c6, 5.5, 18, 0.88), tr3 = spring(c6, 5.56, 15, 0.90);
        let L = 5, R = 88;
        L = lerp(L, 88, tr1); R = lerp(R, 171, l1);
        L = lerp(L, 171, tr2); R = lerp(R, 253, l2);
        L = lerp(L, 5, l3); R = lerp(R, 88, tr3);
        liqBg.style.left = `${Math.min(L, R - 82).toFixed(1)}px`;
        liqBg.style.width = `${Math.max(82, Math.abs(R - L)).toFixed(1)}px`;
        const idx = c6 < 1.8 || c6 >= 5.5 ? 0 : c6 < 3.8 ? 1 : 2;
        for (let k = 0; k < 3; k++) { const el = q('liq' + k); if (el) el.style.color = k === idx ? '#fff' : '#626268'; }
      }
    } else if (i === 3) {
      wbars.forEach((b, j) => { b.style.height = `${(8 + Math.abs(Math.sin(t * 7.5 + j * 0.55) * Math.cos(t * 3.1 - j * 0.3)) * 34).toFixed(1)}px`; });
    } else if (i === 4) {
      const dm = (Math.sin(t * 1.1) + 1) * 0.5;
      const sw0 = q('sw0'), sw1 = q('sw1'), sw2 = q('sw2'), sw3 = q('sw3');
      if (sw0) {
        sw0.style.background = mix([247,247,248], [14,14,16], dm); sw0.style.color = dm > 0.5 ? '#a1a1aa' : '#525258';
        sw1.style.background = mix([255,255,255], [24,24,28], dm); sw1.style.color = dm > 0.5 ? '#e4e4e7' : '#161618';
        sw2.style.background = mix([22,22,24], [242,242,245], dm); sw2.style.color = dm > 0.5 ? '#161618' : '#fff';
        sw3.style.background = mix([221,22,21], [248,113,113], dm); sw3.style.color = dm > 0.5 ? '#450a0a' : '#fff';
      }
    } else if (i === 5) {
      const calBtn = q('calBtn'), calVal = q('calVal');
      if (calBtn && calVal) {
        const p = (Math.sin((t - 1.4) * 1.4 + Math.PI / 2) + 1) * 0.5;
        const h = Math.round(lerp(30, 52, p));
        calBtn.style.height = `${h}px`;
        calBtn.style.background = h >= 44 ? '#dd1615' : '#8a5a10';
        calVal.style.color = h >= 44 ? '#dd1615' : '#8a5a10';
        calVal.textContent = `${h}px · ${h >= 44 ? 'PASS ✓' : 'SMALL ✕'}`;
      }
    } else if (i === 6) {
      const conTxt = q('conTxt'), conRatio = q('conRatio'), conDot = q('conDot');
      if (conTxt && conRatio && conDot) {
        const p = (Math.sin(t * 1.15) + 1) * 0.5;
        conDot.style.left = `${(p * 100).toFixed(1)}%`;
        const ratio = lerp(2.2, 11.4, p);
        conTxt.style.color = mix([188,188,196], [22,22,24], p);
        conRatio.textContent = `${ratio.toFixed(1)}:1 ${ratio >= 4.5 ? 'AA+' : 'FAIL'}`;
        conRatio.style.color = ratio >= 4.5 ? '#dd1615' : '#8a5a10';
      }
    } else if (i === 7) {
      const dp = clamp((cyc - 0.15) / 1.15);
      drawPaths.forEach((p, j) => { p.style.strokeDashoffset = `${(pathLens[j] * (1 - dp)).toFixed(1)}`; });
    } else if (i === 8) {
      const blurTxt = q('blurTxt');
      if (blurTxt) {
        const step = Math.floor(t / 2.0) % BLUR_WORDS.length;
        const local = t % 2.0;
        const bAmt = local < 0.22 ? (1 - local / 0.22) * 5 : local > 1.78 ? ((local - 1.78) / 0.22) * 5 : 0;
        blurTxt.textContent = BLUR_WORDS[step];
        blurTxt.style.filter = bAmt > 0.1 ? `blur(${bAmt.toFixed(2)}px)` : 'none';
        blurTxt.style.opacity = (1 - bAmt / 7).toFixed(2);
      }
    } else if (i === 9) {
      const odP = spring(cyc, 0.25, 9, 0.94);
      const odA = q('odA'), odB = q('odB');
      if (odA && odB) { odA.textContent = `${(11.8 * clamp(odP)).toFixed(1)}M`; odB.textContent = `${(6.4 * clamp(odP)).toFixed(1)}:1`; }
    } else if (i === 10) {
      const curH = q('curH'), curA = q('curA');
      if (curH && curA) {
        curH.style.transform = `translate3d(${(115 + Math.cos(t * 1.3) * 54).toFixed(1)}px, ${(78 + Math.sin(t * 1.6) * 28).toFixed(1)}px, 0)`;
        curA.style.transform = `translate3d(${(150 + Math.sin(t * 1.5) * 58).toFixed(1)}px, ${(92 + Math.cos(t * 1.2) * 26).toFixed(1)}px, 0)`;
      }
    } else if (i === 11) {
      const holdRing = q('holdRing'), holdTxt = q('holdTxt');
      if (holdRing && holdTxt) {
        const hCyc = t % 3.2;
        const hp = hCyc < 2.0 ? hCyc / 2.0 : Math.max(0, 1 - (hCyc - 2.0) / 0.22);
        holdRing.style.strokeDashoffset = `${(157 * (1 - hp)).toFixed(1)}`;
        holdTxt.textContent = hp >= 0.98 ? 'CONFIRMED ✓' : `${(hp * 2.0).toFixed(1)}s / 2.0s`;
      }
    } else if (i === 12) {
      const drawerBox = q('drawerBox');
      if (drawerBox) {
        const dp2 = spring(cyc, 0.35, 11, 0.82);
        const out = cyc > 3.1 ? clamp((cyc - 3.1) / 0.4) : 0;
        drawerBox.style.transform = `translateY(${lerp(92, 0, clamp(dp2 - out)).toFixed(1)}px)`;
      }
    } else if (i === 13) {
      const isFocus = Math.floor(t / 2.6) % 2 === 0;
      const heatLbl = q('heatLbl');
      if (heatLbl) {
        heatLbl.textContent = isFocus ? 'ON-DEMAND ROUTING · LOCKED' : 'FULL DUMP · MIDDLE DECAY';
        heatLbl.style.color = isFocus ? '#dd1615' : '#8a5a10';
      }
      hcells.forEach((c, j) => {
        c.style.background = isFocus
          ? (j < 4 ? '#dd1615' : 'rgba(221,22,21,0.14)')
          : `rgba(148,96,20,${(0.25 + (1 - Math.abs(j - 9.5) / 9.5) * 0.65).toFixed(2)})`;
      });
    } else if (i === 14) {
      for (let k = 0; k < 4; k++) {
        const el = q('ast' + k);
        if (el) {
          const ap = spring(cyc, 0.2 + k * 0.22, 15, 0.85);
          el.style.opacity = clamp(ap).toFixed(2);
          el.style.transform = `translateY(${((1 - ap) * 14).toFixed(1)}px)`;
        }
      }
    } else if (i === 15) {
      const pdA = q('pdA'), pdB = q('pdB'), pdLaser = q('pdLaser');
      if (pdA && pdB && pdLaser) {
        const cp = spring(cyc, 0.3, 12, 0.86);
        const sep = lerp(52, 0, cp);
        pdA.style.transform = `translateX(${(-sep).toFixed(1)}px)`;
        pdB.style.transform = `translateX(${sep.toFixed(1)}px)`;
        const lp = clamp((cyc - 1.2) / 1.8);
        pdLaser.style.left = `${(lp * 100).toFixed(1)}%`;
        pdLaser.style.opacity = cyc >= 1.15 && cyc <= 3.1 ? '1' : '0';
      }
    }
  };

  // Paint serene hero freeze-frame once for all 16 cards
  cards.forEach((_, i) => renderCard(i, cardTimes[i]));

  const tick = (now) => {
    if (!document.body.contains(host)) { cancelAnimationFrame(rafId); return; }
    const dt = Math.min(0.05, (now - lastNow) / 1000);
    lastNow = now;
    if (activeIndex >= 0) {
      cardTimes[activeIndex] += dt;
      renderCard(activeIndex, cardTimes[activeIndex]);
    }
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);
}
