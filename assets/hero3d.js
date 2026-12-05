// ============================================================================
// GenePharm — Full-Bleed Interactive 3D Biotech Hero Background
// Real-time Three.js WebGL scene featuring:
//   - Large realistic B-DNA double helix (continuous slow rotation)
//   - Floating pharmaceutical molecules (cyan, teal, soft blue, lavender)
//   - Floating glossy 3D pharmaceutical capsules
//   - Depth-of-field atmospheric bokeh & drifting molecular micro-particles
//   - Layered mouse-parallax (pointer-events: none so UI stays unobstructed)
//   - Graceful 2D Canvas / SVG fallback when WebGL is unavailable
// ============================================================================

(function () {
  'use strict';

  function initGenePharmHero3D() {
    const container = document.getElementById('hero-3d-container');
    const canvas = document.getElementById('hero-3d-canvas');
    const fallbackEl = document.getElementById('hero-3d-fallback');
    if (!container || !canvas) return;

    if (typeof THREE === 'undefined' || !isWebGLAvailable()) {
      activateFallbackVisual(container, canvas, fallbackEl);
      return;
    }

    try {
      bootFullBleedHeroScene(container, canvas, fallbackEl);
    } catch (err) {
      console.warn('GenePharm Hero 3D fallback activated:', err);
      activateFallbackVisual(container, canvas, fallbackEl);
    }
  }

  function isWebGLAvailable() {
    try {
      const c = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (c.getContext('webgl2') || c.getContext('webgl') || c.getContext('experimental-webgl'))
      );
    } catch (_) {
      return false;
    }
  }

  // Procedural studio softbox environment map for glossy/translucent ceramic reflections
  function createBiotechStudioEnv(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xf2f9fa);

    const panels = [
      { pos: [0, 10, 3], rot: [Math.PI / 2, 0, 0], color: 0xffffff, size: [22, 22] },
      { pos: [-11, 2, 3], rot: [0, Math.PI / 2, 0], color: 0xb9e2df, size: [16, 12] },
      { pos: [11, 3, -1], rot: [0, -Math.PI / 2, 0], color: 0xcbe4f9, size: [16, 12] },
      { pos: [4, -4, -9], rot: [0, 0, 0], color: 0xd6d9f5, size: [14, 10] }, // soft lavender rim
      { pos: [0, -9, 0], rot: [-Math.PI / 2, 0, 0], color: 0xeaf5f6, size: [22, 22] }
    ];

    panels.forEach(p => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      mesh.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
      envScene.add(mesh);
    });

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  function bootFullBleedHeroScene(container, canvas, fallbackEl) {
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const width = container.clientWidth || window.innerWidth || 1280;
    const height = container.clientHeight || 680;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const scene = new THREE.Scene();
    scene.environment = createBiotechStudioEnv(renderer);
    // Subtle atmospheric fog for soft photographic depth of field
    scene.fog = new THREE.FogExp2(0xf2f9fa, 0.024);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 15.2);

    // Bright Studio Lighting (Cyan, Teal, Soft Blue & Lavender Highlights)
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8eef2, 1.18));

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(8, 11, 10);
    scene.add(keyLight);

    const aquaFill = new THREE.DirectionalLight(0x9be5e0, 0.85);
    aquaFill.position.set(-9, -2, 6);
    scene.add(aquaFill);

    const lavenderRim = new THREE.DirectionalLight(0xb5bdf2, 0.78);
    lavenderRim.position.set(4, 5, -10);
    scene.add(lavenderRim);

    // Layered depth groups for genuine parallax
    const farLayer = new THREE.Group();
    const midLayer = new THREE.Group();
    const nearLayer = new THREE.Group();
    scene.add(farLayer, midLayer, nearLayer);

    const yAxis = new THREE.Vector3(0, 1, 0);

    // ------------------------------------------------------------------
    // 1. MASSIVE REALISTIC 3D B-DNA DOUBLE HELIX (HERO CENTERPIECE)
    // ------------------------------------------------------------------
    const dnaAnchor = new THREE.Group();
    dnaAnchor.position.set(2.9, 0.15, 0);
    dnaAnchor.rotation.z = -0.36;
    dnaAnchor.rotation.x = 0.14;
    midLayer.add(dnaAnchor);

    const dnaSpinGroup = new THREE.Group();
    dnaAnchor.add(dnaSpinGroup);

    const helixRadius = 1.72;
    const helixHeight = 13.4;
    const turns = 2.45;
    const grooveOffset = 2.38; // Authentic B-DNA asymmetric major/minor groove
    const curveSamples = 160;

    const strand1Pts = [];
    const strand2Pts = [];
    for (let i = 0; i <= curveSamples; i++) {
      const t = i / curveSamples;
      const y = (t - 0.5) * helixHeight;
      const a = t * turns * Math.PI * 2;
      strand1Pts.push(new THREE.Vector3(Math.cos(a) * helixRadius, y, Math.sin(a) * helixRadius));
      strand2Pts.push(new THREE.Vector3(Math.cos(a + grooveOffset) * helixRadius, y, Math.sin(a + grooveOffset) * helixRadius));
    }

    const strand1Curve = new THREE.CatmullRomCurve3(strand1Pts);
    const strand2Curve = new THREE.CatmullRomCurve3(strand2Pts);

    const matBackboneTeal = new THREE.MeshPhysicalMaterial({
      color: 0x318f89,
      roughness: 0.14,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.95
    });

    const matBackboneAquaBlue = new THREE.MeshPhysicalMaterial({
      color: 0x3e7ba3,
      roughness: 0.16,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 0.92
    });

    dnaSpinGroup.add(new THREE.Mesh(new THREE.TubeGeometry(strand1Curve, 170, 0.16, 16, false), matBackboneTeal));
    dnaSpinGroup.add(new THREE.Mesh(new THREE.TubeGeometry(strand2Curve, 170, 0.16, 16, false), matBackboneAquaBlue));

    // Base pairs in Cyan, Teal, Soft Blue & Lavender
    const pairCount = 26;
    const phosphateGeo = new THREE.SphereGeometry(0.24, 20, 20);
    const sugarGeo = new THREE.SphereGeometry(0.16, 16, 16);
    const hBondGeo = new THREE.SphereGeometry(0.075, 12, 12);

    const matPearl = new THREE.MeshPhysicalMaterial({
      color: 0xf7fcfd,
      roughness: 0.12,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const matCyanNode = new THREE.MeshPhysicalMaterial({
      color: 0x57c7c8,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const matLavenderNode = new THREE.MeshPhysicalMaterial({
      color: 0x9aa9e6,
      roughness: 0.16,
      clearcoat: 0.95,
      clearcoatRoughness: 0.12
    });
    const matHBond = new THREE.MeshPhysicalMaterial({
      color: 0xe3f6f7,
      roughness: 0.08,
      transparent: true,
      opacity: 0.85,
      clearcoat: 1.0
    });

    const basePairSets = [
      {
        a: new THREE.MeshPhysicalMaterial({ color: 0x318f89, roughness: 0.18, clearcoat: 0.9 }), // Muted teal
        b: new THREE.MeshPhysicalMaterial({ color: 0x7cd8d5, roughness: 0.18, clearcoat: 0.9 })  // Soft cyan/aqua
      },
      {
        a: new THREE.MeshPhysicalMaterial({ color: 0x5c94c4, roughness: 0.18, clearcoat: 0.9 }), // Soft blue
        b: new THREE.MeshPhysicalMaterial({ color: 0xa4ace8, roughness: 0.2, clearcoat: 0.9 })   // Soft lavender
      }
    ];

    for (let i = 0; i < pairCount; i++) {
      const t = (i + 0.5) / pairCount;
      const p1 = strand1Curve.getPointAt(t);
      const p2 = strand2Curve.getPointAt(t);

      const ph1 = new THREE.Mesh(phosphateGeo, i % 3 === 0 ? matCyanNode : matPearl);
      ph1.position.copy(p1);
      dnaSpinGroup.add(ph1);

      const ph2 = new THREE.Mesh(phosphateGeo, i % 3 === 1 ? matLavenderNode : matPearl);
      ph2.position.copy(p2);
      dnaSpinGroup.add(ph2);

      const dir = new THREE.Vector3().subVectors(p2, p1);
      const dist = dir.length();
      const unitDir = dir.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(yAxis, unitDir);

      const pair = basePairSets[i % 2];
      const flip = i % 3 === 0;
      const matA = flip ? pair.b : pair.a;
      const matB = flip ? pair.a : pair.b;
      const ratioA = flip ? 0.42 : 0.50;
      const ratioB = flip ? 0.50 : 0.42;
      const lenA = Math.max(0.22, dist * ratioA - 0.09);
      const lenB = Math.max(0.22, dist * ratioB - 0.09);

      const cylA = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.105, lenA, 14), matA);
      cylA.position.copy(p1).addScaledVector(unitDir, lenA * 0.5 + 0.09);
      cylA.quaternion.copy(quat);
      dnaSpinGroup.add(cylA);

      const cylB = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.095, lenB, 14), matB);
      cylB.position.copy(p2).addScaledVector(unitDir, -(lenB * 0.5 + 0.09));
      cylB.quaternion.copy(quat);
      dnaSpinGroup.add(cylB);

      const sug1 = new THREE.Mesh(sugarGeo, matPearl);
      sug1.position.copy(p1).addScaledVector(unitDir, 0.25);
      dnaSpinGroup.add(sug1);

      const sug2 = new THREE.Mesh(sugarGeo, matPearl);
      sug2.position.copy(p2).addScaledVector(unitDir, -0.25);
      dnaSpinGroup.add(sug2);

      const hb = new THREE.Mesh(hBondGeo, matHBond);
      hb.position.copy(p1).addScaledVector(unitDir, dist * (ratioA + 0.04));
      dnaSpinGroup.add(hb);
    }

    // ------------------------------------------------------------------
    // 2. FLOATING 3D PHARMACEUTICAL MOLECULES (Cyan, Teal, Blue, Lavender)
    // ------------------------------------------------------------------
    const floatingItems = [];

    function buildMoleculeCluster(variant = 0, scale = 1) {
      const group = new THREE.Group();
      const bondMat = new THREE.MeshPhysicalMaterial({
        color: 0xc5dde8,
        roughness: 0.2,
        metalness: 0.06,
        clearcoat: 0.85,
        transparent: true,
        opacity: 0.92
      });

      const palettes = [
        [0x318f89, 0x57c7c8, 0x6ba7db, 0x9fa9e8],
        [0x48b5b2, 0x7cb8e0, 0xa8b0ec, 0x20364d],
        [0x65c6c4, 0x318f89, 0x8ea4e4, 0xdff3f5]
      ];
      const pal = palettes[variant % palettes.length];
      const makeMat = (hex) => new THREE.MeshPhysicalMaterial({
        color: hex,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        reflectivity: 0.95
      });

      const r = 0.65 * scale;
      const nodes = [];
      // Aromatic hexagonal ring
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        nodes.push({
          pos: new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, (i % 2 === 0 ? 0.08 : -0.08) * scale),
          color: pal[i % 2],
          rad: (i === 0 ? 0.185 : 0.155) * scale
        });
      }
      // Substituent branches for authentic small-molecule silhouette
      nodes.push({ pos: new THREE.Vector3(r * 1.92, 0.22 * scale, 0.28 * scale), color: pal[2], rad: 0.20 * scale });
      nodes.push({ pos: new THREE.Vector3(-r * 1.75, 0.62 * scale, -0.25 * scale), color: pal[3], rad: 0.18 * scale });
      nodes.push({ pos: new THREE.Vector3(-r * 1.48, -0.88 * scale, 0.32 * scale), color: pal[1], rad: 0.17 * scale });
      if (variant % 2 === 0) {
        nodes.push({ pos: new THREE.Vector3(r * 2.55, -0.45 * scale, 0.55 * scale), color: pal[3], rad: 0.145 * scale });
      }

      nodes.forEach(n => {
        const sp = new THREE.Mesh(new THREE.SphereGeometry(n.rad, 20, 20), makeMat(n.color));
        sp.position.copy(n.pos);
        group.add(sp);
      });

      const edges = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
        [0, 6], [2, 7], [4, 8]
      ];
      if (nodes.length > 9) edges.push([6, 9]);

      edges.forEach(([i1, i2]) => {
        const pA = nodes[i1].pos;
        const pB = nodes[i2].pos;
        const diff = new THREE.Vector3().subVectors(pB, pA);
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.048 * scale, 0.048 * scale, diff.length(), 10), bondMat);
        cyl.position.copy(pA).addScaledVector(diff, 0.5);
        cyl.quaternion.setFromUnitVectors(yAxis, diff.clone().normalize());
        group.add(cyl);
      });

      return group;
    }

    // Glossy Translucent 3D Pharmaceutical Capsules
    function buildGlossyCapsule(capHex, bodyHex, scale = 1) {
      const group = new THREE.Group();
      const radius = 0.34 * scale;
      const halfCyl = 0.44 * scale;

      const capMat = new THREE.MeshPhysicalMaterial({
        color: capHex,
        roughness: 0.12,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.96
      });
      const bodyMat = new THREE.MeshPhysicalMaterial({
        color: bodyHex,
        roughness: 0.14,
        metalness: 0.02,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9
      });

      const topCyl = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.03, radius * 1.03, halfCyl, 28), capMat);
      topCyl.position.y = halfCyl * 0.5;
      group.add(topCyl);

      const topCap = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.03, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), capMat);
      topCap.position.y = halfCyl;
      group.add(topCap);

      const botCyl = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, halfCyl, 28), bodyMat);
      botCyl.position.y = -halfCyl * 0.5;
      group.add(botCyl);

      const botCap = new THREE.Mesh(new THREE.SphereGeometry(radius, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), bodyMat);
      botCap.position.y = -halfCyl;
      group.add(botCap);

      const seam = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.025, 0.015 * scale, 10, 32),
        new THREE.MeshPhysicalMaterial({ color: 0xe4f1f4, roughness: 0.2, clearcoat: 0.85 })
      );
      seam.rotation.x = Math.PI / 2;
      group.add(seam);

      return group;
    }

    // Place floating molecules & capsules thoughtfully around the DNA helix
    const placements = [
      { mesh: buildMoleculeCluster(0, 1.05), layer: nearLayer, pos: [6.8, 2.35, 1.3], rot: [0.3, -0.4, 0.25], ampY: 0.28, ampX: 0.14, spd: 0.65, phase: 0.5, rSpd: [0.11, 0.20, 0.07] },
      { mesh: buildMoleculeCluster(1, 0.92), layer: midLayer,  pos: [-0.85, 3.25, -1.6], rot: [-0.25, 0.5, -0.3], ampY: 0.24, ampX: 0.12, spd: 0.58, phase: 2.0, rSpd: [-0.09, 0.16, 0.08] },
      { mesh: buildMoleculeCluster(2, 0.85), layer: farLayer,  pos: [0.4, -3.15, -2.5], rot: [0.4, 0.2, 0.6], ampY: 0.22, ampX: 0.10, spd: 0.62, phase: 3.4, rSpd: [0.08, -0.14, 0.06] },
      { mesh: buildGlossyCapsule(0x318f89, 0xffffff, 1.05), layer: nearLayer, pos: [6.4, -2.15, 2.1], rot: [0.42, 0.35, -0.78], ampY: 0.26, ampX: 0.10, spd: 0.78, phase: 1.1, rSpd: [0.12, 0.22, 0.09] },
      { mesh: buildGlossyCapsule(0x7cc4df, 0xf9fcfd, 0.88), layer: midLayer,  pos: [0.1, 1.15, 1.6], rot: [-0.35, 0.55, 0.88], ampY: 0.22, ampX: 0.09, spd: 0.72, phase: 2.8, rSpd: [-0.10, 0.18, -0.07] },
      { mesh: buildGlossyCapsule(0x9ea8e8, 0xffffff, 0.76), layer: farLayer,  pos: [5.4, 3.55, -2.4], rot: [0.65, -0.3, 0.52], ampY: 0.20, ampX: 0.11, spd: 0.64, phase: 4.2, rSpd: [0.08, -0.16, 0.11] }
    ];

    placements.forEach(item => {
      item.mesh.position.set(item.pos[0], item.pos[1], item.pos[2]);
      item.mesh.rotation.set(item.rot[0], item.rot[1], item.rot[2]);
      item.layer.add(item.mesh);
      floatingItems.push({
        mesh: item.mesh,
        base: new THREE.Vector3(item.pos[0], item.pos[1], item.pos[2]),
        ampY: item.ampY,
        ampX: item.ampX,
        speed: item.spd,
        phase: item.phase,
        rotSpeed: new THREE.Vector3(item.rSpd[0], item.rSpd[1], item.rSpd[2])
      });
    });

    // ------------------------------------------------------------------
    // 3. FLOATING MOLECULAR MICRO-PARTICLES & SOFT DEPTH-OF-FIELD BOKEH
    // ------------------------------------------------------------------
    const particleColors = [0x318f89, 0x57c7c8, 0xb9e2df, 0x7cb8e0, 0xa3ade8, 0xffffff];
    const particleGeo = new THREE.SphereGeometry(1, 14, 14);
    const particles = [];

    for (let i = 0; i < 86; i++) {
      const isBokeh = i < 16; // Soft out-of-focus depth spheres
      const mat = new THREE.MeshPhysicalMaterial({
        color: particleColors[i % particleColors.length],
        roughness: isBokeh ? 0.45 : 0.16,
        metalness: 0.02,
        clearcoat: isBokeh ? 0.2 : 0.85,
        transparent: true,
        opacity: isBokeh ? 0.16 + (i % 3) * 0.05 : 0.34 + (i % 5) * 0.1
      });
      const r = isBokeh
        ? 0.24 + ((i * 29) % 100) / 100 * 0.36
        : 0.045 + ((i * 37) % 100) / 100 * 0.095;

      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.scale.setScalar(r);

      const px = (((i * 47) % 100) / 100 - 0.35) * 19.5;
      const py = (((i * 31) % 100) / 100 - 0.5) * 10.5;
      const pz = isBokeh
        ? (i % 2 === 0 ? -5.8 - (i % 4) * 1.1 : 4.2 + (i % 3) * 0.8)
        : (((i * 73) % 100) / 100 - 0.5) * 7.2;

      mesh.position.set(px, py, pz);
      (pz < -2 ? farLayer : pz > 2 ? nearLayer : midLayer).add(mesh);

      particles.push({
        mesh,
        bx: px,
        by: py,
        speed: 0.28 + ((i * 19) % 100) / 100 * 0.48,
        phase: i * 0.57,
        amp: 0.14 + ((i * 13) % 100) / 100 * 0.28
      });
    }

    // ------------------------------------------------------------------
    // 4. SMOOTH LAYERED MOUSE PARALLAX & RESPONSIVE FRAMING
    // ------------------------------------------------------------------
    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
      const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
      targetMouseX = Math.max(-1, Math.min(1, nx));
      targetMouseY = Math.max(-1, Math.min(1, ny));
    }, { passive: true });

    function handleResize() {
      const w = container.clientWidth || window.innerWidth || 1280;
      const h = container.clientHeight || 680;
      camera.aspect = w / h;

      if (w < 640) {
        camera.position.z = 17.8;
        dnaAnchor.position.set(1.25, -0.35, -0.8);
      } else if (w < 1024) {
        camera.position.z = 16.4;
        dnaAnchor.position.set(2.15, 0.0, -0.3);
      } else {
        camera.position.z = 14.8;
        dnaAnchor.position.set(3.15, 0.15, 0);
      }
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }

    handleResize();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(handleResize);
      ro.observe(container);
    } else {
      window.addEventListener('resize', handleResize);
    }

    if (fallbackEl) fallbackEl.classList.add('hidden');
    canvas.classList.remove('hidden');

    // Animation loop (auto-pauses on hidden tab OR when hero scrolls out of viewport)
    const clock = new THREE.Clock();
    let rafId = null;
    let tabHidden = document.hidden;
    let heroInView = true;

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver((entries) => {
        heroInView = entries[0] ? entries[0].isIntersecting : true;
        if (heroInView && !tabHidden) clock.getDelta();
      }, { threshold: 0.02 });
      io.observe(container);
    }

    document.addEventListener('visibilitychange', () => {
      tabHidden = document.hidden;
      if (!tabHidden && heroInView) clock.getDelta();
    });

    let elapsed = 0;
    function animate() {
      rafId = requestAnimationFrame(animate);
      if (tabHidden || !heroInView) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      const t = elapsed;

      if (!reducedMotion) {
        // Continuous graceful DNA helix rotation
        dnaSpinGroup.rotation.y += dt * 0.28;
        dnaAnchor.position.y = (window.innerWidth < 640 ? -0.35 : 0.15) + Math.sin(t * 0.65) * 0.18;

        // Floating molecules & capsules
        for (let i = 0; i < floatingItems.length; i++) {
          const it = floatingItems[i];
          it.mesh.position.y = it.base.y + Math.sin(t * it.speed + it.phase) * it.ampY;
          it.mesh.position.x = it.base.x + Math.cos(t * it.speed * 0.72 + it.phase) * it.ampX;
          it.mesh.rotation.x += dt * it.rotSpeed.x;
          it.mesh.rotation.y += dt * it.rotSpeed.y;
          it.mesh.rotation.z += dt * it.rotSpeed.z;
        }

        // Drifting particles & bokeh
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.mesh.position.y = p.by + Math.sin(t * p.speed + p.phase) * p.amp;
          p.mesh.position.x = p.bx + Math.cos(t * p.speed * 0.6 + p.phase) * (p.amp * 0.7);
        }
      }

      // Smooth multi-depth mouse parallax
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.045;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.045;

      farLayer.position.x = smoothMouseX * -0.18;
      farLayer.position.y = smoothMouseY * 0.14;
      midLayer.position.x = smoothMouseX * -0.38;
      midLayer.position.y = smoothMouseY * 0.26;
      midLayer.rotation.y = smoothMouseX * 0.08;
      midLayer.rotation.x = smoothMouseY * 0.05;
      nearLayer.position.x = smoothMouseX * -0.72;
      nearLayer.position.y = smoothMouseY * 0.45;

      renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
      renderer.dispose();
    });
  }

  // Graceful non-WebGL Fallback (Animated 2D Canvas DNA + Molecular Particles)
  function activateFallbackVisual(container, canvas, fallbackEl) {
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) {
      if (fallbackEl) fallbackEl.classList.remove('hidden');
      return;
    }
    if (fallbackEl) fallbackEl.classList.add('hidden');
    canvas.classList.remove('hidden');

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phase = 0;
    function draw() {
      const w = container.clientWidth || window.innerWidth || 1200;
      const h = container.clientHeight || 680;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.72;
      const cy = h * 0.5;
      const amp = Math.min(w * 0.12, 95);
      const helixH = h * 0.92;
      const pairs = 22;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.32);

      for (let i = 0; i < pairs; i++) {
        const t = i / (pairs - 1);
        const y = (t - 0.5) * helixH;
        const a = t * Math.PI * 4.2 + phase;
        const x1 = Math.sin(a) * amp;
        const z1 = Math.cos(a);
        const x2 = Math.sin(a + 2.38) * amp;
        const z2 = Math.cos(a + 2.38);

        const grad = ctx.createLinearGradient(x1, y, x2, y);
        grad.addColorStop(0, '#318F89');
        grad.addColorStop(0.5, '#9EE0DD');
        grad.addColorStop(1, '#8FA2E2');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        ctx.fillStyle = '#318F89';
        ctx.beginPath();
        ctx.arc(x1, y, 7 + z1 * 2.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3E7BA3';
        ctx.beginPath();
        ctx.arc(x2, y, 7 + z2 * 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      if (!reducedMotion) {
        phase += 0.012;
        requestAnimationFrame(draw);
      }
    }
    draw();
  }

  window.addEventListener('DOMContentLoaded', initGenePharmHero3D);
})();
