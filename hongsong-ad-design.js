(() => {
  const orbitAssets = [
    { id: "autumn", src: "./assets/hongsong-ad/t_autumn.png", name: "重阳雅集" },
    { id: "vocal", src: "./assets/hongsong-ad/t_vocal.png", name: "声乐好课" },
    { id: "spring", src: "./assets/hongsong-ad/t_spring.png", name: "立春踏青" },
    { id: "dragonboat", src: "./assets/hongsong-ad/t_dragonboat.png", name: "端午安康" },
    { id: "midautumn", src: "./assets/hongsong-ad/t_midautumn.png", name: "中秋团圆" },
    { id: "winter", src: "./assets/hongsong-ad/t_winter.png", name: "冬至暖冬" },
    { id: "calligraphy", src: "./assets/hongsong-ad/t_calligraphy.png", name: "书法雅集" },
    { id: "travel", src: "./assets/hongsong-ad/t_travel.png", name: "银发旅拍" },
  ];

  // =========================================================================
  // 1. HERO: Exact 5-Phase Autonomous Choreography (ZERO buttons, 3 themes cycling)
  //    Phase 1 (0..1.4s): 12 icons revolve cleanly on 3D ellipse (high clarity!)
  //    Phase 2 (1.4..2.2s): Featured icon glides to center & enlarges; all others fade out
  //    Phase 3 (2.2..3.3s): Featured icon slides right; Standard Banner wipes open
  //    Phase 4 (3.3..6.5s): Standard Banner shrinks top-left + 3 sibling formats appear (4-format suite)
  //    Phase 5 (6.5..9.4s): 3 siblings exit -> Banner wipes shut into icon -> orbit resumes -> next theme!
  // =========================================================================
  const heroSuites = [
    {
      heroIdx: 0,
      img: "./assets/hongsong-ad/t_autumn.png",
      bannerImg: "./assets/hongsong-ad/banner_autumn.png?v=4",
      desktopImg: "./assets/hongsong-ad/popup_pc_autumn.png?v=4",
      mobileImg: "./assets/hongsong-ad/popup_mb_autumn.png?v=4",
      stripImg: "./assets/hongsong-ad/strip_autumn.png?v=4",
      title: "金秋重阳雅集节",
    },
    {
      heroIdx: 8,
      img: "./assets/hongsong-ad/t_vocal.png",
      bannerImg: "./assets/hongsong-ad/banner_vocal.png?v=2",
      desktopImg: "./assets/hongsong-ad/popup_pc_vocal.png?v=3",
      mobileImg: "./assets/hongsong-ad/popup_mb_vocal.png",
      stripImg: "./assets/hongsong-ad/strip_vocal.png?v=4",
      title: "声乐暑期大促",
    },
    {
      heroIdx: 4,
      img: "./assets/hongsong-ad/t_spring.png",
      bannerImg: "./assets/hongsong-ad/banner_spring.png?v=2",
      desktopImg: "./assets/hongsong-ad/popup_pc_spring.png?v=3",
      mobileImg: "./assets/hongsong-ad/popup_mb_spring.png?v=4",
      stripImg: "./assets/hongsong-ad/strip_spring.png?v=4",
      title: "春日赏花旅拍季",
    },
  ];

  function renderAdCard(s, format) {
    const src =
      format === "banner" ? s.bannerImg :
      format === "desktop" ? s.desktopImg :
      format === "mobile" ? s.mobileImg : s.stripImg;
    return `<img src="${src}" alt="${s.title}" style="width:100%;height:100%;object-fit:cover;display:block;" />`;
  }

  const heroOrbitSet = document.getElementById("heroOrbitSet");
  const heroCampaignStage = document.getElementById("heroCampaignStage");

  // Build 12 orbit nodes with the 3 hero themes placed symmetrically 120° apart (slots 0, 8, 4)
  // so every cycle revolves forward +120° smoothly with ZERO jump or double-stop!
  const ringOrder = [0, 3, 6, 5, 2, 4, 7, 3, 1, 5, 4, 6];
  const ringNodes = ringOrder.map((assetIdx, idx) => {
    const item = orbitAssets[assetIdx];
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item.name;
    img.className = "hero-orbit-item";
    heroOrbitSet.appendChild(img);
    return { el: img, assetIdx, slot: idx };
  });

  // Pre-mount all 3 suites ONCE at startup so switching themes has ZERO innerHTML/decode hitch
  const suiteDoms = heroSuites.map((suite, idx) => {
    const wrap = document.createElement("div");
    wrap.style.cssText = "position:absolute;inset:0;pointer-events:none;display:none;";
    wrap.innerHTML = `
      <div class="hc-card hc-banner" data-role="banner" style="opacity:0;">${renderAdCard(suite, "banner")}</div>
      <div class="hc-card hc-pc-popup" data-role="desktop" style="opacity:0;">${renderAdCard(suite, "desktop")}</div>
      <div class="hc-card hc-mobile-popup" data-role="mobile" style="opacity:0;">${renderAdCard(suite, "mobile")}</div>
      <div class="hc-card hc-strip" data-role="strip" style="opacity:0;">${renderAdCard(suite, "strip")}</div>
    `;
    heroCampaignStage.appendChild(wrap);
    return {
      wrap,
      banner: wrap.querySelector('[data-role="banner"]'),
      desktop: wrap.querySelector('[data-role="desktop"]'),
      mobile: wrap.querySelector('[data-role="mobile"]'),
      strip: wrap.querySelector('[data-role="strip"]'),
    };
  });

  // Smooth math interpolation helpers (100% pure rAF — ZERO frame stutter!)
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const ease = (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  // Unified 9.2s cycle:
  //   0.0..1.7s : Continuous +120° forward orbit sweep (seamless handoff from previous cycle's exact end angle!)
  //   1.7..2.4s : Featured icon glides to center & enlarges; other 11 fade out
  //   2.4..3.3s : Banner wipes open as featured icon slides right & crossfades
  //   3.3..6.5s : 4-format spread opens & holds cleanly
  //   6.5..7.3s : 3 sibling formats retract
  //   7.3..8.1s : Banner wipes shut back into featured icon
  //   8.1..9.2s : Featured icon glides back onto exact orbit slot while other 11 fade back in -> seamless wrap to 0.0s!
  const CYCLE_MS = 9200;
  const STEP_RAD = (Math.PI * 2) / 3; // exact +120° (4 slots) per cycle
  let cycleStart = null;
  let lastSuiteMounted = -1;

  function tickHero(now) {
    if (cycleStart === null) cycleStart = now;
    const totalElapsed = Math.max(0, now - cycleStart);
    const cycleIdx = Math.floor(totalElapsed / CYCLE_MS);
    const elapsed = totalElapsed % CYCLE_MS;
    const activeSuiteIdx = cycleIdx % heroSuites.length;
    const suite = heroSuites[activeSuiteIdx];

    if (lastSuiteMounted !== activeSuiteIdx) {
      lastSuiteMounted = activeSuiteIdx;
      suiteDoms.forEach((d, idx) => {
        d.wrap.style.display = idx === activeSuiteIdx ? "block" : "none";
      });
    }

    const dom = suiteDoms[activeSuiteIdx];
    const stageW = heroOrbitSet.clientWidth || 1424;
    const stageH = heroOrbitSet.clientHeight || 820;
    // Full-container-width orbit ring on desktop, safely inset on mobile so zero icons clip
    const isMobileStage = stageW < 640;
    const rx = isMobileStage ? Math.max(110, stageW * 0.36) : Math.max(240, stageW * 0.435);
    const ry = isMobileStage ? Math.min(stageH * 0.23, 84) : Math.min(stageH * 0.25, 195);
    const featuredSlot = suite.heroIdx;

    // Monotonic continuous angle: starts at exact end angle of (cycleIdx - 1), sweeps +120° to cycleIdx's front angle
    const prevAngle = Math.PI / 2 + (cycleIdx - 1) * STEP_RAD;
    const targetFrontAngle = Math.PI / 2 + cycleIdx * STEP_RAD;
    const orbitT = elapsed < 1700 ? ease(elapsed / 1700) : 1;
    const baseAngle = lerp(prevAngle, targetFrontAngle, orbitT);

    // Normalized phase progress variables (0..1)
    const pFocus =
      elapsed < 1700 ? 0 :
      elapsed < 2400 ? ease((elapsed - 1700) / 700) :
      elapsed < 8100 ? 1 :
      1 - ease((elapsed - 8100) / 1100);

    const pWipe =
      elapsed < 2400 ? 0 :
      elapsed < 3300 ? ease((elapsed - 2400) / 900) :
      elapsed < 7300 ? 1 :
      elapsed < 8100 ? 1 - ease((elapsed - 7300) / 800) : 0;

    const pSpread =
      elapsed < 3450 ? 0 :
      elapsed < 4350 ? ease((elapsed - 3450) / 900) :
      elapsed < 6550 ? 1 :
      elapsed < 7250 ? 1 - ease((elapsed - 6550) / 700) : 0;

    // Responsive scale factor so the 940x820 4-format grid fills the stage cleanly with zero clipping
    const spreadScale = Math.min((stageW * 0.96) / 940, (stageH - 28) / 822);
    const bannerBaseW = dom.banner.offsetWidth || Math.min(1040, stageW * 0.88);
    const bannerTargetScale = (560 * spreadScale) / bannerBaseW;

    // 1. Update all 12 orbit icons smoothly via pure math
    ringNodes.forEach((n, i) => {
      const a = baseAngle + (i / ringNodes.length) * Math.PI * 2;
      const ox = Math.cos(a) * rx;
      const oy = Math.sin(a) * ry;
      const depth = (Math.sin(a) + 1) / 2;
      const oScale = 0.72 + depth * 0.36;
      const oOpacity = 0.76 + depth * 0.24;

      if (i === featuredSlot) {
        const cx = lerp(ox, 0, pFocus);
        const cy = lerp(oy, -10, pFocus);
        const cScale = lerp(oScale, 1.85, pFocus);
        const cRot = lerp(0, -3.5, pFocus);

        const bx = lerp(cx, bannerBaseW * 0.24, pWipe);
        const by = lerp(cy, 0, pWipe);
        const bScale = lerp(cScale, 1.32, pWipe);
        const bRot = lerp(cRot, 0, pWipe);
        const iconOp = pWipe > 0.55 ? 1 - clamp01((pWipe - 0.55) / 0.35) : 1;

        n.el.style.transform = `translate3d(calc(-50% + ${bx.toFixed(1)}px), calc(-50% + ${by.toFixed(1)}px), 0) rotate(${bRot.toFixed(2)}deg) scale(${bScale.toFixed(3)})`;
        n.el.style.opacity = iconOp.toFixed(3);
        n.el.style.zIndex = "100";
      } else {
        const otherOp = oOpacity * (1 - pFocus);
        const otherScale = oScale * (1 - pFocus * 0.28);
        n.el.style.transform = `translate3d(calc(-50% + ${ox.toFixed(1)}px), calc(-50% + ${oy.toFixed(1)}px), 0) scale(${otherScale.toFixed(3)})`;
        n.el.style.opacity = otherOp.toFixed(3);
        n.el.style.zIndex = String(Math.round(10 + depth * 60));
      }
    });

    // 2. Update Standard Banner (wipes open HUGE, then glides top-left of the 940px 4-format spread)
    const insetLeft = lerp(22, 0, pWipe);
    const insetRight = lerp(12, 0, pWipe);
    const insetY = lerp(8, 0, pWipe);
    const bx = lerp(0, -190 * spreadScale, pSpread);
    const by = lerp(0, -291 * spreadScale, pSpread);
    const bScale = lerp(1, bannerTargetScale, pSpread);
    dom.banner.style.opacity = clamp01(pWipe * 1.4).toFixed(3);
    dom.banner.style.clipPath = `inset(${insetY.toFixed(1)}% ${insetRight.toFixed(1)}% ${insetY.toFixed(1)}% ${insetLeft.toFixed(1)}% round 18px)`;
    dom.banner.style.transform = `translate3d(calc(-50% + ${bx.toFixed(1)}px), calc(-50% + ${by.toFixed(1)}px), 0) scale(${bScale.toFixed(3)})`;

    // 3. Update 3 Sibling Formats (PC Popup, Mobile Popup, Bottom Strip) — clean 24px-gap full-scale Swiss grid!
    const dy = lerp(80, 63, pSpread) * spreadScale;
    const dsc = lerp(0.92, 1, pSpread) * spreadScale;
    dom.desktop.style.opacity = pSpread.toFixed(3);
    dom.desktop.style.transform = `translate3d(calc(-50% - ${(190 * spreadScale).toFixed(1)}px), calc(-50% + ${dy.toFixed(1)}px), 0) scale(${dsc.toFixed(3)})`;

    const mx = lerp(318, 292, pSpread) * spreadScale;
    dom.mobile.style.opacity = pSpread.toFixed(3);
    dom.mobile.style.transform = `translate3d(calc(-50% + ${mx.toFixed(1)}px), calc(-50% - ${(68 * spreadScale).toFixed(1)}px), 0) scale(${dsc.toFixed(3)})`;

    const sy = lerp(376, 355, pSpread) * spreadScale;
    const ssc = lerp(0.94, 1, pSpread) * spreadScale;
    dom.strip.style.opacity = pSpread.toFixed(3);
    dom.strip.style.transform = `translate3d(-50%, calc(-50% + ${sy.toFixed(1)}px), 0) scale(${ssc.toFixed(3)})`;

    requestAnimationFrame(tickHero);
  }
  requestAnimationFrame(tickHero);

  // =========================================================================
  // 1.5 Intro "更多+" Toggle (1:1 Aligned with Design Skill soia-case.js)
  // =========================================================================
  const moreBtn = document.querySelector("[data-udl-more]");
  if (moreBtn) {
    let expanded = false;
    moreBtn.addEventListener("click", () => {
      expanded = !expanded;
      document.querySelectorAll("[data-udl-extra]").forEach((el) => {
        el.style.display = expanded ? "block" : "none";
      });
      document.querySelectorAll("[data-udl-extra-meta]").forEach((el) => {
        el.style.display = expanded ? "flex" : "none";
      });
      moreBtn.textContent = expanded ? "收起-" : "更多+";
    });
  }

  // =========================================================================
  // 2. Sticky Nav Scroll-Spy
  // =========================================================================
  const navLinks = Array.from(document.querySelectorAll(".sticky-nav-link"));
  const sections = navLinks.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px" }
  );
  sections.forEach((sec) => observer.observe(sec));

  // =========================================================================
  // 3. Section 02B — Continuous Auto-Sliding Multi-Size Strip (~50px/s, ZERO black border!)
  // =========================================================================
  const formatViewport = document.getElementById("formatViewport");
  const formatTrack = document.getElementById("formatTrack");
  const specBtns = document.querySelectorAll("[data-target-spec]");

  function buildFormatSet(s) {
    return `
      <div class="fmt-card fmt-banner" data-spec="banner">${renderAdCard(s, "banner", true)}</div>
      <div class="fmt-card fmt-desktop" data-spec="desktop">${renderAdCard(s, "desktop", false)}</div>
      <div class="fmt-card fmt-mobile" data-spec="mobile">${renderAdCard(s, "mobile", false)}</div>
      <div class="fmt-card fmt-strip" data-spec="strip">${renderAdCard(s, "strip", true)}</div>
    `;
  }

  // Render 3 suites × 2 (seamless infinite loop)
  const oneHalfHtml = heroSuites.map(buildFormatSet).join("");
  formatTrack.innerHTML = oneHalfHtml + oneHalfHtml;

  let formatAutoPaused = false;
  let pauseResumeTimer = null;
  let lastFmtTs = performance.now();

  function tickFormatMarquee(now) {
    const dt = Math.min(50, now - lastFmtTs);
    lastFmtTs = now;
    if (!formatAutoPaused) {
      formatViewport.scrollLeft += (dt * 50) / 1000; // exact 50 px/s on both 60Hz and 120Hz displays!
      const halfW = formatTrack.scrollWidth / 2;
      if (halfW > 0 && formatViewport.scrollLeft >= halfW) {
        formatViewport.scrollLeft -= halfW;
      }
    }
    requestAnimationFrame(tickFormatMarquee);
  }
  requestAnimationFrame(tickFormatMarquee);

  formatViewport.addEventListener("mouseenter", () => { formatAutoPaused = true; });
  formatViewport.addEventListener("mouseleave", () => { formatAutoPaused = false; });

  specBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.targetSpec;
      specBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      formatAutoPaused = true;
      if (pauseResumeTimer) clearTimeout(pauseResumeTimer);

      const firstMatch = formatTrack.querySelector(`.fmt-card[data-spec="${target}"]`);
      if (firstMatch) {
        const left = firstMatch.offsetLeft - (formatViewport.clientWidth - firstMatch.clientWidth) / 2;
        formatViewport.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
      pauseResumeTimer = setTimeout(() => { formatAutoPaused = false; }, 4500);
    });
  });

  // =========================================================================
  // 4. Section 02C — Layer Anatomy Inspector (Royal-Blue-to-Sky + Monochrome Spotlight)
  // =========================================================================
  const layerRules = {
    cta: {
      title: "转化按钮",
      keep: "全圆角白色胶囊底板、高对比蓝字、最小点击热区 ≥ 36px（适老化标准）",
      replace: "按活动目标切换 4 字行动词（了解详情 / 立即参与 / 免费试听 / 去看看）",
    },
    title: {
      title: "主标题",
      keep: "粗体无衬线、纯白高对比度、左对齐安全区 ≥ 24px、严格单行不折行",
      replace: "由业务输入 6–8 字活动主标题，超出自动触发精简提示",
    },
    subtitle: {
      title: "补充说明",
      keep: "与主标题的阅读顺序和间距，保持高对比色块底衬",
      replace: "活动时间、适用对象、课程品类补充信息",
    },
    brand: {
      title: "品牌标识",
      keep: "固定在主标题正上方，保持红松徽章与业务名称统一间距",
      replace: "随频道自动切换「红松声乐课」或「红松节气好课」",
    },
    visual: {
      title: "主体视觉",
      keep: "右侧 44% 黄金视觉区、透明底 C4D 软陶棚拍光源方向与柔和投影",
      replace: "按二十四节气或课程垂类由 Nano Banana 3 自动生成或调用透明底资产",
    },
    bg: {
      title: "背景氛围",
      keep: "柔和双色对角渐变，无杂乱底纹，确保中老年清晰识别文字",
      replace: "按节气/品类自动切换清爽天青蓝、暖杏橘金或松青薄荷色板",
    },
  };

  const layerClips = {
    brand: "inset(19% 77% 71% 6% round 6px)",
    title: "inset(30% 48% 50% 6% round 8px)",
    subtitle: "inset(50% 61% 37% 6% round 999px)",
    cta: "inset(67% 75% 18% 6% round 999px)",
    visual: "inset(8% 5% 4% 53% round 12px)",
    bg: "inset(0% 0% 0% 0%)",
  };

  const anatomyStage = document.getElementById("anatomyStage");
  const anatomyColorImg = document.getElementById("anatomyColorImg");
  const layerBtns = document.querySelectorAll("[data-select-layer]");
  layerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.selectLayer;
      const r = layerRules[key];
      layerBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      anatomyStage.setAttribute("data-focus", key);
      if (anatomyColorImg) {
        anatomyColorImg.style.clipPath = layerClips[key] || "inset(0%)";
      }
      document.getElementById("ruleTitle").textContent = r.title;
      document.getElementById("ruleKeep").textContent = r.keep;
      document.getElementById("ruleReplace").textContent = r.replace;
    });
  });

  // =========================================================================
  // 5. Section 03 — Calibration Cards Click Toggle
  // =========================================================================
  document.querySelectorAll("[data-calib-card]").forEach((card) => {
    card.addEventListener("click", () => card.classList.toggle("active"));
  });

  // =========================================================================
  // 6. Section 04 — Infinite Slow Marquee Asset Library
  // =========================================================================
  const marqueeTrack = document.getElementById("assetMarqueeTrack");
  const marqueeList = [...orbitAssets, ...orbitAssets];
  marqueeTrack.innerHTML = marqueeList
    .map(
      (item) => `
      <div class="asset-card">
        <div class="asset-card-well"><img src="${item.src}" alt="${item.name}" /></div>
        <div class="asset-card-name">${item.name}</div>
      </div>`
    )
    .join("");

  // =========================================================================
  // 7. Section 05 — Interactive Hongsong Design Agent Workbench
  // =========================================================================
  const agentThemes = {
    autumn: { name: "重阳雅集", banner: "./assets/hongsong-ad/banner_autumn.png?v=4", popup: "./assets/hongsong-ad/popup_pc_autumn.png?v=4", poster: "./assets/hongsong-ad/popup_mb_autumn.png?v=4", strip: "./assets/hongsong-ad/strip_autumn.png?v=4", title: "金秋重阳雅集节", sub: "最高可领 3 节名师体验课" },
    vocal: { name: "声乐好课", banner: "./assets/hongsong-ad/banner_vocal.png?v=2", popup: "./assets/hongsong-ad/popup_pc_vocal.png?v=3", poster: "./assets/hongsong-ad/popup_mb_vocal.png", strip: "./assets/hongsong-ad/strip_vocal.png?v=4", title: "声乐暑期大促", sub: "每周五免费领名师声乐试听课" },
    spring: { name: "立春踏青", banner: "./assets/hongsong-ad/banner_spring.png?v=2", popup: "./assets/hongsong-ad/popup_pc_spring.png?v=3", poster: "./assets/hongsong-ad/popup_mb_spring.png?v=4", strip: "./assets/hongsong-ad/strip_spring.png?v=4", title: "春日赏花旅拍季", sub: "同龄结伴慢慢游 · 摄影名师跟拍" },
    dragonboat: { name: "端午安康", banner: "./assets/hongsong-ad/banner_spring.png?v=2", popup: "./assets/hongsong-ad/popup_pc_spring.png?v=3", poster: "./assets/hongsong-ad/popup_mb_spring.png?v=4", strip: "./assets/hongsong-ad/strip_spring.png?v=4", title: "端午安康节气礼", sub: "手作香囊 · 养生茶艺节日专题课" },
    midautumn: { name: "中秋团圆", banner: "./assets/hongsong-ad/banner_autumn.png?v=4", popup: "./assets/hongsong-ad/popup_pc_autumn.png?v=4", poster: "./assets/hongsong-ad/popup_mb_autumn.png?v=4", strip: "./assets/hongsong-ad/strip_autumn.png?v=4", title: "中秋团圆雅集夜", sub: "线上赏月 K 歌房 · 名师声乐课" },
    winter: { name: "冬至暖冬", banner: "./assets/hongsong-ad/banner_autumn.png?v=4", popup: "./assets/hongsong-ad/popup_pc_autumn.png?v=4", poster: "./assets/hongsong-ad/popup_mb_autumn.png?v=4", strip: "./assets/hongsong-ad/strip_autumn.png?v=4", title: "冬至暖冬养生课", sub: "居家八段锦 · 冬季养生食疗课" },
  };

  let currentTheme = "autumn";
  let currentSize = "banner";
  const agentTitleInput = document.getElementById("agentTitleInput");
  const agentSubInput = document.getElementById("agentSubInput");
  const agentCtaInput = document.getElementById("agentCtaInput");
  const agentLivePreview = document.getElementById("agentLivePreview");
  const agentComplianceNote = document.getElementById("agentComplianceNote");

  function renderAgentPreview() {
    const t = agentThemes[currentTheme];
    const title = agentTitleInput.value.trim() || t.title;
    agentComplianceNote.textContent = title.length > 10
      ? "⚠ 主标题超过 10 字，建议精简以保证中老年小屏单行可读性"
      : `✓ 已调用 2K 商业级成品图（${t.name}） · 通过适老化字号与安全区校验`;

    if (currentSize === "banner") {
      agentLivePreview.innerHTML = `<div style="width:min(620px,100%);aspect-ratio:21/9;border-radius:14px;overflow:hidden;box-shadow:0 16px 36px rgba(20,36,72,0.16);"><img class="img-full-banner" src="${t.banner}" alt="${t.name} Banner" /></div>`;
    } else if (currentSize === "popup") {
      agentLivePreview.innerHTML = `<div style="width:min(440px,100%);aspect-ratio:4/3;border-radius:16px;overflow:hidden;box-shadow:0 16px 36px rgba(20,36,72,0.16);"><img class="img-bleed-pc" src="${t.popup}" alt="${t.name} 电脑端弹窗" /></div>`;
    } else if (currentSize === "poster") {
      agentLivePreview.innerHTML = `<div style="width:255px;aspect-ratio:3/4;border-radius:16px;overflow:hidden;box-shadow:0 16px 36px rgba(20,36,72,0.16);"><img class="img-bleed-mb" src="${t.poster}" alt="${t.name} 移动端弹窗" /></div>`;
    } else {
      agentLivePreview.innerHTML = `<div style="width:min(680px,100%);aspect-ratio:8/1;border-radius:12px;overflow:hidden;box-shadow:0 14px 30px rgba(20,36,72,0.15);"><img class="img-full-banner" src="${t.strip}" alt="${t.name} 电脑端通栏" /></div>`;
    }
  }

  document.querySelectorAll("#agentThemePills .agent-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#agentThemePills .agent-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentTheme = btn.dataset.theme;
      agentTitleInput.value = agentThemes[currentTheme].title;
      agentSubInput.value = agentThemes[currentTheme].sub;
      renderAgentPreview();
    });
  });

  document.querySelectorAll("#agentSizePills .agent-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#agentSizePills .agent-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentSize = btn.dataset.size;
      renderAgentPreview();
    });
  });

  [agentTitleInput, agentSubInput, agentCtaInput].forEach((el) => el.addEventListener("input", renderAgentPreview));
  document.getElementById("btnAgentFullscreen").addEventListener("click", (e) => {
    const fs = document.getElementById("agentEmbedCard").classList.toggle("is-fullscreen");
    e.target.textContent = fs ? "退出全屏" : "全屏体验";
  });
  renderAgentPreview();

  // =========================================================================
  // 8. Extension — REAL 2K Designed Mobile H5 Long-Page Poster + Two-Layer clip-path Spotlight
  // =========================================================================
  const h5Pages = {
    solar: {
      poster: "./assets/hongsong-ad/lp_solar.png",
      clips: [
        "inset(0% 0% 73% 0%)",
        "inset(27% 0% 56% 0%)",
        "inset(44% 0% 25% 0%)",
        "inset(75% 0% 11% 0%)",
        "inset(89% 0% 0% 0%)",
      ],
      bgPositions: ["0% 0%", "0% 34%", "0% 60%", "0% 82%", "0% 100%"],
      notes: [
        "首屏头图：居中透明底 C4D 重阳凉亭 + 柔和杏橘渐变，3 秒建立节气仪式感。",
        "阶梯福利卡：三联大字号优惠券（50元节气券 / 3节体验课 / 松果双倍礼），中老年一眼看懂。",
        "精选课程区：2×2 C4D 品类图标卡（声乐、楷书、茶艺、国画），突出零基础与名师亲授。",
        "参与流程条：3 步线性引导（点击报名 → 领资料 → 准时开课），消除线上操作顾虑。",
        "吸底转化按钮：高对比全圆角胶囊按钮，高度 ≥ 48px，任意滚动深度随时转化。",
      ],
    },
    course: {
      poster: "./assets/hongsong-ad/lp_course.png",
      clips: [
        "inset(0% 0% 71% 0%)",
        "inset(29% 0% 62% 0%)",
        "inset(38% 0% 34% 0%)",
        "inset(66% 0% 12% 0%)",
        "inset(88% 0% 0% 0%)",
      ],
      bgPositions: ["0% 0%", "0% 32%", "0% 52%", "0% 78%", "0% 100%"],
      notes: [
        "课程主视觉：复古金麦 C4D + 皇室天青渐变，传达专业、明快的教学氛围。",
        "核心服务承诺：0元试听 / 1对1纠音 / 伴奏曲谱包，降低首次尝试线上直播课的门槛。",
        "5天蜕变课表：按天数拆解学习路径，让中老年学员清楚每天能学到什么。",
        "同龄学员口碑：62岁张阿姨真实五星反馈，提升报名信任度。",
        "吸底报名入口：高对比蓝色胶囊按钮「0元锁定名额」，点击直达微信助教。",
      ],
    },
    travel: {
      poster: "./assets/hongsong-ad/lp_travel.png",
      clips: [
        "inset(0% 0% 72% 0%)",
        "inset(28% 0% 61% 0%)",
        "inset(39% 0% 31% 0%)",
        "inset(69% 0% 12% 0%)",
        "inset(88% 0% 0% 0%)",
      ],
      bgPositions: ["0% 0%", "0% 32%", "0% 55%", "0% 80%", "0% 100%"],
      notes: [
        "游学头图：复古相机 + 桃花 C4D 配松青薄荷渐变，轻快有生命力。",
        "安心承诺条：直击中老年出游痛点（纯玩无购物、双领队陪同、专业跟拍）。",
        "行程亮点卡：双列卡片清晰呈现古镇赏花采风与手机摄影交流环节。",
        "安全保障区：领队资质、适老餐饮与保险保障透明呈现。",
        "吸底预约入口：清晰大字号按钮「预约春季游学」，支持线上预约与电话顾问回访。",
      ],
    },
  };

  const sliceTitles = ["01 活动头图", "02 福利权益卡", "03 核心课程 / 亮点区", "04 流程与信任背书", "05 吸底行动入口"];
  let activeMatTab = "solar";
  let activeAccIdx = 0;

  function renderMaterials() {
    const p = h5Pages[activeMatTab];
    const phone = document.getElementById("h5PhoneFrame");
    phone.innerHTML = `
      <img class="h5-poster-base" src="${p.poster}" alt="红松活动专题长页" />
      <img class="h5-poster-color" src="${p.poster}" alt="当前聚焦区块" style="clip-path:${p.clips[activeAccIdx]};" />
    `;

    const acc = document.getElementById("materialAccordion");
    acc.innerHTML = sliceTitles
      .map(
        (title, i) => `
      <div class="acc-item ${i === activeAccIdx ? "open" : ""}">
        <button type="button" class="acc-trigger" data-acc-idx="${i}"><span>${title}</span><span>${i === activeAccIdx ? "▴" : "▾"}</span></button>
        <div class="acc-body">
          <div class="acc-slice-crop" style="background-image:url('${p.poster}');background-position:${p.bgPositions[i]};"></div>
          <div>${p.notes[i]}</div>
        </div>
      </div>`
      )
      .join("");
    acc.querySelectorAll("[data-acc-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeAccIdx = Number(btn.dataset.accIdx);
        renderMaterials();
      });
    });
  }

  document.querySelectorAll("[data-mat-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-mat-tab]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      activeMatTab = btn.dataset.matTab;
      activeAccIdx = 0;
      renderMaterials();
    });
  });
  renderMaterials();

  // =========================================================================
  // 9. Planned Section & 10. Dark Demo
  // =========================================================================
  const plannedMap = {
    hero: { name: "节气头图", variants: [{ title: "居中聚焦型 · 单一节气", desc: "适合重阳/中秋等强仪式感节点，透明底 C4D 主视觉居中放大。" }, { title: "左右分栏型 · 课程促销", desc: "适合声乐/书法等需强调利益点与倒计时的营销页。" }], tags: ["用途：首屏定调", "场景：24 节气 / 大促", "形式：透明底 C4D + 大字标题"], fields: ["节气主视觉 ID", "主标题 (≤8字)", "活动时间角标"], rule: "固定结构：顶部安全边距 + 主副标题 + 1 组透明底 C4D 主视觉；Agent 根据节气自动匹配柔和色板。" },
    course: { name: "课程介绍", variants: [{ title: "单品深挖型 · 体验课", desc: "大字号提炼 3 个核心收获，配 1 张名师示范图。" }, { title: "多品合集型 · 节气专题", desc: "双列展示声乐、书法、茶艺、旅拍 4 大热门品类。" }], tags: ["用途：激发兴趣", "场景：拉新 / 专题页", "形式：图文卡片"], fields: ["课程名称", "C4D 品类图标", "适合人群标签"], rule: "固定结构：图标 + 粗体课名 + 一句话收获；严禁超过 2 行小字说明。" },
    benefit: { name: "阶梯权益", variants: [{ title: "礼券卡包型 · 松果福利", desc: "突出金额与免费试听节数，高识别卡片。" }, { title: "对比清单型 · 会员权益", desc: "清晰列出免费版与红松会员专属特权差异。" }], tags: ["用途：促进转化", "场景：节气福利 / 会员", "形式：权益卡片"], fields: ["核心利益数字", "截止时间", "领取状态"], rule: "固定结构：左侧数字放大突出，右侧简述使用门槛，确保中老年一眼看懂。" },
    teacher: { name: "名师背书", variants: [{ title: "单师特写型 · 公开课", desc: "突出讲师资质、教龄与亲和力肖像。" }, { title: "师资矩阵型 · 综合专题", desc: "横向滑动展示各学科明星讲师。" }], tags: ["用途：建立信任", "场景：新课首发", "形式：人物背书卡"], fields: ["讲师姓名", "核心头衔", "教学风格关键词"], rule: "固定结构：肖像圆角裁剪 + 最多 2 条核心资历。" },
    review: { name: "学员口碑", variants: [{ title: "同龄故事型 · 作品展示", desc: "展示退休学员书法/声乐前后变化。" }, { title: "精选语录型 · 好评墙", desc: "3 条大字号真实感言配年龄与城市标签。" }], tags: ["用途：消除顾虑", "场景：转化临门一脚", "形式：口碑卡片"], fields: ["学员称呼与年龄", "学习周期", "真实感言"], rule: "固定结构：引用引号 + 大号正文 + 学员头像标签。" },
    cta: { name: "行动入口", variants: [{ title: "吸底胶囊型 · 随时报名", desc: "固定底部高对比胶囊按钮。" }, { title: "双入口型 · 电话 + 微信", desc: "兼顾电话咨询与微信一键报名的中老年用户。" }], tags: ["用途：收口转化", "场景：全页面通用", "形式：高对比按钮"], fields: ["主按钮文案", "辅助提示文案"], rule: "固定结构：按钮高度 ≥ 48px，全圆角，文字字号 ≥ 16px Bold。" },
  };

  let activeComp = "hero";
  let activeVariant = 0;

  function renderPlanned() {
    const item = plannedMap[activeComp];
    const vWrap = document.getElementById("plannedVariants");
    document.getElementById("drawerRuleTitle").textContent = `${item.name} · 组件规则`;
    document.getElementById("drawerRuleBody").textContent = item.rule;

    vWrap.innerHTML = item.variants.map((v, i) => `<button type="button" class="variant-card" data-var-idx="${i}" aria-pressed="${i === activeVariant}"><div style="font-size:13px;font-weight:600;color:var(--ui-text);">${v.title}</div><div style="font-size:11.5px;color:var(--ui-muted);margin-top:4px;">${v.desc}</div></button>`).join("");
    document.getElementById("plannedTags").innerHTML = `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">${item.tags.map((t) => `<span class="pill-badge">${t}</span>`).join("")}</div><div style="font-size:11.5px;color:var(--ui-muted);margin-bottom:6px;">调用后自动填入字段 →</div><div style="display:flex;flex-direction:column;gap:6px;">${item.fields.map((f) => `<div style="background:var(--ui-bg);padding:8px 10px;border-radius:8px;font-size:12px;font-weight:500;">${f}</div>`).join("")}</div>`;
    document.getElementById("plannedAssembly").innerHTML = `<div style="background:var(--ui-bg);border-radius:10px;padding:12px;display:flex;flex-direction:column;gap:8px;"><div style="padding:10px;border-radius:8px;background:${activeComp === "hero" ? "var(--ui-selected)" : "#fff"};border:1px solid ${activeComp === "hero" ? "var(--ui-active-border)" : "var(--ui-border)"};font-size:11.5px;font-weight:600;">01 节气头图</div><div style="padding:10px;border-radius:8px;background:${activeComp === "course" || activeComp === "benefit" ? "var(--ui-selected)" : "#fff"};border:1px solid ${activeComp === "course" || activeComp === "benefit" ? "var(--ui-active-border)" : "var(--ui-border)"};font-size:11.5px;font-weight:600;">02–03 ${item.variants[activeVariant].title}</div><div style="padding:10px;border-radius:8px;background:${activeComp === "teacher" || activeComp === "review" ? "var(--ui-selected)" : "#fff"};border:1px solid ${activeComp === "teacher" || activeComp === "review" ? "var(--ui-active-border)" : "var(--ui-border)"};font-size:11.5px;font-weight:600;">04–05 信任与口碑区</div><div style="padding:10px;border-radius:8px;background:${activeComp === "cta" ? "var(--ui-selected)" : "#fff"};border:1px solid ${activeComp === "cta" ? "var(--ui-active-border)" : "var(--ui-border)"};font-size:11.5px;font-weight:600;">06 行动入口</div></div>`;

    vWrap.querySelectorAll("[data-var-idx]").forEach((btn) => {
      btn.addEventListener("click", () => { activeVariant = Number(btn.dataset.varIdx); renderPlanned(); });
    });
  }

  document.querySelectorAll("#plannedTabs [data-comp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#plannedTabs [data-comp]").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      activeComp = btn.dataset.comp;
      activeVariant = 0;
      renderPlanned();
    });
  });
  document.querySelectorAll("[data-drawer-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => document.getElementById(btn.dataset.drawerToggle).classList.toggle("open"));
  });
  renderPlanned();

  const demoSteps = [
    { label: "01 / 05 · 小红松对话确认需求", prompt: "帮我做一套「重阳雅集」节气活动物料，推广声乐和书法免费体验课", bubbles: [{ role: "user", text: "下周重阳节，需要一套红松「重阳雅集」节气广告，覆盖 App Banner、弹窗和专题页。" }, { role: "agent", text: "收到！已识别为【节气大促 + 兴趣名师课】场景，自动匹配柔和杏橘金与天青蓝双色板，开始生成透明底 C4D..." }], preview: `<div style="text-align:center;color:#9ba1b0;font-size:13px;"><div style="font-size:28px;margin-bottom:8px;">✦</div>正在解析红松节气标签与适老化版式参数...</div>` },
    { label: "02 / 05 · 自动生成透明底 C4D 节气主视觉", prompt: "调用 Nano Banana 3 生成透明底重阳凉亭 + 茶壶 + 折扇 + 金色松果徽章", bubbles: [{ role: "agent", text: "已按 04 号校准规范生成透明底 C4D 软陶主视觉：无底板、光影柔和、边缘清晰。" }], preview: `<img class="c4d-cutout" src="./assets/hongsong-ad/t_autumn.png" alt="透明底 C4D" style="max-height:250px;" />` },
    { label: "03 / 05 · 自动适配 4 套广告资源位", prompt: "一键延展至 1029×270 / 1240×800 / 840×1110 / 2636×192", bubbles: [{ role: "agent", text: "已将透明底 C4D 主视觉自动排入 4 个高频广告位，并完成适老化大字号与安全边距校验。" }], preview: `<div style="width:100%;display:flex;flex-direction:column;gap:10px;"><img src="./assets/hongsong-ad/banner_autumn.png?v=4" alt="重阳 Banner" style="width:100%;border-radius:10px;" /><div style="display:grid;grid-template-columns:1.25fr 0.75fr;gap:10px;align-items:center;"><img src="./assets/hongsong-ad/popup_pc_autumn.png?v=4" alt="重阳 PC 弹窗" style="width:100%;border-radius:10px;" /><img src="./assets/hongsong-ad/popup_mb_autumn.png?v=4" alt="重阳手机弹窗" style="width:100%;border-radius:10px;" /></div></div>` },
    { label: "04 / 05 · 组装活动专题一页纸", prompt: "按标签调用「节气头图 + 福利券 + 精选课程 + 吸底报名」组件", bubbles: [{ role: "agent", text: "已按「节气大促专题页」规则自动组装 5 个核心模块，支持运营直接微调课程列表。" }], preview: `<img src="./assets/hongsong-ad/lp_solar.png" alt="自动组装专题长页" style="height:310px;border-radius:14px;box-shadow:0 12px 28px rgba(0,0,0,0.35);" />` },
    { label: "05 / 05 · 导出高清素材交付上线", prompt: "全部校验通过 · 已打包 4 套资源位 + 专题页交付包", bubbles: [{ role: "agent", text: "全部物料已生成并打包完成！包含 4 尺寸高清 PNG 资源位、透明底 C4D 资产与专题页结构，可直接投放上线。" }], preview: `<div style="text-align:center;"><img class="c4d-cutout" src="./assets/hongsong-ad/t_autumn.png" alt="交付总览" style="width:170px;height:170px;margin:0 auto 12px;" /><span class="pill-badge">✓ 全套物料已就绪 · 提效 70%+</span></div>` },
  ];

  let demoIdx = 0;
  let demoTimer = null;
  function renderDemoStep(idx) {
    demoIdx = idx;
    const s = demoSteps[idx];
    document.getElementById("demoStepCounter").textContent = s.label;
    document.getElementById("demoPromptLine").textContent = s.prompt;
    document.getElementById("demoChatBubbles").innerHTML = s.bubbles.map((b) => `<div class="chat-bubble ${b.role}">${b.text}</div>`).join("");
    document.getElementById("demoPreviewCol").innerHTML = s.preview;
    document.querySelectorAll("[data-demo-step]").forEach((btn) => btn.setAttribute("aria-pressed", String(Number(btn.dataset.demoStep) === idx)));
  }
  function startDemoAuto() {
    if (demoTimer) clearInterval(demoTimer);
    demoTimer = setInterval(() => renderDemoStep((demoIdx + 1) % demoSteps.length), 4500);
  }
  document.querySelectorAll("[data-demo-step]").forEach((btn) => {
    btn.addEventListener("click", () => { renderDemoStep(Number(btn.dataset.demoStep)); startDemoAuto(); });
  });
  document.getElementById("btnDemoReplay").addEventListener("click", () => { renderDemoStep(0); startDemoAuto(); });
  renderDemoStep(0);
  startDemoAuto();

  /* ==========================================================================
     Scroll-Triggered Upward Reveal Micro-Motion (1:1 wansu.design spec)
     - Media / cards: translateY(36px) -> 0, opacity 0 -> 1
     - Headings / text blocks: translateY(24px) -> 0, opacity 0 -> 1
     - Duration: 760ms, Easing: cubic-bezier(0.16, 1, 0.3, 1), Fill: backwards
     - Per-parent sibling stagger: 85ms step, capped at 255ms
     ========================================================================== */
  (function initContentRevealMotion() {
    const mainEl = document.querySelector("main");
    if (!mainEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver !== "function" || typeof Element.prototype.animate !== "function") return;

    const CFG = {
      mediaDistance: 36,
      textDistance: 24,
      duration: 760,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      stagger: 85,
      maxDelay: 255,
    };

    const EXCLUDE_SELECTOR = ".hero-stage, .hero-stage-wrap, .hero-orbit-set, .hero-campaign-stage, nav, button:not(.spec-anchor-btn):not(.layer-card-btn)";
    const MEDIA_SELECTOR = [
      ".stage-card",
      ".dark-demo-stage",
      ".agent-window",
      ".calib-trial-card",
      ".calib-final-card",
      ".spec-visual-card",
      ".spec-anchor-btn",
      ".workflow-card",
      ".agent-apply-card",
      ".pipeline-card",
      ".layer-card-btn",
      ".anatomy-stage",
      ".ext-anatomy-card",
      ".drawer-card",
      "figure",
    ].join(", ");

    const TEXT_SELECTOR = [
      ".section-header",
      ".sub-header",
      ".udl-editorial-block",
    ].join(", ");

    const tracked = new Map(); // el -> { isMedia }
    const candidates = [
      ...Array.from(mainEl.querySelectorAll(TEXT_SELECTOR)).map((el) => ({ el, isMedia: false })),
      ...Array.from(mainEl.querySelectorAll(MEDIA_SELECTOR)).map((el) => ({ el, isMedia: true })),
    ];

    // Deduplicate & skip elements nested inside an already-tracked ancestor or excluded hero
    candidates.forEach(({ el, isMedia }) => {
      if (tracked.has(el)) return;
      if (el.closest(EXCLUDE_SELECTOR)) return;
      let parent = el.parentElement;
      while (parent && parent !== mainEl) {
        if (tracked.has(parent)) return;
        parent = parent.parentElement;
      }
      tracked.set(el, { isMedia });
    });

    const vh = window.innerHeight || 800;
    const pendingMedia = [];
    const pendingText = [];

    tracked.forEach(({ isMedia }, el) => {
      const rect = el.getBoundingClientRect();
      // Keep elements already in or above the initial viewport immediately visible
      if (rect.top < vh * 0.96) {
        el.setAttribute("data-content-reveal", "visible");
        return;
      }
      el.setAttribute("data-content-reveal", "waiting");
      if (isMedia) pendingMedia.push(el);
      else pendingText.push(el);
    });

    let batchQueue = [];
    let rafScheduled = false;

    const flushBatch = () => {
      rafScheduled = false;
      const items = batchQueue;
      batchQueue = [];
      if (!items.length) return;

      const parentCounts = new Map();
      let textIdx = 0;

      items.forEach(({ el, isMedia }) => {
        if (el.getAttribute("data-content-reveal") !== "waiting") return;
        let delay = 0;
        if (isMedia && el.parentElement) {
          const count = parentCounts.get(el.parentElement) || 0;
          parentCounts.set(el.parentElement, count + 1);
          delay = Math.min(count * CFG.stagger, CFG.maxDelay);
        } else {
          delay = Math.min(textIdx * CFG.stagger, CFG.maxDelay);
          textIdx += 1;
        }

        const dist = isMedia ? CFG.mediaDistance : CFG.textDistance;
        el.setAttribute("data-content-reveal", "entering");

        const anim = el.animate(
          [
            { opacity: 0, transform: `translate3d(0, ${dist}px, 0)` },
            { opacity: 1, transform: "translate3d(0, 0, 0)" },
          ],
          {
            duration: CFG.duration,
            delay,
            easing: CFG.easing,
            fill: "backwards",
          }
        );

        anim.onfinish = () => {
          el.setAttribute("data-content-reveal", "visible");
        };
        anim.oncancel = () => {
          el.setAttribute("data-content-reveal", "visible");
        };
      });
    };

    const enqueue = (el, isMedia) => {
      batchQueue.push({ el, isMedia });
      if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(flushBatch);
      }
    };

    const createObserver = (isMedia, rootMargin) =>
      new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) return;
            obs.unobserve(entry.target);
            if (entry.boundingClientRect.bottom <= 0) {
              // Already scrolled past — snap visible cleanly
              entry.target.setAttribute("data-content-reveal", "visible");
            } else {
              enqueue(entry.target, isMedia);
            }
          });
        },
        { threshold: 0, rootMargin }
      );

    if (pendingMedia.length) {
      const mediaObs = createObserver(true, "0px 0px -64px 0px");
      pendingMedia.forEach((el) => mediaObs.observe(el));
    }
    if (pendingText.length) {
      const textObs = createObserver(false, "0px 0px -5% 0px");
      pendingText.forEach((el) => textObs.observe(el));
    }
  })();

  const caseScrollTopBtn = document.getElementById("caseScrollTopBtn");
  if (caseScrollTopBtn) {
    caseScrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
