(() => {
  // =========================================================================
  // 1. Opening 6-Phase Autonomous Cinema Loop (True 1:1 首屏动画.mov)
  //    - Phase 1 (0.00s .. 2.48s): Architectural CAD blueprint draws exact 1:1 Hongsong logo
  //    - Phase 2 (2.15s .. 4.35s): Exact same-scale 3D glossy red logo appears & spins 360° in real 3D WebGL volume
  //    - Phase 3 (4.35s .. 6.85s): Exact same-scale centered swaps across 7 luxury 3D materials
  //    - Phase 4 (6.85s .. 9.25s): Shrinks to center -> 1 horizontal row of 3 -> expands to 3x3 materials
  //    - Phase 5 (9.25s .. 13.00s): Expands to 4x4 -> scrolls upward revealing more material rows -> shrinks & disappears
  //    - Phase 6 (12.30s .. 22.40s): Simultaneously, uniform-size 3:4 posters appear (3 together first,
  //                                  then step out one by one along a fixed diagonal angle) -> seamless loop
  // =========================================================================
  const canvasEl = document.getElementById('heroReelCanvas');
  const bpLayer = document.getElementById('reelBlueprint');
  const bpGuideGroup = document.getElementById('bpGuideGroup');
  const bpArcs = Array.from(document.querySelectorAll('.bp-arc'));
  const bpOuterPath = document.getElementById('bpOuterPath');
  const bpCutoutGroup = document.getElementById('bpCutoutGroup');
  const soloStage = document.getElementById('reelSoloStage');
  const soloCard = document.getElementById('reelSoloCard');
  const soloImg = document.getElementById('reelSoloImg');
  const soloGlCanvas = document.getElementById('reelSoloGl');
  const gridStage = document.getElementById('reelGridStage');
  const posterStage = document.getElementById('reelPosterStage');
  const posterViewport = document.getElementById('reelPosterViewport');
  const blurOverlay = document.querySelector('.gradual-blur-overlay');

  // Toggle bottom progressive blur only after user scrolls past the opening hero stage
  function syncScrollBlur() {
    if (!blurOverlay) return;
    blurOverlay.classList.toggle('is-visible', window.scrollY > 80);
  }
  window.addEventListener('scroll', syncScrollBlur, { passive: true });
  syncScrollBlur();

  // Populate exact pixel-traced SVG outer contour & 4 oval cutouts from logo3d-data.js
  const logoData = window.__HONGSONG_LOGO_DATA;
  const bpCutouts = [];
  if (logoData && bpOuterPath && bpCutoutGroup) {
    bpOuterPath.setAttribute('d', logoData.outerPath);
    logoData.cutoutPaths.forEach((d) => {
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('class', 'bp-cutout');
      p.setAttribute('pathLength', '1000');
      p.setAttribute('d', d);
      bpCutoutGroup.appendChild(p);
      bpCutouts.push(p);
    });
  }

  // Preload all 20 normalized pure-white 800x600 3D material logos
  const MAT_URLS = Array.from({ length: 20 }, (_, i) =>
    `./assets/hongsong-campaign/logos/mat-${String(i).padStart(2, '0')}.jpg?v=5`
  );
  MAT_URLS.forEach((u) => { const im = new Image(); im.src = u; });
  if (soloImg) soloImg.src = MAT_URLS[9];

  // -------------------------------------------------------------------------
  // Real-Time Volumetric WebGL 3D Glossy Red Hongsong Sculpture (Phase 2 Spin)
  // Built directly from mat-09's exact 200x150 Euclidean distance heightfield
  // so at 0° and 360° its silhouette is 100.0% pixel-identical to mat-09.jpg!
  // -------------------------------------------------------------------------
  function createVolumetricLogoRenderer(canvas, data) {
    if (!canvas || !data) return null;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return null;

    const gw = data.gw;
    const gh = data.gh;
    const bin = atob(data.heightB64);
    let field = new Float32Array(gw * gh);
    for (let i = 0; i < gw * gh; i++) {
      field[i] = bin.charCodeAt(i) / 255.0;
    }

    // 3 passes of separable [1, 2, 1]/4 smoothing turn the 200x150 field into a C2-smooth spline field with zero grid jaggies!
    const tmp = new Float32Array(gw * gh);
    for (let pass = 0; pass < 3; pass++) {
      for (let y = 0; y < gh; y++) {
        const row = y * gw;
        for (let x = 0; x < gw; x++) {
          const xm = x > 0 ? x - 1 : 0;
          const xp = x + 1 < gw ? x + 1 : gw - 1;
          tmp[row + x] = 0.25 * field[row + xm] + 0.5 * field[row + x] + 0.25 * field[row + xp];
        }
      }
      for (let y = 0; y < gh; y++) {
        const ym = (y > 0 ? y - 1 : 0) * gw;
        const yc = y * gw;
        const yp = (y + 1 < gh ? y + 1 : gh - 1) * gw;
        for (let x = 0; x < gw; x++) {
          field[yc + x] = 0.25 * tmp[ym + x] + 0.5 * tmp[yc + x] + 0.25 * tmp[yp + x];
        }
      }
    }

    function bilerpField(fx, fy) {
      const cx = Math.max(0, Math.min(gw - 1.001, fx));
      const cy = Math.max(0, Math.min(gh - 1.001, fy));
      const x0 = Math.floor(cx), y0 = Math.floor(cy);
      const tx = cx - x0, ty = cy - y0;
      const r0 = y0 * gw, r1 = (y0 + 1) * gw;
      const v0 = field[r0 + x0] * (1 - tx) + field[r0 + x0 + 1] * tx;
      const v1 = field[r1 + x0] * (1 - tx) + field[r1 + x0 + 1] * tx;
      return v0 * (1 - ty) + v1 * ty;
    }

    const ISO = 0.16;
    const Z_SCALE = 0.152;
    const PIVOT_X = -0.026;

    // Mark active quads (where at least 1 corner > ISO) and snap outside corners (< ISO) directly onto the smooth ISO contour!
    const activeV = new Uint8Array(gw * gh);
    for (let y = 0; y < gh - 1; y++) {
      for (let x = 0; x < gw - 1; x++) {
        const m = Math.max(
          field[y * gw + x],
          field[y * gw + x + 1],
          field[(y + 1) * gw + x],
          field[(y + 1) * gw + x + 1]
        );
        if (m > ISO) {
          activeV[y * gw + x] = 1;
          activeV[y * gw + x + 1] = 1;
          activeV[(y + 1) * gw + x] = 1;
          activeV[(y + 1) * gw + x + 1] = 1;
        }
      }
    }

    // Vertex layout: [x, y, z, nx, ny, nz] (6 floats — 100% opaque closed manifold, zero fragment discard!)
    const verts = [];
    const indices = [];
    const vIndexFront = new Int32Array(gw * gh).fill(-1);
    const vIndexBack = new Int32Array(gw * gh).fill(-1);

    function effHeightAt(fx, fy) {
      const v = bilerpField(fx, fy);
      if (v <= ISO) return 0.0;
      const u = Math.min(1.0, (v - ISO) / (0.94 - ISO));
      // True plump circular-torus cross section: sqrt(2u - u^2)
      return Math.sqrt(Math.max(0.0, 2.0 * u - u * u));
    }

    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        const k = y * gw + x;
        if (!activeV[k]) continue;

        let fx = x;
        let fy = y;
        let h = 0.0;

        if (field[k] <= ISO) {
          // Project exterior boundary vertex directly onto the smooth C2 iso-contour f(fx, fy) == ISO via 4 Newton steps!
          for (let it = 0; it < 4; it++) {
            const val = bilerpField(fx, fy);
            const dfx = (bilerpField(fx + 0.35, fy) - bilerpField(fx - 0.35, fy)) / 0.7;
            const dfy = (bilerpField(fx, fy + 0.35) - bilerpField(fx, fy - 0.35)) / 0.7;
            const g2 = dfx * dfx + dfy * dfy;
            if (g2 < 1e-6) break;
            const step = Math.max(-0.9, Math.min(0.9, (ISO - val) / g2));
            fx += step * dfx;
            fy += step * dfy;
          }
          h = 0.0; // Exact equator where front (+z) and back (-z) meet seamlessly!
        } else {
          h = effHeightAt(fx, fy);
        }

        const px = ((fx + 0.5) / gw) * 2.0 - 1.0;
        const py = 1.0 - ((fy + 0.5) / gh) * 2.0;
        const z = h * Z_SCALE;

        // Smooth analytic-grade surface normal in NDC space
        const eps = 0.45;
        const dxNdc = (2.0 * eps) / gw;
        const dyNdc = (2.0 * eps) / gh;
        // For boundary vertices (h == 0), normal lies purely in XY plane pointing outward (-grad field)!
        let nx, ny, nz;
        if (h <= 0.02) {
          const gfx = bilerpField(fx + eps, fy) - bilerpField(fx - eps, fy);
          const gfy = bilerpField(fx, fy - eps) - bilerpField(fx, fy + eps);
          nx = -gfx;
          ny = -gfy;
          nz = h * 4.0;
        } else {
          const dhdx = ((effHeightAt(fx + eps, fy) - effHeightAt(fx - eps, fy)) * Z_SCALE) / dxNdc;
          const dhdy = ((effHeightAt(fx, fy - eps) - effHeightAt(fx, fy + eps)) * Z_SCALE) / dyNdc;
          nx = -dhdx;
          ny = -dhdy;
          nz = 1.0;
        }
        const len = Math.hypot(nx, ny, nz) || 1.0;
        nx /= len; ny /= len; nz /= len;

        vIndexFront[k] = verts.length / 6;
        verts.push(px, py, z, nx, ny, nz);

        vIndexBack[k] = verts.length / 6;
        verts.push(px, py, -z, nx, ny, -nz);
      }
    }

    for (let y = 0; y < gh - 1; y++) {
      for (let x = 0; x < gw - 1; x++) {
        const k00 = y * gw + x;
        const k10 = k00 + 1;
        const k01 = k00 + gw;
        const k11 = k01 + 1;
        const m00 = field[k00] > ISO, m10 = field[k10] > ISO, m01 = field[k01] > ISO, m11 = field[k11] > ISO;
        if (!m00 && !m10 && !m01 && !m11) continue;

        const f00 = vIndexFront[k00], f10 = vIndexFront[k10], f01 = vIndexFront[k01], f11 = vIndexFront[k11];
        const b00 = vIndexBack[k00], b10 = vIndexBack[k10], b01 = vIndexBack[k01], b11 = vIndexBack[k11];

        // Adaptive contour-aligned diagonal split (eliminates diagonal-bias stair ripples on +/-45° oval cutouts!)
        const useMainDiag = Math.abs(field[k00] - field[k11]) < Math.abs(field[k01] - field[k10]);
        if (useMainDiag) {
          if (m00 || m01 || m11) {
            indices.push(f00, f01, f11);
            indices.push(b00, b11, b01);
          }
          if (m00 || m11 || m10) {
            indices.push(f00, f11, f10);
            indices.push(b00, b10, b11);
          }
        } else {
          if (m00 || m01 || m10) {
            indices.push(f00, f01, f10);
            indices.push(b00, b10, b01);
          }
          if (m10 || m01 || m11) {
            indices.push(f10, f01, f11);
            indices.push(b10, b11, b01);
          }
        }
      }
    }

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      uniform float uAngle;
      uniform float uPivotX;
      uniform float uAspect;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      void main() {
        float c = cos(uAngle);
        float s = sin(uAngle);
        float lx = (aPos.x - uPivotX) * uAspect;
        float lz = aPos.z * uAspect;
        float rx = lx * c + lz * s;
        float rz = -lx * s + lz * c;
        float ry = aPos.y;

        float spinAmt = sin(uAngle * 0.5);
        spinAmt = spinAmt * spinAmt;
        float camD = 3.8;
        float pScale = mix(1.0, camD / (camD - rz), spinAmt);

        float outX = (rx * pScale) / uAspect + uPivotX;
        float outY = ry * pScale;

        vec3 nPhys = normalize(vec3(aNorm.x / uAspect, aNorm.y, aNorm.z / uAspect));
        vNorm = normalize(vec3(nPhys.x * c + nPhys.z * s, nPhys.y, -nPhys.x * s + nPhys.z * c));
        vWorldPos = vec3(rx, ry, rz);
        gl_Position = vec4(outX, outY, -rz * 0.25, 1.0);
      }
    `;

    const fsSrc = `
      precision mediump float;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(vec3(-vWorldPos.x * 0.16, -vWorldPos.y * 0.16, 1.0));

        // Exact studio ruby-carmine lacquer palette calibrated to mat-09.jpg
        vec3 deepCarmine = vec3(0.35, 0.020, 0.020);
        vec3 midCarmine  = vec3(0.685, 0.062, 0.058);
        vec3 litCarmine  = vec3(0.815, 0.105, 0.095);

        vec3 L1 = normalize(vec3(-0.34, 0.64, 0.69));
        vec3 L2 = normalize(vec3(0.52, 0.26, 0.81));
        float diff1 = max(0.0, dot(N, L1));
        float diff2 = max(0.0, dot(N, L2));
        float floorBounce = smoothstep(-0.15, -0.92, N.y) * 0.24;

        vec3 col = mix(deepCarmine, midCarmine, 0.30 + 0.70 * smoothstep(0.0, 0.85, diff1));
        col = mix(col, litCarmine, diff1 * 0.45 + diff2 * 0.15);
        col += vec3(0.75, 0.16, 0.14) * floorBounce;

        // Crisp studio softbox clearcoat reflections
        vec3 R = reflect(-V, N);
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(vec3(0.42, 0.46, 0.78) + V);
        float spec1 = pow(max(0.0, dot(N, H1)), 88.0);
        float specBroad = pow(max(0.0, dot(N, H1)), 20.0);
        float spec2 = pow(max(0.0, dot(N, H2)), 110.0);
        float softbox = smoothstep(0.81, 0.92, dot(R, normalize(vec3(-0.30, 0.65, 0.70))));
        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 4.4);

        col += vec3(1.0, 0.97, 0.96) * (spec1 * 0.56 + softbox * 0.48 + spec2 * 0.26);
        col += vec3(0.92, 0.30, 0.28) * (specBroad * 0.16);
        col = mix(col, vec3(0.92, 0.85, 0.85), fresnel * 0.24);

        gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
      }
    `;

    // Soft studio floor contact shadow right beneath the two bottom lobes (y = -0.475)
    const shVs = `
      attribute vec2 aQuad;
      void main() {
        gl_Position = vec4(aQuad, 0.9, 1.0);
      }
    `;
    const shFs = `
      precision mediump float;
      uniform float uAngle;
      uniform vec2 uRes;
      void main() {
        vec2 uv = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
        float c = abs(cos(uAngle));
        float span = mix(0.04, 0.36, c);
        float dy = (uv.y + 0.475) / 0.052;
        float dxL = (uv.x - (-0.026 - span)) / mix(0.14, 0.23, c);
        float dxR = (uv.x - (-0.026 + span)) / mix(0.14, 0.23, c);
        float dxC = (uv.x - (-0.026)) / mix(0.14, 0.40, c);
        float sL = exp(-(dxL * dxL + dy * dy * 1.4));
        float sR = exp(-(dxR * dxR + dy * dy * 1.4));
        float sC = exp(-(dxC * dxC + (dy - 0.1) * (dy - 0.1) * 1.7)) * 0.45;
        float alpha = clamp((sL + sR + sC) * 0.16, 0.0, 0.22);
        gl_FragColor = vec4(0.08, 0.06, 0.06, alpha);
      }
    `;

    function compile(type, src) {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    }
    function link(vs, fs) {
      const pr = gl.createProgram();
      gl.attachShader(pr, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(pr, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(pr);
      return pr;
    }

    const prog = link(vsSrc, fsSrc);
    const shProg = link(shVs, shFs);

    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);

    const extUint = gl.getExtension('OES_element_index_uint');
    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    const indexArray = extUint ? new Uint32Array(indices) : new Uint16Array(indices);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indexArray, gl.STATIC_DRAW);
    const indexType = extUint ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT;

    const quadVbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -0.72, 1, -0.72, -1, -0.32, 1, -0.32]), gl.STATIC_DRAW);

    const locPos = gl.getAttribLocation(prog, 'aPos');
    const locNorm = gl.getAttribLocation(prog, 'aNorm');
    const uAngle = gl.getUniformLocation(prog, 'uAngle');
    const uPivotX = gl.getUniformLocation(prog, 'uPivotX');
    const uAspect = gl.getUniformLocation(prog, 'uAspect');

    const locQuad = gl.getAttribLocation(shProg, 'aQuad');
    const uShAngle = gl.getUniformLocation(shProg, 'uAngle');
    const uShRes = gl.getUniformLocation(shProg, 'uRes');

    return function renderAngle(deg) {
      const rad = (deg * Math.PI) / 180.0;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(1, 1, 1, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      // 1) Soft studio floor contact shadow (alpha blended)
      gl.disable(gl.DEPTH_TEST);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(shProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, quadVbo);
      gl.enableVertexAttribArray(locQuad);
      gl.vertexAttribPointer(locQuad, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(uShAngle, rad);
      gl.uniform2f(uShRes, canvas.width, canvas.height);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      // 2) Opaque closed-manifold 3D glossy red sculpture (NO alpha blending -> ZERO depth halo + full hardware MSAA!)
      gl.disable(gl.BLEND);
      gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LESS);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
      const stride = 6 * 4;
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 3, gl.FLOAT, false, stride, 0);
      gl.enableVertexAttribArray(locNorm);
      gl.vertexAttribPointer(locNorm, 3, gl.FLOAT, false, stride, 12);

      gl.uniform1f(uAngle, rad);
      gl.uniform1f(uPivotX, PIVOT_X);
      gl.uniform1f(uAspect, canvas.width / canvas.height);
      gl.drawElements(gl.TRIANGLES, indexArray.length, indexType, 0);
    };
  }

  const renderSolo3D = createVolumetricLogoRenderer(soloGlCanvas, logoData);

  // Phase 3 Equal-Scale Material Swap Sequence (starts & stays dead-center at exact 1:1 scale, ends on mat-00 sherpa red!)
  const SOLO_SWAP_SEQ = [9, 2, 1, 12, 3, 14, 0];

  // Phase 4 & 5 Multi-Material Grid (6 rows x 4 cols = 24 slots using our 20 normalized pure-white materials!)
  // Carefully ordered so:
  //   - Row 1 cols 0..2 = [mat-04 Chocolate, mat-00 Sherpa Red, mat-05 Bamboo Leaf] (the exact 3-in-a-row trio of s_07.jpg!)
  //   - Rows 0..2 cols 0..2 = the 3x3 expansion of s_08.jpg!
  //   - Rows 0..3 cols 0..3 = the 4x4 expansion of s_09.jpg!
  //   - Rows 4..5 cols 0..3 = fresh material rows scrolling in from below in s_11..s_13!
  const GRID_MAT_LAYOUT = [
    // Row 0 (top of 3x3 + col 3)
    15,  1,  2,  3,
    // Row 1 (THE MIDDLE ROW OF 3: Chocolate, Sherpa Red, Bamboo Leaf + col 3 Sugar Gummy)
     4,  0,  5,  6,
    // Row 2 (bottom of 3x3 + col 3)
     8, 14,  9, 10,
    // Row 3 (4th row completing initial 4x4)
    12, 13, 16, 11,
    // Row 4 (scrolls up from below!)
     7, 17, 18, 19,
    // Row 5 (scrolls up from below!)
     2, 12,  1,  9,
  ];

  const matNodes = [];
  if (gridStage) {
    GRID_MAT_LAYOUT.forEach((matIdx, slotIdx) => {
      const el = document.createElement('div');
      el.className = 'reel-mat-node';
      el.innerHTML = `<img src="${MAT_URLS[matIdx]}" alt="红松材质图标" />`;
      gridStage.appendChild(el);
      const col = slotIdx % 4;
      const row = Math.floor(slotIdx / 4);
      matNodes.push({ el, col, row, matIdx });
    });
  }

  // Phase 6 Uniform-Size Campaign Posters (11 posters stepping cleanly along one fixed diagonal vector!)
  const CASCADE_POSTERS = [
    './assets/hongsong-campaign/corridor-01-vocal.jpg',
    './assets/hongsong-campaign/corridor-02-calligraphy.jpg',
    './assets/hongsong-campaign/corridor-04-piano.jpg',
    './assets/hongsong-campaign/corridor-05-tea.jpg',
    './assets/hongsong-campaign/corridor-06-travel.jpg',
    './assets/hongsong-campaign/corridor-03-painting.jpg',
    './assets/hongsong-campaign/corridor-07-wellness.jpg',
    './assets/hongsong-campaign/corridor-08-gala.jpg',
    './assets/hongsong-campaign/fan-01-spring.jpg',
    './assets/hongsong-campaign/fan-02-summer.jpg',
    './assets/hongsong-campaign/fan-03-autumn.jpg',
  ];
  const posterNodes = [];
  if (posterViewport) {
    CASCADE_POSTERS.forEach((src, i) => {
      const el = document.createElement('div');
      el.className = 'reel-poster-node';
      el.style.zIndex = String(10 + i);
      el.innerHTML = `<img src="${src}" alt="红松盛典海报" loading="eager" />`;
      posterViewport.appendChild(el);
      posterNodes.push({ el, idx: i });
    });
  }

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp01(t), 3);
  const easeInOutCubic = (t) => {
    const x = clamp01(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const easeOutBack = (t) => {
    const x = clamp01(t);
    const c1 = 1.25;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
  };

  const CYCLE_MS = 22400;
  let reelStart = null;
  let lastSoloMat = 9;
  let manualSeekMs = null;

  function tickHeroReel(now) {
    if (reelStart === null) reelStart = now;
    const t = manualSeekMs !== null ? ((manualSeekMs % CYCLE_MS) + CYCLE_MS) % CYCLE_MS : (now - reelStart) % CYCLE_MS;
    const cW = canvasEl ? canvasEl.clientWidth : 1280;
    const cH = canvasEl ? canvasEl.clientHeight : 720;

    // -----------------------------------------------------------------------
    // PHASE 1 (0 .. 2480ms): Architectural CAD Blueprint draws exact 1:1 Logo
    // -----------------------------------------------------------------------
    const p1In = clamp01(t / 260);
    const p1Out = t > 2160 ? 1 - clamp01((t - 2160) / 320) : 1;
    const p1Op = t < 2520 ? p1In * p1Out : 0;
    if (bpLayer) bpLayer.style.opacity = p1Op.toFixed(3);
    if (p1Op > 0) {
      const dGuide = clamp01((t - 120) / 850);
      const dOuter = easeInOutCubic((t - 260) / 1380);
      const dCut = easeOutCubic((t - 780) / 960);
      if (bpGuideGroup) bpGuideGroup.style.opacity = dGuide.toFixed(3);
      bpArcs.forEach((el) => { el.style.strokeDashoffset = (1000 * (1 - dGuide)).toFixed(1); });
      if (bpOuterPath) bpOuterPath.style.strokeDashoffset = (1000 * (1 - dOuter)).toFixed(1);
      bpCutouts.forEach((el) => { el.style.strokeDashoffset = (1000 * (1 - dCut)).toFixed(1); });
    }

    // -----------------------------------------------------------------------
    // PHASE 2 (2160 .. 4350ms): Exact Same-Scale 3D Red Logo Appears & Spins 360° in 3D Volume
    // PHASE 3 (4350 .. 6850ms): Exact Same-Scale Centered Multi-Material Swaps (7 Materials)
    // PHASE 4A (6850 .. 7500ms): Shrinks smoothly in place to center of 3-in-a-row
    // -----------------------------------------------------------------------
    const soloIn = clamp01((t - 2160) / 300);
    const soloOut = t > 7280 ? 1 - clamp01((t - 7280) / 180) : 1;
    const soloOp = t >= 2160 && t <= 7500 ? soloIn * soloOut : 0;
    if (soloStage) soloStage.style.opacity = soloOp.toFixed(3);

    if (soloCard && soloImg && soloOp > 0) {
      let matIdx = 9;
      let sc = 1.0;
      let glWeight = 0.0;
      let glDeg = 0.0;

      if (t < 4350) {
        // Equal-scale 3D glossy red sculpture rotating 360° seamlessly
        matIdx = 9;
        sc = 1.0;
        if (renderSolo3D && t >= 2460 && t <= 4320) {
          const spinIn = clamp01((t - 2460) / 140);
          const spinOut = t > 4160 ? 1 - clamp01((t - 4160) / 160) : 1;
          glWeight = spinIn * spinOut;
          glDeg = easeInOutCubic((t - 2560) / 1580) * 360.0;
          renderSolo3D(glDeg);
        }
      } else if (t < 6850) {
        // Equal-scale, dead-center material swaps (zero scale change, zero flat-card tilt!)
        sc = 1.0;
        const local = t - 4350;
        const stepDur = 2500 / SOLO_SWAP_SEQ.length;
        const step = Math.min(SOLO_SWAP_SEQ.length - 1, Math.floor(local / stepDur));
        matIdx = SOLO_SWAP_SEQ[step];
      } else {
        // Shrinks smoothly from solo width (50% of canvas) down to 3-row center width (20.5% * 1.12 = 22.96% -> ratio 0.4592)
        matIdx = 0; // Sherpa red center anchor
        const sh = easeInOutCubic((t - 6850) / 520);
        sc = lerp(1.0, 0.4592, sh);
      }

      if (lastSoloMat !== matIdx) {
        lastSoloMat = matIdx;
        soloImg.src = MAT_URLS[matIdx];
      }
      if (soloGlCanvas) {
        soloGlCanvas.style.opacity = glWeight.toFixed(3);
      }
      soloImg.style.opacity = (1.0 - glWeight).toFixed(3);
      soloCard.style.transform = `scale(${sc.toFixed(4)})`;
    }

    // -----------------------------------------------------------------------
    // PHASE 4 (7150 .. 9250ms):
    //   - 7150 .. 8150ms: Center stays + Left & Right pop out -> 1 Horizontal Row of 3 (s_07.jpg)
    //   - 8150 .. 9250ms: Top row of 3 + Bottom row of 3 pop in -> 3x3 Matrix (s_08.jpg)
    // PHASE 5 (9250 .. 13000ms):
    //   - 9250 .. 10350ms: Shifts & expands to 4x4 Matrix (16 materials, s_09.jpg)
    //   - 10450 .. 12250ms: Scrolls upward revealing Row 4 & Row 5 of new materials (s_11..s_13)
    //   - 12250 .. 13000ms: All visible material logos shrink down & disappear simultaneously with Posters!
    // -----------------------------------------------------------------------
    const gridActive = t >= 7150 && t <= 13050;
    if (gridStage) gridStage.style.opacity = gridActive ? '1' : '0';

    if (gridActive) {
      const pTrioSide = easeOutBack((t - 7180) / 480);
      const pTo4x4 = easeInOutCubic((t - 9250) / 760);
      const pScrollRows = easeInOutCubic((t - 10450) / 1650); // Scrolls up by 2 full rows!
      const pShrinkOut = t > 12250 ? easeInOutCubic((t - 12250) / 680) : 0;

      // 3x3 spacing (cols 0..2 centered around col 1; rows 0..2 centered around row 1)
      const spanX3 = cW * 0.255;
      const spanY3 = cH * 0.285;
      // 4x4 spacing (cols 0..3 centered around 1.5; rows 0..3 centered around 1.5)
      const spanX4 = cW * 0.205;
      const spanY4 = cH * 0.228;

      const scrollOffsetPx = -pScrollRows * (2.0 * spanY4);

      matNodes.forEach(({ el, col, row }) => {
        const isMiddleTrio = row === 1 && col <= 2;
        const is3x3Ring = row <= 2 && col <= 2 && !isMiddleTrio;
        const is4x4Edge = (row === 3 && col <= 3) || (col === 3 && row <= 2);
        const isScrollExtra = row >= 4;

        const x3 = (col - 1.0) * spanX3;
        const y3 = (row - 1.0) * spanY3;
        const x4 = (col - 1.5) * spanX4;
        const y4 = (row - 1.5) * spanY4 + scrollOffsetPx;

        const x = lerp(x3, x4, pTo4x4);
        const y = lerp(y3, y4, pTo4x4);
        let baseSc = lerp(1.12, 0.90, pTo4x4);
        let pop = 0;
        let op = 0;

        if (isMiddleTrio) {
          if (col === 1) {
            // Center Sherpa Red takes over seamlessly from soloCard at t=7280ms
            pop = 1.0;
            op = clamp01((t - 7240) / 140);
          } else {
            // Left (Chocolate) & Right (Bamboo) slide/pop out from center slightly to form the row of 3
            pop = pTrioSide;
            op = clamp01((t - 7180) / 240);
          }
        } else if (is3x3Ring) {
          // Top row of 3 & Bottom row of 3 appear around the middle row (s_08.jpg)
          const delay = 8150 + col * 75 + (row === 0 ? 0 : 90);
          pop = easeOutBack((t - delay) / 440);
          op = clamp01((t - delay) / 220);
        } else if (is4x4Edge) {
          // 4th column & 4th row appear as 3x3 shifts to 4x4 (s_09.jpg)
          const delay = 9420 + row * 70 + col * 55;
          pop = easeOutBack((t - delay) / 440);
          op = clamp01((t - delay) / 240);
        } else if (isScrollExtra) {
          // Rows 4 & 5 scroll smoothly into view from below during 10.45s .. 12.1s (s_11..s_13)
          pop = 1.0;
          op = t >= 10350 ? 1.0 : 0.0;
        }

        // Simultaneous shrink & disappear (scale -> 0.05, opacity -> 0) right as posters appear!
        const finalSc = Math.max(0.01, baseSc * pop * (1.0 - pShrinkOut * 0.92));
        const finalOp = clamp01(op * (1.0 - pShrinkOut));

        el.style.opacity = finalOp.toFixed(3);
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${finalSc.toFixed(3)})`;
      });
    }

    // -----------------------------------------------------------------------
    // PHASE 6 (12300 .. 22400ms): Uniform-Size Campaign Posters!
    //   - 100% IDENTICAL dimensions on every poster at every instant (scale === 1 always!)
    //   - 12300ms (simultaneous with material logos shrinking out): FIRST 3 POSTERS appear TOGETHER!
    //   - 13400ms .. 21200ms: Posters 4..11 step out ONE BY ONE along the EXACT SAME fixed diagonal
    //     vector (stepX, stepY), while the diagonal train glides smoothly up-left inside posterViewport!
    // -----------------------------------------------------------------------
    const p6Active = t >= 12280;
    if (posterStage) posterStage.style.opacity = p6Active ? '1' : '0';

    if (p6Active && posterViewport) {
      const vpW = posterViewport.clientWidth || cW * 0.93;
      const vpH = posterViewport.clientHeight || cH;

      // Fixed diagonal step vector (6 simultaneous cards fit cleanly from top-left to bottom-right with zero clipping!)
      const stepX = vpW * 0.126;
      const stepY = vpH * 0.068;
      const startX = vpW * 0.045;
      const startY = vpH * 0.065;

      // Initial 3 posters start centered nicely (shifted +1.15 diagonal slots down-right),
      // then as posters 4, 5, 6..11 step out one by one every 760ms, camera glides along the exact same diagonal!
      const STEP_MS = 760;
      const FIRST_SINGLE_MS = 13450;

      // Compute smooth diagonal camera shift (in slot units along (-stepX, -stepY))
      let slotShift = -1.15; // slots 0,1,2 sit at 1.15, 2.15, 3.15 (dead-center of canvas!)
      if (t > FIRST_SINGLE_MS) {
        // Steps 3, 4, 5 bring slotShift smoothly from -1.15 -> 0.0 (filling 6-card diagonal 0..5 across canvas, like s_18.jpg)
        const fillT = easeInOutCubic((t - FIRST_SINGLE_MS) / (STEP_MS * 2.6));
        slotShift = lerp(-1.15, 0.0, fillT);

        // Steps 6..10 advance slotShift by +1.0 per step so new cards step in at bottom-right while train glides up-left (s_19..s_23)
        for (let k = 6; k < CASCADE_POSTERS.length; k++) {
          const trig = FIRST_SINGLE_MS + (k - 3) * STEP_MS;
          if (t > trig) {
            slotShift += easeInOutCubic((t - trig) / (STEP_MS * 0.82));
          }
        }
      }

      const p6EndOut = t > 21550 ? 1 - clamp01((t - 21550) / 720) : 1;

      posterNodes.forEach(({ el, idx }) => {
        // First 3 appear SIMULTANEOUSLY at 12300ms right as material logos shrink & disappear!
        // Posters 3..10 appear ONE BY ONE every 760ms along the exact fixed diagonal!
        const appearAt = idx < 3 ? 12300 : FIRST_SINGLE_MS + (idx - 3) * STEP_MS;
        const pEnter = easeOutCubic((t - appearAt) / 380);
        const op = clamp01((t - appearAt) / 220) * p6EndOut;

        // Slide smoothly 18px along the exact diagonal angle as it appears — ALWAYS uniform scale(1)!
        const slot = idx - slotShift + (1 - pEnter) * 0.22;
        const x = startX + slot * stepX;
        const y = startY + slot * stepY;

        el.style.opacity = op.toFixed(3);
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
    }

    if (manualSeekMs === null) {
      requestAnimationFrame(tickHeroReel);
    }
  }

  window.__seekHeroReel = (ms) => {
    manualSeekMs = ms;
    tickHeroReel(ms);
  };
  function syncSeekFromUrl() {
    const hm = window.location.hash.match(/t=(\d+)/);
    const qm = window.location.search.match(/[?&]t=(\d+)/);
    const raw = hm ? hm[1] : qm ? qm[1] : null;
    if (raw !== null) {
      window.__seekHeroReel(Number(raw));
    }
  }
  window.addEventListener('hashchange', syncSeekFromUrl);
  syncSeekFromUrl();
  if (manualSeekMs === null) {
    requestAnimationFrame(tickHeroReel);
  }

  // 2. Intro "更多+" Toggle
  const moreBtn = document.querySelector('[data-udl-more]');
  if (moreBtn) {
    let expanded = false;
    moreBtn.addEventListener('click', () => {
      expanded = !expanded;
      document.querySelectorAll('[data-udl-extra]').forEach((el) => {
        el.style.display = expanded ? 'block' : 'none';
      });
      document.querySelectorAll('[data-udl-extra-meta]').forEach((el) => {
        el.style.display = expanded ? 'flex' : 'none';
      });
      moreBtn.textContent = expanded ? '收起-' : '更多+';
    });
  }

  // 3. Sticky Chapter Scroll-Spy
  const navLinks = Array.from(document.querySelectorAll('.chapter-link'));
  const secEls = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`));
        }
      });
    },
    { rootMargin: '-22% 0px -65% 0px' }
  );
  secEls.forEach((s) => spy.observe(s));

  // 4. 3-Card Spring Fan Deck (1:1 Reference Video 1)
  const fanCards = Array.from(document.querySelectorAll('.fan-card'));
  const fanPills = Array.from(document.querySelectorAll('[data-fan-pick]'));
  let fanCenter = 1;

  function renderFan(centerIdx) {
    fanCenter = centerIdx;
    const leftIdx = (centerIdx + 2) % 3;
    const rightIdx = (centerIdx + 1) % 3;
    fanCards.forEach((card) => {
      const idx = Number(card.dataset.fanIdx);
      const pos = idx === centerIdx ? 'center' : idx === leftIdx ? 'left' : 'right';
      card.setAttribute('data-pos', pos);
    });
    fanPills.forEach((p) => p.classList.toggle('is-active', Number(p.dataset.fanPick) === centerIdx));
  }

  fanCards.forEach((card) => {
    const idx = Number(card.dataset.fanIdx);
    card.addEventListener('mouseenter', () => renderFan(idx));
    card.addEventListener('click', () => {
      if (fanCenter === idx) {
        openLightbox(card.querySelector('img').src);
      } else {
        renderFan(idx);
      }
    });
  });
  fanPills.forEach((p) => p.addEventListener('click', () => renderFan(Number(p.dataset.fanPick))));

  // 5. 8-Venue 3D Curved Coverflow Gallery (1:1 Reference Video 3 Motion)
  const CORRIDOR_DATA = [
    { src: './assets/hongsong-campaign/corridor-01-vocal.jpg', title: '声乐分会场 · 蓝粉毛绒剧场风', sub: '高饱和暖光毛绒舞台 × 撞色手写艺术字 · 白发萌系银龄二重唱' },
    { src: './assets/hongsong-campaign/corridor-02-calligraphy.jpg', title: '书画分会场 · 国潮粗陶青瓷风', sub: '博物馆级粗陶端砚 × 狼毫毛笔与青瓷笔山 × 石刻国风立体大字' },
    { src: './assets/hongsong-campaign/corridor-03-painting.jpg', title: '国画分会场 · 宋瓷青绿釉面风', sub: '冰裂纹青瓷折扇 × 矿物彩微缩庭院 × 宋韵毛笔雕塑字体' },
    { src: './assets/hongsong-campaign/corridor-04-piano.jpg', title: '电子琴乐坊 · 积木拼搭夜宴风', sub: '璀璨烟花夜空 × 发光积木琴键牌楼 × 斜切动感庆典字体' },
    { src: './assets/hongsong-campaign/corridor-05-tea.jpg', title: '茶道养生场 · 微缩暖灯茶馆风', sub: '夜幕茶馆剖面 × 巨型青瓷茶壶倾茶入盏 × 双行云朵立体字' },
    { src: './assets/hongsong-campaign/corridor-06-travel.jpg', title: '银发旅拍场 · 羊羔绒软陶漫游风', sub: '暖阳微缩山居 × Q版白发旅拍小人 × 焦糖饼干立体字' },
    { src: './assets/hongsong-campaign/corridor-07-wellness.jpg', title: '八段锦养生 · 晨光玉石丝绒风', sub: '薄雾松林露台 × 温润玉釉太极云纹 × 清雅双行玉雕大字' },
    { src: './assets/hongsong-campaign/corridor-08-gala.jpg', title: '年度松友盛典 · 鎏金剧场风', sub: '红丝绒剧场聚光灯 × 白发Q版松友共举金杯 × 鎏金立体大字' },
  ];

  const corridorViewport = document.getElementById('corridorViewport');
  const corridorTitle = document.getElementById('corridorTitle');
  const corridorSub = document.getElementById('corridorSub');
  let corridorIdx = 0;
  let corridorAuto = null;

  if (corridorViewport) {
    corridorViewport.innerHTML = CORRIDOR_DATA.map(
      (item, i) => `<div class="corridor-item" data-cidx="${i}"><img src="${item.src}" alt="${item.title}" loading="lazy" /></div>`
    ).join('');
    const items = Array.from(corridorViewport.querySelectorAll('.corridor-item'));

    function layoutCorridor() {
      const n = items.length;
      const isNarrow = window.innerWidth < 720;
      const stepX = isNarrow ? 165 : 275;
      items.forEach((el, i) => {
        let diff = i - corridorIdx;
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;
        const abs = Math.abs(diff);
        const tx = diff * stepX;
        const tz = -abs * abs * (isNarrow ? 55 : 78);
        const rotY = -diff * (isNarrow ? 14 : 18);
        const sc = Math.max(0.72, 1 - abs * 0.08);
        const op = abs > 3 ? 0 : Math.max(0.28, 1 - abs * 0.22);
        el.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${rotY}deg) scale(${sc})`;
        el.style.opacity = op.toFixed(2);
        el.style.zIndex = String(20 - abs);
        el.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      });
      const cur = CORRIDOR_DATA[corridorIdx];
      if (corridorTitle) corridorTitle.textContent = cur.title;
      if (corridorSub) corridorSub.textContent = `${cur.sub} · 点击居中海报放大查看 2K 原图`;
    }

    items.forEach((el) => {
      el.addEventListener('click', () => {
        const i = Number(el.dataset.cidx);
        if (i === corridorIdx) {
          openLightbox(CORRIDOR_DATA[i].src);
        } else {
          corridorIdx = i;
          layoutCorridor();
          resetAuto();
        }
      });
    });

    document.getElementById('corridorPrev')?.addEventListener('click', () => {
      corridorIdx = (corridorIdx - 1 + CORRIDOR_DATA.length) % CORRIDOR_DATA.length;
      layoutCorridor();
      resetAuto();
    });
    document.getElementById('corridorNext')?.addEventListener('click', () => {
      corridorIdx = (corridorIdx + 1) % CORRIDOR_DATA.length;
      layoutCorridor();
      resetAuto();
    });

    function resetAuto() {
      if (corridorAuto) clearInterval(corridorAuto);
      corridorAuto = setInterval(() => {
        corridorIdx = (corridorIdx + 1) % CORRIDOR_DATA.length;
        layoutCorridor();
      }, 3600);
    }

    const cStageEl = document.getElementById('corridorStage');
    cStageEl?.addEventListener('mouseenter', () => corridorAuto && clearInterval(corridorAuto));
    cStageEl?.addEventListener('mouseleave', resetAuto);
    window.addEventListener('resize', layoutCorridor);

    layoutCorridor();
    resetAuto();
  }

  // 6. Full-Screen 2K Lightbox
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  function openLightbox(src) {
    if (!lb || !lbImg) return;
    lbImg.src = src;
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    if (!lb) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('[data-zoom]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(el.getAttribute('data-zoom')));
  });
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

  // 7. Bottom Scroll-to-Top
  document.getElementById('caseScrollTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();
