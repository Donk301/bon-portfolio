/**
 * ============================================================================
 * 红松 Design Skill — 国际设计总监视角完整案例（心路历程 × 架构取舍 × 真实交互 × 落地成果）
 * 严格遵守：零虚构数据、去 AI 味、有踩坑与反思、每个交互控件均有真实可见联动
 * ============================================================================
 */

export function renderHongsongSoiaCase(relatedHtml, topLabel, relatedLabel) {
  return `
    <!-- ====================================================================
         HERO · 开篇定位与真实问题
         ==================================================================== -->
    <div class="soia-hero">
      <div class="soia-hero-kicker">
        <span class="soia-hero-case mono">CASE 01</span>
        <span class="soia-hero-tag">AI 设计赋能体系 · 北京红松在线科技有限公司</span>
        <span class="soia-hero-tag mono">2024 — 2026</span>
      </div>

      <h2 class="soia-hero-h1" id="modalTitle">
        红松 Design Skill<br/>
        把设计规范从“静态文档”，做成团队每天在用的 AI 生产力
      </h2>

      <p class="soia-hero-lead">
        红松学堂服务超过 1,180 万退休银龄用户，覆盖 App、小程序、直播教室与高频运营活动。过去，我们的 Figma 组件库画得非常完整，但一到多业务线并行冲刺，规范依然会在落地时迅速走样。这篇文章完整记录我作为设计总监，如何从“写规范、盯走查”的困局里跳出来，把红松 80% 的核心组件、全量 Icon 与适老化约束封装成 AI Skill，并让产品、设计与研发真正用起来的全过程。
      </p>

      <div class="soia-hero-meta">
        <div class="soia-callout-card">
          核心落地：完成红松 <strong>80% 核心设计组件 Skill 化封装</strong>，建立从需求描述到组件级代码交付的 AI 协同闭环。
        </div>
        <div class="soia-jump-list">
          <button type="button" class="soia-jump-row" data-soia-jump="#hsAct0">
            <span><strong>01 起点与踩坑：</strong>为什么传统的 Figma 规范和“全量喂 AI”都失败了</span>
            <span>↓</span>
          </button>
          <button type="button" class="soia-jump-row" data-soia-jump="#hsAct1">
            <span><strong>02 体系重构：</strong>面向 AI 的四层红松设计系统与按需 Skill 架构</span>
            <span>↓</span>
          </button>
          <button type="button" class="soia-jump-row" data-soia-jump="#hsAct2">
            <span><strong>03 业务深水区：</strong>银龄语音交互取舍、信息降噪与产研走查闭环</span>
            <span>↓</span>
          </button>
        </div>
      </div>
    </div>

    <div class="soia-case-body">
      <!-- ====================================================================
           00 · 60fps 产品动效演示短片（纯 seek(t) 弹簧变形 × 光标驱动）
           ==================================================================== -->
      <div style="margin-bottom: 36px; border-radius: 20px; overflow: hidden; border: 1px solid var(--line); background: #f5f5f7; box-shadow: 0 20px 50px -24px rgba(22,22,24,0.14);">
        <iframe
          src="./motion-reel.html"
          title="红松 AI Design Skill 60fps 交互动效演示"
          style="display: block; width: 100%; height: clamp(320px, 44vw, 520px); border: 0;"
          loading="eager"
        ></iframe>
      </div>

      <!-- ====================================================================
           00 · 嵌入式多会话红松 AI 工作台（先看最终跑起来的样子）
           ==================================================================== -->
      <div class="soia-wb-wrap" data-hs-workbench>
        <div class="soia-wb-shell">
          <aside class="soia-wb-sidebar">
            <div class="soia-wb-brand">
              <span class="soia-wb-dot"></span>
              <span>红松 Design Skill</span>
            </div>
            <div class="soia-wb-nav-lbl mono">真实场景演示 · 点击切换</div>
            <button type="button" class="soia-wb-sess is-active" data-wb-sess="vip">
              <strong>会员中心重构</strong>
              <span>5 个规范组件 · 0 脏样式</span>
            </button>
            <button type="button" class="soia-wb-sess" data-wb-sess="live">
              <strong>适老直播课堂</strong>
              <span>大字阶 + 52px 热区</span>
            </button>
            <button type="button" class="soia-wb-sess" data-wb-sess="icons">
              <strong>全量 Icon 检索</strong>
              <span>官方矢量库直调</span>
            </button>
            <div class="soia-wb-side-foot mono">
              <span>组件 Skill 覆盖</span>
              <strong>80%</strong>
            </div>
          </aside>

          <div class="soia-wb-main">
            <div class="soia-wb-bar">
              <span class="soia-wb-bar-title" data-wb-title>会员中心重构 · Design Skill 会话</span>
              <div class="wb-view-switch">
                <button type="button" class="wb-view-btn is-active" data-wb-mode="preview">实时预览</button>
                <button type="button" class="wb-view-btn" data-wb-mode="code">组件代码</button>
              </div>
            </div>

            <div class="soia-wb-split">
              <div class="soia-wb-chat">
                <div class="soia-wb-feed" data-wb-feed></div>
                <div class="soia-wb-triggers">
                  <span class="mono" style="font-size:11px;color:var(--ink-muted)">点击体验真实指令联动：</span>
                  <div class="soia-wb-trig-row" data-wb-triggers></div>
                </div>
                <form class="wb-input-bar" data-wb-form>
                  <input type="text" placeholder="输入指令回车，如：开启适老大字模式 / 切换深色 Token..." data-wb-input />
                  <button type="submit" class="wb-send-btn" aria-label="发送">↑</button>
                </form>
              </div>

              <div class="soia-wb-stage" data-wb-stage>
                <div class="soia-wb-preview" data-wb-preview></div>
                <pre class="soia-wb-code" data-wb-code></pre>
              </div>
            </div>
          </div>
        </div>
        <p class="soia-caption">交互原型演示（Demo）：先看最终工作流形态——左侧切换红松业务场景，点击快捷指令或自由输入，右侧界面与组件 Props 实时同步。</p>
      </div>

      <!-- ====================================================================
           ACT 01 · 心路起点：为什么旧规范失效，以及第一次接入 AI 的真实踩坑
           ==================================================================== -->
      <section class="soia-section" id="hsAct0">
        <div class="soia-chapter-bar">
          <span class="soia-chapter-num mono">01</span>
          <span class="soia-chapter-zh">起点与踩坑：从“人肉盯规范”到推倒重来</span>
          <span class="soia-chapter-en mono">THE WALL &amp; FIRST FAILURE</span>
        </div>

        <div class="soia-split">
          <div>
            <h3 class="soia-rail-title">为什么画得再好的<br/>Figma 规范也会失灵</h3>
            <div class="soia-rail-sub mono">CONTEXT · 2024</div>
          </div>
          <div>
            <p class="soia-prose">
              在红松带设计团队这几年，我一直很重视基础建设：色板、适老字阶、300+ 官方图标、常用业务卡片，Figma 里一应俱全。但只要进入业务高峰期，问题就会反复出现——产品经理画原型随手拉框，业务方为了多塞两条促销文案把 16px 正文偷偷压到 12px，前端赶排期直接写死色值和圆角。结果设计师每天有近一半时间不是在做体验创新，而是在群里发截图走查：“这个按钮高度不够 44px”“这个绿不是主色”“这个图标描边太细了”。
            </p>
            <p class="soia-prose">
              2024 年 AI 编程工具开始普及，我第一时间想的是：<strong>既然 AI 能写前端界面，那把我们的设计规范喂给它，是不是就能解决还原问题？</strong>
            </p>

            <div class="soia-note-card is-warn">
              <div class="soia-note-kicker mono">FIRST ATTEMPT · 第一次失败的教训</div>
              <p>
                最开始我们走了一条最“偷懒”的路：把整份 Figma 设计规范导出成一份几万字的 Markdown 文档，一股脑塞进 AI 上下文里，让它直接生成红松业务页。结果非常糟糕——上下文过长导致模型注意力严重分散，它不仅忽略了适老最小字号约束，还自己编造了不存在的色值，甚至现场手画了一堆风格割裂的粗劣 SVG 图标。
              </p>
              <p style="margin-bottom:0;">
                那次失败让我彻底清醒：<strong>给人看的“设计文档”和给 AI 用的“设计系统”，根本是两套物种。</strong>人需要看懂设计原则和美学背景；而 AI 需要的是确定性的 Token、有边界的组件 Schema、以及按需加载的调用规则。
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- ====================================================================
           ACT 02 · 体系重构：面向 AI 的四层红松设计系统 (AI-READY DESIGN SYSTEM)
           ==================================================================== -->
      <section class="soia-section" id="hsAct1" data-hs-system>
        <div class="soia-chapter-bar">
          <span class="soia-chapter-num mono">02</span>
          <span class="soia-chapter-zh">体系重构：面向 AI 的红松 Design Skill</span>
          <span class="soia-chapter-en mono">AI-READY DESIGN SYSTEM</span>
        </div>

        <!-- 02-1 · 实时参数联动 Bento -->
        <div class="soia-split">
          <div>
            <h3 class="soia-rail-title">第一步：把审美翻译成<br/>硬约束与语义 Token</h3>
            <div class="soia-rail-sub mono">LIVE TOKEN PLAYGROUND</div>
          </div>
          <div>
            <p class="soia-prose">
              我停掉了“继续写更长文档”的做法，把红松整个视觉体系拆解成 AI 无法产生歧义的最小单元：<strong>语义色阶、适老字阶、8px 空间栅格与组件状态表</strong>。下面这套实时参数板展示了红松 Token 的真实约束关系——点击色块可直接复制对应 Token，拨动中间的适老开关或圆角滑块，右侧红松直播课卡会立刻按同一套规则同步形变。
            </p>
          </div>
        </div>

        <div class="soia-bento-shell" data-hs-bento>
          <!-- Card 1: Styles -->
          <div class="soia-bento-card">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <h4 class="soia-bento-title">Styles · 语义色阶</h4>
              <span class="mono" style="font-size:11px;color:var(--accent-editorial);" data-swatch-hint>点击复制 Token</span>
            </div>
            <div class="soia-ramps">
              <div class="soia-ramp-row">
                ${[
                  ['#f7f7f8','--hs-gray-50'],['#e4e5e9','--hs-gray-200'],['#c6c8d0','--hs-gray-300'],['#9da1ad','--hs-gray-400'],
                  ['#747885','--hs-gray-500'],['#4d515c','--hs-gray-600'],['#2c2f36','--hs-gray-800'],['#161618','--hs-gray-900']
                ].map(([hex, tok]) => `<i style="background:${hex};cursor:pointer" title="${tok}: ${hex}" data-copy-tok="${tok}"></i>`).join('')}
              </div>
              <div class="soia-ramp-row">
                ${[
                  ['#eef6f1','--hs-pine-50'],['#d2eadc','--hs-pine-100'],['#a6d8bc','--hs-pine-200'],['#73c196','--hs-pine-300'],
                  ['#3ea770','--hs-pine-400'],['#16794b','--hs-pine-500'],['#105c38','--hs-pine-700'],['#0a3d25','--hs-pine-900']
                ].map(([hex, tok]) => `<i style="background:${hex};cursor:pointer" title="${tok}: ${hex}" data-copy-tok="${tok}"></i>`).join('')}
              </div>
              <div class="soia-ramp-row">
                ${[
                  ['#fef2f0','--hs-red-50'],['#fcdad4','--hs-red-100'],['#f7b4a8','--hs-red-200'],['#ee8574','--hs-red-300'],
                  ['#e25544','--hs-red-400'],['#c9352b','--hs-red-500'],['#9c231b','--hs-red-700'],['#6b140f','--hs-red-900']
                ].map(([hex, tok]) => `<i style="background:${hex};cursor:pointer" title="${tok}: ${hex}" data-copy-tok="${tok}"></i>`).join('')}
              </div>
            </div>
            <div class="soia-type-scale">
              <div class="soia-type-row"><strong data-bento-h1 style="font-size:28px;letter-spacing:-0.02em;transition:font-size .25s">红松大字阶</strong><span class="mono" style="font-size:11px;color:var(--ink-muted)" data-bento-h1-px>28px</span></div>
              <div class="soia-type-row"><span data-bento-body style="font-size:15px;transition:font-size .25s">银龄课程阅读正文</span><span class="mono" style="font-size:11px;color:var(--ink-muted)" data-bento-body-px>15px</span></div>
            </div>
          </div>

          <!-- Card 2: Real Controls -->
          <div class="soia-bento-card">
            <h4 class="soia-bento-title">Controls · 实时参数联动</h4>
            <div class="soia-ctrl-row">
              <span style="font-size:13px;">适老大字模式（+4px / 热区 52px）</span>
              <button type="button" class="soia-mini-switch" data-bento-elder aria-label="适老模式"><i></i></button>
            </div>
            <div class="soia-ctrl-row">
              <span style="font-size:13px;">高对比度主按钮</span>
              <button type="button" class="soia-mini-switch is-on" data-bento-contrast aria-label="高对比度"><i></i></button>
            </div>
            <div class="soia-ctrl-row" style="flex-direction:column;align-items:stretch;gap:6px;">
              <div style="display:flex;justify-content:space-between;font-size:12.5px;">
                <span>全局圆角 Token</span>
                <span class="mono" data-bento-radius-val>14px</span>
              </div>
              <input type="range" min="4" max="24" value="14" data-bento-radius style="width:100%;accent-color:var(--accent-editorial);cursor:pointer;" />
            </div>
            <div class="mono" style="font-size:11px;color:var(--ink-muted);padding-top:8px;border-top:1px solid var(--line);">
              拨动控件，观察右侧红松课程卡的真实联动 →
            </div>
          </div>

          <!-- Card 3: Live Reactive Pattern -->
          <div class="soia-bento-card" style="justify-content:center;">
            <h4 class="soia-bento-title">Pattern · 红松直播课卡</h4>
            <div class="soia-live-card" data-bento-card style="border-radius:14px;">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span class="mono" style="font-size:11px;color:var(--accent-editorial);font-weight:600;">LIVE · 今晚 19:30</span>
                <span class="mono" style="font-size:11px;color:var(--ink-muted);">免费课</span>
              </div>
              <div data-card-title style="font-size:17px;font-weight:600;margin-bottom:6px;transition:font-size .25s">零基础声乐发声精讲</div>
              <div data-card-desc style="font-size:13px;color:var(--ink-secondary);line-height:1.55;margin-bottom:14px;transition:font-size .25s">名师一对一拆解气息与共鸣，支持课后无限回放。</div>
              <button type="button" data-card-btn class="soia-live-cta" style="border-radius:10px;height:42px;">一键进入教室</button>
            </div>
          </div>
        </div>
      </section>

      <!-- ====================================================================
           02-2 · 第二步：按需 Skill 分层策略（为什么只做 80%，而不是 100%）
           ==================================================================== -->
      <section class="soia-section" data-soia-strategy>
        <div class="soia-split">
          <div>
            <h3 class="soia-rail-title">第二步：克制的边界<br/>为什么封装 80% 而不是 100%</h3>
            <div class="soia-rail-sub mono">ON-DEMAND SKILL ARCHITECTURE</div>
          </div>
          <div>
            <p class="soia-prose">
              做系统最怕陷入“完美主义陷阱”。我们盘点了红松近两年的全部需求，发现 <strong>80% 的日常界面由不到 40 个高频组件和 6 类页面范式组成</strong>；剩下 20% 是年度粉丝节、强创意运营专题和实验性交互，强行封装不仅维护成本极高，还会扼杀创意。
            </p>
            <p class="soia-prose">
              所以我把目标死死锚定在“<strong>高频 80% 彻底 Skill 化，按需注入最小上下文</strong>”。点击下方任意模块胶囊，可以看到当 AI 处理该业务时实际被加载的约束清单：
            </p>

            <div class="soia-mcp-box">
              <div class="soia-mcp-head">
                <strong>Skill 按需加载机制</strong>
                <span>只向模型注入当前需求相关的最小组件集与红线约束：</span>
              </div>
              <div class="soia-mcp-dashed">
                <button type="button" class="soia-skill-pill is-active" data-skill-key="vip">HsVipCard</button>
                <button type="button" class="soia-skill-pill" data-skill-key="live">HsLiveRoom</button>
                <button type="button" class="soia-skill-pill" data-skill-key="icon">HsIconRegistry</button>
                <button type="button" class="soia-skill-pill" data-skill-key="elder">HsElderType</button>
                <button type="button" class="soia-skill-pill" data-skill-key="lint">HsDesignLint</button>
              </div>
              <div class="soia-mcp-detail mono" data-skill-detail></div>
            </div>

            <table class="soia-table">
              <thead>
                <tr>
                  <th>设计资产层级</th>
                  <th>封装策略</th>
                  <th>背后的真实取舍</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>抽象视觉原则</td>
                  <td><span class="soia-status-chip">⏸️ 不写进 Prompt</span></td>
                  <td>“温暖、大气、克制”这类形容词对 AI 毫无约束力，全部翻译成字号、留白与对比度数值。</td>
                </tr>
                <tr>
                  <td>视觉基础 Token</td>
                  <td><span class="soia-status-chip">🔒 锁死白名单</span></td>
                  <td>品牌色、灰阶、8px 栅格与圆角直接锁死 Token 白名单，杜绝模型自由发明十六进制色值。</td>
                </tr>
                <tr>
                  <td>核心组件 (80%)</td>
                  <td><span class="soia-status-chip">📚 结构 + 禁区双写</span></td>
                  <td>不仅写怎么用，更明确写“不能怎么用”（如：卡片内禁止并排超过 2 个按钮、热区不得小于 44px）。</td>
                </tr>
                <tr>
                  <td>全量官方 Icon</td>
                  <td><span class="soia-status-chip">🧩 语义查表直调</span></td>
                  <td>严禁 AI 现场手画 SVG，全部通过中文语义映射到公司官方图标 ID，彻底消灭描边粗细不一。</td>
                </tr>
                <tr>
                  <td>业务页面范式</td>
                  <td><span class="soia-status-chip">📚 骨架锁定</span></td>
                  <td>把直播教室、会员中心、订单列表的模块顺序固化，AI 只填充业务内容，不破坏老用户的肌肉记忆。</td>
                </tr>
                <tr>
                  <td>视觉规范走查</td>
                  <td><span class="soia-status-chip">🛠️ 独立校验 Skill</span></td>
                  <td>将“生成”与“验收”解耦：生成完成后由独立 Lint Skill 自动检查脏样式与适老字号下限。</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ====================================================================
           ACT 03 · 两个真实业务深水区的设计取舍（体现资深产品思维，不是纯画界面）
           ==================================================================== -->
      <section class="soia-section" id="hsAct2" data-hs-voice-compare>
        <div class="soia-chapter-bar">
          <span class="soia-chapter-num mono">03</span>
          <span class="soia-chapter-zh">业务深水区：当 AI 效率遇到真实银龄体验</span>
          <span class="soia-chapter-en mono">REAL PRODUCT DECISIONS</span>
        </div>

        <!-- 03-1 · 语音检索胶囊：为什么亲手砍掉“2秒无声自动停” -->
        <div class="soia-split">
          <div>
            <h3 class="soia-rail-title">决策 A：语音检索胶囊<br/>为什么砍掉自动停止</h3>
            <div class="soia-rail-sub mono">USER OBSERVATION · REJECTED VS SHIPPED</div>
          </div>
          <div>
            <p class="soia-prose">
              有了组件 Skill 后，页面搭得很快，但真正拉开产品差距的，往往是 AI 替你做不了的“人的洞察”。红松的银龄学员大多不擅长拼音打字，语音搜课是极高频场景。第一版我们按行业惯例做了「2 秒无声自动停止并提交搜索」。
            </p>
            <p class="soia-prose">
              拿给真实 60+ 学员试用时，几乎所有人都遇到了同一个挫败：<strong>长辈说话习惯边想边说，中间经常卡顿两三秒（“我想找那个…呃…晚上唱歌的课”），结果还没说完就被系统粗暴截断，只搜出了“那个”两个字</strong>。最终我们果断砍掉了自动停止，把交互改回长辈在微信里最熟悉的心智——按住/主动控制，并让悬浮胶囊紧跟光标实时出字。
            </p>

            <div class="soia-compare-grid">
              <div class="soia-cmp-card is-bad">
                <div class="soia-cmp-head">
                  <span class="soia-cmp-badge bad">✕ 淘汰方案 · 2s 无声自动截断</span>
                  <span class="mono" style="font-size:11px;color:var(--ink-muted)" data-bad-timer>0.0s</span>
                </div>
                <div class="soia-cmp-box">
                  <span data-bad-text>我想找那个……</span><span class="soia-caret-bad"></span>
                </div>
                <div class="soia-cmp-foot" data-bad-status>停顿 2 秒被误判结束，只搜出“那个”</div>
              </div>

              <div class="soia-cmp-card is-good">
                <div class="soia-cmp-head">
                  <span class="soia-cmp-badge good">✓ 最终落地 · 主动控制语音胶囊</span>
                  <span class="mono" style="font-size:11px;color:var(--accent-editorial)" data-good-state>Listening</span>
                </div>
                <div class="soia-cmp-box">
                  <span data-good-text>我想找那个……今晚七点半的声乐课</span>
                  <span class="soia-caret-anchor">
                    <span class="soia-float-pin" data-good-pin><span class="soia-pin-inner soia-wave"><i></i><i></i><i></i></span></span>
                  </span>
                </div>
                <div class="soia-cmp-foot" style="color:var(--accent-editorial);" data-good-status>✓ 完整识别，精准匹配《零基础声乐发声课》</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ====================================================================
           03-2 · 决策 B：信息降噪硬规则（跟业务方博弈后沉淀进 Skill）
           ==================================================================== -->
      <section class="soia-section" data-hs-audit>
        <div class="soia-split">
          <div>
            <h3 class="soia-rail-title">决策 B：信息冗余审计<br/>把“克制”写进组件 Schema</h3>
            <div class="soia-rail-sub mono">BEFORE / AFTER SCRUBBER</div>
          </div>
          <div>
            <p class="soia-prose">
              互联网团队里最常见的拉扯，是增长业务方希望每张课程卡都挂满“限时特惠、拼团倒计时、原价划线、分享返现、已报名人数”。但在银龄产品里，过度营销的视觉噪音反而会触发长辈的警惕心（“点这个会不会乱扣费？”），导致根本不敢点进去。
            </p>
            <p class="soia-prose">
              我拉着产品和运营看了一轮真实用户录屏，达成共识后直接把<strong>“单张课卡最多 3 层信息、主行动唯一”</strong>写进了红松组件 Skill 的 Schema 校验里——从源头杜绝堆砌。拖动下方对比条，可以直接看降噪前后的阅读压力变化：
            </p>

            <div class="soia-audit-stage">
              <div class="soia-audit-frame" data-audit-frame style="--split:50%;">
                <div class="soia-audit-layer soia-audit-before">
                  <div class="soia-audit-tag mono">BEFORE · 信息过载（7 处干扰）</div>
                  <div class="soia-mock-phone">
                    <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">
                      <span class="mini-tag-noisy">限时特惠</span>
                      <span class="mini-tag-noisy">拼团倒计时 02:14:09</span>
                      <span class="mini-tag-noisy">分享返现</span>
                      <span class="mini-tag-noisy">VIP 9折</span>
                    </div>
                    <div style="font-size:13px;font-weight:600;color:#27272a;margin-bottom:4px;">【全能大师班】零基础中老年声乐发声气息训练营第18期</div>
                    <div style="font-size:11px;color:#71717a;margin-bottom:10px;">原价 ¥299 · 已有 12,840 人报名 · 含 12 节录播 + 社群答疑 + 电子乐谱</div>
                    <div style="display:flex;gap:6px;">
                      <span class="mini-btn-noisy">收藏</span>
                      <span class="mini-btn-noisy">转发好友</span>
                      <span class="mini-btn-noisy">领券</span>
                      <span class="mini-btn-noisy primary">立即抢购</span>
                    </div>
                  </div>
                </div>

                <div class="soia-audit-layer soia-audit-after">
                  <div class="soia-audit-tag mono" style="color:var(--accent-editorial);">AFTER · 降噪后（3 层聚焦）</div>
                  <div class="soia-mock-phone is-clean">
                    <div class="mono" style="font-size:11px;color:var(--accent-editorial);font-weight:600;margin-bottom:6px;">今晚 19:30 · 免费直播</div>
                    <div style="font-size:19px;font-weight:700;color:#161618;margin-bottom:8px;line-height:1.3;">零基础声乐发声课</div>
                    <div style="font-size:14px;color:#52525b;margin-bottom:16px;">跟老师练好呼吸与开嗓，零基础也能轻松学会。</div>
                    <div style="height:46px;border-radius:12px;background:#16794b;color:#fff;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:600;">一键免费听课</div>
                  </div>
                </div>

                <div class="soia-audit-divider" data-audit-divider><span>↔</span></div>
              </div>
              <input type="range" min="10" max="90" value="50" class="soia-audit-range" data-audit-range aria-label="拖动对比优化前后" />
            </div>
          </div>
        </div>
      </section>

      <!-- ====================================================================
           ACT 04 · 组织落地：如何让产研团队真正用起来 + 逐帧走查闭环
           ==================================================================== -->
      <section class="soia-section" data-soia-pipeline>
        <div class="soia-chapter-bar">
          <span class="soia-chapter-num mono">04</span>
          <span class="soia-chapter-zh">组织落地：产研协同闭环与自动走查</span>
          <span class="soia-chapter-en mono">WORKFLOW &amp; QA LOOP</span>
        </div>

        <div class="soia-split">
          <div>
            <h3 class="soia-rail-title">不建空中楼阁：<br/>三轨协同与逐帧比对</h3>
            <div class="soia-rail-sub mono">BRANCH &amp; QA TIMELINE</div>
          </div>
          <div>
            <p class="soia-prose">
              很多设计系统死在“只有设计团队自己嗨”。为了让产品和研发零抵触地接入，我没有要求大家改变原有的发版节奏，而是在研发主线旁建立了一条轻量级<strong>「Design Skill 走查层」</strong>：常规页面先由 Skill 基于 80% 真实组件生成可运行原型，设计师在提测前完成 1–2 轮关键 Review，再将组件结构与 Token 映射直接交接给研发主线。
            </p>

            <div class="soia-git-card">
              <svg class="soia-git-svg" viewBox="0 0 680 170" fill="none">
                <text x="6" y="34" font-size="12" font-weight="600" fill="var(--accent-editorial)">Design Skill</text>
                <text x="6" y="92" font-size="12" fill="var(--ink-secondary)">规范走查层</text>
                <text x="6" y="150" font-size="12" fill="var(--ink-secondary)">研发主线</text>
                <line x1="108" y1="30" x2="646" y2="30" stroke="var(--accent-editorial)" stroke-width="1.8" stroke-opacity="0.45"/>
                <line x1="108" y1="146" x2="646" y2="146" stroke="var(--ink)" stroke-width="1.8" stroke-opacity="0.38"/>
                <path d="M 210 146 C 252 146, 256 88, 302 88 L 494 88 C 538 88, 542 146, 584 146" stroke="var(--ink)" stroke-width="1.8" stroke-opacity="0.72" fill="none"/>
                <line x1="302" y1="36" x2="302" y2="82" stroke="var(--accent-editorial)" stroke-width="1.5" stroke-dasharray="4 4"/>
                <circle cx="302" cy="30" r="11" fill="var(--accent-editorial)" fill-opacity="0.18" data-git-halo="0"/>
                <circle cx="302" cy="30" r="5.5" fill="var(--accent-editorial)"/>
                <text x="316" y="54" font-size="11.5" fill="var(--accent-editorial)">01 Skill 组装</text>
                <circle cx="468" cy="88" r="11" fill="var(--ink)" fill-opacity="0.14" data-git-halo="1" style="opacity:0"/>
                <circle cx="468" cy="88" r="5.5" fill="var(--ink)"/>
                <text x="440" y="72" font-size="11.5" fill="var(--ink)">02 人工 Review</text>
                <circle cx="584" cy="146" r="11" fill="var(--accent-editorial)" fill-opacity="0.18" data-git-halo="2" style="opacity:0"/>
                <circle cx="584" cy="146" r="5.5" fill="var(--ink)"/>
                <text x="572" y="128" font-size="11.5" fill="var(--ink)">03 交付上线</text>
              </svg>
              <div class="soia-git-tabs">
                <button type="button" class="soia-git-tab is-active" data-git-step="0">01 Skill 自动组装</button>
                <button type="button" class="soia-git-tab" data-git-step="1">02 设计总监 Review</button>
                <button type="button" class="soia-git-tab" data-git-step="2">03 组件级合入主线</button>
              </div>
              <div class="soia-mcp-detail" data-git-desc style="margin-top:14px;">
                需求输入后，AI 直接基于红松 80% 封装组件拼出可交互原型，避免从零画图造成的规范漂移。
              </div>
            </div>

            <div class="soia-qa-box" data-qa-scrubber>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
                <strong style="font-size:13.5px;">逐帧动效还原抽检（拖动 0ms → 300ms 检查位移与透明度）</strong>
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
                  <div class="mono" style="font-size:11px;color:var(--accent-editorial);margin-top:8px;" data-qa-b-meta>误差 0px · Token 校验 PASS</div>
                </div>
              </div>
              <input type="range" min="0" max="300" value="150" data-qa-range style="width:100%;margin-top:14px;accent-color:var(--accent-editorial);cursor:pointer;" />
            </div>
          </div>
        </div>
      </section>

      <!-- ====================================================================
           ACT 05 · 最终成果与设计总监的个人复盘
           ==================================================================== -->
      <section class="soia-section">
        <div class="soia-chapter-bar">
          <span class="soia-chapter-num mono">05</span>
          <span class="soia-chapter-zh">最终成果与复盘</span>
          <span class="soia-chapter-en mono">OUTCOMES &amp; REFLECTION</span>
        </div>

        <div class="soia-outcome-grid">
          <div class="soia-outcome-card">
            <div class="soia-outcome-val mono">80%</div>
            <div class="soia-outcome-lbl">高频组件 Skill 封装覆盖</div>
            <p>覆盖红松日常核心业务模块、适老化字阶与全量官方 Icon，开箱即用。</p>
          </div>
          <div class="soia-outcome-card">
            <div class="soia-outcome-val mono">0 → 1</div>
            <div class="soia-outcome-lbl">AI 设计工作流完整落地</div>
            <p>从零搭建「Token 锁定 → Skill 按需组装 → Lint 自动走查」产研协同体系。</p>
          </div>
          <div class="soia-outcome-card">
            <div class="soia-outcome-val mono">20%</div>
            <div class="soia-outcome-lbl">团队精力回归核心创新</div>
            <p>把重复搭建与基础走查交给系统，设计师专注用户洞察、关键手感与品牌质感。</p>
          </div>
        </div>

        <div class="soia-split" style="margin-top:36px;">
          <div>
            <h3 class="soia-rail-title">写在最后：<br/>十年设计师的新坐标</h3>
          </div>
          <div>
            <p class="soia-prose" style="margin-bottom:16px;">
              做设计十年，从早期画单个界面，到后来带团队做千万级产品体验和品牌体系，再到这两年亲手把组件库改造成 AI Skill——我越来越笃定一件事：<strong>AI 时代淘汰的不是设计师，而是只停留在“画静态效果图”的惯性</strong>。
            </p>
            <p class="soia-prose" style="margin-bottom:0;">
              当工具能在一秒钟内画出十套方案时，真正稀缺的能力反而变得更加纯粹：<strong>对真实用户的共情、敢于做减法的判断力、把审美抽象成系统规则的架构能力，以及对最终上线品质的极致洁癖。</strong>红松这套体系，就是我给这个时代交出的一份真实答卷。
            </p>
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

export function bindHongsongSoiaInteractions(root, sheetEl) {
  // 1. Anchor smooth jumps inside modal
  root.querySelectorAll('[data-soia-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = root.querySelector(btn.getAttribute('data-soia-jump'));
      if (target && sheetEl) {
        sheetEl.scrollTo({ top: Math.max(0, target.offsetTop - 72), behavior: 'smooth' });
      }
    });
  });

  // 2. Multi-Session Live Hongsong AI Workbench
  const wb = root.querySelector('[data-hs-workbench]');
  if (wb) {
    const titleEl = wb.querySelector('[data-wb-title]');
    const feedEl = wb.querySelector('[data-wb-feed]');
    const trigEl = wb.querySelector('[data-wb-triggers]');
    const previewEl = wb.querySelector('[data-wb-preview]');
    const codeEl = wb.querySelector('[data-wb-code]');
    const stageEl = wb.querySelector('[data-wb-stage]');
    const form = wb.querySelector('[data-wb-form]');
    const input = wb.querySelector('[data-wb-input]');
    const sessBtns = Array.from(wb.querySelectorAll('[data-wb-sess]'));
    const modeBtns = Array.from(wb.querySelectorAll('[data-wb-mode]'));

    let state = { session: 'vip', elder: false, dark: false };

    const SESSIONS = {
      vip: {
        title: '会员中心重构 · Design Skill 会话',
        userMsg: '生成一个红松会员中心页，调用现有组件库，包含等级卡、权益四宫格和续费入口。',
        trace: ['检索 HsVipCard / HsPerkGrid / HsButton', '注入红松 8px 栅格与适老字阶', '规范走查 PASS · 0 脏样式'],
        triggers: ['开启适老大字模式', '切换深色 Token', '恢复默认样式'],
        renderPreview: (s) => `
          <div class="hs-sim-page ${s.dark ? 'is-dark' : ''} ${s.elder ? 'is-elder' : ''}">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong class="hs-sim-h">红松会员中心</strong>
              <span class="mono" style="font-size:11px;opacity:0.55">${s.elder ? 'ELDER 18px' : 'STD 14px'}</span>
            </div>
            <div class="hs-sim-vip">
              <div style="font-size:11px;opacity:0.75;letter-spacing:0.12em;">HONGSONG VIP</div>
              <div class="hs-sim-vip-t">红松年度金卡 · 有效期至 2027.06</div>
            </div>
            <div class="hs-sim-perks">
              <div>名师精讲</div><div>无限回放</div><div>专属助教</div><div>线下雅集</div>
            </div>
            <button type="button" class="hs-sim-cta">立即续费 · 老学员立减</button>
          </div>`,
        renderCode: (s) => `// 红松 Design Skill 自动生成（真实属性联动）
import { HsPage, HsVipCard, HsPerkGrid, HsButton } from '@hongsong/design-skill';

export function HongsongVipCenter() {
  return (
    <HsPage theme="${s.dark ? 'dark' : 'light'}" elderScale={${s.elder}}>
      <HsVipCard tier="gold" expire="2027-06" />
      <HsPerkGrid cols={4} items={['名师精讲','无限回放','专属助教','线下雅集']} />
      <HsButton variant="primary" minHeight={${s.elder ? 52 : 44}} block>
        立即续费 · 老学员立减
      </HsButton>
    </HsPage>
  );
}`,
      },
      live: {
        title: '适老直播课堂 · Design Skill 会话',
        userMsg: '搭建红松免费声乐直播间页面，要求大字号字幕、清晰讲师画面和底部一键连麦。',
        trace: ['命中 HsLivePlayer / HsSubtitleBar / HsButton', '校验适老最小字号 ≥ 16px & 热区 ≥ 48px', '自动裁剪 4 个冗余运营角标'],
        triggers: ['开启适老大字模式', '切换深色 Token', '恢复默认样式'],
        renderPreview: (s) => `
          <div class="hs-sim-page ${s.dark ? 'is-dark' : ''} ${s.elder ? 'is-elder' : ''}">
            <div style="border-radius:12px;overflow:hidden;position:relative;height:132px;">
              <img src="assets/hongsong-silver/06-master-teaching.jpg" alt="红松直播课堂" style="width:100%;height:100%;object-fit:cover;" />
              <span style="position:absolute;top:10px;left:10px;background:#16794b;color:#fff;font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;">LIVE · 3,842人在学</span>
            </div>
            <strong class="hs-sim-h">零基础声乐发声精讲</strong>
            <div style="padding:10px 12px;border-radius:10px;background:rgba(22,121,75,0.09);color:var(--accent-editorial);font-size:${s.elder ? 16 : 13}px;font-weight:500;">
              大字号字幕：“大家吸气时肩膀放松，感受小腹微微撑开……”
            </div>
            <button type="button" class="hs-sim-cta">举手连麦提问</button>
          </div>`,
        renderCode: (s) => `import { HsLiveRoom, HsLivePlayer, HsSubtitleBar, HsButton } from '@hongsong/design-skill';

export function VocalLiveClass() {
  return (
    <HsLiveRoom theme="${s.dark ? 'dark' : 'light'}" elderScale={${s.elder}}>
      <HsLivePlayer ratio="16:9" viewers={3842} />
      <HsSubtitleBar fontSize={${s.elder ? 20 : 16}} highContrast />
      <HsButton variant="primary" minHeight={${s.elder ? 54 : 46}} block>举手连麦提问</HsButton>
    </HsLiveRoom>
  );
}`,
      },
      icons: {
        title: '全量官方 Icon 检索 · Skill 会话',
        userMsg: '调用搜索、消息、我的、设置、收藏、日历 6 个官方图标，禁止重新绘制。',
        trace: ['索引 @hongsong/icons 官方矢量库', '锁定统一 24px / 1.5px 描边规范', '返回组件名与调用代码'],
        triggers: ['切换深色 Token', '恢复默认样式'],
        renderPreview: (s) => `
          <div class="hs-sim-page ${s.dark ? 'is-dark' : ''}">
            <strong class="hs-sim-h">官方矢量库命中 6 / 6</strong>
            <div class="wb-icon-showcase" style="grid-template-columns:repeat(3,1fr);">
              ${[
                ['hs-search', '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'],
                ['hs-msg', '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'],
                ['hs-user', '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 14.4-4 16 0"/>'],
                ['hs-gear', '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3"/>'],
                ['hs-star', '<polygon points="12 2 15 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 9 8.3 12 2"/>'],
                ['hs-cal', '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="3" y1="10" x2="21" y2="10"/>'],
              ].map(([n, p]) => `<div class="wb-icon-tile" style="background:transparent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${p}</svg><span>${n}</span></div>`).join('')}
            </div>
          </div>`,
        renderCode: () => `import { HsIcon } from '@hongsong/icons';

// 禁止 AI 现场手画 SVG，全部通过语义名称直调官方图标库
export const ToolbarIcons = ['hs-search','hs-msg','hs-user','hs-gear','hs-star','hs-cal']
  .map((name) => <HsIcon key={name} name={name} size={24} stroke={1.5} />);`,
      },
    };

    const renderWb = (extraMsg = '') => {
      const cfg = SESSIONS[state.session];
      if (titleEl) titleEl.textContent = cfg.title;
      sessBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-wb-sess') === state.session));
      if (feedEl) {
        feedEl.innerHTML = `
          <div class="wb-user-msg">${extraMsg || cfg.userMsg}</div>
          <div class="wb-ai-trace">
            <div class="wb-trace-head"><span>SKILL TRACE</span><span class="mono">PASS ✓</span></div>
            ${cfg.trace.map((t) => `<div class="wb-trace-step is-shown"><i>✓</i><span>${t}</span></div>`).join('')}
          </div>`;
      }
      if (trigEl) {
        trigEl.innerHTML = cfg.triggers
          .map((t) => `<button type="button" class="wb-preset-btn" data-trig="${t}">${t}</button>`)
          .join('');
        trigEl.querySelectorAll('[data-trig]').forEach((b) => {
          b.addEventListener('click', () => handleCommand(b.getAttribute('data-trig')));
        });
      }
      if (previewEl) previewEl.innerHTML = cfg.renderPreview(state);
      if (codeEl) codeEl.textContent = cfg.renderCode(state);
    };

    const handleCommand = (txt) => {
      const q = txt.toLowerCase();
      if (q.includes('适老') || q.includes('大字') || q.includes('放大')) state.elder = true;
      else if (q.includes('暗') || q.includes('深色') || q.includes('dark')) state.dark = true;
      else if (q.includes('图标') || q.includes('icon')) state.session = 'icons';
      else if (q.includes('直播')) state.session = 'live';
      else if (q.includes('恢复') || q.includes('默认')) { state.elder = false; state.dark = false; }
      renderWb(txt);
    };

    sessBtns.forEach((b) => {
      b.addEventListener('click', () => {
        state.session = b.getAttribute('data-wb-sess');
        renderWb();
      });
    });

    modeBtns.forEach((b) => {
      b.addEventListener('click', () => {
        const m = b.getAttribute('data-wb-mode');
        modeBtns.forEach((x) => x.classList.toggle('is-active', x === b));
        stageEl?.classList.toggle('show-code', m === 'code');
      });
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = input?.value.trim();
      if (!val) return;
      handleCommand(val);
      input.value = '';
    });

    renderWb();
  }

  // 3. Real Reactive Hongsong UI 3-Card Bento
  const bento = root.querySelector('[data-hs-bento]');
  if (bento) {
    const hint = bento.querySelector('[data-swatch-hint]');
    bento.querySelectorAll('[data-copy-tok]').forEach((sw) => {
      sw.addEventListener('click', async () => {
        const tok = sw.getAttribute('data-copy-tok');
        try { await navigator.clipboard.writeText(`var(${tok})`); } catch {}
        if (hint) {
          hint.textContent = `已复制 ${tok}`;
          setTimeout(() => { hint.textContent = '点击复制 Token'; }, 1400);
        }
      });
    });

    const elderSw = bento.querySelector('[data-bento-elder]');
    const contrastSw = bento.querySelector('[data-bento-contrast]');
    const radiusSlider = bento.querySelector('[data-bento-radius]');
    const radiusVal = bento.querySelector('[data-bento-radius-val]');
    const card = bento.querySelector('[data-bento-card]');
    const cTitle = bento.querySelector('[data-card-title]');
    const cDesc = bento.querySelector('[data-card-desc]');
    const cBtn = bento.querySelector('[data-card-btn]');
    const h1El = bento.querySelector('[data-bento-h1]');
    const h1Px = bento.querySelector('[data-bento-h1-px]');
    const bodyEl = bento.querySelector('[data-bento-body]');
    const bodyPx = bento.querySelector('[data-bento-body-px]');

    const syncBento = () => {
      const isElder = elderSw?.classList.contains('is-on');
      const isHigh = contrastSw?.classList.contains('is-on');
      const r = Number(radiusSlider?.value || 14);
      if (radiusVal) radiusVal.textContent = `${r}px`;
      if (card) card.style.borderRadius = `${r}px`;
      if (cBtn) {
        cBtn.style.borderRadius = `${Math.max(6, r - 4)}px`;
        cBtn.style.height = isElder ? '52px' : '42px';
        cBtn.style.fontSize = isElder ? '16px' : '13.5px';
        cBtn.style.background = isHigh ? 'var(--accent-editorial)' : 'var(--ink)';
      }
      if (cTitle) cTitle.style.fontSize = isElder ? '21px' : '17px';
      if (cDesc) cDesc.style.fontSize = isElder ? '15.5px' : '13px';
      if (h1El) h1El.style.fontSize = isElder ? '34px' : '28px';
      if (h1Px) h1Px.textContent = isElder ? '34px' : '28px';
      if (bodyEl) bodyEl.style.fontSize = isElder ? '18px' : '15px';
      if (bodyPx) bodyPx.textContent = isElder ? '18px' : '15px';
    };

    elderSw?.addEventListener('click', () => { elderSw.classList.toggle('is-on'); syncBento(); });
    contrastSw?.addEventListener('click', () => { contrastSw.classList.toggle('is-on'); syncBento(); });
    radiusSlider?.addEventListener('input', syncBento);
    syncBento();
  }

  // 4. On-Demand Skill Strategy Pills
  const strat = root.querySelector('[data-soia-strategy]');
  if (strat) {
    const detail = strat.querySelector('[data-skill-detail]');
    const pills = Array.from(strat.querySelectorAll('[data-skill-key]'));
    const info = {
      vip: '[HsVipCard] 仅注入会员金卡组件树、4 宫格权益间距（8px 栅格）与续费主按钮对比度（≥7:1），上下文体积大幅收窄。',
      live: '[HsLiveRoom] 仅注入 16:9 讲师视窗、适老大字号实时字幕条与底部 52px 一键连麦按钮。',
      icon: '[HsIconRegistry] 仅返回官方矢量图标语义映射表（24px / 1.5px 描边），禁止模型手画 SVG。',
      elder: '[HsElderType] 强制锁死银龄最小正文字号 16px、行高 1.6、热区 ≥44px，防止生成小字挤版。',
      lint: '[HsDesignLint] 独立走查脚本：自动扫描未绑定 Token 的十六进制色值与违规圆角。',
    };
    const setSkill = (k) => {
      pills.forEach((p) => p.classList.toggle('is-active', p.getAttribute('data-skill-key') === k));
      if (detail) detail.textContent = info[k] || '';
    };
    pills.forEach((p) => p.addEventListener('click', () => setSkill(p.getAttribute('data-skill-key'))));
    setSkill('vip');
  }

  // 5. Rejected vs Shipped Live Animated Voice Comparison
  const vcmp = root.querySelector('[data-hs-voice-compare]');
  if (vcmp) {
    const badText = vcmp.querySelector('[data-bad-text]');
    const badTimer = vcmp.querySelector('[data-bad-timer]');
    const badStatus = vcmp.querySelector('[data-bad-status]');
    const goodText = vcmp.querySelector('[data-good-text]');
    const goodState = vcmp.querySelector('[data-good-state]');
    const goodStatus = vcmp.querySelector('[data-good-status]');

    let tick = 0;
    const fullGood = '我想找那个……今晚七点半的声乐课';
    const badPart = '我想找那个……';

    const runLoop = () => {
      if (!document.body.contains(vcmp)) return;
      const step = tick % 44;
      if (step < 8) {
        if (badText) badText.textContent = badPart.slice(0, step + 1);
        if (badTimer) badTimer.textContent = '0.0s';
        if (badStatus) badStatus.textContent = '长辈正在思考停顿中…';
      } else if (step < 20) {
        const sec = ((step - 7) * 0.16).toFixed(1);
        if (badTimer) badTimer.textContent = `${sec}s 无声`;
        if (badStatus) badStatus.textContent = '倒计时触发自动截断…';
      } else {
        if (badTimer) badTimer.textContent = '2.0s 已截断';
        if (badStatus) badStatus.textContent = '✕ 被提前提交，只搜出“那个”，需重说';
      }

      const gChars = step < 8 ? step + 1 : step < 14 ? 8 : Math.min(fullGood.length, 8 + (step - 13));
      if (goodText) goodText.textContent = fullGood.slice(0, gChars);
      if (step < 28) {
        if (goodState) goodState.textContent = 'Listening';
        if (goodStatus) goodStatus.textContent = '持续倾听，不打断长辈停顿思考';
      } else {
        if (goodState) goodState.textContent = 'Matched ✓';
        if (goodStatus) goodStatus.textContent = '✓ 完整识别，精准匹配《零基础声乐发声课》';
      }

      tick += 1;
      setTimeout(runLoop, 180);
    };
    runLoop();
  }

  // 6. Interactive Before / After UX Audit Scrubber
  const audit = root.querySelector('[data-hs-audit]');
  if (audit) {
    const frame = audit.querySelector('[data-audit-frame]');
    const range = audit.querySelector('[data-audit-range]');
    range?.addEventListener('input', () => {
      if (frame) frame.style.setProperty('--split', `${range.value}%`);
    });
  }

  // 7. Interactive 3-Track Branch Graph + Frame-by-Frame Motion QA Scrubber
  const pipe = root.querySelector('[data-soia-pipeline]');
  if (pipe) {
    const tabs = Array.from(pipe.querySelectorAll('[data-git-step]'));
    const halos = Array.from(pipe.querySelectorAll('[data-git-halo]'));
    const desc = pipe.querySelector('[data-git-desc]');
    const copy = [
      '需求输入后，AI 直接基于红松 80% 封装组件拼出可交互原型，避免从零画图造成的规范漂移。',
      '在独立走查层里对照原型完成 1–2 轮人工 Review，重点盯适老化层级、对比度与边界状态。',
      '走查通过后直接交付清晰的组件结构与 Token 映射给研发主线，大幅压缩传统切图与返工沟通。',
    ];
    tabs.forEach((t, idx) => {
      t.addEventListener('click', () => {
        tabs.forEach((x, i) => x.classList.toggle('is-active', i === idx));
        halos.forEach((h, i) => { h.style.opacity = i === idx ? '1' : '0'; });
        if (desc) desc.textContent = copy[idx];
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
