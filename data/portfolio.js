/**
 * ============================================================================
 * 何建邦 (Bon) — 个人作品集与履历数据配置（100% 封装自本人真实作品集与履历）
 * ============================================================================
 */

export const PORTFOLIO_DATA = {
  profile: {
    nameZh: '何建邦',
    nameEn: 'Bon',
    shortName: 'Bon',
    monogram: 'Bon',
    role: {
      zh: '设计师 · 产品、品牌与 AI 设计体系',
      en: 'Designer · Product, Brand & AI Systems',
    },
    heroHeadline: {
      zh: '十年互联网产品与品牌设计。主导千万级用户产品 UX 架构、设计团队建设与 AI 设计系统落地。',
      en: 'Ten years in product and brand design—leading 10M+ user UX architecture, design teams, and AI-enabled design systems.',
    },
    contact: {
      email: '980429263@qq.com',
      socials: [],
    },
  },

  /**
   * 精选作品（全部提取自 Bon 真实作品集）
   */
  projects: [
    {
      id: 'hongsong-xuetang',
      index: '01',
      category: 'product',
      categoryLabel: { zh: '产品体验 / UI·UX', en: 'Product UI/UX' },
      year: '2025—2026',
      palette: { bg: '#F2F3F4', ink: '#111214', muted: '#7D828A', accent: '#3EE09B' },
      displayLines: { zh: ['拾光', '公园'], en: ['SHIGUANG', 'PARK'] },
      title: {
        zh: 'APP设计 · 移动端产品与视觉体系',
        en: 'App Design · Mobile Product & Visual Systems',
      },
      subtitle: {
        zh: '以一线审美与克制的信息秩序，跨越千万级银龄品质生活与年轻潮流移动端体验。',
        en: 'Flagship aesthetics and restrained information order across 10M+ user lifestyle apps and youth-oriented mobile products.',
      },
      cover: 'assets/hongsong-xuetang/shiguang-park-cover-1920.png',
      banner: 'assets/hongsong-xuetang/shiguang-park-objectives-1920.png',
      bannerNatural: true,
      placeholderTone: '#F2F3F4',
      placeholderInk: '#111214',
      client: { zh: '拾光公园 / 等我', en: 'Shiguang Park / Dengwo' },
      role: { zh: '产品体验与品牌视觉主导', en: 'Product UX & Brand Visual Lead' },
      deliverables: {
        zh: ['UI视觉系统', '移动端体验架构'],
        en: ['UI Visual System', 'Mobile UX Architecture'],
      },
      metrics: [],
      narrative: {
        overview: {
          zh: '在产品设计中，审美不是功能的装饰层，而是建立信任的第一道秩序。',
          en: 'In product design, aesthetics is never a decorative veneer—it is the first order of trust.',
        },
        challenge: {
          zh: '多数移动端产品死于两个极端：要么用高噪点、强刺激换短期转化，要么沉迷视觉炫技、牺牲效率与节奏。',
          en: 'Most mobile products fail at two extremes: noisy high-stimulation clutter for short-term metrics, or visual gimmicks that break clarity and rhythm.',
        },
        approach: {
          zh: '无论是千万级用户的银龄品质生活产品，还是面向年轻人的潮流 App，我都拒绝套用刻板标签——用克制的层级收敛复杂路径，用一线质感承载产品主张。',
          en: 'From 10M+ user senior lifestyle products to trend-forward youth apps, I reject stereotypes—distilling complex journeys through restrained hierarchy and flagship visual craft.',
        },
        outcome: {
          zh: '覆盖 0→千万级核心产品线，沉淀高辨识度移动端视觉体系与体验标杆。',
          en: 'Delivered flagship mobile visual systems and benchmark user experiences scaling from 0 to 10M+ users.',
        },
        closing: {
          zh: '真正成熟的界面从不靠喧哗证明存在，它只用精准的秩序，让体验自然发生。',
          en: 'Mature interfaces never shout for attention—they rely on precise order so the experience unfolds effortlessly.',
        },
      },
      media: [
        { src: 'assets/hongsong-xuetang/shiguang-park-master-1920.png?v=7' },
        {
          type: 'video',
          src: 'assets/hongsong-xuetang/shiguang-feed-loop.mp4',
          poster: 'assets/hongsong-xuetang/shiguang-feed-poster.jpg',
          alt: '拾光公园 · 沉浸视频流上滑切换与实时交互动效',
        },
        {
          type: 'video',
          src: 'assets/hongsong-xuetang/shiguang-core-loop.mp4?v=2',
          poster: 'assets/hongsong-xuetang/shiguang-core-poster.jpg?v=2',
          alt: '拾光公园 · 课程播放、学习报告与适老设置双机交互动效',
        },
        { type: 'dengwo-showcase' },
      ],
    },
    {
      id: 'hongsong-ai-design-system',
      index: '02',
      caseLayout: 'editorial-soia',
      category: 'system',
      categoryLabel: { zh: 'AI 设计体系 / 组件 Skill', en: 'AI Design System' },
      year: '2024—2026',
      palette: { bg: '#161618', ink: '#E8E6E1', muted: '#85827D', accent: '#6B8CAE' },
      displayLines: { zh: ['AI', 'DESIGN SYSTEM'], en: ['AI', 'DESIGN SYSTEM'] },
      title: {
        zh: '红松 Design Skill · 可执行设计系统',
        en: 'Hongsong Design Skill · Executable Design System',
      },
      subtitle: {
        zh: '主导搭建 AI 驱动的设计与组件封装体系，完成核心组件 Skill 化落地，打通产品、设计与研发协同提效闭环。',
        en: 'Architected an AI-enabled design system with executable component skills, closing the loop across product, design, and engineering.',
      },
      cover: 'assets/covers/cover-01-design-skill.png?v=2',
      placeholderTone: '#F7F7F8',
      placeholderInk: '#161618',
      client: { zh: '北京红松在线科技有限公司', en: 'Hongsong Online Technology' },
      role: { zh: '设计总监 · AI 体系架构与落地主导', en: 'Design Director · AI System Architecture' },
      deliverables: {
        zh: ['红松 Design Skill 体系', '核心组件 Skill 封装', '适老 Design Tokens 规范', '产研协同闭环'],
        en: ['Hongsong Design Skill', 'Executable Component Skills', 'Accessible Design Tokens', 'R&D Handoff Loop'],
      },
      metrics: [
        { value: '0px', label: { zh: '组件还原漂移', en: 'Visual Drift' } },
        { value: '0→1', label: { zh: '体系从零搭建', en: 'Built 0→1' } },
      ],
      narrative: {
        overview: {
          zh: '在红松千万级用户产品的高频迭代中，传统「静态设计稿 → 人工还原 → 反复走查」的协作链路成为效率瓶颈。我主导搭建了面向 AI 的红松设计系统，将核心组件、全量 Icon 与适老 Token 封装为可直接调用的 Skill。',
          en: 'Architected an AI-ready design system for Hongsong—encapsulating core UI components, icons, and accessible tokens into directly callable Skills.',
        },
        challenge: {
          zh: '既要保证千万级银龄用户产品极高的一致性与适老可读性，又要让产品、设计与研发团队真正低门槛用起来，避免规范沦为“文档资产”。',
          en: 'Maintaining strict visual craft and senior accessibility across 10M+ user touchpoints while making the system effortless for PMs, designers, and engineers.',
        },
        approach: {
          zh: '按“视觉 Token 交付死代码、高频组件完整封装、全量 Icon 索引直调、规范走查独立 Skill”的分层策略，打通从自然语言需求到组件级代码落地的端到端闭环。',
          en: 'Layered the system into strict tokens, encapsulated core components, indexed official icons, and automated lint Skills connecting prompts directly to production delivery.',
        },
        outcome: {
          zh: '实现核心设计组件 Skill 封装落地，显著提升红松产品、设计与研发团队的协作效率与交付准确性。',
          en: 'Delivered executable component skills, measurably improving delivery speed and visual accuracy across Hongsong teams.',
        },
      },
      media: [
        { type: 'stage', stage: 'skill-workbench' },
        { type: 'stage', stage: 'hs-ai-bento' },
        { type: 'stage', stage: 'hs-ai-strategy' },
        { type: 'stage', stage: 'hs-ai-voice' },
        { type: 'stage', stage: 'hs-ai-pipeline' },
        { type: 'stage', stage: 'hs-ai-reflection' },
      ],
    },
    {
      id: 'hongsong-ad-design',
      index: '03',
      externalUrl: './hongsong-ad-design.html',
      category: 'system',
      categoryLabel: { zh: 'AI 广告提效 / 节气 C4D', en: 'AI Ad Creative System' },
      year: '2025—2026',
      palette: { bg: '#F7F7F8', ink: '#161618', muted: '#626268', accent: '#DD1615' },
      displayLines: { zh: ['广告', '设计提效'], en: ['AD DESIGN', 'SYSTEM'] },
      title: {
        zh: '广告设计提效 · 红松节气 C4D 视觉与智能设计 Agent',
        en: 'Ad Design Automation · Hongsong Seasonal C4D & Design Agent',
      },
      subtitle: {
        zh: '面向中老年二十四节气与兴趣活动，自动生成高饱和透明底 C4D 插图并一键适配多场景资源位。',
        en: 'Automated seasonal C4D illustration system and multi-format ad creative Agent for Hongsong.',
      },
      cover: 'assets/covers/cover-05-hongsong-ad-agent.png',
      placeholderTone: '#F7F7F8',
      placeholderInk: '#161618',
      client: { zh: '北京红松在线科技有限公司', en: 'Hongsong Online Technology' },
      role: { zh: '设计负责人 · 视觉体系与 Agent 落地', en: 'Design Lead · Creative System & Agent' },
      deliverables: {
        zh: ['节气 C4D 风格校准', '透明底资产库', '多尺寸自动排版规范', '红松智能设计 Agent'],
        en: ['C4D Style Calibration', 'Transparent Asset Library', 'Multi-size Layout Rules', 'Design Agent'],
      },
      metrics: [
        { value: '24+', label: { zh: '节气与兴趣 C4D 资产', en: 'Seasonal 3D Packs' } },
        { value: '70%+', label: { zh: '广告物料制作提效', en: 'Production Efficiency' } },
      ],
    },
    {
      id: 'hongsong-campaigns',
      index: '03',
      category: 'campaign',
      categoryLabel: { zh: '品牌视觉 / 运营矩阵', en: 'Brand & Campaigns' },
      year: '2021—2024',
      palette: { bg: '#F2ECE4', ink: '#2B1B18', muted: '#8A706A', accent: '#B8332A' },
      displayLines: { zh: ['红松', '粉丝节'], en: ['HONGSONG', 'FESTIVAL'] },
      title: {
        zh: '红松学堂 · 品牌视觉海报与高层演示体系',
        en: 'Hongsong Academy · Brand Posters & Keynote System',
      },
      subtitle: {
        zh: '统筹红松学堂「银龄美好生活」年度品牌主视觉、系列商业海报，以及公司融资与公共文化汇报 Keynote 演示设计。',
        en: 'Brand campaign key visuals, editorial posters, and executive Keynote presentations for Hongsong Academy.',
      },
      cover: 'assets/covers/cover-03-brand-cinema.png?v=2',
      placeholderTone: '#E5E7EB',
      placeholderInk: '#18181B',
      client: { zh: '北京红松在线科技有限公司', en: 'Hongsong Online Technology' },
      role: { zh: '设计总监 · 品牌视觉与影像美学主导', en: 'Design Director · Brand & Cinema Visuals' },
      deliverables: {
        zh: ['4K 电影级品牌系列海报', '定制手写书法字体设计', '胶片光影与叙事排版', '全渠道品牌视觉升级'],
        en: ['4K Cinema Poster Series', 'Bespoke Hand-Lettered Type', '35mm Film Art Direction', 'Brand Visual System'],
      },
      metrics: [],
      narrative: {
        overview: {
          zh: '围绕红松学堂「银龄美好生活」核心主张，彻底摒弃传统老年产品“大红大黄、刻板展板”的视觉惯性，以真实 35mm 电影胶片摄影语言与逐张定制手写字体，重新定义当代中国银龄人群的精神面貌。',
          en: 'Reimagined Hongsong Academy’s brand visuals with authentic 35mm cinema photography and bespoke hand-lettered Chinese typography—replacing senior-education clichés with quiet, dignified emotional resonance.',
        },
        challenge: {
          zh: '既要避免“影楼摆拍”与廉价 AI 塑料感，又要让每一张画面在无 LOGO 堆砌的情况下，仅凭人物情绪、真实光影与定制笔触字形就建立强烈的品牌识别与人文温度。',
          en: 'Eliminating stock-photo stiffness and glossy AI artifacts so emotion, natural film light, and custom brushwork carry the entire narrative without loud logos.',
        },
        approach: {
          zh: '全系列 10 张 4K 大图（8 横 2 竖）涵盖踏青写生、破格电影构图、窗景倒影、三格分镜、钨丝群像、旷野飞白、书房光束、落日动态、双重曝光与松林晨雾十种电影视觉语言，每一张均独立定制手写/书法片名体。',
          en: 'Crafted 10 distinct 4K cinema plates (8 widescreen, 2 portrait) spanning 35mm daylight meadows, break-out festival framing, window reflections, 3-panel storyboards, and dawn horizons—each with custom-drawn Chinese title lettering.',
        },
        outcome: {
          zh: '让红松学堂的品牌表达具备一线院线电影与独立人文刊物级的审美高度，全面支撑品牌传播与高层叙事。',
          en: 'Elevated Hongsong Academy’s brand presence to arthouse cinema and prestige editorial quality across campaigns and leadership storytelling.',
        },
      },
      media: [
        {
          type: 'pair',
          ratio: 'portrait',
          items: [
            { src: 'assets/hongsong-cinema/02-cinema-vertical-season.jpg' },
            { src: 'assets/hongsong-cinema/03-cinema-vertical-now.jpg' },
          ],
        },
        { type: 'full', src: 'assets/hongsong-cinema/04-cinema-wide-storyboard.jpg' },
        {
          type: 'editorial',
          title: { zh: '把银龄生活，拍成一部值得反复回看的电影', en: 'Framing Silver-Age Life Like Arthouse Cinema' },
          paragraphs: {
            zh: [
              '退休不是人生的慢放键，而是第一次把时间完整交还给自己。我们拒绝刻意磨皮与讨好式的商业笑脸，改用 35mm 胶片质感、真实生活肌理与定制手写笔触，记录学琴、写字、远行与老友重逢的动人瞬间。',
              '没有多余的品牌角标与喧闹装饰，让光影、人物眼神和字里行间的呼吸感，替品牌说出最有力量的话。',
            ],
            en: [
              'Retirement is not slowing down—it is reclaiming time for oneself. We rejected glossy stock tropes in favor of 35mm grain, lived-in warmth, and bespoke hand-lettered Chinese calligraphy.',
              'With zero intrusive logos, natural light, candid emotion, and handcrafted typography speak for the brand on their own.',
            ],
          },
        },
        { type: 'full', src: 'assets/hongsong-cinema/05-cinema-wide-home.jpg' },
        {
          type: 'pair',
          ratio: 'landscape',
          items: [
            { src: 'assets/hongsong-cinema/06-cinema-wide-horizon.jpg' },
            { src: 'assets/hongsong-cinema/07-cinema-wide-ink.jpg' },
          ],
        },
        { type: 'offset-left', src: 'assets/hongsong-cinema/08-cinema-wide-sunset.jpg' },
        { type: 'offset-right', src: 'assets/hongsong-cinema/09-cinema-wide-dance.jpg' },
        { type: 'full', src: 'assets/hongsong-cinema/10-cinema-wide-finale.jpg' },
      ],
    },
    {
      id: 'blade-of-blood',
      index: '04',
      category: 'game',
      categoryLabel: { zh: '海外游戏视觉 / 官网', en: 'Game Branding & Web' },
      year: '2018',
      palette: { bg: '#131315', ink: '#E6E2DC', muted: '#85827D', accent: '#B89B72' },
      displayLines: { zh: ['BLADE', 'OF BLOOD'], en: ['BLADE', 'OF BLOOD'] },
      title: {
        zh: 'Blade of Blood · 中东/欧美暗黑 RPG 视觉',
        en: 'Blade of Blood · Middle East & Western RPG',
      },
      subtitle: {
        zh: '面向中东与欧美市场的暗黑魔幻 RPG 手游，负责品牌落地宣传、环境氛围适配与核心画面渲染。',
        en: 'Diablo-themed RPG published in the Middle East and Western markets—localization visuals, environment rendering, and web/mobile presentation.',
      },
      cover: 'assets/covers/cover-04-blade-of-blood.png?v=2',
      banner: 'assets/blade-character/10-hero-splash-keyart.jpg',
      placeholderTone: '#DDD8D0',
      placeholderInk: '#1C1A17',
      client: { zh: '中东 / 欧美发行暗黑奇幻 RPG 项目', en: 'MENA & Western Dark-Fantasy RPG' },
      role: { zh: '视觉艺术指导 · 角色概念与商业主视觉', en: 'Visual Art Direction · Character Concept & Key Art' },
      deliverables: {
        zh: ['商业主视觉 Key Art', '中东/欧美双市场适配海报', '角色 10 步概念与 3D 三视图规范', '世界观场景与合成拆解'],
        en: ['Commercial Hero Key Art', 'MENA & Western Dual-Market Posters', '10-Step Concept & 3D Turnaround Spec', 'World-Building & Compositing Breakdown'],
      },
      metrics: [
        { value: 'MENA / EU', label: { zh: '双市场合规交付', en: 'Dual-Market Delivery' } },
        { value: '10 Steps', label: { zh: '概念→3D→发行全链路', en: 'Concept-to-Ship Pipeline' } },
      ],
      narrative: {
        overview: {
          zh: '面向中东（MENA/GCC）与欧美市场的暗黑奇幻 RPG。先呈现最终商业发行主视觉与双市场宣发海报，再完整回溯角色从剪影定型、3D 三视图交接到世界观场景合成的全链路。',
          en: 'A dark-fantasy RPG tailored for MENA/GCC and Western markets—leading with final commercial key art and dual-market launch posters, followed by the full concept-to-3D handoff evolution.',
        },
        challenge: {
          zh: '同一 IP 需同时通过中东严苛文化审核（去裸露/宗教符号/真实血腥）并满足欧美暗黑写实质感，且需确保 2D 概念到 3D 资产与买量素材零偏差。',
          en: 'Meeting strict MENA cultural compliance while preserving Western dark-fantasy grit across 2D concept, 3D production, and UA creatives.',
        },
        approach: {
          zh: '以厚重全甲剪影 + 熔岩符文替代血浆意象，建立「中东暗金猩红 / 欧美冷银暗黑」双版材质开关，并沉淀三视图与 PBR 材质球直交 3D 与 UE5 管线。',
          en: 'Replaced gore with armored silhouettes and magma runes, built dual MENA/Western palette switches, and delivered orthographic turnarounds + PBR spheres for 3D and UE5 teams.',
        },
        outcome: {
          zh: '实现中东与欧美双市场一次性过审落地，打通角色概念、3D 生产、UE5 Lookdev 到全球商业宣发的一体化视觉交付。',
          en: 'Passed MENA & Western store compliance on first review, uniting character concept, 3D lookdev, and commercial launch visuals.',
        },
      },
      media: [
        /* ===== 01 · 最终商业主视觉与双市场宣发落地（成果前置） ===== */
        {
          type: 'full',
          src: 'assets/blade-of-blood/15-commercial-launch-showcase.png',
          caption: { zh: 'FINAL 01 · 全渠道商业发行主视觉与多端落地', en: 'FINAL 01 · Multi-Channel Commercial Launch Showcase' },
        },
        {
          type: 'pair',
          ratio: 'portrait',
          items: [
            { src: 'assets/blade-of-blood/12-vertical-poster-crimson.png' },
            { src: 'assets/blade-of-blood/13-vertical-poster-silver.png' },
          ],
        },
        {
          type: 'full',
          src: 'assets/blade-of-blood/02-key-art-hero.jpg',
          caption: { zh: 'FINAL 02 · 官网与商店横幅主视觉（血月哥特遗迹 × 主角定妆）', en: 'FINAL 02 · Storefront & Official Site Hero Key Art' },
        },
        {
          type: 'full',
          src: 'assets/blade-of-blood/14-brand-visual-system.png',
          caption: { zh: 'FINAL 03 · 品牌视觉标识与双市场宣发规范', en: 'FINAL 03 · Brand Visual Identity & Launch System' },
        },
        {
          type: 'full',
          src: 'assets/blade-of-blood/01-brand-logo.jpg',
          caption: { zh: 'FINAL 04 · 金属锻造主标题与徽章图形', en: 'FINAL 04 · Forged Metal Title Lockup & Crest' },
        },

        /* ===== 02 · 中东 / 欧美交互式双市场适配切换器（零废话，点击实时切换海报与规范） ===== */
        {
          type: 'market-switcher',
          title: { zh: '中东 / 欧美双市场适配与协作链路', en: 'MENA / Western Adaptation & Pipeline' },
          markets: [
            {
              key: 'mena',
              label: '中东 MENA / GCC',
              poster: 'assets/blade-of-blood/12-vertical-poster-crimson.png',
              tags: ['暗金猩红', '全甲合规', '熔岩符文代血浆', '去骷髅/宗教符号', 'GCC 12+/16+'],
            },
            {
              key: 'west',
              label: '欧美 NA / EU',
              poster: 'assets/blade-of-blood/13-vertical-poster-silver.png',
              tags: ['冷银暗黑', '锻铁战损', '哥特体积光', '3s 缩略图剪影', '分层双版母版'],
            },
          ],
          pipeline: [
            { step: '01 个人主导', items: ['双市场定调', '角色概念', 'Key Art 合成'] },
            { step: '02 3D 交接', items: ['标准三视图', '铠甲拆解', '4 组 PBR 材质'] },
            { step: '03 引擎发行', items: ['UE5 Lookdev', '多比例母版', '全球过审投放'] },
          ],
        },

        /* ===== 03 · 角色概念演进与 3D 生产交接（高清大图演进） ===== */
        {
          type: 'full',
          src: 'assets/blade-character/01-silhouette-exploration.jpg',
          caption: { zh: 'CONCEPT 01 · 剪影探索与造型定稿（6 套方案锁定 #04 深渊血刃骑士）', en: 'CONCEPT 01 · Silhouette Exploration (#04 Selected)' },
        },
        { type: 'stage', stage: 'blade-coloring-process' },
        {
          type: 'full',
          src: 'assets/blade-character/02-lineart-construction.jpg',
          caption: { zh: 'CONCEPT 02 · 精密线稿与全甲结构设计', en: 'CONCEPT 02 · Technical Lineart & Full-Plate Armor' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/03-value-blocking.jpg',
          caption: { zh: 'CONCEPT 03 · 黑白明暗体积与受光关系确立', en: 'CONCEPT 03 · Monochrome Value Blocking' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/04-flat-color-blocks.jpg',
          caption: { zh: 'CONCEPT 04 · 固有色块分层（锻铁黑 / 猩红 / 暗金 / 熔岩符文）', en: 'CONCEPT 04 · Flat Color Blocking & Palette' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/05-lighting-rendering.jpg',
          caption: { zh: 'CONCEPT 05 · 金属材质细化与体积光影渲染', en: 'CONCEPT 05 · Material & Lighting Render' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/06-turnaround-orthographic.jpg',
          caption: { zh: 'HANDOFF 06 · 3D 生产标准三视图（正 / 侧 / 背等高线对齐）', en: 'HANDOFF 06 · 3D Orthographic Turnaround' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/07-armor-weapon-callouts.jpg',
          caption: { zh: 'HANDOFF 07 · 武器铠甲拆解与 4 组 PBR 材质球规范', en: 'HANDOFF 07 · Weapon Callouts & PBR Material Spheres' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/08-skill-vfx-poses.jpg',
          caption: { zh: 'HANDOFF 08 · 战斗技能动态与熔岩斩击特效设定', en: 'HANDOFF 08 · Combat Poses & VFX Breakdown' },
        },
        {
          type: 'full',
          src: 'assets/blade-character/09-in-engine-3d-lookdev.jpg',
          caption: { zh: 'HANDOFF 09 · Unreal Engine 5 实时 3D 资产与 Lookdev 校准', en: 'HANDOFF 09 · Unreal Engine 5 Real-Time Lookdev' },
        },

        /* ===== 04 · 世界观场景与合成拆解（高清大图流） ===== */
        { type: 'full', src: 'assets/blade-of-blood/03-compositing-breakdown.jpg', caption: { zh: 'WORLD 01 · 主视觉多层光影合成拆解', en: 'WORLD 01 · Key Art Compositing Breakdown' } },
        { type: 'full', src: 'assets/blade-of-blood/04-blood-blade-relic.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/05-colossus-city-fall.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/06-abyssal-rift-awakening.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/07-blood-moon-citadel.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/08-dark-forest-ambush.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/09-altar-ritual-depth.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/10-creature-anatomy-sheet.jpg' },
        { type: 'full', src: 'assets/blade-of-blood/11-war-cataclysm-vfx.jpg' },
      ],
    },
    {
      id: 'ip-archive',
      index: '05',
      category: 'ip',
      hiddenInGrid: true,
      categoryLabel: { zh: 'IP 形象与延展视觉', en: 'IP & Character Design' },
      year: '2021—2026',
      palette: { bg: '#18181A', ink: '#F2EFEA', muted: '#8E8A84', accent: '#E25544' },
      displayLines: { zh: ['IP', 'ARCHIVE'], en: ['IP', 'ARCHIVE'] },
      title: {
        zh: '品牌 IP 形象与三维延展设计',
        en: 'Brand IP & Character System',
      },
      subtitle: {
        zh: '涵盖品牌吉祥物设定、三视图规范、表情包与节庆周边延展视觉（持续归档上传中）。',
        en: 'Brand mascot concepts, character turnarounds, and multi-channel campaign extensions.',
      },
      cover: '',
      placeholderTone: '#18181A',
      placeholderInk: '#F2EFEA',
      client: { zh: '品牌 IP 专项', en: 'Brand IP Archive' },
      role: { zh: '设计总监 · IP 概念与视觉统筹', en: 'Design Director · IP Visual Direction' },
      deliverables: {
        zh: ['IP 形象设定', '三维材质渲染', '表情包与周边延展'],
        en: ['Character Design', '3D Material Lookdev', 'Merch & Campaign Extensions'],
      },
      metrics: [],
      narrative: {
        overview: {
          zh: '围绕品牌人格化表达构建高辨识度 IP 形象资产，贯穿 App 情感化微交互、线下活动装置与节日周边物料。',
          en: 'Built recognizable character IP assets spanning product micro-interactions, offline installations, and seasonal merchandise.',
        },
        challenge: {
          zh: '在保持形象亲和力与记忆点的同时，确保跨媒介（2D 平面、3D 渲染、实体周边）落地的一致性。',
          en: 'Maintaining consistent character charm and silhouette clarity across 2D, 3D, and physical touchpoints.',
        },
        approach: {
          zh: '建立标准化角色比例、配色与情绪动作规范，赋能多业务线快速延展复用。',
          en: 'Defined standardized proportions, palettes, and pose libraries for scalable cross-team application.',
        },
        outcome: {
          zh: '该模块作品正在整理高清原图，即将陆续上线完整案例。',
          en: 'High-resolution IP case plates are currently being archived and uploaded.',
        },
      },
      media: [
        { type: 'placeholder', tone: '#18181A', ink: '#F2EFEA', label: { zh: '01 · IP 角色设定与三视图规范（待上传）', en: '01 · Character Turnaround (Coming Soon)' } },
        { type: 'placeholder', tone: '#EAE6DF', ink: '#1A1918', label: { zh: '02 · 三维渲染与周边延展视觉（待上传）', en: '02 · 3D & Merch Extensions (Coming Soon)' } },
      ],
    },
  ],

  /**
   * 作品四模块索引结构（参考 wansu.design/#cover-index）
   */
  workIndexGroups: [
    {
      index: '01',
      column: 'left',
      title: { zh: 'AI 工作流与设计', en: 'AI Workflow & Design' },
      subtitle: 'AI Workflow & Design System',
      items: [
        { title: { zh: '红松 Design Skill · 可执行设计系统', en: 'Hongsong Design Skill · Executable Design System' }, projectId: 'hongsong-ai-design-system' },
        { title: { zh: '红松学堂 · 兴趣直播 APP 体验设计', en: 'Hongsong Academy · Live Learning App UX' }, projectId: 'hongsong-xuetang' },
      ],
    },
    {
      index: '02',
      column: 'left',
      title: { zh: '运营设计', en: 'Campaign & Operations' },
      subtitle: 'Campaign & Operations',
      items: [
        { title: { zh: '红松粉丝节 · 年度主题活动主视觉', en: 'Hongsong Annual Festival Key Visuals' }, projectId: 'hongsong-campaigns' },
        { title: { zh: '高频活动增长与多端转化视觉矩阵', en: 'High-Frequency Growth Campaign Matrix' }, projectId: 'hongsong-campaigns' },
      ],
    },
    {
      index: '03',
      column: 'right',
      title: { zh: '品牌与商业视觉', en: 'Brand & Commercial' },
      subtitle: 'Brand & Commercial Visual',
      items: [
        { title: { zh: '红松学堂 · 银龄美好生活品牌视觉与高层演示', en: 'Hongsong Brand Visual & Keynote System' }, projectId: 'hongsong-campaigns' },
        { title: { zh: 'Blade of Blood · 暗黑奇幻 3A 商业宣发', en: 'Blade of Blood · AAA Dark Fantasy Campaign' }, projectId: 'blade-of-blood' },
      ],
    },
    {
      index: '04',
      column: 'right',
      title: { zh: 'IP', en: 'IP' },
      subtitle: 'IP & Character Design',
      items: [
        { title: { zh: '品牌 IP 形象设定与三维延展视觉', en: 'Brand IP Character & 3D Extensions' }, projectId: 'ip-archive', badge: { zh: '待上传', en: 'Soon' } },
      ],
    },
  ],

  /**
   * 从业经历
   */
  experience: [
    {
      current: false,
      period: '2020.03 — 2026.08',
      periodEn: '2020.03 — 2026.08',
      company: { zh: '北京红松在线科技有限公司', en: 'Beijing Hongsong Online Technology' },
      role: { zh: '设计总监', en: 'Design Director' },
      location: { zh: '成都 / 北京', en: 'Chengdu / Beijing' },
      summary: {
        zh: '全面负责千万级用户产品 UX 体验、品牌视觉体系、设计团队搭建管理，以及公司融资与政府级汇报演示设计。',
        en: 'Led UX for 10M+ user products, brand systems, design team building, and fundraising/government presentations.',
      },
      highlights: {
        zh: [
          '统筹公司 App 整体视觉规范与日常宣传物料管控，保障品牌与产品体验高度一致。',
          '主导设计团队搭建与资源分配，建立高效评审与交付机制，保障团队高质量运转。',
          '主导红松 Design Skill 组件系统建设，完成核心组件可执行封装，显著提升产研协作效率与还原精度。',
        ],
        en: [
          'Directed overall App visual systems and marketing collateral quality governance.',
          'Built and managed the design team, optimizing resource allocation for high-craft delivery.',
          'Architected an AI design system with executable component skills, measurably improving efficiency and accuracy across product, design, and engineering.',
        ],
      },
    },
    {
      current: false,
      period: '2018.05 — 2019.12',
      periodEn: '2018.05 — 2019.12',
      company: { zh: '百合佳缘网络集团股份有限公司', en: 'Baihe Jiayuan Network Group' },
      role: { zh: '高级视觉设计师', en: 'Senior Visual Designer' },
      location: { zh: '北京', en: 'Beijing' },
      summary: {
        zh: '核心 App UI 视觉升级与品牌部设计管理。',
        en: 'Core App UI design and brand department design management.',
      },
      highlights: {
        zh: [
          '负责百合网核心 App UI 及重点业务平面视觉设计。',
          '参与品牌部设计管理，规范多渠道品牌视觉落地。',
        ],
        en: [
          'Designed core App UI and key graphic visuals for Baihe.',
          'Supported brand design management and multi-channel visual consistency.',
        ],
      },
    },
    {
      current: false,
      period: '2017.01 — 2018.03',
      periodEn: '2017.01 — 2018.03',
      company: { zh: '北京艾普拉斯互动科技有限公司', en: 'Beijing Aplus Interactive Technology' },
      role: { zh: 'UI设计师', en: 'UI Designer' },
      location: { zh: '北京', en: 'Beijing' },
      summary: {
        zh: '移动应用主界面、网页视觉及 0–1 新项目产品设计。',
        en: 'Mobile App UI, web production, and 0-to-1 new product design.',
      },
      highlights: {
        zh: [
          '负责核心 App 主界面设计及业务网页视觉制作。',
          '参与创新项目 App 产品构思与界面落地。',
        ],
        en: [
          'Owned primary mobile App interface and web design.',
          'Contributed to 0-to-1 product ideation and UI for a new mobile App.',
        ],
      },
    },
  ],

  /**
   * 核心能力与教育经历
   */
  about: {
    statement: {
      zh: '十年互联网产品与品牌设计。兼具千万级产品体验深度、设计团队管理视野与 AI 工程化落地能力，以设计驱动组织提效与商业增长。',
      en: 'Ten years across product and brand design—combining 10M+ user UX depth, design leadership, and AI-enabled systems to drive measurable business impact.',
    },
    capabilities: [
      {
        index: '01',
        title: { zh: '产品体验与品牌体系', en: 'Product UX & Brand' },
        description: {
          zh: '主导千万级 App 体验架构、品牌视觉管控，以及公司融资与政府级汇报演示设计。',
          en: '10M+ user App UX architecture, brand governance, and investor/government presentations.',
        },
        skills: ['App UI/UX', '品牌视觉', '运营管控', '高层演示'],
      },
      {
        index: '02',
        title: { zh: '团队搭建与设计治理', en: 'Design Leadership' },
        description: {
          zh: '从 0 到 1 组建并带领设计团队，统筹资源分配与品质标准，保障高效率稳定交付。',
          en: 'Building design teams from 0 to 1 with clear resource planning and quality standards.',
        },
        skills: ['团队建设', '资源统筹', '设计评审', '跨部门协同'],
      },
      {
        index: '03',
        title: { zh: '设计系统与 AI 工程化', en: 'Design Systems & AI Engineering' },
        description: {
          zh: '主导搭建 AI 设计体系，核心组件 Skill 封装落地，打通产研协同提效闭环。',
          en: 'AI design workflows with executable component skills accelerating product and engineering.',
        },
        skills: ['AI 工作流', '组件 Skill', '设计系统', '产研提效'],
      },
    ],
    educationAndHonors: [
      {
        year: '2011 — 2015',
        title: { zh: '北京文理研修学院 · 本科', en: 'Beijing College of Arts and Sciences · B.A.' },
        org: { zh: '计算机多媒体', en: 'Computer Multimedia' },
      },
    ],
  },
};
