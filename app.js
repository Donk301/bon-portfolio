import { PORTFOLIO_DATA } from './data/portfolio.js?v=136';
import { renderHongsongSoiaCase, bindHongsongSoiaInteractions } from './soia-case.js?v=121';
import { renderDengwoShowcaseHtml, bindDengwoShowcaseInteractions } from './dengwo-showcase.js?v=23';

const UI = {
  zh: {
    'nav.works': '作品',
    'nav.experience': '经历',
    'nav.about': '关于',
    'nav.contact': '联系',
    'hero.viewWorks': '精选作品 ↓',
    'hero.viewResume': '履历',
    'hero.printCv': '导出简历',
    'works.statement': '作品',
    'modal.backToWorks': '← 返回作品',
    'modal.closeText': '关闭',
    'modal.more': '更多 +',
    'modal.less': '收起 −',
    'modal.related': '更多作品',
    'modal.top': '返回顶部 ↑',
    'exp.title': '经历',
    'about.title': '关于',
    'about.bookHint': '悬停翻开速写本',
    'about.honorsLabel': 'EDUCATION / 教育经历',
    'badge.hello': 'Hello! I’m...',
    'badge.role': '设计师 · 10年经验',
    'contact.headline': '联系',
    'contact.sub': '设计师 · 产品、品牌与 AI 设计体系',
    'contact.addWechat': '添加微信',
    'contact.scanWechat': 'WeChat：CH_151008',
    'modal.close': 'ESC',
    'modal.client': '项目背景 / 客户',
    'modal.role': '担任角色',
    'modal.duration': '项目周期',
    'modal.deliverables': '核心交付物',
    'modal.overview': '01 / OVERVIEW',
    'modal.challenge': '02 / CHALLENGE',
    'modal.approach': '03 / APPROACH',
    'modal.outcome': '04 / OUTCOME',
    'modal.prev': '← 上一个作品',
    'modal.next': '下一个作品 →',
  },
  en: {
    'nav.works': 'Works',
    'nav.experience': 'Experience',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'hero.viewWorks': 'Works ↓',
    'hero.viewResume': 'Experience',
    'hero.printCv': 'Resume PDF',
    'works.statement': 'Works',
    'modal.backToWorks': '← Works',
    'modal.closeText': 'Close',
    'modal.more': 'Show more +',
    'modal.less': 'Show less −',
    'modal.related': 'Related Works',
    'modal.top': 'Back to top ↑',
    'exp.title': 'Experience',
    'about.title': 'About',
    'about.bookHint': 'HOVER TO OPEN',
    'about.honorsLabel': 'EDUCATION',
    'badge.hello': 'Hello! I’m...',
    'badge.role': 'Designer · 10 Yrs',
    'contact.headline': 'Contact',
    'contact.sub': 'Designer · Product, Brand & AI Systems',
    'contact.addWechat': 'Add WeChat',
    'contact.scanWechat': 'WeChat: CH_151008',
    'modal.close': 'ESC',
    'modal.client': 'Client / Context',
    'modal.role': 'Role',
    'modal.duration': 'Timeline',
    'modal.deliverables': 'Deliverables',
    'modal.overview': '01 / OVERVIEW',
    'modal.challenge': '02 / CHALLENGE',
    'modal.approach': '03 / APPROACH',
    'modal.outcome': '04 / OUTCOME',
    'modal.prev': '← Previous',
    'modal.next': 'Next Project →',
  },
};

let lang = localStorage.getItem('bon-lang') || 'zh';
let filter = 'all';
let activeProjectId = null;
const dedicatedCaseId = document.body.dataset.renderProject || '';
let revealObserver = null;

const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const t = (k) => UI[lang][k] || k;
const loc = (v) => (typeof v === 'string' ? v : v?.[lang] || v?.zh || v?.en || '');

function initTheme() {
  applyTheme(localStorage.getItem('bon-theme') || 'light');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('bon-theme', theme);
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#0A0A0A' : '#FFFFFF');
}

/* ==========================================================================
   Subtle Architectural 3D Bayer-Dithered Design & AI Tool Cluster (Hero)
   Inspired by wansu.design — low-opacity ceramic-white blueprint aesthetic
   with 4x4 ordered dithering, 3D depth extrusion, spring cursor dispersion,
   ambient stipple field, and delicate notched-bracket elbow callouts.
   ========================================================================== */
function initHeroCanvas() {
  const canvas = $('#heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const off = document.createElement('canvas');
  const octx = off.getContext('2d', { willReadFrequently: true });
  if (!octx) return;

  const BAYER4 = [
    0.5 / 16, 8.5 / 16, 2.5 / 16, 10.5 / 16,
    12.5 / 16, 4.5 / 16, 14.5 / 16, 6.5 / 16,
    3.5 / 16, 11.5 / 16, 1.5 / 16, 9.5 / 16,
    15.5 / 16, 7.5 / 16, 13.5 / 16, 5.5 / 16,
  ];

  // 6 signature tools spanning across the Hero in a grand, balanced panoramic arc
  const TOOLS = [
    { id: 'ps', label: 'Photoshop', x: -2.45, y: 0.14, z: 0.15, size: 1.08, tilt: -0.1, labelPos: 'top', accent: false },
    { id: 'blender', label: 'Blender', x: -1.45, y: -0.42, z: -0.05, size: 1.02, tilt: 0.08, labelPos: 'top', accent: false },
    { id: 'ai', label: 'Illustrator', x: -0.42, y: -0.52, z: 0.22, size: 1.04, tilt: -0.05, labelPos: 'top', accent: false },
    { id: 'skill', label: 'AI Skill', x: 0.08, y: 0.42, z: 0.42, size: 1.14, tilt: 0.06, labelPos: 'bottom', accent: true },
    { id: 'ae', label: 'After Effects', x: 1.08, y: -0.36, z: 0.12, size: 1.04, tilt: 0.1, labelPos: 'top', accent: false },
    { id: 'figma', label: 'Figma', x: 2.15, y: 0.16, z: 0.2, size: 1.08, tilt: -0.08, labelPos: 'bottom', accent: false },
  ];

  let w = 0;
  let h = 0;
  let dpr = 1;
  let cell = 5;
  let cols = 0;
  let rows = 0;

  // Typed spring-damper buffers per grid cell (zero GC per frame)
  let ox = new Float32Array(0);
  let oy = new Float32Array(0);
  let vx = new Float32Array(0);
  let vy = new Float32Array(0);
  let seeds = new Float32Array(0);
  let activeFlags = new Uint8Array(0);

  let mouseX = -9999;
  let mouseY = -9999;
  let pointerIn = false;
  let smoothRx = 0;
  let smoothRy = 0;
  let targetRx = 0;
  let targetRy = 0;
  let pointerStrength = 0;

  const hash2 = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  };

  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width));
    h = Math.max(1, Math.round(rect.height));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cell = w < 768 ? 3.5 : 4;
    cols = Math.ceil(w / cell);
    rows = Math.ceil(h / cell);
    off.width = cols;
    off.height = rows;

    const total = cols * rows;
    ox = new Float32Array(total);
    oy = new Float32Array(total);
    vx = new Float32Array(total);
    vy = new Float32Array(total);
    seeds = new Float32Array(total);
    activeFlags = new Uint8Array(total);
    for (let i = 0; i < total; i++) {
      seeds[i] = hash2(i % cols, (i / cols) | 0);
    }
  };

  window.addEventListener('resize', resize, { passive: true });
  if (typeof ResizeObserver === 'function') {
    new ResizeObserver(resize).observe(canvas);
  }
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      pointerIn = e.clientY >= rect.top && e.clientY <= rect.bottom;
      if (pointerIn && w > 0 && h > 0) {
        targetRx = (mouseX / w - 0.5) * 2;
        targetRy = (mouseY / h - 0.5) * 2;
      }
    },
    { passive: true }
  );
  window.addEventListener(
    'pointerleave',
    () => {
      pointerIn = false;
      targetRx = 0;
      targetRy = 0;
    },
    { passive: true }
  );

  // Draw rounded rect helper for offscreen low-res 3D extrusion buffer
  const roundRectPath = (c, x, y, rw, rh, r) => {
    const rr = Math.min(r, rw * 0.5, rh * 0.5);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.arcTo(x + rw, y, x + rw, y + rh, rr);
    c.arcTo(x + rw, y + rh, x, y + rh, rr);
    c.arcTo(x, y + rh, x, y, rr);
    c.arcTo(x, y, x + rw, y, rr);
    c.closePath();
  };

  // Render a single tool face at (0,0) in local coords (unit radius ~ r)
  // Color channel: R = luminance (darker = denser Bayer dots), G = 255 if accent tool
  const drawToolShape = (c, id, r, shade, isFront, isAccent) => {
    const lum = Math.max(12, Math.min(242, Math.round(shade * 255)));
    const accentCh = isAccent ? 220 : 0;
    c.fillStyle = `rgb(${lum},${accentCh},0)`;
    c.strokeStyle = `rgb(${lum},${accentCh},0)`;

    if (id === 'ps' || id === 'ai' || id === 'ae') {
      roundRectPath(c, -r, -r, r * 2, r * 2, r * 0.34);
      c.fill();
      if (isFront) {
        // Knock-out pure white glyph inside dark solid front face so letters read unmistakably
        const glyph = id === 'ps' ? 'Ps' : id === 'ai' ? 'Ai' : 'Ae';
        c.fillStyle = `rgb(255,${accentCh},0)`;
        c.font = `800 ${Math.round(r * 1.18)}px Inter, -apple-system, sans-serif`;
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(glyph, 0, r * 0.05);
      }
      return;
    }

    if (id === 'figma') {
      const s = r * 0.62;
      const gap = s * 0.08;
      // 5 crisp separated Figma capsules/circle for unmistakable silhouette
      const shapes = [
        [-s - gap * 0.5, -s * 1.5 - gap, s, s],
        [gap * 0.5, -s * 1.5 - gap, s, s],
        [-s - gap * 0.5, -s * 0.5, s, s],
        [-s - gap * 0.5, s * 0.5 + gap, s, s],
      ];
      shapes.forEach(([sx, sy, sw, sh], idx) => {
        const pieceLum = isFront ? Math.min(130, lum + idx * 14) : lum;
        c.fillStyle = `rgb(${pieceLum},${accentCh},0)`;
        roundRectPath(c, sx, sy, sw, sh, s * 0.48);
        c.fill();
      });
      c.fillStyle = `rgb(${isFront ? Math.min(120, lum + 22) : lum},${accentCh},0)`;
      c.beginPath();
      c.arc(s * 0.5 + gap * 0.5, 0, s * 0.48, 0, Math.PI * 2);
      c.fill();
      return;
    }

    if (id === 'blender') {
      // Bold, unmistakable 3-prong ring emblem
      c.lineWidth = r * 0.3;
      c.lineCap = 'round';
      c.beginPath();
      c.arc(r * 0.16, r * 0.08, r * 0.64, 0, Math.PI * 2);
      c.stroke();
      const arms = [
        [-r * 0.92, -r * 0.46, -r * 0.14, -r * 0.44],
        [-r * 1.0, 0.02 * r, -r * 0.24, -r * 0.12],
        [-r * 0.66, r * 0.62, -r * 0.2, r * 0.24],
      ];
      arms.forEach(([x1, y1, x2, y2]) => {
        c.beginPath();
        c.moveTo(x1, y1);
        c.lineTo(x2, y2);
        c.stroke();
      });
      if (isFront) {
        c.fillStyle = `rgb(255,${accentCh},0)`;
        c.beginPath();
        c.arc(r * 0.16, r * 0.08, r * 0.34, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = `rgb(${Math.max(8, lum - 20)},${accentCh},0)`;
        c.beginPath();
        c.arc(r * 0.16, r * 0.08, r * 0.18, 0, Math.PI * 2);
        c.fill();
      }
      return;
    }

    // 'skill' — Bon's architectural AI Skill octagonal spark emblem
    c.beginPath();
    for (let k = 0; k < 8; k++) {
      const ang = (k * Math.PI) / 4 + Math.PI / 8;
      const rad = r * 1.04;
      const px = Math.cos(ang) * rad;
      const py = Math.sin(ang) * rad;
      if (k === 0) c.moveTo(px, py);
      else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
    if (isFront) {
      c.fillStyle = `rgb(255,${accentCh},0)`;
      c.beginPath();
      c.moveTo(0, -r * 0.68);
      c.quadraticCurveTo(r * 0.12, -r * 0.12, r * 0.68, 0);
      c.quadraticCurveTo(r * 0.12, r * 0.12, 0, r * 0.68);
      c.quadraticCurveTo(-r * 0.12, r * 0.12, -r * 0.68, 0);
      c.quadraticCurveTo(-r * 0.12, -r * 0.12, 0, -r * 0.68);
      c.closePath();
      c.fill();
    }
  };

  // Draw notched corner-bracket technical tag (matching wansu.design callouts)
  const drawCallout = (x, y, anchorX, anchorY, text, alpha, isDark, isAccent) => {
    ctx.save();
    ctx.font = '500 11px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace';
    const tw = ctx.measureText(text).width;
    const padX = 9;
    const bh = 22;
    const bw = tw + padX * 2;
    const bx = Math.round(x - bw * 0.5) + 0.5;
    const by = Math.round(y - bh * 0.5) + 0.5;

    const strokeRgb = isAccent
      ? isDark ? '52, 211, 153' : '22, 121, 75'
      : isDark ? '228, 232, 240' : '24, 26, 30';

    // 3-point elbow leader line
    const midY = Math.round((anchorY + y) * 0.5) + 0.5;
    const startX = Math.round(anchorX) + 0.5;
    const startY = Math.round(anchorY) + 0.5;
    const endX = Math.round(x) + 0.5;
    const endY = y < anchorY ? by + bh + 2 : by - 2;

    if (Math.hypot(endX - startX, endY - startY) > 6) {
      ctx.strokeStyle = `rgba(${strokeRgb}, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(startX, midY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      // Tiny anchor dot
      ctx.fillStyle = `rgba(${strokeRgb}, ${(alpha * 0.9).toFixed(3)})`;
      ctx.fillRect(startX - 1.5, startY - 1.5, 3, 3);
    }

    // Notched corner brackets [  label  ]
    const notch = 4.5;
    ctx.strokeStyle = `rgba(${strokeRgb}, ${(alpha * 0.85).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    // Top-left bracket
    ctx.moveTo(bx, by + notch);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + notch, by);
    // Top-right bracket
    ctx.moveTo(bx + bw - notch, by);
    ctx.lineTo(bx + bw, by);
    ctx.lineTo(bx + bw, by + notch);
    // Bottom-right bracket
    ctx.moveTo(bx + bw, by + bh - notch);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw - notch, by + bh);
    // Bottom-left bracket
    ctx.moveTo(bx + notch, by + bh);
    ctx.lineTo(bx, by + bh);
    ctx.lineTo(bx, by + bh - notch);
    ctx.stroke();

    // Label text
    ctx.fillStyle = `rgba(${strokeRgb}, ${alpha.toFixed(3)})`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + bw * 0.5, by + bh * 0.5 + 0.5);
    ctx.restore();
  };

  resize();

  const startTime = performance.now();
  let lastNow = startTime;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const render = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
    lastNow = now;

    // Pause heavy work when scrolled completely past hero or tab hidden
    if (document.hidden || window.scrollY > h * 1.15) {
      if (!reducedMotion) requestAnimationFrame(render);
      return;
    }

    const rect = canvas.getBoundingClientRect();
    if (Math.abs(rect.width - w) > 1 || Math.abs(rect.height - h) > 1) {
      resize();
    }

    const t = reducedMotion ? 0 : (now - startTime) * 0.001;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    // Smooth pointer parallax (matching wansu.design 0.045 exponential smoothing)
    smoothRx += (targetRx - smoothRx) * 0.055;
    smoothRy += (targetRy - smoothRy) * 0.055;
    pointerStrength += ((pointerIn ? 1 : 0) - pointerStrength) * (1 - Math.exp(-5 * dt));

    // Cluster placement: grand panoramic span across the Hero breathing space
    const isCompact = w < 860;
    const centerX = isCompact ? w * 0.5 : w * 0.54;
    const centerY = isCompact ? h * 0.32 : h * 0.39;
    const unit = isCompact ? Math.min(w * 0.175, 92) : Math.min(w * 0.142, h * 0.235, 198);

    // 1. Render offscreen 3D-extruded icons into low-res buffer
    octx.clearRect(0, 0, cols, rows);

    const groupRotX = 0.05 + Math.sin(t * 0.24) * 0.03 + smoothRy * 0.045;
    const groupRotY = -0.06 + Math.sin(t * 0.18) * 0.06 + smoothRx * 0.12;
    const groupBobY = Math.sin(t * 0.3) * 0.04;

    const screenAnchors = [];

    // Sort back-to-front by Z so overlapping 3D layers composite authentically
    const ordered = TOOLS.map((tool, idx) => {
      const p = idx * 1.43;
      const fx = Math.sin(0.44 * t + p) * 0.055;
      const fy = Math.sin(0.76 * t + p) * 0.085 + groupBobY;
      const fz = Math.sin(0.57 * t + p) * 0.08;
      const sx = centerX + (tool.x + fx + groupRotY * (0.45 + tool.z)) * unit;
      const sy = centerY + (tool.y + fy + groupRotX * (0.45 + tool.z)) * unit;
      const rad = tool.size * unit * 0.44;
      const rot = tool.tilt + Math.sin(0.44 * t + p) * 0.055 + smoothRx * 0.06;
      return { tool, idx, sx, sy, rad, rot, z: tool.z + fz };
    }).sort((a, b) => a.z - b.z);

    ordered.forEach((item) => {
      const { tool, sx, sy, rad, rot } = item;
      const oxC = sx / cell;
      const oyC = sy / cell;
      const rC = rad / cell;

      // 3D stepped extrusion vector (shifts subtly with mouse parallax)
      const extrudeX = (-0.28 + smoothRx * 0.24) * rC;
      const extrudeY = (-0.24 + smoothRy * 0.22) * rC;
      const layers = 6;

      for (let l = layers; l >= 0; l--) {
        const frac = l / layers; // 1 = deepest backplate, 0 = front bevel face
        octx.save();
        octx.translate(oxC + extrudeX * frac, oyC + extrudeY * frac);
        octx.rotate(rot);
        // Subtle 3D foreshortening
        octx.scale(1 - Math.abs(smoothRx) * 0.05, 1 - Math.abs(smoothRy) * 0.04);
        // Front face crisp & readable (dense Bayer pattern), backplates lighter stepped 3D shadow
        const shade = l === 0 ? 0.08 : 0.38 + frac * 0.36;
        drawToolShape(octx, tool.id, rC, shade, l === 0, tool.accent);
        octx.restore();
      }

      screenAnchors.push({
        tool,
        sx,
        sy,
        rad,
      });
    });

    const imgData = octx.getImageData(0, 0, cols, rows).data;

    // 2. Composite to main transparent canvas with 4x4 Bayer dithering + spring dispersion
    ctx.clearRect(0, 0, w, h);

    const dispRadius = Math.max(88, Math.min(148, h * 0.22));
    const dispRadiusSq = dispRadius * dispRadius;
    const ambRadius = Math.max(108, Math.min(176, h * 0.28));

    const inkMain = isDark ? 'rgba(232, 236, 244, 0.082)' : 'rgba(24, 26, 31, 0.068)';
    const inkAccent = isDark ? 'rgba(52, 211, 153, 0.115)' : 'rgba(22, 121, 75, 0.098)';
    const inkAmbient = isDark ? 'rgba(228, 234, 242, 0.032)' : 'rgba(24, 26, 31, 0.026)';

    // 2a. Subtle ambient background stipple field (skips icon silhouettes)
    const ambStep = 3; // every 3rd cell (~15px)
    ctx.fillStyle = inkAmbient;
    for (let gy = 1; gy < rows; gy += ambStep) {
      const yNorm = gy / rows;
      for (let gx = 1; gx < cols; gx += ambStep) {
        const idx = gy * cols + gx;
        const p4 = idx * 4;
        if (imgData[p4 + 3] > 60) continue; // skip inside icon silhouettes
        const sd = seeds[idx];
        const xNorm = gx / cols;
        // Travelling soft wave modulation
        const wave = 0.5 + 0.5 * Math.sin(xNorm * 6.5 - t * 0.38 + yNorm * 2.4);
        if (sd > 0.34 + wave * 0.16) continue;

        let px = gx * cell + cell * 0.5 + Math.sin(t * 0.5 + sd * 20) * 2.2;
        let py = gy * cell + cell * 0.5 + Math.cos(t * 0.4 + sd * 17) * 2.2;

        if (pointerStrength > 0.01) {
          const dx = px - mouseX;
          const dy = py - mouseY;
          const d = Math.hypot(dx, dy);
          if (d < ambRadius && d > 0.5) {
            const f = (1 - d / ambRadius) ** 2 * pointerStrength;
            px += (dx / d) * f * 22;
            py += (dy / d) * f * 22;
          }
        }
        const dotS = 1.3 + sd * 1.1;
        ctx.fillRect(px, py, dotS, dotS);
      }
    }

    // 2b. Dithered 3D icons with spring-damper cursor scatter
    const dotBase = cell * 0.78;
    const subSteps = 2;
    const subDt = dt / subSteps;

    // Batch standard vs accent dots for clean fast fills
    const mainRects = [];
    const accentRects = [];

    for (let gy = 0; gy < rows; gy++) {
      const bRow = (gy & 3) * 4;
      const homeY = gy * cell + cell * 0.5;
      for (let gx = 0; gx < cols; gx++) {
        const idx = gy * cols + gx;
        const p4 = idx * 4;
        const alpha = imgData[p4 + 3];
        const isActive = activeFlags[idx] === 1;

        if (alpha < 110 && !isActive) continue;

        const lum = imgData[p4] / 255;
        const threshold = BAYER4[bRow + (gx & 3)];
        const inked = alpha >= 110 && lum < threshold;

        if (!inked && !isActive) continue;

        const homeX = gx * cell + cell * 0.5;
        let tx = 0;
        let ty = 0;
        let falloff = 0;

        if (pointerIn && inked) {
          const dx = homeX - mouseX;
          const dy = homeY - mouseY;
          const dSq = dx * dx + dy * dy;
          if (dSq < dispRadiusSq) {
            const d = Math.sqrt(dSq) || 0.001;
            falloff = 1 - d / dispRadius;
            const sd = seeds[idx];
            const baseAng = Math.atan2(dy, dx) + (sd - 0.5) * 1.35;
            const scatterDist = falloff * dispRadius * (0.36 + 0.36 * sd);
            const flutter = Math.sin(t * 2.7 + sd * 41) * falloff * 5.5;
            tx = Math.cos(baseAng) * scatterDist + flutter;
            ty = Math.sin(baseAng) * scatterDist + Math.cos(t * 2.3 + sd * 31) * falloff * 5.5;
            activeFlags[idx] = 1;
          }
        }

        if (activeFlags[idx] === 1) {
          let curOx = ox[idx];
          let curOy = oy[idx];
          let curVx = vx[idx];
          let curVy = vy[idx];
          for (let s = 0; s < subSteps; s++) {
            const ax = (tx - curOx) * 64 - curVx * 12;
            const ay = (ty - curOy) * 64 - curVy * 12;
            curVx += ax * subDt;
            curVy += ay * subDt;
            curOx += curVx * subDt;
            curOy += curVy * subDt;
          }
          if (tx === 0 && ty === 0 && Math.abs(curOx) < 0.05 && Math.abs(curOy) < 0.05 && Math.abs(curVx) < 0.15 && Math.abs(curVy) < 0.15) {
            curOx = 0;
            curOy = 0;
            curVx = 0;
            curVy = 0;
            activeFlags[idx] = 0;
          }
          ox[idx] = curOx;
          oy[idx] = curOy;
          vx[idx] = curVx;
          vy[idx] = curVy;
        }

        if (!inked) continue;

        const drawX = homeX + ox[idx];
        const drawY = homeY + oy[idx];
        const dispMag = Math.hypot(ox[idx], oy[idx]);
        const sd = seeds[idx];

        // Displaced dots morph into tiny floating flecks / architectural dashes
        let rw = dotBase;
        let rh = dotBase;
        if (dispMag > 4) {
          const blend = Math.min(1, (dispMag - 4) / 28);
          if (sd >= 0.84) {
            rw = dotBase + (4.6 - dotBase) * blend;
            rh = dotBase + (1.5 - dotBase) * blend;
          } else {
            const fleck = 1.6 + sd * 1.1;
            rw = dotBase + (fleck - dotBase) * blend;
            rh = rw;
          }
        }

        const bucket = imgData[p4 + 1] > 120 ? accentRects : mainRects;
        bucket.push(drawX - rw * 0.5, drawY - rh * 0.5, rw, rh);
      }
    }

    ctx.fillStyle = inkMain;
    for (let i = 0; i < mainRects.length; i += 4) {
      ctx.fillRect(mainRects[i], mainRects[i + 1], mainRects[i + 2], mainRects[i + 3]);
    }
    ctx.fillStyle = inkAccent;
    for (let i = 0; i < accentRects.length; i += 4) {
      ctx.fillRect(accentRects[i], accentRects[i + 1], accentRects[i + 2], accentRects[i + 3]);
    }

    // 3. Ultra-subtle notched-bracket technical callout labels (desktop only for visual calm)
    if (!isCompact) {
      screenAnchors.forEach(({ tool, sx, sy, rad }) => {
        const isTop = tool.labelPos === 'top';
        const anchorY = isTop ? sy - rad * 1.12 : sy + rad * 1.12;
        const labelY = isTop ? sy - rad * 1.82 : sy + rad * 1.82;
        const labelX = sx + (tool.x > 0.5 ? 12 : tool.x < -1 ? -8 : 0);

        let hoverBoost = 0;
        if (pointerIn) {
          const d = Math.hypot(sx - mouseX, sy - mouseY);
          if (d < 180) hoverBoost = (1 - d / 180) * 0.24;
        }
        const baseAlpha = isDark ? 0.17 : 0.15;
        drawCallout(labelX, labelY, sx, anchorY, tool.label, Math.min(0.42, baseAlpha + hoverBoost), isDark, tool.accent);
      });
    }

    if (!reducedMotion) {
      requestAnimationFrame(render);
    }
  };

  requestAnimationFrame(render);
}

/* Subtle Magnetic Pull on Primary CTA */
function initMagnetics() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.magnetic').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transform = '';
    });
  });
}

function renderI18n() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title =
    lang === 'zh'
      ? 'Bon — 何建邦 | 设计师'
      : 'Bon — Product, Brand & AI Designer';
  $('#langToggle').textContent = lang === 'zh' ? 'EN' : '中';
  $$('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
}

function renderHero() {
  const { profile } = PORTFOLIO_DATA;
  $('#heroNameZh').textContent = profile.nameZh;
  const rolePrimary = lang === 'zh' ? '设计师' : 'Designer';
  const roleDomains =
    lang === 'zh'
      ? '产品体验 · 品牌视觉 · AI 设计体系'
      : 'Product UX · Brand · AI Systems';
  $('#heroRoleTag').innerHTML = `
    <span class="hero-role-primary">${rolePrimary}</span>
    <span class="hero-role-sep" aria-hidden="true"></span>
    <span class="hero-role-domains">${roleDomains}</span>
  `;
  $('#heroHeadline').textContent = loc(profile.heroHeadline);
}

function renderAppDesignAnimatedHero() {
  return `
    <div class="app-hero-stage" role="img" aria-label="克制秩序 · 让体验自然流动 — APP设计移动端产品与视觉体系">
      <style>
        .app-hero-stage {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          background: #ffffff;
          font-family: 'Inter', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
          user-select: none;
        }
        /* Ethereal dual-tone studio aurora in upper-right (hinting at Shiguang Mint + Dengwo Azure) */
        .app-hero-aurora {
          position: absolute;
          right: -6%;
          top: -28%;
          width: 62%;
          height: 82%;
          border-radius: 50%;
          background:
            radial-gradient(ellipse 56% 58% at 58% 42%, rgba(78, 224, 166, 0.24) 0%, rgba(78, 224, 166, 0.08) 46%, rgba(78, 224, 166, 0) 76%),
            radial-gradient(ellipse 52% 54% at 32% 56%, rgba(64, 144, 246, 0.14) 0%, rgba(64, 144, 246, 0) 72%);
          filter: blur(22px);
          animation: appHeroAurora 11s ease-in-out infinite alternate;
          pointer-events: none;
        }
        /* Lower blueprint grid + extending geometric lines & arcs */
        .app-hero-lines {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .app-hero-horizon {
          stroke: rgba(20, 24, 31, 0.06);
          stroke-width: 1;
          stroke-dasharray: 1920;
          stroke-dashoffset: 1920;
          animation: appHeroDrawH 1.4s cubic-bezier(0.22, 1, 0.36, 1) 0.12s forwards;
        }
        .app-hero-arc {
          fill: none;
          stroke: rgba(62, 198, 152, 0.34);
          stroke-width: 1.35;
          stroke-linecap: round;
          stroke-dasharray: 1400;
          stroke-dashoffset: 1400;
          animation: appHeroDrawArc 2.4s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0.25s) forwards;
        }
        .app-hero-arc-blue {
          stroke: rgba(54, 128, 232, 0.24);
        }
        /* Continuous traveling light pulse along the hero arc */
        .app-hero-pulse {
          fill: none;
          stroke: rgba(54, 208, 154, 0.72);
          stroke-width: 2;
          stroke-linecap: round;
          stroke-dasharray: 90 1310;
          stroke-dashoffset: 1400;
          animation: appHeroPulse 7.6s cubic-bezier(0.45, 0.05, 0.55, 0.95) 1.4s infinite;
        }
        .app-hero-pulse-b {
          stroke: rgba(54, 128, 232, 0.62);
          animation-duration: 9.2s;
          animation-delay: 2.2s;
        }
        .app-hero-node {
          opacity: 0;
          transform-origin: center;
          animation: appHeroNodeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 1.1s) forwards;
        }
        /* Editorial typography block */
        .app-hero-copy {
          position: absolute;
          left: 6.4%;
          top: 33%;
          width: 86%;
          z-index: 4;
        }
        .app-hero-kicker-row {
          display: flex;
          align-items: center;
          gap: clamp(10px, 1.3vw, 18px);
          margin-bottom: clamp(14px, 2vw, 28px);
          opacity: 0;
          transform: translateY(10px);
          animation: appHeroFadeUp 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards;
        }
        .app-hero-slashes {
          display: inline-flex;
          gap: clamp(4px, 0.5vw, 7px);
          align-items: center;
        }
        .app-hero-slash {
          display: block;
          width: clamp(5px, 0.65vw, 9px);
          height: clamp(14px, 1.9vw, 26px);
          transform: skewX(-18deg);
          border-radius: 1px;
        }
        .app-hero-slash-1 {
          background: #14181f;
        }
        .app-hero-slash-2 {
          background: #d3d9e2;
          animation: appHeroSlashGlow 5.4s ease-in-out 1.4s infinite;
        }
        .app-hero-kicker {
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: clamp(9px, 0.92vw, 13px);
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #8c95a4;
        }
        .app-hero-title {
          margin: 0;
          font-size: clamp(22px, 4.15vw, 62px);
          font-weight: 500;
          letter-spacing: -0.025em;
          line-height: 1.2;
          display: flex;
          flex-wrap: wrap;
          align-items: baseline;
          gap: 0.18em;
        }
        .app-hero-seg {
          display: inline-block;
          overflow: hidden;
          vertical-align: bottom;
        }
        .app-hero-seg > span {
          display: inline-block;
          transform: translateY(105%);
          opacity: 0;
          animation: appHeroWordIn 0.95s cubic-bezier(0.22, 1, 0.36, 1) var(--d, 0.25s) forwards;
        }
        .app-hero-muted {
          color: #a4adb9;
          font-weight: 400;
        }
        .app-hero-dot {
          color: #3ec698;
          font-weight: 600;
          animation: appHeroDotBreath 4.8s ease-in-out 1.8s infinite;
        }
        .app-hero-strong {
          color: #14181f;
          font-weight: 500;
          position: relative;
        }
        .app-hero-sub {
          margin-top: clamp(10px, 1.5vw, 22px);
          font-size: clamp(11px, 1.22vw, 17px);
          font-weight: 400;
          letter-spacing: 0.03em;
          color: #7c8594;
          opacity: 0;
          transform: translateY(12px);
          animation: appHeroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.62s forwards;
        }
        /* Quiet architectural metadata bottom-right */
        .app-hero-meta {
          position: absolute;
          right: 5.5%;
          bottom: 7.5%;
          display: flex;
          align-items: center;
          gap: clamp(10px, 1.2vw, 18px);
          font-family: 'JetBrains Mono', ui-monospace, monospace;
          font-size: clamp(8.5px, 0.8vw, 11.5px);
          letter-spacing: 0.14em;
          color: rgba(20, 24, 31, 0.34);
          opacity: 0;
          animation: appHeroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.9s forwards;
          z-index: 4;
        }
        @keyframes appHeroAurora {
          0%   { transform: translate3d(0, 0, 0) scale(1); opacity: 0.88; }
          100% { transform: translate3d(-3.5%, 4%, 0) scale(1.09); opacity: 1; }
        }
        @keyframes appHeroDrawH {
          to { stroke-dashoffset: 0; }
        }
        @keyframes appHeroDrawArc {
          to { stroke-dashoffset: 0; }
        }
        @keyframes appHeroPulse {
          0%   { stroke-dashoffset: 1400; opacity: 0; }
          12%  { opacity: 1; }
          82%  { opacity: 1; }
          100% { stroke-dashoffset: -120; opacity: 0; }
        }
        @keyframes appHeroNodeIn {
          from { opacity: 0; transform: scale(0.5); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes appHeroWordIn {
          from { transform: translateY(105%); opacity: 0; }
          to   { transform: translateY(0); opacity: 1; }
        }
        @keyframes appHeroFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes appHeroSlashGlow {
          0%, 100% { background: #d3d9e2; }
          50%      { background: #3ec698; }
        }
        @keyframes appHeroDotBreath {
          0%, 100% { opacity: 0.85; }
          50%      { opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .app-hero-stage *, .app-hero-aurora {
            animation: none !important;
            opacity: 1 !important;
            transform: none !important;
            stroke-dashoffset: 0 !important;
          }
          .app-hero-pulse { display: none; }
        }
      </style>
      <div class="app-hero-aurora" aria-hidden="true"></div>
      <svg class="app-hero-lines" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <!-- Precision horizontal editorial baseline -->
        <line class="app-hero-horizon" x1="0" y1="686" x2="1920" y2="686" />
        <!-- Vertical structural rule -->
        <line class="app-hero-arc app-hero-arc-blue" style="--d:0.35s" x1="1120" y1="686" x2="1120" y2="1080" />
        <!-- Diagonal architectural construction lines -->
        <line class="app-hero-arc" style="--d:0.22s" x1="168" y1="686" x2="554" y2="1080" />
        <line class="app-hero-arc" style="--d:0.34s" x1="946" y1="686" x2="554" y2="1080" />
        <!-- Sweeping geometric compass arcs -->
        <path class="app-hero-arc" style="--d:0.42s" d="M 30 1070 C 260 1018 408 864 468 686" />
        <path class="app-hero-arc app-hero-arc-blue" style="--d:0.54s" d="M 1114 686 C 1178 936 1384 1094 1662 1080 C 1784 1074 1872 1034 1938 972" />
        <path class="app-hero-arc" style="--d:0.68s" d="M 1420 686 C 1510 520 1712 426 1940 442" />
        <!-- Continuous luminous pulses gliding along the primary arcs -->
        <path class="app-hero-pulse" d="M 30 1070 C 260 1018 408 864 468 686" />
        <path class="app-hero-pulse app-hero-pulse-b" d="M 1114 686 C 1178 936 1384 1094 1662 1080 C 1784 1074 1872 1034 1938 972" />
        <!-- Subtle precision intersection nodes -->
        <circle class="app-hero-node" style="--d:1.05s" cx="468" cy="686" r="4" fill="#ffffff" stroke="#3ec698" stroke-width="1.6" />
        <circle class="app-hero-node" style="--d:1.25s" cx="1120" cy="686" r="4" fill="#ffffff" stroke="#3680e8" stroke-width="1.6" />
      </svg>
      <div class="app-hero-copy">
        <div class="app-hero-kicker-row">
          <span class="app-hero-slashes">
            <i class="app-hero-slash app-hero-slash-1"></i>
            <i class="app-hero-slash app-hero-slash-2"></i>
          </span>
          <span class="app-hero-kicker">Mobile Product &amp; Visual System</span>
        </div>
        <h1 class="app-hero-title">
          <span class="app-hero-seg"><span class="app-hero-muted" style="--d:0.22s">克制秩序</span></span>
          <span class="app-hero-seg"><span class="app-hero-dot" style="--d:0.34s">·</span></span>
          <span class="app-hero-seg"><span class="app-hero-strong" style="--d:0.42s">让体验自然流动</span></span>
        </h1>
        <p class="app-hero-sub">移动端信息架构、微动效物理与视觉体系实践</p>
      </div>
      <div class="app-hero-meta" aria-hidden="true">
        <span>01 拾光公园</span>
        <span>/</span>
        <span>02 等我</span>
      </div>
    </div>`;
}

function renderWorkPlate(p, isBanner = false) {
  if (isBanner && p.id === 'hongsong-xuetang') {
    return renderAppDesignAnimatedHero();
  }
  const imgSrc = isBanner && p.banner ? p.banner : p.cover;
  if (imgSrc) {
    return `<img src="${imgSrc}" alt="${loc(p.title)}" loading="${isBanner ? 'eager' : 'lazy'}" decoding="async" />`;
  }
  const bg = p.placeholderTone || '#EAE6DF';
  const fg = p.placeholderInk || '#1A1918';
  return `
    <div class="udl-plate ${isBanner ? 'udl-plate-banner' : ''}" style="--plate-bg:${bg};--plate-fg:${fg};">
      <div class="udl-plate-top mono">
        <span>${p.index}</span>
        <span>${loc(p.categoryLabel)}</span>
      </div>
      <div class="udl-plate-bottom mono">
        <span>${p.year}</span>
      </div>
    </div>`;
}

function renderWorks() {
  const indexRoot = $('#worksIndex');
  const groups = PORTFOLIO_DATA.workIndexGroups || [];
  const projectMap = new Map(PORTFOLIO_DATA.projects.map((p) => [p.id, p]));

  if (indexRoot) {
    // Ordered flagship works with unified museum-grade exposed covers
    const order = ['hongsong-ai-design-system', 'hongsong-ad-design', 'hongsong-xuetang', 'hongsong-campaigns', 'blade-of-blood'];
    const visibleProjects = order
      .map((id) => projectMap.get(id))
      .filter((p) => p && !p.hiddenInGrid);

    indexRoot.innerHTML = `
      <style>
        .works-index-layout {
          display: block !important;
        }
        .works-gallery-head {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          margin-bottom: clamp(32px, 4vw, 56px);
        }
        .works-gallery-count {
          font-size: 11px;
          letter-spacing: 0.14em;
          color: var(--ink-muted);
          text-transform: uppercase;
        }
        .works-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          column-gap: clamp(24px, 3vw, 48px);
          row-gap: clamp(44px, 5vw, 72px);
        }
        @media (max-width: 760px) {
          .works-gallery-grid {
            grid-template-columns: 1fr;
            row-gap: 40px;
          }
        }
        .works-gallery-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          cursor: pointer;
          outline: none;
          min-width: 0;
        }
        .works-gallery-cover {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 9;
          overflow: hidden;
          border-radius: 2px;
          background: #ece9e3;
        }
        .works-gallery-cover img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 720ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .works-gallery-card:hover .works-gallery-cover img,
        .works-gallery-card:focus-visible .works-gallery-cover img {
          transform: scale(1.038);
        }
        .works-gallery-copy {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .works-gallery-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--ink-muted);
        }
        .works-gallery-title {
          margin: 0;
          font-size: clamp(19px, 1.5vw, 24px);
          font-weight: 400;
          line-height: 1.38;
          letter-spacing: -0.015em;
          color: var(--ink);
          transition: opacity 220ms ease;
        }
        .works-gallery-card:hover .works-gallery-title {
          opacity: 0.72;
        }
        .works-gallery-sub {
          margin: 0;
          font-size: 13.5px;
          font-weight: 400;
          line-height: 1.65;
          color: var(--ink-muted);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      </style>

      <div class="works-gallery-head">
        <div>
          <span class="works-index-kicker mono">01 / WORKS</span>
          <h2 class="works-index-heading" data-i18n="works.statement">${t('works.statement')}</h2>
        </div>
        <span class="works-gallery-count mono">${String(visibleProjects.length).padStart(2, '0')} ${lang === 'zh' ? '精选案例' : 'SELECTED CASES'}</span>
      </div>

      <div class="works-gallery-grid">
        ${visibleProjects
          .map((p, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            return `
              <article class="works-gallery-card" data-open-work="${p.id}" tabindex="0" role="button" aria-label="${loc(p.title)}">
                <div class="works-gallery-cover">
                  <img src="${p.cover}" alt="${loc(p.title)}" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" />
                </div>
                <div class="works-gallery-copy">
                  <div class="works-gallery-meta mono">
                    <span>${num} · ${loc(p.categoryLabel)}</span>
                    <span>${lang === 'zh' ? '查看案例 →' : 'VIEW CASE →'}</span>
                  </div>
                  <h3 class="works-gallery-title">${loc(p.title)}</h3>
                  <p class="works-gallery-sub">${loc(p.subtitle)}</p>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;

    indexRoot.querySelectorAll('[data-open-work]').forEach((card) => {
      const pid = card.getAttribute('data-open-work');
      const openWork = () => {
        const proj = projectMap.get(pid);
        if (proj && proj.externalUrl) {
          window.location.href = proj.externalUrl;
        } else {
          openModal(pid);
        }
      };
      card.addEventListener('click', openWork);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openWork();
        }
      });
    });
  }

let activeWorkDomain = 'all';

function renderWorksGrid() {
  const grid = $('#worksGrid');
  if (!grid) return;

  const domainMap = {
    '01': ['hongsong-ai-design-system', 'hongsong-xuetang'],
    '02': ['hongsong-campaigns'],
    '03': ['hongsong-campaigns', 'blade-of-blood'],
    '04': ['ip-archive'],
  };

  const items =
    activeWorkDomain === 'all'
      ? PORTFOLIO_DATA.projects.filter((p) => !p.hiddenInGrid)
      : PORTFOLIO_DATA.projects.filter((p) => (domainMap[activeWorkDomain] || []).includes(p.id));

  grid.innerHTML = items
    .map(
      (p, idx) => `
        <article
          class="udl-card is-stagger"
          data-id="${p.id}"
          style="transition-delay:${(idx % 2) * 85}ms"
          tabindex="0"
          role="button"
          aria-label="${loc(p.title)}"
        >
          <div class="udl-frame">
            ${renderWorkPlate(p, false)}
          </div>
          <div class="udl-caption">
            <span class="udl-title">${loc(p.title)}</span>
            <span class="udl-sub">${loc(p.categoryLabel)} · ${p.year}</span>
          </div>
        </article>`
    )
    .join('');

  const cards = $$('#worksGrid .udl-card');
  const cardObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          cardObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  cards.forEach((card) => {
    cardObs.observe(card);
    const id = card.getAttribute('data-id');
    card.addEventListener('click', () => openModal(id));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(id);
      }
    });
  });
}

function renderWorksFilter() {
  const bar = $('#worksFilter');
  if (!bar) return;
  const groups = PORTFOLIO_DATA.workIndexGroups || [];
  const tabs = [
    { key: 'all', num: '', label: lang === 'zh' ? '全部作品' : 'All Works' },
    ...groups.map((g) => ({ key: g.index, num: g.index, label: loc(g.title) })),
  ];

  bar.innerHTML = tabs
    .map(
      (tab) => `
      <button type="button" class="works-filter-btn ${activeWorkDomain === tab.key ? 'is-active' : ''}" data-filter-domain="${tab.key}" role="tab" aria-selected="${activeWorkDomain === tab.key}">
        ${tab.num ? `<span class="works-filter-num mono">${tab.num}</span>` : ''}
        <span>${tab.label}</span>
      </button>`
    )
    .join('');

  bar.querySelectorAll('[data-filter-domain]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeWorkDomain = btn.getAttribute('data-filter-domain') || 'all';
      renderWorksFilter();
      renderWorksGrid();
    });
  });
}

  renderWorksFilter();
  renderWorksGrid();
}

let activeExpIndex = 0;

function renderExperience() {
  const list = PORTFOLIO_DATA.experience;
  const total = list.length;

  $('#experienceLedger').innerHTML = `
    <div class="exp-deck-layout">
      <div class="exp-deck-nav" role="tablist" aria-label="${lang === 'zh' ? '职业经历切换' : 'Career milestones'}">
        ${list
          .map(
            (item, idx) => `
          <button
            type="button"
            class="exp-nav-item ${idx === activeExpIndex ? 'is-active' : ''}"
            data-exp-idx="${idx}"
            role="tab"
            aria-selected="${idx === activeExpIndex}"
          >
            <span class="exp-nav-left">
              <span class="exp-nav-idx mono">0${idx + 1}</span>
              <span class="exp-nav-role">${loc(item.role)}</span>
            </span>
            <span class="exp-nav-period mono">${lang === 'zh' ? item.period : item.periodEn}</span>
          </button>`
          )
          .join('')}
      </div>

      <div class="exp-deck-stage" id="expDeckStage">
        ${list
          .map((item, idx) => {
            const pos = (idx - activeExpIndex + total) % total;
            return `
            <article
              class="dossier-card"
              data-exp-card="${idx}"
              data-pos="${pos}"
              tabindex="${pos === 0 ? '0' : '-1'}"
              role="button"
              aria-label="${loc(item.role)} — ${loc(item.company)}"
            >
              <div>
                <div class="dossier-top mono">
                  <span>0${idx + 1} / 0${total}</span>
                  <span>${lang === 'zh' ? item.period : item.periodEn} · ${loc(item.location)}</span>
                </div>
                <div class="dossier-head" style="margin-top:16px">
                  <h3 class="dossier-role">${loc(item.role)}</h3>
                  <p class="dossier-company">${loc(item.company)}</p>
                </div>
                <div class="dossier-body" style="margin-top:18px">
                  <p class="dossier-summary">${loc(item.summary)}</p>
                  <ul class="dossier-bullets">
                    ${loc(item.highlights)
                      .map((b) => `<li>${b}</li>`)
                      .join('')}
                  </ul>
                </div>
              </div>
              <div class="dossier-foot mono">
                <span>BON · ARCHIVE</span>
                <span class="dossier-next">${lang === 'zh' ? '点击切换下一段 ↻' : 'Click for next ↻'}</span>
              </div>
            </article>`;
          })
          .join('')}
      </div>
    </div>
  `;

  const syncDeck = (nextIdx, animateOut = false) => {
    const cards = $$('.dossier-card');
    const navs = $$('.exp-nav-item');
    const outgoing = cards.find((c) => Number(c.dataset.pos) === 0);

    const applyPositions = () => {
      activeExpIndex = ((nextIdx % total) + total) % total;
      cards.forEach((c) => {
        const idx = Number(c.dataset.expCard);
        const pos = (idx - activeExpIndex + total) % total;
        c.dataset.pos = String(pos);
        c.setAttribute('tabindex', pos === 0 ? '0' : '-1');
      });
      navs.forEach((n) => {
        const isAct = Number(n.dataset.expIdx) === activeExpIndex;
        n.classList.toggle('is-active', isAct);
        n.setAttribute('aria-selected', String(isAct));
      });
    };

    if (animateOut && outgoing && nextIdx !== activeExpIndex) {
      outgoing.classList.add('is-shuffling');
      setTimeout(() => {
        outgoing.classList.remove('is-shuffling');
        applyPositions();
      }, 170);
    } else {
      applyPositions();
    }
  };

  $$('.exp-nav-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = Number(btn.dataset.expIdx);
      if (target !== activeExpIndex) syncDeck(target, true);
    });
  });

  $$('.dossier-card').forEach((card) => {
    const activate = () => {
      const idx = Number(card.dataset.expCard);
      const next = idx === activeExpIndex ? (activeExpIndex + 1) % total : idx;
      syncDeck(next, true);
    };
    card.addEventListener('click', activate);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activate();
      }
    });
  });

  // Mobile touch swipe left/right to flick through dossier cards naturally
  const deckStage = $('#expDeckStage');
  if (deckStage) {
    let startX = 0;
    let startY = 0;
    deckStage.addEventListener(
      'touchstart',
      (e) => {
        if (!e.touches[0]) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      },
      { passive: true }
    );
    deckStage.addEventListener(
      'touchend',
      (e) => {
        if (!e.changedTouches[0]) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          const next = dx < 0 ? (activeExpIndex + 1) % total : (activeExpIndex - 1 + total) % total;
          syncDeck(next, true);
        }
      },
      { passive: true }
    );
  }
}

function renderAbout() {
  const { about } = PORTFOLIO_DATA;
  $('#philosophyQuote').textContent = loc(about.statement);

  $('#capabilitiesGrid').innerHTML = about.capabilities
    .map(
      (cap) => `
      <div class="discipline-item">
        <span class="discipline-idx mono">${cap.index}</span>
        <div>
          <h3 class="discipline-title">${loc(cap.title)}</h3>
          <p class="discipline-desc">${loc(cap.description)}</p>
        </div>
      </div>`
    )
    .join('');
}

function renderContact() {
  const { contact } = PORTFOLIO_DATA.profile;
  $('#emailDisplay').textContent = contact.email;
  $('#emailLinkBtn').setAttribute('href', `mailto:${contact.email}`);

  $('#socialLinks').innerHTML = contact.socials.length
    ? contact.socials
        .map(
          (s) =>
            `<a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-link">${s.label} ↗</a>`
        )
        .join('')
    : `<span class="social-link">${lang === 'zh' ? '产品、品牌与 AI 设计体系' : 'Product, Brand & AI Design Systems'}</span>`;
}

function renderMotionStage(stageId) {
  switch (stageId) {
    case 'hs-kinetic-hero':
      return `
        <div class="udl-stage stage-kinetic-hero" data-parallax-stage>
          <div class="aurora aurora-a"></div>
          <div class="aurora aurora-b"></div>
          <div class="hero-core">
            <div class="hero-glass-pill"><i></i><span>红松学堂 · HONGSONG BRAND SYSTEM</span></div>
            <div class="hero-title">银龄美好生活</div>
            <div class="hero-sub">WARMTH · CRAFT · LIFELONG LEARNING</div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'hs-glass-dock':
      return `
        <div class="udl-stage stage-glass-dock theme-warm" data-parallax-stage>
          <div class="light-stream"></div>
          <div class="dock-bar">
            <div class="dock-app" style="background:linear-gradient(145deg,#F06B58,#C9352B);" title="声乐课堂">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
            </div>
            <div class="dock-app" style="background:linear-gradient(145deg,#F5B06B,#D97636);" title="书画艺术">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>
            </div>
            <div class="dock-app is-featured" style="background:linear-gradient(145deg,#FFFFFF,#F5EBE6);color:#C9352B;" title="红松学堂">
              <span style="font-size:clamp(18px,2.2vw,28px);font-weight:700;font-family:'Songti SC',serif;">松</span>
            </div>
            <div class="dock-app" style="background:linear-gradient(145deg,#667085,#344054);" title="摄影游学">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            </div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'hs-glow-metric':
      return `
        <div class="udl-stage stage-glow-metric theme-warm" data-parallax-stage>
          <div class="glow-card">
            <div class="glow-orb"></div>
            <div>
              <div class="glow-label">累计银龄用户</div>
              <div class="glow-value">1,180W</div>
            </div>
            <div class="glow-foot">
              <span>峰值日活 21.8W</span>
              <span>16 MONTHS</span>
            </div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'hs-volumetric-bars':
      return `
        <div class="udl-stage stage-volumetric-bars theme-warm">
          <div class="bars-wrap">
            <div class="v-bar v-bar-1" data-tag="M01"></div>
            <div class="v-bar v-bar-2" data-tag="M08"></div>
            <div class="v-bar v-bar-3" data-tag="M16"></div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'hs-dot-matrix':
      return `
        <div class="udl-stage stage-dot-matrix">
          <div class="dot-grid">
            ${[
              ['#F3956E', '0s'], ['#C9352B', '0.3s'], ['#F6D4A0', '0.6s'], ['#E65C46', '0.9s'], ['#9E2A2B', '1.2s'],
              ['#7A8B7B', '0.45s'], ['#E86A54', '0.75s'], ['#FFF2E2', '1.05s'], ['#D6453A', '1.35s'], ['#B5838D', '1.65s'],
              ['#C9352B', '0.9s'], ['#F6D4A0', '1.2s'], ['#E65C46', '1.5s'], ['#8F2D24', '1.8s'], ['#F3956E', '2.1s'],
            ]
              .map(([c, d]) => `<span class="k-dot" style="--c:${c};--d:${d};"></span>`)
              .join('')}
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'hs-street-totem':
      return `
        <div class="udl-stage stage-street-totem">
          <div class="stone-wall"></div>
          <div class="passing-bus"></div>
          <div class="totem-box">
            <div class="totem-glow"></div>
            <div class="totem-brand">HONGSONG · 2026</div>
            <div class="totem-headline">热爱，不设边界。<br/>银龄美好生活</div>
            <div class="totem-orb-row">
              <span style="background:#FF6B57;box-shadow:0 0 18px #FF6B57;"></span>
              <span style="background:#F7C58B;box-shadow:0 0 18px #F7C58B;animation-delay:0.5s;"></span>
              <span style="background:#8AD8B5;box-shadow:0 0 18px #8AD8B5;animation-delay:1s;"></span>
            </div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'blade-coloring-process':
      return `
        <div class="blade-process-player" data-blade-process>
          <div class="blade-process-head">
            <span class="mono blade-process-badge">PROCESS TIMELAPSE · GIF</span>
            <span class="blade-process-title">${lang === 'zh' ? '像素级对齐 · 逐层上色过程动画（线稿 → 黑白 → 固有色 → 材质光影）' : 'Pixel-Locked Step-by-Step Coloring Timelapse (Lineart → Value → Flat → Render)'}</span>
          </div>
          <div class="blade-process-stage">
            <img src="assets/blade-character/coloring-process.gif" alt="Blade of Blood Coloring Timelapse" data-bp-img decoding="async" />
          </div>
          <div class="blade-process-controls" role="tablist" aria-label="上色步骤切换">
            <button type="button" class="bp-tab is-active" data-bp-src="assets/blade-character/coloring-process.gif">▶ ${lang === 'zh' ? '自动播放 GIF' : 'Auto GIF'}</button>
            <button type="button" class="bp-tab" data-bp-src="assets/blade-character/02-lineart-construction.jpg">02 · ${lang === 'zh' ? '线稿结构' : 'Lineart'}</button>
            <button type="button" class="bp-tab" data-bp-src="assets/blade-character/03-value-blocking.jpg">03 · ${lang === 'zh' ? '黑白明暗' : 'Value'}</button>
            <button type="button" class="bp-tab" data-bp-src="assets/blade-character/04-flat-color-blocks.jpg">04 · ${lang === 'zh' ? '固有色块' : 'Flat Color'}</button>
            <button type="button" class="bp-tab" data-bp-src="assets/blade-character/05-lighting-rendering.jpg">05 · ${lang === 'zh' ? '最终光影' : 'Final Render'}</button>
          </div>
        </div>`;

    case 'ai-dock-glass':
      return `
        <div class="udl-stage stage-glass-dock theme-violet" data-parallax-stage>
          <div class="light-stream"></div>
          <div class="dock-bar">
            <div class="dock-app" style="background:linear-gradient(145deg,#38BDF8,#2563EB);" title="Design Tokens">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>
            </div>
            <div class="dock-app" style="background:linear-gradient(145deg,#A78BFA,#6D28D9);" title="Icon Library">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
            </div>
            <div class="dock-app is-featured" style="background:linear-gradient(145deg,#FFFFFF,#EEF0FF);color:#5B3CF5;" title="AI Skill Engine">
              <span class="mono" style="font-size:clamp(14px,1.5vw,20px);font-weight:700;">80%</span>
            </div>
            <div class="dock-app" style="background:linear-gradient(145deg,#34D399,#059669);" title="Code Handoff">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
            </div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'ai-token-glow':
      return `
        <div class="udl-stage stage-glow-metric" data-parallax-stage>
          <div class="glow-card">
            <div class="glow-orb"></div>
            <div>
              <div class="glow-label">组件 Skill 封装覆盖</div>
              <div class="glow-value">80.0%</div>
            </div>
            <div class="glow-foot">
              <span>TOKENS · ICONS · UI</span>
              <span>SKILL ENGINE</span>
            </div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'ai-volumetric-bars':
      return `
        <div class="udl-stage stage-volumetric-bars">
          <div class="bars-wrap">
            <div class="v-bar v-bar-1" data-tag="TOKEN"></div>
            <div class="v-bar v-bar-2" data-tag="SKILL"></div>
            <div class="v-bar v-bar-3" data-tag="CODE"></div>
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'ai-dot-matrix':
      return `
        <div class="udl-stage stage-dot-matrix">
          <div class="dot-grid">
            ${[
              ['#4ADE80', '0s'], ['#818CF8', '0.3s'], ['#6366F1', '0.6s'], ['#64748B', '0.9s'], ['#C084FC', '1.2s'],
              ['#34D399', '0.45s'], ['#60A5FA', '0.75s'], ['#A78BFA', '1.05s'], ['#94A3B8', '1.35s'], ['#E879F9', '1.65s'],
              ['#818CF8', '0.9s'], ['#38BDF8', '1.2s'], ['#6366F1', '1.5s'], ['#A855F7', '1.8s'], ['#4ADE80', '2.1s'],
            ]
              .map(([c, d]) => `<span class="k-dot" style="--c:${c};--d:${d};"></span>`)
              .join('')}
          </div>
          <div class="udl-stage-grain"></div>
        </div>`;

    case 'hs-ai-voice':
      return `
        <section class="soia-section" id="soiaSec2" data-soia-voice>
          <div class="soia-chapter-bar">
            <span class="soia-chapter-num mono">02</span>
            <span class="soia-chapter-zh">红松适老 AI 交互细节</span>
            <span class="soia-chapter-en mono">ELDER-FRIENDLY INTERACTION</span>
          </div>

          <div class="soia-split">
            <div>
              <h3 class="soia-rail-title">语音检索胶囊</h3>
              <div class="soia-rail-sub mono">VOICE CAPSULE · LIVE DEMO</div>
            </div>
            <div>
              <div class="soia-voice-states">
                <div class="soia-vs-item">
                  <div class="soia-pin"><span class="soia-pin-inner soia-wave"><i></i><i></i><i></i></span></div>
                  <div class="soia-vs-zh">正在听写</div>
                  <div class="soia-vs-en mono">Listening</div>
                </div>
                <div class="soia-vs-item">
                  <div class="soia-pin"><span class="soia-pin-inner"><span style="width:11px;height:11px;border-radius:2px;background:currentColor;display:block"></span></span></div>
                  <div class="soia-vs-zh">悬停停止</div>
                  <div class="soia-vs-en mono">Stop</div>
                </div>
                <div class="soia-vs-item">
                  <div class="soia-pin"><span class="soia-pin-inner"><span class="soia-spinner"></span></span></div>
                  <div class="soia-vs-zh">识别匹配中</div>
                  <div class="soia-vs-en mono">Matching</div>
                </div>
                <div class="soia-vs-item">
                  <div class="soia-pin"><span class="soia-pin-inner" style="font-size:14px;font-weight:600;line-height:1;">×</span></div>
                  <div class="soia-vs-zh">悬停取消</div>
                  <div class="soia-vs-en mono">Cancel</div>
                </div>
              </div>

              <p class="soia-prose">红松的长辈不习惯在手机上敲拼音。最初做了 2 秒无声自动停止，但实测发现长辈说话中间常停顿思考，容易被提前截断——最后改为按住说话、松手即识，悬停取消，把控制权完全还给用户。</p>

              <div class="soia-composer-stage">
                <div class="soia-composer-box">
                  <div class="soia-dictation-line">
                    <span data-dict-text>帮我找今晚七点半的声乐课</span>
                    <span class="soia-caret-anchor">
                      <span class="soia-float-pin" data-dict-pin>
                        <span class="soia-pin-inner soia-wave"><i></i><i></i><i></i></span>
                      </span>
                    </span>
                  </div>
                  <div class="soia-composer-foot">
                    <span class="soia-match-pill is-shown" data-dict-match>✓ 已匹配：零基础声乐发声直播课 · 今晚 19:30</span>
                    <span class="mono" data-dict-state>Listening</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>`;

    case 'hs-ai-reflection':
      return `
        <section class="soia-section">
          <div class="soia-split">
            <div>
              <h3 class="soia-rail-title">职责的重新思考</h3>
            </div>
            <div>
              <p class="soia-prose" style="margin-bottom:14px;">以前设计规范写完就躺在文档里，业务一忙就会走样。把红松 80% 组件封装进 AI Skill 之后，规范第一次真正长在了团队每天的工具里。</p>
              <p class="soia-prose" style="margin-bottom:0;">常规页面交给 Skill 快速拼装，设计师把精力收回到真正决定体验的地方：适老化信息层级、关键交互手感，以及品牌质感把控。</p>
            </div>
          </div>
        </section>`;

    case 'hs-ai-bento':
      return `
        <section class="soia-section" id="soiaSec1" data-soia-bento>
          <div class="soia-chapter-bar">
            <span class="soia-chapter-num mono">01</span>
            <span class="soia-chapter-zh">面向 AI 的红松设计系统</span>
            <span class="soia-chapter-en mono">AI-READY DESIGN SYSTEM</span>
          </div>

          <div class="soia-split">
            <div>
              <h3 class="soia-rail-title">名为“红松 Design Skill”的设计系统</h3>
              <div class="soia-rail-sub mono">80% 核心组件封装 · 适老化规范</div>
            </div>
            <div>
              <p class="soia-prose">这是我为红松学堂与多业务线搭建的 AI 友好型设计系统。将高频 UI 组件、适老化大字阶、全量官方 Icon 与语义化 Design Tokens 统一封装为标准化 Skill 模块，让产品、设计与研发在同一个源头协作。</p>
            </div>
          </div>

          <div class="soia-bento-shell">
            <!-- Card 1: Styles -->
            <div class="soia-bento-card">
              <h4 class="soia-bento-title">Styles · 红松视觉基座</h4>
              <div class="soia-ramps">
                <div class="soia-ramp-row">${['#f7f7f8','#e4e5e9','#c6c8d0','#9da1ad','#747885','#4d515c','#2c2f36','#161618'].map(c=>`<i style="background:${c}"></i>`).join('')}</div>
                <div class="soia-ramp-row">${['#eef6f1','#d2eadc','#a6d8bc','#73c196','#3ea770','#16794b','#105c38','#0a3d25'].map(c=>`<i style="background:${c}"></i>`).join('')}</div>
                <div class="soia-ramp-row">${['#fef2f0','#fcdad4','#f7b4a8','#ee8574','#e25544','#c9352b','#9c231b','#6b140f'].map(c=>`<i style="background:${c}"></i>`).join('')}</div>
                <div class="soia-ramp-row">${['#fef8ec','#fce8c3','#f8d38d','#f2b74c','#e4961a','#b8710b','#874f07','#573104'].map(c=>`<i style="background:${c}"></i>`).join('')}</div>
              </div>
              <div class="soia-type-scale">
                <div class="soia-type-row"><strong style="font-size:32px;letter-spacing:-0.03em;line-height:1;">红松大字阶</strong><span class="mono" style="font-size:11px;color:var(--ink-muted)">40px</span></div>
                <div class="soia-type-row"><strong style="font-size:20px;font-weight:600;">课程主标题</strong><span class="mono" style="font-size:11px;color:var(--ink-muted)">24px</span></div>
                <div class="soia-type-row"><span style="font-size:14px;">适老阅读正文</span><span class="mono" style="font-size:11px;color:var(--ink-muted)">16px</span></div>
              </div>
            </div>

            <!-- Card 2: Interactive Components -->
            <div class="soia-bento-card">
              <h4 class="soia-bento-title">Components · 可交互原语</h4>
              <div class="soia-comp-group">
                <button type="button" class="soia-btn-pill is-primary" data-soia-ping>+ 新建直播课</button>
                <button type="button" class="soia-btn-pill">取消</button>
                <button type="button" class="soia-btn-pill is-soft">编辑</button>
              </div>
              <div class="soia-mini-search">
                <span>⌕</span><span>检索红松组件 · HsVipCard</span>
              </div>
              <div class="soia-ctrl-row">
                <div style="display:flex;gap:8px;align-items:center;">
                  <button type="button" class="soia-mini-switch is-on" data-soia-switch aria-label="适老字阶开关"><i></i></button>
                  <button type="button" class="soia-mini-switch" data-soia-switch aria-label="暗黑模式开关"><i></i></button>
                </div>
                <span class="mono" style="font-size:11px;color:var(--accent-editorial);">80% SKILL</span>
              </div>
              <div class="mono" style="font-size:11.5px;color:var(--ink-muted);padding-top:8px;border-top:1px solid var(--line);">
                红松学堂 &nbsp;&gt;&nbsp; 兴趣课堂 &nbsp;&gt;&nbsp; <strong style="color:var(--ink)">会员中心</strong>
              </div>
            </div>

            <!-- Card 3: Patterns -->
            <div class="soia-bento-card">
              <h4 class="soia-bento-title">Patterns · 高频业务范式</h4>
              <div class="soia-pattern-wire">
                <div class="soia-wire-pane">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <div class="soia-wire-bar" style="width:48%"></div>
                    <div style="width:32px;height:14px;border-radius:99px;background:var(--accent-editorial-soft);"></div>
                  </div>
                  <div class="soia-wire-bar" style="width:74%"></div>
                  <div class="soia-wire-bar" style="width:58%"></div>
                  <div style="margin-top:auto;height:36px;border-radius:8px;border:1px solid var(--line);background:var(--bg-alt);"></div>
                </div>
                <div class="soia-wire-pane">
                  <div style="width:22px;height:22px;border-radius:50%;background:var(--line-strong);"></div>
                  <div class="soia-wire-bar" style="width:86%"></div>
                  <div class="soia-wire-bar" style="width:64%"></div>
                  <div class="soia-wire-bar" style="width:76%"></div>
                </div>
              </div>
              <div style="font-size:12px;color:var(--ink-muted);">直播教室 · 会员中心 · 课后打卡标准布局</div>
            </div>
          </div>
        </section>`;

    case 'hs-ai-strategy':
      return `
        <section class="soia-section" data-soia-strategy>
          <div class="soia-split">
            <div>
              <h3 class="soia-rail-title">让 AI 按需读懂红松设计系统</h3>
              <div class="soia-rail-sub mono">SKILL ON-DEMAND</div>
            </div>
            <div>
              <div class="soia-mcp-box">
                <div class="soia-mcp-head">
                  <strong>Skill 按需加载</strong>
                  <span>只读取与当前红松业务需求相关的组件与规范（点击下方胶囊查看加载内容）</span>
                </div>
                <div class="soia-mcp-dashed">
                  <button type="button" class="soia-skill-pill is-active" data-skill-key="vip">HsVipCard</button>
                  <button type="button" class="soia-skill-pill" data-skill-key="live">HsLiveRoom</button>
                  <button type="button" class="soia-skill-pill" data-skill-key="icon">HsIconRegistry</button>
                  <button type="button" class="soia-skill-pill" data-skill-key="elder">HsElderTypography</button>
                  <button type="button" class="soia-skill-pill" data-skill-key="lint">HsDesignLint</button>
                </div>
                <div class="soia-mcp-detail mono" data-skill-detail>
                  [HsVipCard] 加载会员等级卡结构、权益 4 宫格间距（8px 栅格）与续费主按钮对比度约束（≥ 7:1）。
                </div>
              </div>

              <p class="soia-prose" style="margin-bottom:18px;">基于红松设计系统的实际构成，我对不同层级做了差异化的 AI 封装策略：</p>
              <table class="soia-table">
                <thead>
                  <tr>
                    <th>设计系统构成</th>
                    <th>处理方式</th>
                    <th>红松落地说明</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>视觉基础</td>
                    <td><span class="soia-status-chip">🔒 交付 Token</span></td>
                    <td>品牌色、适老字阶、8px 间距与圆角直接以标准化 Token 交付，禁止 AI 自由编造色值。</td>
                  </tr>
                  <tr>
                    <td>组件与用法</td>
                    <td><span class="soia-status-chip">📚 完整封装 80%</span></td>
                    <td>完整记录高频组件的结构、属性、状态、适老点击热区（≥ 44px）与组合最佳实践。</td>
                  </tr>
                  <tr>
                    <td>全量 Icon 库</td>
                    <td><span class="soia-status-chip">🧩 索引直调</span></td>
                    <td>建立语义名称索引表，支持自然语言直接调用公司官方矢量图标，杜绝 AI 重绘风格不一的图标。</td>
                  </tr>
                  <tr>
                    <td>业务页面范式</td>
                    <td><span class="soia-status-chip">📚 完整记录</span></td>
                    <td>沉淀红松直播间、会员中心、课程表、订单记录等高频业务页面结构，并与底层组件建立映射。</td>
                  </tr>
                  <tr>
                    <td>规范走查</td>
                    <td><span class="soia-status-chip">🛠️ 独立 Skill</span></td>
                    <td>将色彩合规、字号下限与自定义脏样式检查抽离为独立校验 Skill，生成后自动验收。</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>`;

    case 'hs-ai-pipeline':
      return `
        <section class="soia-section" data-soia-pipeline>
          <div class="soia-chapter-bar">
            <span class="soia-chapter-num mono">02</span>
            <span class="soia-chapter-zh">产研协同与设计落地闭环</span>
            <span class="soia-chapter-en mono">DESIGN-TO-CODE WORKFLOW</span>
          </div>

          <div class="soia-split">
            <div>
              <h3 class="soia-rail-title">从需求描述到组件级落地</h3>
              <div class="soia-rail-sub mono">3-TRACK WORKFLOW</div>
            </div>
            <div>
              <div class="soia-git-card">
                <svg class="soia-git-svg" viewBox="0 0 680 180" fill="none">
                  <!-- Track Labels -->
                  <text x="8" y="34" font-size="12" font-weight="600" fill="var(--accent-editorial)">Design Skill</text>
                  <text x="8" y="96" font-size="12" fill="var(--ink-secondary)">规范走查层</text>
                  <text x="8" y="158" font-size="12" fill="var(--ink-secondary)">研发主线</text>

                  <!-- Track 1: Design Skill -->
                  <line x1="110" y1="30" x2="640" y2="30" stroke="var(--accent-editorial)" stroke-width="1.8" stroke-opacity="0.5"/>
                  <!-- Track 3: Dev Main -->
                  <line x1="110" y1="154" x2="640" y2="154" stroke="var(--ink)" stroke-width="1.8" stroke-opacity="0.45"/>
                  <!-- Curved Migration Branch -->
                  <path d="M 220 154 C 258 154, 260 92, 305 92 L 495 92 C 538 92, 542 154, 582 154" stroke="var(--ink)" stroke-width="1.8" stroke-opacity="0.72" fill="none"/>
                  <line x1="305" y1="36" x2="305" y2="86" stroke="var(--accent-editorial)" stroke-width="1.5" stroke-dasharray="4 4"/>

                  <!-- Nodes -->
                  <circle cx="150" cy="30" r="5" fill="var(--surface)" stroke="var(--accent-editorial)" stroke-width="2"/>
                  <circle cx="305" cy="30" r="11" fill="var(--accent-editorial)" fill-opacity="0.18" data-git-halo="0"/>
                  <circle cx="305" cy="30" r="5.5" fill="var(--accent-editorial)"/>
                  <text x="318" y="54" font-size="11.5" fill="var(--accent-editorial)">01 Skill 组装</text>

                  <circle cx="305" cy="92" r="5" fill="var(--surface)" stroke="var(--ink)" stroke-width="2"/>
                  <circle cx="468" cy="92" r="11" fill="var(--ink)" fill-opacity="0.14" data-git-halo="1" style="opacity:0"/>
                  <circle cx="468" cy="92" r="5.5" fill="var(--ink)"/>
                  <text x="442" y="76" font-size="11.5" fill="var(--ink)">02 人工 Review</text>

                  <circle cx="582" cy="154" r="11" fill="var(--accent-editorial)" fill-opacity="0.18" data-git-halo="2" style="opacity:0"/>
                  <circle cx="582" cy="154" r="5.5" fill="var(--ink)"/>
                  <text x="572" y="136" font-size="11.5" fill="var(--ink)">03 交付上线</text>
                </svg>

                <div class="soia-git-tabs">
                  <button type="button" class="soia-git-tab is-active" data-git-step="0">01 Skill 自动组装</button>
                  <button type="button" class="soia-git-tab" data-git-step="1">02 设计总监 Review</button>
                  <button type="button" class="soia-git-tab" data-git-step="2">03 组件级研发落地</button>
                </div>
                <div class="soia-mcp-detail" data-git-desc style="margin-top:14px;">
                  产品或设计师用自然语言描述红松业务需求，AI 自动检索 80% 已封装组件与 Token，几秒内拼装出结构化可预览原型。
                </div>
              </div>

              <div class="soia-diff-bar">
                <div class="soia-diff-pane">
                  <div style="display:flex;justify-content:space-between;font-size:12px;">
                    <strong>设计规范基准</strong>
                    <span class="mono" style="color:var(--accent-editorial);">Token 100%</span>
                  </div>
                  <div class="soia-diff-track"><div class="soia-diff-pulse"></div></div>
                  <div class="mono" style="font-size:11px;color:var(--ink-muted);">字阶 16/24/40px · 栅格 8px · 热区 ≥44px</div>
                </div>
                <div class="soia-diff-pane">
                  <div style="display:flex;justify-content:space-between;font-size:12px;">
                    <strong>研发还原校验</strong>
                    <span class="mono" style="color:var(--accent-editorial);">0 px 偏差</span>
                  </div>
                  <div class="soia-diff-track"><div class="soia-diff-pulse" style="animation-delay:0.4s"></div></div>
                  <div class="mono" style="font-size:11px;color:var(--ink-muted);">组件直出代码结构 · 减少反复视觉走查</div>
                </div>
              </div>
            </div>
          </div>
        </section>`;

    case 'skill-workbench':
      return `
        <div class="udl-stage stage-workbench" data-skill-workbench>
          <div class="wb-shell">
            <div class="wb-topbar">
              <div class="wb-top-left">
                <div class="wb-dots"><i></i><i></i><i></i></div>
                <span class="wb-title">AI Design Skill Workbench</span>
                <span class="wb-demo-badge">交互原型演示 · Demo</span>
              </div>
              <div class="wb-view-switch">
                <button type="button" class="wb-view-btn is-active" data-wb-view="preview">界面预览</button>
                <button type="button" class="wb-view-btn" data-wb-view="code">代码结构</button>
              </div>
            </div>

            <div class="wb-grid">
              <!-- Left: Natural Language Prompt & Live Skill Execution Trace -->
              <div class="wb-chat">
                <div class="wb-messages">
                  <div class="wb-user-msg" data-wb-user-msg>帮我生成一个会员中心页，调用公司现有组件库，包含等级卡、权益与续费入口。</div>
                  <div class="wb-ai-trace">
                    <div class="wb-trace-head">
                      <span>SKILL ENGINE · TRACE</span>
                      <span class="mono" data-wb-latency>184ms</span>
                    </div>
                    <div class="wb-trace-step is-shown" data-wb-step="0"><i>✓</i><span>语义识别：页面类型为「会员中心」</span></div>
                    <div class="wb-trace-step is-shown" data-wb-step="1"><i>✓</i><span>组件检索：命中 5 个规范组件与 Design Tokens</span></div>
                    <div class="wb-trace-step is-shown" data-wb-step="2"><i>✓</i><span>规范校验：色彩 / 字阶 / 8px 栅格全部 PASS</span></div>
                  </div>
                </div>

                <div class="wb-presets">
                  <div class="wb-preset-label">点击体验真实 Skill 触发指令：</div>
                  <div class="wb-preset-row">
                    <button type="button" class="wb-preset-btn is-active" data-wb-preset="vip">生成会员中心页</button>
                    <button type="button" class="wb-preset-btn" data-wb-preset="icons">自然语言调用 Icon</button>
                    <button type="button" class="wb-preset-btn" data-wb-preset="dark">切暗黑主题 + 强化续费按钮</button>
                  </div>
                  <form class="wb-input-bar" data-wb-form>
                    <input type="text" placeholder="试试输入需求，如：调用设置图标 / 切换暗黑主题..." data-wb-input />
                    <button type="submit" class="wb-send-btn" aria-label="发送">↑</button>
                  </form>
                </div>
              </div>

              <!-- Right: Live Assembled Preview / Real-Time Code -->
              <div class="wb-preview" data-wb-preview>
                <div class="wb-canvas-card" data-wb-canvas></div>
                <div class="wb-code-panel" data-wb-code></div>
                <div class="wb-audit-bar">
                  <span data-wb-audit-left>组件复用率 100% · 0 自定义脏样式</span>
                  <span class="mono" style="color:#16a34a;font-weight:600;">LINT PASS ✓</span>
                </div>
              </div>
            </div>
          </div>
          <div class="wb-foot-hint">试试点击左侧指令胶囊、输入自定义描述，或点击右上角切换「界面预览 / 代码结构」</div>
        </div>`;

    case 'stageshow-canvas':
      return `
        <div class="udl-stage stage-ss-canvas" data-stageshow-canvas>
          <div class="ss-row">
            <div class="ss-pill-box ss-seg" data-ss-seg>
              <div class="ss-seg-thumb" style="transform:translateX(0%)"></div>
              <button type="button" class="ss-seg-btn is-active" data-seg-idx="0">基础组件</button>
              <button type="button" class="ss-seg-btn" data-seg-idx="1">表单组件</button>
              <button type="button" class="ss-seg-btn" data-seg-idx="2">业务组件</button>
            </div>
            <button type="button" class="ss-toggle is-on" data-ss-toggle aria-label="Skill 规范校验"><i></i></button>
            <div class="ss-pill-box ss-stepper" data-ss-stepper>
              <span class="ss-stepper-lbl">Gap</span>
              <button type="button" data-step="-4">−</button>
              <span class="ss-stepper-val" data-step-val>24</span>
              <button type="button" data-step="4">+</button>
            </div>
          </div>

          <div class="ss-row">
            <div class="ss-pill-box ss-search">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
              <span data-ss-query>Skill · 会员权益卡片</span><span class="ss-caret"></span>
            </div>
            <div class="ss-frame-box" data-ss-frame>80% 覆盖</div>
            <button type="button" class="ss-cta-btn" data-ss-cta>调用组件 Skill</button>
          </div>

          <div class="ss-row">
            <div class="ss-pill-box ss-checklist">
              <button type="button" class="ss-check-item is-done" data-ss-check><span class="ss-check-dot">✓</span><span>Design Tokens</span></button>
              <button type="button" class="ss-check-item is-done" data-ss-check><span class="ss-check-dot">✓</span><span>全量 Icon 库</span></button>
              <button type="button" class="ss-check-item" data-ss-check><span class="ss-check-dot">✓</span><span>组件代码输出</span></button>
            </div>
            <div class="ss-pill-box ss-slider-wrap">
              <span class="ss-stepper-lbl">Radius</span>
              <input type="range" min="4" max="24" value="14" data-ss-slider />
              <span class="ss-stepper-val" data-ss-slider-val>14px</span>
            </div>
            <div class="ss-pill-box ss-ring-pill" title="Color Tokens"><span></span></div>
            <div class="ss-pill-box ss-ring-pill" style="font-weight:700;font-size:15px;">Aa</div>
          </div>
        </div>`;

    case 'stageshow-bento':
      return `
        <div class="udl-stage stage-ss-bento">
          <div class="ss-tile ss-tile-glass">
            <div class="ss-glass-browser">
              <div class="ss-browser-bar">
                <div class="ss-traffic"><i></i><i></i><i></i></div>
                <div class="ss-url-pill">skill.hongsong.design/preview</div>
                <div style="width:32px"></div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px;">
                <div style="font-size:34px;font-weight:600;letter-spacing:-0.03em;">80.4% <span style="font-size:12px;font-weight:600;color:#16a34a;background:#dcfce7;padding:3px 8px;border-radius:99px;vertical-align:5px;">+组件复用</span></div>
                <div class="mono" style="font-size:11px;color:#71717a;">LIVE TOKEN SYNC</div>
              </div>
              <div style="display:grid;gap:8px;margin-bottom:16px;">
                <div class="ss-skeleton" style="width:72%"></div>
                <div class="ss-skeleton" style="width:46%"></div>
              </div>
              <svg viewBox="0 0 360 66" style="width:100%;height:62px;display:block;">
                <defs>
                  <linearGradient id="ssCurveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.22"/>
                    <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
                  </linearGradient>
                </defs>
                <path d="M0 56 C48 48, 86 24, 134 32 C182 40, 226 14, 280 20 C316 24, 338 10, 360 12 L360 66 L0 66 Z" fill="url(#ssCurveFill)"/>
                <path d="M0 56 C48 48, 86 24, 134 32 C182 40, 226 14, 280 20 C316 24, 338 10, 360 12" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round"/>
                <circle cx="354" cy="12" r="4.5" fill="#3b82f6"/>
              </svg>
            </div>
          </div>

          <div class="ss-tile ss-tile-dark">
            <div style="font-size:14px;color:rgba(255,255,255,0.62);letter-spacing:0.04em;">组件 Skill 封装落地</div>
            <div class="ss-big-num">80%</div>
            <div style="font-size:13px;line-height:1.6;color:rgba(255,255,255,0.56);">覆盖核心页面模式、间距字阶与高频业务组件，打通设计到代码闭环。</div>
          </div>

          <div class="ss-tile ss-tile-keys">
            ${[
              ['Btn', '按钮'], ['Input', '表单'], ['Card', '卡片'], ['Modal', '弹窗'],
              ['Tab', '导航'], ['Icon', '图标'], ['Tag', '标签'], ['Token', '规范'],
            ]
              .map(([en, zh]) => `<div class="ss-keycap"><span class="mono" style="font-size:10px;color:#71717a;">${en}</span><span>${zh}</span></div>`)
              .join('')}
          </div>

          <div class="ss-tile ss-tile-quiet">
            <div>
              <div style="font-size:16px;font-weight:600;margin-bottom:4px;">规范自动校验</div>
              <div style="font-size:13px;color:#71717a;">生成即对齐 Token 与组件属性，杜绝脏样式。</div>
            </div>
            <div class="ss-quiet-card">
              <div class="hui-token-row"><span><i class="hui-swatch" style="background:#3b82f6"></i>color.brand.primary</span><span style="color:#16a34a;font-weight:600;">PASS ✓</span></div>
              <div class="hui-token-row"><span><i class="hui-swatch" style="background:#111113"></i>space.grid.8px</span><span style="color:#16a34a;font-weight:600;">PASS ✓</span></div>
              <div class="hui-token-row"><span><i class="hui-swatch" style="background:#f59e0b"></i>radius.card.14</span><span style="color:#16a34a;font-weight:600;">PASS ✓</span></div>
            </div>
          </div>
        </div>`;

    case 'honk-app-showcase':
      return `
        <div class="udl-stage stage-honk theme-hongsong" data-honk-stage>
          <span class="honk-dot" style="width:14px;height:14px;top:16%;left:52%;"></span>
          <span class="honk-dot" style="width:10px;height:10px;bottom:14%;left:48%;animation-delay:1.2s;"></span>
          <span class="honk-dot" style="width:12px;height:12px;top:52%;right:7%;animation-delay:0.6s;"></span>

          <div class="honk-left">
            <div class="honk-mark"><i></i><span>HONGSONG APP · 适老化 UX</span></div>
            <div class="honk-heading">真正适合<br/><em>千万银龄</em>的<br/>兴趣直播体验。</div>
            <div class="honk-desc">上线 16 个月累计 1,180 万用户，峰值日活 21.8 万。点击下方场景，直接预览核心交互细节。</div>
            <div class="honk-tabs">
              <button type="button" class="honk-tab is-active" data-honk-tab="0"><span>智能兴趣引导 · 首屏即选所爱</span><span class="honk-tab-idx">01</span></button>
              <button type="button" class="honk-tab" data-honk-tab="1"><span>大字阶直播课堂 · 一键进教室</span><span class="honk-tab-idx">02</span></button>
              <button type="button" class="honk-tab" data-honk-tab="2"><span>课后社群打卡 · 温暖同好陪伴</span><span class="honk-tab-idx">03</span></button>
            </div>
          </div>

          <div class="honk-right">
            <div class="honk-phone-wrap">
              <div class="honk-bubble honk-bubble-tr">1,180W 用户</div>
              <div class="honk-bubble honk-bubble-bl">21.8W DAU</div>
              <div class="honk-phone-bezel">
                <div class="honk-phone-notch"></div>
                <div class="honk-phone-screen">
                  <div class="honk-status-bar"><span>9:41</span><span>5G</span></div>
                  <div class="honk-screen-body">
                    <!-- Scene 0: Onboarding -->
                    <div class="honk-scene is-active" data-honk-scene="0">
                      <div style="font-size:18px;font-weight:700;line-height:1.3;margin-top:4px;">您平时喜欢<br/>哪些兴趣课程？</div>
                      <div style="font-size:12px;color:#71717a;">选好后为您推荐专属免费直播课</div>
                      <div class="hui-chip-row" style="margin-top:6px;">
                        <span class="hui-chip is-on" data-toggle-chip>声乐合唱</span>
                        <span class="hui-chip is-on" data-toggle-chip>电子琴 / 钢琴</span>
                        <span class="hui-chip" data-toggle-chip>毛笔书法</span>
                        <span class="hui-chip is-on" data-toggle-chip>形体舞蹈</span>
                        <span class="hui-chip" data-toggle-chip>国画写意</span>
                        <span class="hui-chip" data-toggle-chip>手机摄影</span>
                      </div>
                      <div class="hui-card" style="margin-top:auto;">
                        <div style="font-size:12px;color:#71717a;margin-bottom:4px;">已为您匹配 3 门免费课</div>
                        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">零基础声乐发声 · 今晚 19:30</div>
                        <button type="button" class="hui-btn-demo" style="background:#C63127;">一键进入课堂</button>
                      </div>
                    </div>

                    <!-- Scene 1: Live Class -->
                    <div class="honk-scene" data-honk-scene="1">
                      <div style="border-radius:16px;overflow:hidden;position:relative;height:152px;">
                        <img src="assets/hongsong-silver/06-master-teaching.jpg" alt="名师直播课堂" style="width:100%;height:100%;object-fit:cover;" />
                        <span style="position:absolute;top:10px;left:10px;background:#C63127;color:#fff;font-size:10px;font-weight:700;padding:3px 8px;border-radius:99px;">LIVE · 3,842人在学</span>
                      </div>
                      <div style="font-size:16px;font-weight:700;">名师钢琴指法精讲课</div>
                      <div class="hui-card" style="display:flex;justify-content:space-between;align-items:center;">
                        <div>
                          <div style="font-size:13px;font-weight:600;">大字号字幕已开启</div>
                          <div style="font-size:11px;color:#71717a;">清晰听讲 · 支持一键回放</div>
                        </div>
                        <span style="width:32px;height:32px;border-radius:50%;background:#fee2e2;color:#c63127;display:inline-flex;align-items:center;justify-content:center;font-weight:700;">Aa</span>
                      </div>
                      <button type="button" class="hui-btn-demo" style="background:#18181b;margin-top:auto;">举手连麦提问</button>
                    </div>

                    <!-- Scene 2: Community -->
                    <div class="honk-scene" data-honk-scene="2">
                      <div style="font-size:17px;font-weight:700;margin-top:4px;">今日学习打卡</div>
                      <div class="hui-card">
                        <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;">
                          <strong>张阿姨 · 书法班</strong><span style="color:#c63127;">刚刚打卡</span>
                        </div>
                        <div style="border-radius:10px;overflow:hidden;height:96px;margin-bottom:8px;">
                          <img src="assets/hongsong-silver/03-calligraphy.jpg" alt="书法打卡" style="width:100%;height:100%;object-fit:cover;" />
                        </div>
                        <div style="font-size:12px;color:#52525b;">“今天跟着老师练了半小时竹叶，越写越静心！”</div>
                      </div>
                      <div class="hui-card" style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;">
                        <span style="font-size:13px;font-weight:600;">已连续学习 28 天</span>
                        <span style="font-size:12px;color:#c63127;font-weight:700;">送花鼓励 +1</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>`;

    default:
      return '';
  }
}

function renderMediaItem(item, title) {
  if (typeof item === 'string') {
    return `<div class="udl-media-full"><img src="${item}" alt="${title}" loading="lazy" decoding="async" /></div>`;
  }
  if (item && item.stage) {
    return `<div class="udl-media-full">${renderMotionStage(item.stage)}</div>`;
  }
  if (item && item.src) {
    return `<div class="udl-media-full"><img src="${item.src}" alt="${title}" loading="lazy" decoding="async" /></div>`;
  }
  return '';
}

function openModal(id, pushHistory = true) {
  if (pushHistory && window.BON_SITE) {
    const work = window.BON_SITE.resolve(id);
    if (work && dedicatedCaseId !== id) { location.assign(work.href); return; }
    if (work && dedicatedCaseId === id) return;
    if (dedicatedCaseId && !work) { location.assign('./v1.html?legacy=1#work/' + encodeURIComponent(id)); return; }
  }
  const list = PORTFOLIO_DATA.projects;
  const idx = list.findIndex((p) => p.id === id);
  if (idx === -1) return;

  activeProjectId = id;
  if (!dedicatedCaseId && pushHistory && window.location.hash !== `#work/${id}`) {
    window.history.pushState({ workId: id }, '', `#work/${id}`);
  }

  const p = list[idx];
  const related = list.filter((item) => item.id !== id).slice(0, 2);
  const fullTitle = loc(p.title);
  const titleParts = fullTitle.split(' · ');
  const mainTitle = titleParts[0] || fullTitle;
  const subTitle = titleParts[1] || `${loc(p.categoryLabel)} · ${p.year}`;

  const caseFooterHtml = `<footer class="work-case-footer" data-work-footer aria-label="作品导航"><a href="./#works">返回作品集</a></footer>`;

  $('#modalMetaTop').textContent = loc(p.categoryLabel);
  if (p.caseLayout === 'editorial-soia') {
    $('#modalBody').innerHTML = renderHongsongSoiaCase(caseFooterHtml);
    bindHongsongSoiaInteractions($('#modalBody'), $('#modalSheet'));
  } else {
    const impactText = p.metrics?.length
      ? p.metrics.map((m) => `${m.value} ${loc(m.label)}`).join(' · ')
      : loc(p.narrative.outcome);
    $('#modalBody').innerHTML = `
    <div class="udl-case-banner${p.bannerNatural ? ' is-natural' : ''}">
      ${renderWorkPlate(p, true)}
    </div>

    <div class="udl-case-header" id="udlCaseHeader">
      <div class="udl-case-left">
        <h2 class="udl-case-title" id="modalTitle">${mainTitle}</h2>
        <p class="udl-case-subtitle">${subTitle}</p>

        <div class="udl-collapse">
          <div class="udl-meta-stack">
            <div>
              <span class="udl-meta-row-lbl">${t('modal.deliverables')}</span>
              <span class="udl-meta-row-val">${loc(p.deliverables).join(' / ')}</span>
            </div>
            ${
              impactText
                ? `<div>
                    <span class="udl-meta-row-lbl">${lang === 'zh' ? '业务结果' : 'Impact'}</span>
                    <span class="udl-meta-row-val udl-impact-val">${impactText}</span>
                  </div>`
                : ''
            }
          </div>
        </div>
      </div>

      <div class="udl-case-right">
        <div class="udl-editorial-body">
          <p>${loc(p.narrative.overview)}</p>
          <p>${loc(p.narrative.challenge)}</p>
        </div>

        <div class="udl-collapse">
          <div class="udl-editorial-body udl-editorial-more">
            <p>${loc(p.narrative.approach)}</p>
            ${p.narrative.closing ? `<p>${loc(p.narrative.closing)}</p>` : p.metrics?.length ? `<p>${loc(p.narrative.outcome)}</p>` : ''}
          </div>
        </div>

        <button type="button" class="udl-more-btn" id="udlMoreBtn">${t('modal.more')}</button>
      </div>
    </div>

    <div class="udl-case-media">
      ${(p.media || [])
        .map((block) => {
          if (block.type === 'pair' && Array.isArray(block.items)) {
            const ratioCls = block.ratio ? ` is-${block.ratio}` : '';
            return `
            <div class="udl-media-pair${ratioCls}">
              ${block.items.map((item) => renderMediaItem(item, loc(p.title))).join('')}
            </div>`;
          }
          if (block.type === 'market-switcher' && Array.isArray(block.markets)) {
            const first = block.markets[0];
            return `
            <section class="udl-ms-wrap" data-ms-root>
              <style>
                .udl-ms-wrap { width: 100%; padding: clamp(24px, 3vw, 40px) 0; display: flex; flex-direction: column; gap: 18px; }
                .udl-ms-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
                .udl-ms-title { margin: 0; font-size: clamp(20px, 1.9vw, 26px); font-weight: 400; color: var(--ink); }
                .udl-ms-tabs { display: inline-flex; padding: 4px; border-radius: 99px; border: 1px solid var(--line); background: var(--surface, #fff); gap: 4px; }
                .udl-ms-btn { appearance: none; border: 0; background: transparent; padding: 8px 16px; border-radius: 99px; font-size: 12px; color: var(--ink-muted); cursor: pointer; transition: background 220ms ease, color 220ms ease; }
                .udl-ms-btn.is-active { background: var(--ink); color: var(--bg); }
                .udl-ms-stage { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: clamp(20px, 3vw, 40px); align-items: center; border: 1px solid var(--line); border-radius: 4px; padding: clamp(18px, 2.4vw, 28px); background: var(--surface, #fff); }
                @media (max-width: 780px) { .udl-ms-stage { grid-template-columns: 1fr; } }
                .udl-ms-poster { width: 100%; aspect-ratio: 3 / 4; max-height: 460px; overflow: hidden; border-radius: 2px; background: #131315; }
                .udl-ms-poster img { width: 100%; height: 100%; object-fit: cover; display: block; transition: opacity 240ms ease, transform 420ms cubic-bezier(0.22, 1, 0.36, 1); }
                .udl-ms-right { display: flex; flex-direction: column; gap: 22px; }
                .udl-ms-tags { display: flex; flex-wrap: wrap; gap: 8px; }
                .udl-ms-tag { padding: 6px 12px; border: 1px solid var(--line); border-radius: 3px; font-size: 12px; color: var(--ink); }
                .udl-ms-pipe { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; padding-top: 18px; border-top: 1px solid var(--line); }
                @media (max-width: 600px) { .udl-ms-pipe { grid-template-columns: 1fr; } }
                .udl-ms-pstep { display: flex; flex-direction: column; gap: 6px; }
                .udl-ms-pstep-n { font-size: 11px; color: #b8332a; letter-spacing: 0.06em; }
                .udl-ms-pstep-v { font-size: 12.5px; color: var(--ink); line-height: 1.65; }
              </style>
              <div class="udl-ms-bar">
                <h3 class="udl-ms-title">${loc(block.title)}</h3>
                <div class="udl-ms-tabs">
                  ${block.markets.map((m, i) => `<button type="button" class="udl-ms-btn ${i === 0 ? 'is-active' : ''}" data-ms-idx="${i}" data-ms-poster="${m.poster}" data-ms-tags="${m.tags.join('|')}">${m.label}</button>`).join('')}
                </div>
              </div>
              <div class="udl-ms-stage">
                <div class="udl-ms-poster"><img data-ms-img src="${first.poster}" alt="${first.label}" loading="lazy" decoding="async" /></div>
                <div class="udl-ms-right">
                  <div class="udl-ms-tags" data-ms-tags-box>
                    ${first.tags.map((t) => `<span class="udl-ms-tag mono">${t}</span>`).join('')}
                  </div>
                  <div class="udl-ms-pipe">
                    ${(block.pipeline || []).map((st) => `<div class="udl-ms-pstep"><span class="udl-ms-pstep-n mono">${st.step}</span><span class="udl-ms-pstep-v">${st.items.join(' · ')}</span></div>`).join('')}
                  </div>
                </div>
              </div>
            </section>`;
          }
          if (block.type === 'ledger' && Array.isArray(block.cols)) {
            return `
            <section class="udl-case-ledger">
              <style>
                .udl-case-ledger {
                  width: 100%;
                  padding: clamp(28px, 3.6vw, 48px) 0;
                }
                .udl-ledger-top {
                  display: flex;
                  align-items: baseline;
                  justify-content: space-between;
                  gap: 16px;
                  flex-wrap: wrap;
                  margin-bottom: 20px;
                }
                .udl-ledger-title {
                  margin: 0;
                  font-size: clamp(20px, 1.9vw, 26px);
                  font-weight: 400;
                  letter-spacing: -0.02em;
                  color: var(--ink);
                }
                .udl-ledger-kicker {
                  font-size: 11px;
                  letter-spacing: 0.1em;
                  color: var(--ink-muted);
                }
                .udl-ledger-cols {
                  display: grid;
                  grid-template-columns: repeat(3, minmax(0, 1fr));
                  border-top: 1px solid var(--line);
                  border-bottom: 1px solid var(--line);
                }
                @media (max-width: 820px) {
                  .udl-ledger-cols { grid-template-columns: 1fr; }
                }
                .udl-ledger-col {
                  padding: 22px 20px;
                  border-right: 1px solid var(--line);
                  display: flex;
                  flex-direction: column;
                  gap: 8px;
                  min-width: 0;
                }
                .udl-ledger-col:last-child { border-right: none; }
                @media (max-width: 820px) {
                  .udl-ledger-col { border-right: none; border-bottom: 1px solid var(--line); padding: 18px 0; }
                  .udl-ledger-col:last-child { border-bottom: none; }
                }
                .udl-ledger-tag { font-size: 11px; letter-spacing: 0.08em; color: var(--ink-muted); }
                .udl-ledger-head { margin: 0; font-size: 16px; font-weight: 500; color: var(--ink); }
                .udl-ledger-body { margin: 0; font-size: 13px; line-height: 1.7; color: var(--ink-muted); }
              </style>
              <div class="udl-ledger-top">
                <h3 class="udl-ledger-title">${loc(block.title)}</h3>
                ${block.kicker ? `<span class="udl-ledger-kicker mono">${loc(block.kicker)}</span>` : ''}
              </div>
              <div class="udl-ledger-cols">
                ${block.cols
                  .map(
                    (c) => `
                  <div class="udl-ledger-col">
                    <span class="udl-ledger-tag mono">${c.tag}</span>
                    <h4 class="udl-ledger-head">${loc(c.head)}</h4>
                    <p class="udl-ledger-body">${loc(c.body)}</p>
                  </div>`
                  )
                  .join('')}
              </div>
            </section>`;
          }
          if (block.type === 'editorial') {
            const paras = loc(block.paragraphs) || [];
            return `
            <div class="udl-editorial-break">
              ${block.title ? `<h3 class="udl-editorial-break-title">${loc(block.title)}</h3>` : ''}
              <div class="udl-editorial-break-copy">
                ${paras.map((line) => `<p>${line}</p>`).join('')}
              </div>
            </div>`;
          }
          if (block.type === 'offset-left' || block.type === 'offset-right') {
            return `
            <div class="udl-media-offset is-${block.type}">
              <div class="udl-media-offset-frame">
                <img src="${block.src}" alt="${loc(p.title)}" loading="lazy" decoding="async" />
              </div>
            </div>`;
          }
          if (block.type === 'video' && block.src) {
            return `
            <div class="udl-media-full" data-dw-motion>
              <video muted loop playsinline preload="metadata" width="1920" height="1080"
                style="display:block;width:100%;height:auto;aspect-ratio:16/9"
                aria-label="${block.alt || loc(p.title)}"
                poster="${block.poster || ''}"
                src="${block.src}"></video>
            </div>`;
          }
          if (block.type === 'dengwo-showcase') {
            return renderDengwoShowcaseHtml();
          }
          if (block.type === 'stage' && block.stage) {
            return `<div class="udl-media-full">${renderMotionStage(block.stage)}</div>`;
          }
          if (block.type === 'placeholder' || !block.src) {
            const tone = block.tone || p.placeholderTone || '#EAE6DF';
            const ink = block.ink || p.placeholderInk || '#1A1918';
            return `
            <div class="udl-media-full">
              <div class="udl-plate udl-plate-media" style="--plate-bg:${tone};--plate-fg:${ink};">
                <span class="udl-plate-caption mono">${loc(block.label || p.title)}</span>
              </div>
            </div>`;
          }
          return `
          <div class="udl-media-full">
            <img src="${block.src}" alt="${block.caption ? loc(block.caption) : loc(p.title)}" loading="lazy" decoding="async" />
            ${block.caption ? `<div class="udl-media-caption mono">${loc(block.caption)}</div>` : ''}
          </div>`;
        })
        .join('')}
    </div>

    ${caseFooterHtml}
  `;
  }

  const moreBtn = $('#udlMoreBtn');
  const headerEl = $('#udlCaseHeader');
  if (moreBtn && headerEl) {
    moreBtn.addEventListener('click', () => {
      const expanded = headerEl.classList.toggle('is-expanded');
      moreBtn.textContent = expanded ? t('modal.less') : t('modal.more');
    });
  }

  bindDengwoShowcaseInteractions($('#modalBody'));

  $$('[data-ms-root]').forEach((msRoot) => {
    const btns = Array.from(msRoot.querySelectorAll('[data-ms-idx]'));
    const img = msRoot.querySelector('[data-ms-img]');
    const tagsBox = msRoot.querySelector('[data-ms-tags-box]');
    if (!btns.length || !img || !tagsBox) return;
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.toggle('is-active', b === btn));
        const nextSrc = btn.getAttribute('data-ms-poster');
        const nextTags = (btn.getAttribute('data-ms-tags') || '').split('|').filter(Boolean);
        img.style.opacity = '0.35';
        img.style.transform = 'scale(1.03)';
        setTimeout(() => {
          if (nextSrc) img.src = nextSrc;
          img.style.opacity = '1';
          img.style.transform = 'scale(1)';
        }, 160);
        tagsBox.innerHTML = nextTags.map((tg) => `<span class="udl-ms-tag mono">${tg}</span>`).join('');
      });
    });
  });

  $$('[data-soia-jump]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = $(btn.getAttribute('data-soia-jump'));
      const sheetEl = $('#modalSheet');
      if (target && sheetEl) {
        if (dedicatedCaseId) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else sheetEl.scrollTo({ top: Math.max(0, target.offsetTop - 72), behavior: 'smooth' });
      }
    });
  });

  // Looping live voice-dictation micro-demo (1:1 soia-work-case)
  $$('[data-soia-voice]').forEach((el) => {
    const textEl = el.querySelector('[data-dict-text]');
    const matchEl = el.querySelector('[data-dict-match]');
    const stateEl = el.querySelector('[data-dict-state]');
    const pinEl = el.querySelector('[data-dict-pin]');
    const phrases = [
      { text: '帮我找今晚七点半的声乐免费直播课', match: '✓ 已匹配：零基础声乐发声直播课 · 今晚 19:30' },
      { text: '我想看毛笔书法入门和课后打卡', match: '✓ 已匹配：红松书法零基础班 · 每日作业点评' },
    ];
    let pIdx = 0;
    let cIdx = 0;

    const stepLoop = () => {
      if (!document.body.contains(el)) return;
      const cur = phrases[pIdx];
      if (cIdx <= cur.text.length) {
        if (textEl) textEl.textContent = cur.text.slice(0, cIdx);
        if (matchEl) matchEl.classList.remove('is-shown');
        if (stateEl) stateEl.textContent = 'Listening';
        if (pinEl) pinEl.innerHTML = '<span class="soia-pin-inner soia-wave"><i></i><i></i><i></i></span>';
        cIdx += 1;
        setTimeout(stepLoop, 125);
      } else {
        if (stateEl) stateEl.textContent = 'Matching';
        if (pinEl) pinEl.innerHTML = '<span class="soia-pin-inner"><span class="soia-spinner"></span></span>';
        setTimeout(() => {
          if (!document.body.contains(el)) return;
          if (matchEl) {
            matchEl.textContent = cur.match;
            matchEl.classList.add('is-shown');
          }
          if (stateEl) stateEl.textContent = 'Matched';
          setTimeout(() => {
            pIdx = (pIdx + 1) % phrases.length;
            cIdx = 0;
            stepLoop();
          }, 2200);
        }, 680);
      }
    };
    stepLoop();
  });

  $$('[data-jump]').forEach((card) => {
    const jump = () => {
      openModal(card.getAttribute('data-jump'));
      $('#modalSheet').scrollTop = 0;
    };
    card.addEventListener('click', jump);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        jump();
      }
    });
  });

  // Interactive wiring for Soiawork-style Hongsong AI Design System chapters
  $$('[data-soia-bento]').forEach((el) => {
    el.querySelectorAll('[data-soia-switch]').forEach((sw) => {
      sw.addEventListener('click', () => sw.classList.toggle('is-on'));
    });
    el.querySelectorAll('[data-soia-ping]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const orig = btn.textContent;
        btn.textContent = '✓ 已调用组件';
        setTimeout(() => { btn.textContent = orig; }, 1200);
      });
    });
  });

  $$('[data-soia-strategy]').forEach((el) => {
    const detail = el.querySelector('[data-skill-detail]');
    const pills = Array.from(el.querySelectorAll('[data-skill-key]'));
    const info = {
      vip: '[HsVipCard] 加载会员等级卡结构、权益 4 宫格间距（8px 栅格）与续费主按钮对比度约束（≥ 7:1）。',
      live: '[HsLiveRoom] 加载红松直播教室布局规范：16:9 讲师视窗、大字号实时字幕区与底部一键连麦操作栏。',
      icon: '[HsIconRegistry] 索引红松全量官方矢量图标库（24px / 1.5px 描边），按语义直接返回组件名。',
      elder: '[HsElderTypography] 强制适老化最小正文字号 ≥ 16px、行高 1.6、高对比度文字色阶。',
      lint: '[HsDesignLint] 自动扫描生成页面中的硬编码色值、非规范间距与未封装组件并给出修复建议。',
    };
    pills.forEach((p) => {
      p.addEventListener('click', () => {
        pills.forEach((x) => x.classList.remove('is-active'));
        p.classList.add('is-active');
        if (detail) detail.textContent = info[p.getAttribute('data-skill-key')] || '';
      });
    });
  });

  $$('[data-soia-pipeline]').forEach((el) => {
    const tabs = Array.from(el.querySelectorAll('[data-git-step]'));
    const halos = Array.from(el.querySelectorAll('[data-git-halo]'));
    const desc = el.querySelector('[data-git-desc]');
    const copy = [
      '产品或设计师用自然语言描述红松业务需求，AI 自动检索 80% 已封装组件与 Token，几秒内拼装出结构化可预览原型。',
      '在独立走查分支内直接对照原型完成 1–2 轮人工设计 Review，重点把控适老化层级、视觉呼吸感与边缘状态。',
      '通过规范校验后输出清晰组件结构与属性映射给研发主线，大幅压缩传统“切图 → 还原 → 返工走查”沟通损耗。',
    ];
    tabs.forEach((t, idx) => {
      t.addEventListener('click', () => {
        tabs.forEach((x, i) => x.classList.toggle('is-active', i === idx));
        halos.forEach((h, i) => { h.style.opacity = i === idx ? '1' : '0'; });
        if (desc) desc.textContent = copy[idx];
      });
    });
  });

  // Interactive wiring for AI Component Skill Workbench (Case 02 Flagship)
  $$('[data-skill-workbench]').forEach((wb) => {
    const userMsgEl = wb.querySelector('[data-wb-user-msg]');
    const stepEls = Array.from(wb.querySelectorAll('[data-wb-step]'));
    const latencyEl = wb.querySelector('[data-wb-latency]');
    const previewPane = wb.querySelector('[data-wb-preview]');
    const canvasEl = wb.querySelector('[data-wb-canvas]');
    const codeEl = wb.querySelector('[data-wb-code]');
    const auditLeft = wb.querySelector('[data-wb-audit-left]');
    const presetBtns = Array.from(wb.querySelectorAll('[data-wb-preset]'));
    const viewBtns = Array.from(wb.querySelectorAll('[data-wb-view]'));
    const form = wb.querySelector('[data-wb-form]');
    const input = wb.querySelector('[data-wb-input]');

    const PRESETS = {
      vip: {
        prompt: '帮我生成一个会员中心页，调用公司现有组件库，包含等级卡、权益与续费入口。',
        latency: '184ms',
        dark: false,
        steps: [
          '语义识别：页面类型为「会员中心」',
          '组件检索：命中 HsVipCard / HsPerkGrid / HsButton 等 5 个组件',
          '规范校验：色彩 Token / 字阶 / 8px 栅格全部 PASS',
        ],
        audit: '调用 5 个企业组件 · 0 自定义脏样式（演示示例）',
        render: () => `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:16px;">会员中心</strong>
            <span class="mono" style="font-size:11px;opacity:0.55;">HsPageHeader</span>
          </div>
          <div class="wb-vip-banner">
            <div>
              <div style="font-size:11px;opacity:0.72;letter-spacing:0.12em;">HONGSONG VIP</div>
              <div style="font-size:18px;font-weight:700;margin-top:3px;">金卡会员 · 有效期至 2027.06</div>
            </div>
            <span style="padding:5px 11px;border-radius:99px;background:rgba(247,230,196,0.16);font-size:11px;font-weight:600;">已享 4 项权益</span>
          </div>
          <div class="wb-perk-grid">
            <div class="wb-perk">名师精讲</div>
            <div class="wb-perk">无限回放</div>
            <div class="wb-perk">专属助教</div>
            <div class="wb-perk">线下雅集</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;background:rgba(17,17,19,0.03);font-size:12px;">
            <span>最近订单 · 年度兴趣会员续费</span>
            <span class="mono" style="opacity:0.65;">已完成</span>
          </div>
          <button type="button" class="hui-btn-demo" style="margin-top:auto;background:#18181b;">立即续费 · 享老学员立减</button>`,
        code: `// 示例结构（基于企业组件 Skill 生成）
import { HsPage, HsVipCard, HsPerkGrid, HsOrderRow, HsButton } from '@design/components';

export function MemberCenter() {
  return (
    <HsPage token="surface.default" padding="space.16">
      <HsVipCard tier="gold" expire="2027-06" />
      <HsPerkGrid columns={4} items={['名师精讲', '无限回放', '专属助教', '线下雅集']} />
      <HsOrderRow title="年度兴趣会员续费" status="done" />
      <HsButton variant="primary" size="lg" block>立即续费 · 享老学员立减</HsButton>
    </HsPage>
  );
}`,
      },
      icons: {
        prompt: '帮我调用搜索、消息、个人中心、设置、收藏、日历、通知、返回等官方 Icon。',
        latency: '112ms',
        dark: false,
        steps: [
          '语义识别：Icon 资产检索（8 个高频业务图标）',
          '资产匹配：直接返回企业矢量图标库 Token（不重绘图标）',
          '尺寸校验：统一 24×24px / 1.5px 描边规范 PASS',
        ],
        audit: '命中 8/8 官方矢量 Icon · 点击图标查看调用名（演示示例）',
        render: () => {
          const icons = [
            ['hs-search', '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'],
            ['hs-message', '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'],
            ['hs-user', '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 14.4-4 16 0"/>'],
            ['hs-settings', '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1"/>'],
            ['hs-star', '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'],
            ['hs-calendar', '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'],
            ['hs-bell', '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'],
            ['hs-back', '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>'],
          ];
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:15px;">企业全量 Icon 库匹配结果</strong>
              <span class="mono" style="font-size:11px;color:#3b82f6;" data-wb-picked-icon>hs-search · 24px</span>
            </div>
            <div class="wb-icon-showcase">
              ${icons
                .map(
                  ([name, path], idx) => `
                <button type="button" class="wb-icon-tile ${idx === 0 ? 'is-picked' : ''}" data-icon-name="${name}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>
                  <span>${name}</span>
                </button>`
                )
                .join('')}
            </div>
            <div class="mono" style="margin-top:auto;padding:10px 12px;border-radius:10px;background:#141418;color:#a5b4fc;font-size:11.5px;" data-wb-icon-snippet>
              &lt;HsIcon name="hs-search" size={24} stroke={1.5} /&gt;
            </div>`;
        },
        code: `// 示例结构（直接索引企业 Icon 库，禁止重新生成图标）
import { HsIcon } from '@design/icons';

export const NavIcons = [
  <HsIcon name="hs-search" size={24} />,
  <HsIcon name="hs-message" size={24} />,
  <HsIcon name="hs-user" size={24} />,
  <HsIcon name="hs-settings" size={24} />,
];`,
      },
      dark: {
        prompt: '切换为深色主题 Token，并强化主续费按钮的品牌对比度，保持原有组件规范。',
        latency: '146ms',
        dark: true,
        steps: [
          '主题切换：surface.default → surface.dark（全局 Token 映射）',
          '主按钮强化：CTA 切换为 brand.vermilion，对比度 ≥ 7.2:1',
          '回归校验：保留全部原有组件结构，无硬编码色值',
        ],
        audit: '暗黑主题 Token 100% 映射 · WCAG AA/AAA 对比度通过',
        render: () => `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:16px;color:#fff;">会员中心 · Dark Mode</strong>
            <span class="mono" style="font-size:11px;color:#a1a1aa;">theme="dark"</span>
          </div>
          <div class="wb-vip-banner">
            <div>
              <div style="font-size:11px;opacity:0.78;letter-spacing:0.12em;">HONGSONG VIP · DARK TOKEN</div>
              <div style="font-size:18px;font-weight:700;margin-top:3px;">金卡会员 · 有效期至 2027.06</div>
            </div>
            <span style="padding:5px 11px;border-radius:99px;background:rgba(247,230,196,0.22);font-size:11px;font-weight:600;">已享 4 项权益</span>
          </div>
          <div class="wb-perk-grid">
            <div class="wb-perk">名师精讲</div>
            <div class="wb-perk">无限回放</div>
            <div class="wb-perk">专属助教</div>
            <div class="wb-perk">线下雅集</div>
          </div>
          <button type="button" class="hui-btn-demo" style="margin-top:auto;background:linear-gradient(135deg,#E24B3B,#C63127);box-shadow:0 10px 26px rgba(226,75,59,0.38);">立即续费 · 尊享年度权益</button>`,
        code: `// 示例结构（通过语义化 Token 一键切换深色模式）
<HsThemeProvider theme="dark">
  <HsPage token="surface.dark" padding="space.16">
    <HsVipCard tier="gold" />
    <HsButton variant="brand-emphasis" contrast="AAA" block>
      立即续费 · 尊享年度权益
    </HsButton>
  </HsPage>
</HsThemeProvider>`,
      },
    };

    const runPreset = (key, customPrompt = '') => {
      const cfg = PRESETS[key] || PRESETS.vip;
      presetBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-wb-preset') === key));
      if (userMsgEl) userMsgEl.textContent = customPrompt || cfg.prompt;
      if (latencyEl) latencyEl.textContent = cfg.latency;
      previewPane?.classList.toggle('is-dark', !!cfg.dark);

      stepEls.forEach((el, idx) => {
        el.classList.remove('is-shown');
        const span = el.querySelector('span');
        if (span && cfg.steps[idx]) span.textContent = cfg.steps[idx];
        setTimeout(() => el.classList.add('is-shown'), 90 + idx * 140);
      });

      if (canvasEl) {
        canvasEl.innerHTML = cfg.render();
        canvasEl.querySelectorAll('[data-icon-name]').forEach((tile) => {
          tile.addEventListener('click', () => {
            canvasEl.querySelectorAll('[data-icon-name]').forEach((t) => t.classList.remove('is-picked'));
            tile.classList.add('is-picked');
            const name = tile.getAttribute('data-icon-name');
            const picked = canvasEl.querySelector('[data-wb-picked-icon]');
            const snip = canvasEl.querySelector('[data-wb-icon-snippet]');
            if (picked) picked.textContent = `${name} · 24px`;
            if (snip) snip.textContent = `<HsIcon name="${name}" size={24} stroke={1.5} />`;
          });
        });
      }
      if (codeEl) codeEl.textContent = cfg.code;
      if (auditLeft) auditLeft.textContent = cfg.audit;
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => runPreset(btn.getAttribute('data-wb-preset')));
    });

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-wb-view');
        viewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        previewPane?.classList.toggle('show-code', mode === 'code');
      });
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) return;
        const lower = val.toLowerCase();
        const key = lower.includes('图标') || lower.includes('icon')
          ? 'icons'
          : lower.includes('暗') || lower.includes('黑') || lower.includes('dark')
            ? 'dark'
            : 'vip';
        runPreset(key, val);
        input.value = '';
      });
    }

    runPreset('vip');
  });

  // Interactive wiring for Benji Stageshow Component Canvas
  $$('[data-stageshow-canvas]').forEach((canvas) => {
    const seg = canvas.querySelector('[data-ss-seg]');
    const thumb = seg?.querySelector('.ss-seg-thumb');
    const segBtns = seg ? Array.from(seg.querySelectorAll('.ss-seg-btn')) : [];
    const queryEl = canvas.querySelector('[data-ss-query]');
    const frameEl = canvas.querySelector('[data-ss-frame]');
    const queries = ['Skill · 会员权益卡片', 'Skill · 表单与校验流', 'Skill · 订单列表页'];
    const frames = ['80% 覆盖', 'Token 同步', '代码直出'];
    let segIdx = 0;

    const setSeg = (i) => {
      segIdx = i;
      segBtns.forEach((b, bi) => b.classList.toggle('is-active', bi === i));
      if (thumb) thumb.style.transform = `translateX(${i * 100}%)`;
      if (queryEl) queryEl.textContent = queries[i];
      if (frameEl) frameEl.textContent = frames[i];
    };

    let autoSeg = setInterval(() => setSeg((segIdx + 1) % 3), 3400);
    segBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        clearInterval(autoSeg);
        setSeg(i);
      });
    });

    canvas.querySelectorAll('[data-ss-toggle]').forEach((tBtn) => {
      tBtn.addEventListener('click', () => tBtn.classList.toggle('is-on'));
    });

    const stepValEl = canvas.querySelector('[data-step-val]');
    let gapVal = 24;
    canvas.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gapVal = Math.max(8, Math.min(48, gapVal + Number(btn.getAttribute('data-step'))));
        if (stepValEl) stepValEl.textContent = String(gapVal);
      });
    });

    canvas.querySelectorAll('[data-ss-check]').forEach((chk) => {
      chk.addEventListener('click', () => chk.classList.toggle('is-done'));
    });

    const slider = canvas.querySelector('[data-ss-slider]');
    const sliderVal = canvas.querySelector('[data-ss-slider-val]');
    if (slider && sliderVal) {
      slider.addEventListener('input', () => {
        sliderVal.textContent = `${slider.value}px`;
      });
    }

    const cta = canvas.querySelector('[data-ss-cta]');
    if (cta) {
      cta.addEventListener('click', () => {
        cta.textContent = '✓ 已生成组件代码';
        setTimeout(() => {
          cta.textContent = '调用组件 Skill';
        }, 1600);
      });
    }
  });

  // Interactive wiring for Honk.me-style Mobile App Showcase
  $$('[data-honk-stage]').forEach((stage) => {
    const tabs = Array.from(stage.querySelectorAll('[data-honk-tab]'));
    const scenes = Array.from(stage.querySelectorAll('[data-honk-scene]'));
    let cur = 0;

    const activate = (idx) => {
      cur = idx;
      tabs.forEach((tBtn, i) => tBtn.classList.toggle('is-active', i === idx));
      scenes.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    };

    let timer = setInterval(() => activate((cur + 1) % scenes.length), 4200);
    tabs.forEach((tBtn, i) => {
      tBtn.addEventListener('click', () => {
        clearInterval(timer);
        activate(i);
      });
    });

    stage.querySelectorAll('[data-toggle-chip]').forEach((chip) => {
      chip.addEventListener('click', () => chip.classList.toggle('is-on'));
    });
  });

  // Interactive wiring for Blade of Blood Step-by-Step Coloring Player
  $$('[data-blade-process]').forEach((player) => {
    const img = player.querySelector('[data-bp-img]');
    const tabs = Array.from(player.querySelectorAll('[data-bp-src]'));
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.forEach((tBtn) => tBtn.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (img) img.src = btn.getAttribute('data-bp-src');
      });
    });
  });

  // Pointer parallax for live U-D-L motion stages
  $$('[data-parallax-stage]').forEach((stage) => {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stage.style.setProperty('--mx', nx.toFixed(3));
      stage.style.setProperty('--my', ny.toFixed(3));
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--mx', '0');
      stage.style.setProperty('--my', '0');
    });
  });

  window.BON_SITE?.mountFooter($('#modalBody [data-work-footer]'), id, dedicatedCaseId ? window : $('#modalSheet'));
  if (dedicatedCaseId) { observeReveals(); return; }

  // U-D-L auto-hiding floating modal topbar on scroll down / reveal on scroll up
  const sheet = $('#modalSheet');
  const modalNav = $('.udl-modal-nav');
  if (sheet && modalNav) {
    modalNav.classList.remove('is-hidden');
    let lastScrollTop = 0;
    sheet.onscroll = () => {
      const st = sheet.scrollTop;
      if (st > 140 && st > lastScrollTop + 8) {
        modalNav.classList.add('is-hidden');
      } else if (st < lastScrollTop - 6 || st <= 60) {
        modalNav.classList.remove('is-hidden');
      }
      lastScrollTop = st;
    };
  }

  const modal = $('#projectModal');
  window.__bonLastModalTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  modal.inert = false;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  $('#modalSheet').scrollTop = 0;
  $('#modalSheet').focus();
}

function closeModal(fromPopState = false) {
  if (!activeProjectId) return;
  if (!fromPopState && window.location.search.includes('from=v2')) {
    window.location.href = './index.html#works';
    return;
  }
  activeProjectId = null;
  // Interactive wiring for Soiawork-style Hongsong AI Design System chapters
  $$('[data-soia-bento]').forEach((el) => {
    el.querySelectorAll('[data-soia-switch]').forEach((sw) => {
      sw.addEventListener('click', () => sw.classList.toggle('is-on'));
    });
    el.querySelectorAll('[data-soia-ping]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const orig = btn.textContent;
        btn.textContent = '✓ 已调用组件';
        setTimeout(() => { btn.textContent = orig; }, 1200);
      });
    });
  });

  $$('[data-soia-strategy]').forEach((el) => {
    const detail = el.querySelector('[data-skill-detail]');
    const pills = Array.from(el.querySelectorAll('[data-skill-key]'));
    const info = {
      vip: '[HsVipCard] 加载会员等级卡结构、权益 4 宫格间距（8px 栅格）与续费主按钮对比度约束（≥ 7:1）。',
      live: '[HsLiveRoom] 加载红松直播教室布局规范：16:9 讲师视窗、大字号实时字幕区与底部一键连麦操作栏。',
      icon: '[HsIconRegistry] 索引红松全量官方矢量图标库（24px / 1.5px 描边），按语义直接返回组件名。',
      elder: '[HsElderTypography] 强制适老化最小正文字号 ≥ 16px、行高 1.6、高对比度文字色阶。',
      lint: '[HsDesignLint] 自动扫描生成页面中的硬编码色值、非规范间距与未封装组件并给出修复建议。',
    };
    pills.forEach((p) => {
      p.addEventListener('click', () => {
        pills.forEach((x) => x.classList.remove('is-active'));
        p.classList.add('is-active');
        if (detail) detail.textContent = info[p.getAttribute('data-skill-key')] || '';
      });
    });
  });

  $$('[data-soia-pipeline]').forEach((el) => {
    const tabs = Array.from(el.querySelectorAll('[data-git-step]'));
    const halos = Array.from(el.querySelectorAll('[data-git-halo]'));
    const desc = el.querySelector('[data-git-desc]');
    const copy = [
      '产品或设计师用自然语言描述红松业务需求，AI 自动检索 80% 已封装组件与 Token，几秒内拼装出结构化可预览原型。',
      '在独立走查分支内直接对照原型完成 1–2 轮人工设计 Review，重点把控适老化层级、视觉呼吸感与边缘状态。',
      '通过规范校验后输出清晰组件结构与属性映射给研发主线，大幅压缩传统“切图 → 还原 → 返工走查”沟通损耗。',
    ];
    tabs.forEach((t, idx) => {
      t.addEventListener('click', () => {
        tabs.forEach((x, i) => x.classList.toggle('is-active', i === idx));
        halos.forEach((h, i) => { h.style.opacity = i === idx ? '1' : '0'; });
        if (desc) desc.textContent = copy[idx];
      });
    });
  });

  // Interactive wiring for AI Component Skill Workbench (Case 02 Flagship)
  $$('[data-skill-workbench]').forEach((wb) => {
    const userMsgEl = wb.querySelector('[data-wb-user-msg]');
    const stepEls = Array.from(wb.querySelectorAll('[data-wb-step]'));
    const latencyEl = wb.querySelector('[data-wb-latency]');
    const previewPane = wb.querySelector('[data-wb-preview]');
    const canvasEl = wb.querySelector('[data-wb-canvas]');
    const codeEl = wb.querySelector('[data-wb-code]');
    const auditLeft = wb.querySelector('[data-wb-audit-left]');
    const presetBtns = Array.from(wb.querySelectorAll('[data-wb-preset]'));
    const viewBtns = Array.from(wb.querySelectorAll('[data-wb-view]'));
    const form = wb.querySelector('[data-wb-form]');
    const input = wb.querySelector('[data-wb-input]');

    const PRESETS = {
      vip: {
        prompt: '帮我生成一个会员中心页，调用公司现有组件库，包含等级卡、权益与续费入口。',
        latency: '184ms',
        dark: false,
        steps: [
          '语义识别：页面类型为「会员中心」',
          '组件检索：命中 HsVipCard / HsPerkGrid / HsButton 等 5 个组件',
          '规范校验：色彩 Token / 字阶 / 8px 栅格全部 PASS',
        ],
        audit: '调用 5 个企业组件 · 0 自定义脏样式（演示示例）',
        render: () => `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:16px;">会员中心</strong>
            <span class="mono" style="font-size:11px;opacity:0.55;">HsPageHeader</span>
          </div>
          <div class="wb-vip-banner">
            <div>
              <div style="font-size:11px;opacity:0.72;letter-spacing:0.12em;">HONGSONG VIP</div>
              <div style="font-size:18px;font-weight:700;margin-top:3px;">金卡会员 · 有效期至 2027.06</div>
            </div>
            <span style="padding:5px 11px;border-radius:99px;background:rgba(247,230,196,0.16);font-size:11px;font-weight:600;">已享 4 项权益</span>
          </div>
          <div class="wb-perk-grid">
            <div class="wb-perk">名师精讲</div>
            <div class="wb-perk">无限回放</div>
            <div class="wb-perk">专属助教</div>
            <div class="wb-perk">线下雅集</div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:10px;background:rgba(17,17,19,0.03);font-size:12px;">
            <span>最近订单 · 年度兴趣会员续费</span>
            <span class="mono" style="opacity:0.65;">已完成</span>
          </div>
          <button type="button" class="hui-btn-demo" style="margin-top:auto;background:#18181b;">立即续费 · 享老学员立减</button>`,
        code: `// 示例结构（基于企业组件 Skill 生成）
import { HsPage, HsVipCard, HsPerkGrid, HsOrderRow, HsButton } from '@design/components';

export function MemberCenter() {
  return (
    <HsPage token="surface.default" padding="space.16">
      <HsVipCard tier="gold" expire="2027-06" />
      <HsPerkGrid columns={4} items={['名师精讲', '无限回放', '专属助教', '线下雅集']} />
      <HsOrderRow title="年度兴趣会员续费" status="done" />
      <HsButton variant="primary" size="lg" block>立即续费 · 享老学员立减</HsButton>
    </HsPage>
  );
}`,
      },
      icons: {
        prompt: '帮我调用搜索、消息、个人中心、设置、收藏、日历、通知、返回等官方 Icon。',
        latency: '112ms',
        dark: false,
        steps: [
          '语义识别：Icon 资产检索（8 个高频业务图标）',
          '资产匹配：直接返回企业矢量图标库 Token（不重绘图标）',
          '尺寸校验：统一 24×24px / 1.5px 描边规范 PASS',
        ],
        audit: '命中 8/8 官方矢量 Icon · 点击图标查看调用名（演示示例）',
        render: () => {
          const icons = [
            ['hs-search', '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'],
            ['hs-message', '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'],
            ['hs-user', '<circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-4 14.4-4 16 0"/>'],
            ['hs-settings', '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1"/>'],
            ['hs-star', '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>'],
            ['hs-calendar', '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'],
            ['hs-bell', '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'],
            ['hs-back', '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>'],
          ];
          return `
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:15px;">企业全量 Icon 库匹配结果</strong>
              <span class="mono" style="font-size:11px;color:#3b82f6;" data-wb-picked-icon>hs-search · 24px</span>
            </div>
            <div class="wb-icon-showcase">
              ${icons
                .map(
                  ([name, path], idx) => `
                <button type="button" class="wb-icon-tile ${idx === 0 ? 'is-picked' : ''}" data-icon-name="${name}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${path}</svg>
                  <span>${name}</span>
                </button>`
                )
                .join('')}
            </div>
            <div class="mono" style="margin-top:auto;padding:10px 12px;border-radius:10px;background:#141418;color:#a5b4fc;font-size:11.5px;" data-wb-icon-snippet>
              &lt;HsIcon name="hs-search" size={24} stroke={1.5} /&gt;
            </div>`;
        },
        code: `// 示例结构（直接索引企业 Icon 库，禁止重新生成图标）
import { HsIcon } from '@design/icons';

export const NavIcons = [
  <HsIcon name="hs-search" size={24} />,
  <HsIcon name="hs-message" size={24} />,
  <HsIcon name="hs-user" size={24} />,
  <HsIcon name="hs-settings" size={24} />,
];`,
      },
      dark: {
        prompt: '切换为深色主题 Token，并强化主续费按钮的品牌对比度，保持原有组件规范。',
        latency: '146ms',
        dark: true,
        steps: [
          '主题切换：surface.default → surface.dark（全局 Token 映射）',
          '主按钮强化：CTA 切换为 brand.vermilion，对比度 ≥ 7.2:1',
          '回归校验：保留全部原有组件结构，无硬编码色值',
        ],
        audit: '暗黑主题 Token 100% 映射 · WCAG AA/AAA 对比度通过',
        render: () => `
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:16px;color:#fff;">会员中心 · Dark Mode</strong>
            <span class="mono" style="font-size:11px;color:#a1a1aa;">theme="dark"</span>
          </div>
          <div class="wb-vip-banner">
            <div>
              <div style="font-size:11px;opacity:0.78;letter-spacing:0.12em;">HONGSONG VIP · DARK TOKEN</div>
              <div style="font-size:18px;font-weight:700;margin-top:3px;">金卡会员 · 有效期至 2027.06</div>
            </div>
            <span style="padding:5px 11px;border-radius:99px;background:rgba(247,230,196,0.22);font-size:11px;font-weight:600;">已享 4 项权益</span>
          </div>
          <div class="wb-perk-grid">
            <div class="wb-perk">名师精讲</div>
            <div class="wb-perk">无限回放</div>
            <div class="wb-perk">专属助教</div>
            <div class="wb-perk">线下雅集</div>
          </div>
          <button type="button" class="hui-btn-demo" style="margin-top:auto;background:linear-gradient(135deg,#E24B3B,#C63127);box-shadow:0 10px 26px rgba(226,75,59,0.38);">立即续费 · 尊享年度权益</button>`,
        code: `// 示例结构（通过语义化 Token 一键切换深色模式）
<HsThemeProvider theme="dark">
  <HsPage token="surface.dark" padding="space.16">
    <HsVipCard tier="gold" />
    <HsButton variant="brand-emphasis" contrast="AAA" block>
      立即续费 · 尊享年度权益
    </HsButton>
  </HsPage>
</HsThemeProvider>`,
      },
    };

    const runPreset = (key, customPrompt = '') => {
      const cfg = PRESETS[key] || PRESETS.vip;
      presetBtns.forEach((b) => b.classList.toggle('is-active', b.getAttribute('data-wb-preset') === key));
      if (userMsgEl) userMsgEl.textContent = customPrompt || cfg.prompt;
      if (latencyEl) latencyEl.textContent = cfg.latency;
      previewPane?.classList.toggle('is-dark', !!cfg.dark);

      stepEls.forEach((el, idx) => {
        el.classList.remove('is-shown');
        const span = el.querySelector('span');
        if (span && cfg.steps[idx]) span.textContent = cfg.steps[idx];
        setTimeout(() => el.classList.add('is-shown'), 90 + idx * 140);
      });

      if (canvasEl) {
        canvasEl.innerHTML = cfg.render();
        canvasEl.querySelectorAll('[data-icon-name]').forEach((tile) => {
          tile.addEventListener('click', () => {
            canvasEl.querySelectorAll('[data-icon-name]').forEach((t) => t.classList.remove('is-picked'));
            tile.classList.add('is-picked');
            const name = tile.getAttribute('data-icon-name');
            const picked = canvasEl.querySelector('[data-wb-picked-icon]');
            const snip = canvasEl.querySelector('[data-wb-icon-snippet]');
            if (picked) picked.textContent = `${name} · 24px`;
            if (snip) snip.textContent = `<HsIcon name="${name}" size={24} stroke={1.5} />`;
          });
        });
      }
      if (codeEl) codeEl.textContent = cfg.code;
      if (auditLeft) auditLeft.textContent = cfg.audit;
    };

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => runPreset(btn.getAttribute('data-wb-preset')));
    });

    viewBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-wb-view');
        viewBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        previewPane?.classList.toggle('show-code', mode === 'code');
      });
    });

    if (form && input) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = input.value.trim();
        if (!val) return;
        const lower = val.toLowerCase();
        const key = lower.includes('图标') || lower.includes('icon')
          ? 'icons'
          : lower.includes('暗') || lower.includes('黑') || lower.includes('dark')
            ? 'dark'
            : 'vip';
        runPreset(key, val);
        input.value = '';
      });
    }

    runPreset('vip');
  });

  // Interactive wiring for Benji Stageshow Component Canvas
  $$('[data-stageshow-canvas]').forEach((canvas) => {
    const seg = canvas.querySelector('[data-ss-seg]');
    const thumb = seg?.querySelector('.ss-seg-thumb');
    const segBtns = seg ? Array.from(seg.querySelectorAll('.ss-seg-btn')) : [];
    const queryEl = canvas.querySelector('[data-ss-query]');
    const frameEl = canvas.querySelector('[data-ss-frame]');
    const queries = ['Skill · 会员权益卡片', 'Skill · 表单与校验流', 'Skill · 订单列表页'];
    const frames = ['80% 覆盖', 'Token 同步', '代码直出'];
    let segIdx = 0;

    const setSeg = (i) => {
      segIdx = i;
      segBtns.forEach((b, bi) => b.classList.toggle('is-active', bi === i));
      if (thumb) thumb.style.transform = `translateX(${i * 100}%)`;
      if (queryEl) queryEl.textContent = queries[i];
      if (frameEl) frameEl.textContent = frames[i];
    };

    let autoSeg = setInterval(() => setSeg((segIdx + 1) % 3), 3400);
    segBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        clearInterval(autoSeg);
        setSeg(i);
      });
    });

    canvas.querySelectorAll('[data-ss-toggle]').forEach((tBtn) => {
      tBtn.addEventListener('click', () => tBtn.classList.toggle('is-on'));
    });

    const stepValEl = canvas.querySelector('[data-step-val]');
    let gapVal = 24;
    canvas.querySelectorAll('[data-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        gapVal = Math.max(8, Math.min(48, gapVal + Number(btn.getAttribute('data-step'))));
        if (stepValEl) stepValEl.textContent = String(gapVal);
      });
    });

    canvas.querySelectorAll('[data-ss-check]').forEach((chk) => {
      chk.addEventListener('click', () => chk.classList.toggle('is-done'));
    });

    const slider = canvas.querySelector('[data-ss-slider]');
    const sliderVal = canvas.querySelector('[data-ss-slider-val]');
    if (slider && sliderVal) {
      slider.addEventListener('input', () => {
        sliderVal.textContent = `${slider.value}px`;
      });
    }

    const cta = canvas.querySelector('[data-ss-cta]');
    if (cta) {
      cta.addEventListener('click', () => {
        cta.textContent = '✓ 已生成组件代码';
        setTimeout(() => {
          cta.textContent = '调用组件 Skill';
        }, 1600);
      });
    }
  });

  // Interactive wiring for Honk.me-style Mobile App Showcase
  $$('[data-honk-stage]').forEach((stage) => {
    const tabs = Array.from(stage.querySelectorAll('[data-honk-tab]'));
    const scenes = Array.from(stage.querySelectorAll('[data-honk-scene]'));
    let cur = 0;

    const activate = (idx) => {
      cur = idx;
      tabs.forEach((tBtn, i) => tBtn.classList.toggle('is-active', i === idx));
      scenes.forEach((s, i) => s.classList.toggle('is-active', i === idx));
    };

    let timer = setInterval(() => activate((cur + 1) % scenes.length), 4200);
    tabs.forEach((tBtn, i) => {
      tBtn.addEventListener('click', () => {
        clearInterval(timer);
        activate(i);
      });
    });

    stage.querySelectorAll('[data-toggle-chip]').forEach((chip) => {
      chip.addEventListener('click', () => chip.classList.toggle('is-on'));
    });
  });

  // Interactive wiring for Blade of Blood Step-by-Step Coloring Player
  $$('[data-blade-process]').forEach((player) => {
    const img = player.querySelector('[data-bp-img]');
    const tabs = Array.from(player.querySelectorAll('[data-bp-src]'));
    tabs.forEach((btn) => {
      btn.addEventListener('click', () => {
        tabs.forEach((tBtn) => tBtn.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (img) img.src = btn.getAttribute('data-bp-src');
      });
    });
  });

  // Pointer parallax for live U-D-L motion stages
  $$('[data-parallax-stage]').forEach((stage) => {
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stage.style.setProperty('--mx', nx.toFixed(3));
      stage.style.setProperty('--my', ny.toFixed(3));
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--mx', '0');
      stage.style.setProperty('--my', '0');
    });
  });

  // U-D-L auto-hiding floating modal topbar on scroll down / reveal on scroll up
  const sheet = $('#modalSheet');
  const modalNav = $('.udl-modal-nav');
  if (sheet && modalNav) {
    modalNav.classList.remove('is-hidden');
    let lastScrollTop = 0;
    sheet.onscroll = () => {
      const st = sheet.scrollTop;
      if (st > 140 && st > lastScrollTop + 8) {
        modalNav.classList.add('is-hidden');
      } else if (st < lastScrollTop - 6 || st <= 60) {
        modalNav.classList.remove('is-hidden');
      }
      lastScrollTop = st;
    };
  }

  const modal = $('#projectModal');
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  modal.inert = true;
  document.body.classList.remove('is-locked');
  if (window.__bonLastModalTrigger && typeof window.__bonLastModalTrigger.focus === 'function') {
    window.__bonLastModalTrigger.focus({ preventScroll: true });
    window.__bonLastModalTrigger = null;
  }
  if (!fromPopState && window.location.hash.startsWith('#work/')) {
    window.history.replaceState(null, '', '#works');
  }
}

async function copyWithInlineFeedback(btn, text, restoreFn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // fallback silently
  }
  const original = btn.innerHTML;
  btn.textContent = t('contact.copied');
  clearTimeout(btn._timer);
  btn._timer = setTimeout(() => {
    btn.innerHTML = original;
    if (restoreFn) restoreFn();
  }, 1600);
}

function updateClock() {
  const el = $('#liveClock');
  if (!el) return;
  try {
    el.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Shanghai',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    el.textContent = '--:--';
  }
}

function observeReveals() {
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          revealObserver.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
  );
  $$('.reveal:not(.is-visible)').forEach((el) => revealObserver.observe(el));
}

function setupScrollSpy() {
  const sections = ['works', 'experience', 'about', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const progressEl = $('#scrollProgress');
  const navSectionEl = $('#navSectionLabel');
  const heroGridEl = $('.hero-grid');
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sectionLabels = {
    works: '01 / WORKS',
    experience: '02 / EXPERIENCE',
    about: '03 / ABOUT',
    contact: '04 / CONTACT',
  };

  const onScroll = () => {
    const y = window.scrollY;
    $('#siteNav').classList.toggle('is-scrolled', y > 10);

    if (progressEl) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, y / maxScroll)).toFixed(4)})`;
    }

    // Gentle Hero scroll parallax & soft fade as user enters Works
    if (heroGridEl && !reducedMotion && !document.body.classList.contains('is-intro-active')) {
      const vh = window.innerHeight || 800;
      const ratio = Math.min(1, Math.max(0, y / (vh * 0.85)));
      heroGridEl.style.transform = ratio > 0.005 ? `translate3d(0, ${(-ratio * 42).toFixed(1)}px, 0)` : '';
      heroGridEl.style.opacity = ratio > 0.005 ? String((1 - ratio * 0.68).toFixed(3)) : '';
    }

    let active = '';
    const offset = window.innerHeight * 0.32;
    sections.forEach((s) => {
      if (y + offset >= s.offsetTop) active = s.id;
    });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 40) {
      active = 'contact';
    }
    $$('.dock-tile').forEach((tile) => {
      tile.classList.toggle('is-active', tile.getAttribute('data-section') === active);
    });
    if (navSectionEl) {
      if (active && y > window.innerHeight * 0.45) {
        navSectionEl.textContent = sectionLabels[active] || '';
        navSectionEl.classList.add('is-visible');
      } else {
        navSectionEl.classList.remove('is-visible');
      }
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function renderAll() {
  renderI18n();
  renderHero();
  renderWorks();
  renderExperience();
  renderAbout();
  renderContact();
  if (activeProjectId) openModal(activeProjectId);
  observeReveals();
}

function bindEvents() {
  $('#langToggle').addEventListener('click', () => {
    lang = lang === 'zh' ? 'en' : 'zh';
    localStorage.setItem('bon-lang', lang);
    renderAll();
  });

  $('#themeToggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
  });

  $$('.dock-tile').forEach((tile) => {
    tile.addEventListener('click', () => tile.blur());
  });

  $('#modalCloseBtn').addEventListener('click', () => closeModal(false));
  $('#modalBackBtn').addEventListener('click', () => closeModal(false));

  window.addEventListener('popstate', () => {
    const match = window.location.hash.match(/^#work\/(.+)$/);
    if (match) {
      openModal(match[1], false);
    } else if (activeProjectId) {
      closeModal(true);
    }
  });

  const showToast = (msg) => {
    const toast = $('#siteToast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-shown');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('is-shown'), 1800);
  };

  const copyBtn = $('#copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = PORTFOLIO_DATA.profile.contact.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        // Fallback if clipboard API restricted
      }
      copyBtn.classList.add('is-copied');
      showToast(lang === 'zh' ? `已复制 ${email}` : `Copied ${email}`);
      clearTimeout(copyBtn._timer);
      copyBtn._timer = setTimeout(() => copyBtn.classList.remove('is-copied'), 1800);
    });
  }

  const wechatBtn = $('#wechatBtn');
  const wechatPopover = $('#wechatPopover');
  const wechatWrap = $('#wechatWrap');
  const setWechatOpen = (open) => {
    wechatPopover.inert = !open;
    wechatPopover.classList.toggle('is-open', open);
    wechatPopover.setAttribute('aria-hidden', String(!open));
    wechatBtn.setAttribute('aria-expanded', String(open));
  };

  wechatBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    setWechatOpen(!wechatPopover.classList.contains('is-open'));
  });

  document.addEventListener('click', (e) => {
    if (!wechatWrap.contains(e.target)) setWechatOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (activeProjectId) closeModal();
      setWechatOpen(false);
    }
  });
}

function initDeepLink() {
  const match = window.location.hash.match(/^#work\/(.+)$/);
  if (match) openModal(match[1], false);
}

function initSketchbookTilt() {
  const stage = $('#bookStage');
  const book = $('#sketchbookCard');
  const trigger = $('#polaroidTrigger');
  const polaroid = $('#polaroidLift');
  if (!book) return;

  let hideTimer = null;

  const openPolaroid = () => {
    clearTimeout(hideTimer);
    if (!polaroid) return;
    polaroid.inert = false;
    book.classList.add('is-open');
    polaroid.classList.add('is-lifted');
    polaroid.setAttribute('aria-hidden', 'false');
  };

  const closePolaroid = () => {
    clearTimeout(hideTimer);
    if (!polaroid) return;
    polaroid.classList.remove('is-lifted');
    polaroid.setAttribute('aria-hidden', 'true');
    polaroid.inert = true;
  };

  const scheduleClosePolaroid = () => {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      closePolaroid();
    }, 90);
  };

  if (trigger && polaroid) {
    // Desktop: hover over the Polaroid lifts, enlarges & micro-rotates seamlessly
    trigger.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') openPolaroid();
    });
    trigger.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') scheduleClosePolaroid();
    });

    polaroid.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') clearTimeout(hideTimer);
    });
    polaroid.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        closePolaroid();
        book.classList.remove('is-open');
      }
    });

    // Touch / mobile fallback: tap toggles the lifted Polaroid cleanly
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (polaroid.classList.contains('is-lifted')) {
        closePolaroid();
      } else {
        openPolaroid();
      }
    });
    polaroid.addEventListener('click', (e) => {
      e.stopPropagation();
      closePolaroid();
    });
  }

  // Keep book closing cleanly when pointer leaves the entire stage on desktop
  if (stage) {
    stage.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') {
        closePolaroid();
        book.classList.remove('is-open');
      }
    });
  }

  book.addEventListener('click', () => {
    const opening = !book.classList.contains('is-open');
    book.classList.toggle('is-open', opening);
    if (!opening) closePolaroid();
  });

  book.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const opening = !book.classList.contains('is-open');
      book.classList.toggle('is-open', opening);
      if (!opening) closePolaroid();
    }
  });

  document.addEventListener('click', (e) => {
    if (stage && !stage.contains(e.target)) {
      closePolaroid();
      book.classList.remove('is-open');
    }
  });
}

function runIntroCurtain() {
  const curtain = $('#introCurtain');
  if (!curtain) return;

  const params = new URLSearchParams(window.location.search);
  const forceIntro = params.get('intro') === '1';
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isWorkDeepLink = window.location.hash.startsWith('#work/');
  let alreadySeen = false;
  try {
    alreadySeen = sessionStorage.getItem('bon_intro_seen') === '1';
  } catch {
    alreadySeen = false;
  }

  if (reduced || isWorkDeepLink || (alreadySeen && !forceIntro)) {
    curtain.remove();
    return;
  }

  document.body.classList.add('is-intro-active');
  const fillEl = $('#introFill');
  const statusEl = $('#introStatus');
  const wordEl = $('#introWord');
  requestAnimationFrame(() => wordEl?.classList.add('is-in'));

  // Track REAL asset readiness: document.fonts + homepage project cover images
  const coverUrls = PORTFOLIO_DATA.projects.map((p) => p.cover).filter(Boolean);
  const totalTasks = coverUrls.length + 1;
  let completedTasks = 0;

  const markDone = () => {
    completedTasks = Math.min(totalTasks, completedTasks + 1);
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([
      document.fonts.ready,
      new Promise((r) => setTimeout(r, 320)),
    ]).then(markDone).catch(markDone);
  } else {
    markDone();
  }

  coverUrls.forEach((src) => {
    const img = new Image();
    img.src = src;
    if (img.decode) {
      img.decode().then(markDone).catch(markDone);
    } else {
      img.onload = markDone;
      img.onerror = markDone;
    }
  });

  // Safety cap so slow network never stalls the intro past 0.85s
  const start = performance.now();
  const minDuration = 340;
  let displayProgress = 0;
  let finished = false;

  const performMorph = () => {
    if (finished) return;
    finished = true;
    try {
      sessionStorage.setItem('bon_intro_seen', '1');
    } catch {
      // ignore storage errors
    }

    const targetEl = $('.hero-en');
    curtain.classList.add('is-morphing');

    const finalizeHandoff = (() => {
      let handedOff = false;
      return () => {
        if (handedOff) return;
        handedOff = true;
        // Reveal real .hero-en first, then remove curtain on the very next paint frame
        // so there is never a 1-frame blank flash or double-draw jump.
        document.body.classList.remove('is-intro-active', 'is-intro-landing');
        requestAnimationFrame(() => {
          curtain.remove();
        });
      };
    })();

    if (wordEl && targetEl) {
      // Lock wordEl at its settled natural position before measuring so no leftover translateY skews FLIP
      wordEl.style.transition = 'none';
      wordEl.style.transform = 'translate3d(0, 0, 0)';
      wordEl.style.opacity = '1';
      void wordEl.offsetWidth;

      const from = wordEl.getBoundingClientRect();
      const to = targetEl.getBoundingClientRect();
      const fromFs = parseFloat(getComputedStyle(wordEl).fontSize) || from.height;
      const toFs = parseFloat(getComputedStyle(targetEl).fontSize) || to.height;
      const s = fromFs > 0 ? toFs / fromFs : 1;
      const dx = to.left - from.left;
      const dy = to.top - from.top;

      // Clear inline transition override and start exact 0.78s GPU flight
      wordEl.style.transition = '';
      wordEl.classList.add('is-flying');
      void wordEl.offsetWidth;
      wordEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${s.toFixed(5)})`;

      wordEl.addEventListener(
        'transitionend',
        (ev) => {
          if (ev.propertyName === 'transform') finalizeHandoff();
        },
        { once: true }
      );
      // Fallback safety cap strictly AFTER the 780ms transition finishes
      setTimeout(finalizeHandoff, 840);
    } else {
      setTimeout(finalizeHandoff, 300);
    }

    // Stagger surrounding Hero copy & dock in as Bon glides home
    setTimeout(() => {
      document.body.classList.add('is-intro-landing');
    }, 140);
  };

  const tick = (now) => {
    const elapsed = now - start;
    const realRatio = completedTasks / totalTasks;
    const timeRatio = Math.min(1, elapsed / minDuration);
    const target = elapsed > 850 ? 1 : Math.min(realRatio, timeRatio);
    displayProgress += (target - displayProgress) * 0.24;
    if (target >= 1 && displayProgress > 0.97) displayProgress = 1;

    const pct = Math.round(displayProgress * 100);
    if (fillEl) fillEl.style.transform = `scaleX(${displayProgress.toFixed(4)})`;
    if (statusEl) statusEl.textContent = `${String(pct).padStart(3, '0')}%`;

    if (displayProgress < 1) {
      requestAnimationFrame(tick);
    } else {
      if (fillEl) fillEl.style.transform = 'scaleX(1)';
      if (statusEl) statusEl.textContent = '100%';
      setTimeout(performMorph, 60);
    }
  };

  requestAnimationFrame(tick);
}

if (dedicatedCaseId) {
  lang = 'zh';
  openModal(dedicatedCaseId, false);
} else {
  initTheme();
  renderAll();
  runIntroCurtain();
  bindEvents();
  
  const heroBon = $('#heroBon');
  if (heroBon) {
    heroBon.addEventListener('click', () => {
      heroBon.classList.remove('is-wave');
      void heroBon.offsetWidth;
      heroBon.classList.add('is-wave');
      clearTimeout(heroBon._waveTimer);
      heroBon._waveTimer = setTimeout(() => heroBon.classList.remove('is-wave'), 780);
    });
  }
  
  initHeroCanvas();
  initMagnetics();
  initSketchbookTilt();
  initDeepLink();
  setupScrollSpy();
  updateClock();
  setInterval(updateClock, 30000);
  
}
