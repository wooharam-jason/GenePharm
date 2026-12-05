// ============================================================================
// GenePharm — Interactive 3D DNA Double Helix & Pharmaceutical Scene
// Real-time Three.js molecular visualization with procedural studio lighting,
// realistic B-DNA groove geometry, 3D pharmaceutical capsules/tablet,
// small-molecule drug structure, floating particles, and WebGL fallback.
// ============================================================================

(function () {
  'use strict';

  function initGenePharmHero3D() {
    const container = document.getElementById('hero-3d-container');
    if (!container) return;

    const canvas = document.getElementById('hero-3d-canvas');
    const fallbackEl = document.getElementById('hero-3d-fallback');
    if (!canvas) return;

    // Check WebGL & Three.js availability
    if (typeof THREE === 'undefined' || !isWebGLAvailable()) {
      activateFallbackVisual(container, canvas, fallbackEl);
      return;
    }

    try {
      bootThreeScene(container, canvas, fallbackEl);
    } catch (err) {
      console.warn('GenePharm 3D fallback activated:', err);
      activateFallbackVisual(container, canvas, fallbackEl);
    }
  }

  function isWebGLAvailable() {
    try {
      const testCanvas = document.createElement('canvas');
      return !!(
        window.WebGLRenderingContext &&
        (testCanvas.getContext('webgl2') || testCanvas.getContext('webgl') || testCanvas.getContext('experimental-webgl'))
      );
    } catch (_) {
      return false;
    }
  }

  // Procedural softbox studio environment map for realistic porcelain/glass reflections
  function createStudioEnvironment(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xf2f8fc);

    // Overhead bright softbox
    const topPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
    );
    topPanel.position.set(0, 8, 2);
    topPanel.rotation.x = Math.PI / 2;
    envScene.add(topPanel);

    // Mint-teal side studio panel
    const leftPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 10),
      new THREE.MeshBasicMaterial({ color: 0x9de6de, side: THREE.DoubleSide })
    );
    leftPanel.position.set(-9, 1, 2);
    leftPanel.rotation.y = Math.PI / 2;
    envScene.add(leftPanel);

    // Cool sky-blue rim panel
    const rightPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 10),
      new THREE.MeshBasicMaterial({ color: 0xbde1f7, side: THREE.DoubleSide })
    );
    rightPanel.position.set(9, 2, -1);
    rightPanel.rotation.y = -Math.PI / 2;
    envScene.add(rightPanel);

    // Subtle warm front bounce
    const bottomPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(20, 20),
      new THREE.MeshBasicMaterial({ color: 0xe6f2f8, side: THREE.DoubleSide })
    );
    bottomPanel.position.set(0, -8, 0);
    bottomPanel.rotation.x = -Math.PI / 2;
    envScene.add(bottomPanel);

    const envRT = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return envRT.texture;
  }

  function bootThreeScene(container, canvas, fallbackEl) {
    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 540;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) {
      renderer.outputColorSpace = THREE.SRGBColorSpace;
    }

    const scene = new THREE.Scene();
    scene.environment = createStudioEnvironment(renderer);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 13.8);

    // Studio Light Rig (Bright, Clean Scientific Pharmaceutical Illumination)
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xd8ecf6, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(6, 9, 8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xc7eef0, 0.85);
    fillLight.position.set(-7, -2, 5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x88dfd6, 0.75);
    rimLight.position.set(2, 4, -9);
    scene.add(rimLight);

    // Root interactive group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // ------------------------------------------------------------------
    // 1. REALISTIC 3D DNA DOUBLE HELIX (B-DNA Major/Minor Groove)
    // ------------------------------------------------------------------
    const dnaTiltGroup = new THREE.Group();
    dnaTiltGroup.position.set(-0.15, 0.05, 0);
    dnaTiltGroup.rotation.z = -0.34; // graceful diagonal editorial slant
    dnaTiltGroup.rotation.x = 0.14;
    rootGroup.add(dnaTiltGroup);

    const dnaSpinGroup = new THREE.Group();
    dnaTiltGroup.add(dnaSpinGroup);

    const helixRadius = 1.52;
    const helixHeight = 10.6;
    const turns = 2.15;
    const grooveOffset = 2.38; // Realistic B-DNA asymmetric major/minor groove!
    const curveSamples = 140;

    const strand1Points = [];
    const strand2Points = [];

    for (let i = 0; i <= curveSamples; i++) {
      const t = i / curveSamples;
      const y = (t - 0.5) * helixHeight;
      const angle = t * turns * Math.PI * 2;

      strand1Points.push(new THREE.Vector3(
        Math.cos(angle) * helixRadius,
        y,
        Math.sin(angle) * helixRadius
      ));
      strand2Points.push(new THREE.Vector3(
        Math.cos(angle + grooveOffset) * helixRadius,
        y,
        Math.sin(angle + grooveOffset) * helixRadius
      ));
    }

    const strand1Curve = new THREE.CatmullRomCurve3(strand1Points);
    const strand2Curve = new THREE.CatmullRomCurve3(strand2Points);

    // Sculpted glossy ceramic/glass materials for the two sugar-phosphate backbones
    const backboneMatPrimary = new THREE.MeshPhysicalMaterial({
      color: 0x248f89,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.12,
      reflectivity: 0.9
    });

    const backboneMatSecondary = new THREE.MeshPhysicalMaterial({
      color: 0x284560,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.95,
      clearcoatRoughness: 0.14,
      reflectivity: 0.85
    });

    const tubeGeo1 = new THREE.TubeGeometry(strand1Curve, 150, 0.145, 16, false);
    const tubeGeo2 = new THREE.TubeGeometry(strand2Curve, 150, 0.145, 16, false);

    dnaSpinGroup.add(new THREE.Mesh(tubeGeo1, backboneMatPrimary));
    dnaSpinGroup.add(new THREE.Mesh(tubeGeo2, backboneMatSecondary));

    // Molecular backbone phosphate-sugar nodes & nucleotide base pairs
    const basePairCount = 22;
    const phosphateGeo = new THREE.SphereGeometry(0.215, 20, 20);
    const sugarGeo = new THREE.SphereGeometry(0.155, 16, 16);
    const hBondGeo = new THREE.SphereGeometry(0.065, 12, 12);

    const phosphateMat1 = new THREE.MeshPhysicalMaterial({
      color: 0x4ecdc4,
      roughness: 0.16,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const phosphateMat2 = new THREE.MeshPhysicalMaterial({
      color: 0x4d82b0,
      roughness: 0.18,
      metalness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1
    });
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4fafd,
      roughness: 0.14,
      metalness: 0.02,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12
    });
    const hBondMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9f2f0,
      roughness: 0.1,
      metalness: 0.0,
      transmission: 0.35,
      transparent: true,
      opacity: 0.88
    });

    // Complementary base pair color palettes (A-T vs C-G)
    const basePairsPalette = [
      {
        a: new THREE.MeshPhysicalMaterial({ color: 0x2ca59d, roughness: 0.2, clearcoat: 0.85 }),
        b: new THREE.MeshPhysicalMaterial({ color: 0x8be2dc, roughness: 0.22, clearcoat: 0.85 })
      },
      {
        a: new THREE.MeshPhysicalMaterial({ color: 0x3b6e99, roughness: 0.22, clearcoat: 0.85 }),
        b: new THREE.MeshPhysicalMaterial({ color: 0x99d1ec, roughness: 0.24, clearcoat: 0.85 })
      }
    ];

    const yAxis = new THREE.Vector3(0, 1, 0);

    for (let i = 0; i < basePairCount; i++) {
      const t = (i + 0.5) / basePairCount;
      const p1 = strand1Curve.getPointAt(t);
      const p2 = strand2Curve.getPointAt(t);

      // Phosphate beads on backbone
      const ph1 = new THREE.Mesh(phosphateGeo, i % 2 === 0 ? phosphateMat1 : pearlMat);
      ph1.position.copy(p1);
      dnaSpinGroup.add(ph1);

      const ph2 = new THREE.Mesh(phosphateGeo, i % 2 === 0 ? phosphateMat2 : pearlMat);
      ph2.position.copy(p2);
      dnaSpinGroup.add(ph2);

      // Base-pair vector & length
      const dir = new THREE.Vector3().subVectors(p2, p1);
      const dist = dir.length();
      const unitDir = dir.clone().normalize();
      const quat = new THREE.Quaternion().setFromUnitVectors(yAxis, unitDir);

      const palette = basePairsPalette[i % 2];
      const flip = i % 3 === 0;
      const matA = flip ? palette.b : palette.a;
      const matB = flip ? palette.a : palette.b;

      // Purine (slightly longer) + Pyrimidine (slightly shorter) halves
      const ratioA = flip ? 0.42 : 0.50;
      const ratioB = flip ? 0.50 : 0.42;
      const gap = 0.08;

      const lenA = Math.max(0.2, dist * ratioA - gap);
      const lenB = Math.max(0.2, dist * ratioB - gap);

      const cylA = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.098, lenA, 14), matA);
      cylA.position.copy(p1).addScaledVector(unitDir, lenA * 0.5 + 0.08);
      cylA.quaternion.copy(quat);
      dnaSpinGroup.add(cylA);

      const cylB = new THREE.Mesh(new THREE.CylinderGeometry(0.098, 0.088, lenB, 14), matB);
      cylB.position.copy(p2).addScaledVector(unitDir, -(lenB * 0.5 + 0.08));
      cylB.quaternion.copy(quat);
      dnaSpinGroup.add(cylB);

      // Deoxyribose inner connector spheres
      const sug1 = new THREE.Mesh(sugarGeo, pearlMat);
      sug1.position.copy(p1).addScaledVector(unitDir, 0.24);
      dnaSpinGroup.add(sug1);

      const sug2 = new THREE.Mesh(sugarGeo, pearlMat);
      sug2.position.copy(p2).addScaledVector(unitDir, -0.24);
      dnaSpinGroup.add(sug2);

      // Central hydrogen-bond molecular node
      const meetPoint = p1.clone().addScaledVector(unitDir, dist * (ratioA + 0.04));
      const hb = new THREE.Mesh(hBondGeo, hBondMat);
      hb.position.copy(meetPoint);
      dnaSpinGroup.add(hb);
    }

    // ------------------------------------------------------------------
    // 2. SUPPORTING 3D PHARMACEUTICAL ELEMENTS
    //    (Sleek 3D Capsules, Tablet, and Small-Molecule Drug Structure)
    // ------------------------------------------------------------------
    const floatingObjects = [];

    function buildPharmaceuticalCapsule(topColorHex, bottomColorHex, scale = 1) {
      const group = new THREE.Group();
      const radius = 0.34 * scale;
      const halfCylLen = 0.42 * scale;

      const topMat = new THREE.MeshPhysicalMaterial({
        color: topColorHex,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        reflectivity: 0.95
      });

      const bottomMat = new THREE.MeshPhysicalMaterial({
        color: bottomColorHex,
        roughness: 0.16,
        metalness: 0.02,
        clearcoat: 0.95,
        clearcoatRoughness: 0.1,
        reflectivity: 0.9
      });

      // Top colored half (slightly wider shell like a real gelatin capsule)
      const topCyl = new THREE.Mesh(
        new THREE.CylinderGeometry(radius * 1.03, radius * 1.03, halfCylLen, 28),
        topMat
      );
      topCyl.position.y = halfCylLen * 0.5;
      group.add(topCyl);

      const topCap = new THREE.Mesh(
        new THREE.SphereGeometry(radius * 1.03, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2),
        topMat
      );
      topCap.position.y = halfCylLen;
      group.add(topCap);

      // Bottom white half
      const botCyl = new THREE.Mesh(
        new THREE.CylinderGeometry(radius, radius, halfCylLen, 28),
        bottomMat
      );
      botCyl.position.y = -halfCylLen * 0.5;
      group.add(botCyl);

      const botCap = new THREE.Mesh(
        new THREE.SphereGeometry(radius, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
        bottomMat
      );
      botCap.position.y = -halfCylLen;
      group.add(botCap);

      // Subtle glossy seam ring
      const seam = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.025, 0.015 * scale, 10, 32),
        new THREE.MeshPhysicalMaterial({ color: 0xe2eef5, roughness: 0.25, clearcoat: 0.8 })
      );
      seam.rotation.x = Math.PI / 2;
      group.add(seam);

      return group;
    }

    function buildPharmaceuticalTablet(scale = 1) {
      const group = new THREE.Group();
      const tabMat = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.22,
        metalness: 0.02,
        clearcoat: 0.75,
        clearcoatRoughness: 0.18
      });
      const rimMat = new THREE.MeshPhysicalMaterial({
        color: 0xdff1f7,
        roughness: 0.26,
        clearcoat: 0.6
      });

      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.46 * scale, 0.46 * scale, 0.19 * scale, 36), tabMat);
      group.add(body);

      const topBevel = new THREE.Mesh(new THREE.TorusGeometry(0.42 * scale, 0.045 * scale, 12, 36), rimMat);
      topBevel.rotation.x = Math.PI / 2;
      topBevel.position.y = 0.08 * scale;
      group.add(topBevel);

      const scoreGroove = new THREE.Mesh(
        new THREE.BoxGeometry(0.72 * scale, 0.025 * scale, 0.045 * scale),
        new THREE.MeshStandardMaterial({ color: 0xcbe0ec, roughness: 0.5 })
      );
      scoreGroove.position.y = 0.095 * scale;
      group.add(scoreGroove);

      return group;
    }

    // Small-Molecule 3D Ball-and-Stick Aromatic Drug Cluster (Pharmacogenomics Motif)
    function buildDrugMoleculeCluster(scale = 1) {
      const group = new THREE.Group();
      const bondMat = new THREE.MeshPhysicalMaterial({
        color: 0xb7d4e3,
        roughness: 0.25,
        metalness: 0.1,
        clearcoat: 0.7
      });

      const atomColors = {
        C: 0x2c4a66,
        N: 0x3b8ec2,
        O: 0xd95f76,
        Cl: 0x248f89,
        S: 0xd99438
      };

      const ringR = 0.62 * scale;
      const nodes = [];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        nodes.push({
          pos: new THREE.Vector3(Math.cos(a) * ringR, Math.sin(a) * ringR, (i % 2 === 0 ? 0.05 : -0.05) * scale),
          el: i === 0 ? 'N' : 'C',
          r: i === 0 ? 0.16 * scale : 0.145 * scale
        });
      }
      // Substituent heteroatoms (Cl, O, S)
      nodes.push({ pos: new THREE.Vector3(ringR * 1.85, 0.18 * scale, 0.2 * scale), el: 'Cl', r: 0.18 * scale });
      nodes.push({ pos: new THREE.Vector3(-ringR * 1.65, 0.55 * scale, -0.22 * scale), el: 'O', r: 0.16 * scale });
      nodes.push({ pos: new THREE.Vector3(-ringR * 1.45, -0.78 * scale, 0.28 * scale), el: 'S', r: 0.17 * scale });

      nodes.forEach((n) => {
        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(n.r, 18, 18),
          new THREE.MeshPhysicalMaterial({
            color: atomColors[n.el],
            roughness: 0.16,
            metalness: 0.06,
            clearcoat: 1.0,
            clearcoatRoughness: 0.1
          })
        );
        sphere.position.copy(n.pos);
        group.add(sphere);
      });

      const bonds = [
        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
        [0, 6], [2, 7], [4, 8]
      ];
      bonds.forEach(([aIdx, bIdx]) => {
        const pA = nodes[aIdx].pos;
        const pB = nodes[bIdx].pos;
        const diff = new THREE.Vector3().subVectors(pB, pA);
        const len = diff.length();
        const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.045 * scale, 0.045 * scale, len, 10), bondMat);
        cyl.position.copy(pA).addScaledVector(diff, 0.5);
        cyl.quaternion.setFromUnitVectors(yAxis, diff.clone().normalize());
        group.add(cyl);
      });

      return group;
    }

    // Place Capsule 1 (Teal + Porcelain White) — bottom-right foreground accent
    const capsule1 = buildPharmaceuticalCapsule(0x248f89, 0xffffff, 1.08);
    capsule1.position.set(3.25, -1.75, 1.4);
    capsule1.rotation.set(0.45, 0.3, -0.78);
    rootGroup.add(capsule1);
    floatingObjects.push({
      mesh: capsule1,
      basePos: capsule1.position.clone(),
      ampY: 0.24,
      ampX: 0.09,
      speed: 0.85,
      phase: 0.4,
      rotSpeed: new THREE.Vector3(0.14, 0.24, 0.08)
    });

    // Place Capsule 2 (Soft Aqua-Blue + White) — upper-left background depth
    const capsule2 = buildPharmaceuticalCapsule(0x52a8cf, 0xf8fcfe, 0.82);
    capsule2.position.set(-3.35, 2.35, -1.3);
    capsule2.rotation.set(-0.4, 0.6, 0.95);
    rootGroup.add(capsule2);
    floatingObjects.push({
      mesh: capsule2,
      basePos: capsule2.position.clone(),
      ampY: 0.2,
      ampX: 0.11,
      speed: 0.72,
      phase: 2.1,
      rotSpeed: new THREE.Vector3(-0.1, 0.18, -0.09)
    });

    // Place Pharmaceutical Tablet — mid-left balanced depth
    const tablet = buildPharmaceuticalTablet(0.95);
    tablet.position.set(-3.2, -1.9, 0.85);
    tablet.rotation.set(0.92, 0.25, 0.4);
    rootGroup.add(tablet);
    floatingObjects.push({
      mesh: tablet,
      basePos: tablet.position.clone(),
      ampY: 0.18,
      ampX: 0.07,
      speed: 0.78,
      phase: 3.7,
      rotSpeed: new THREE.Vector3(0.08, 0.2, 0.12)
    });

    // Place 3D Chemical Drug Structure — upper-right scientific counterpoint
    const moleculeCluster = buildDrugMoleculeCluster(0.88);
    moleculeCluster.position.set(3.1, 2.05, 0.25);
    moleculeCluster.rotation.set(0.35, -0.4, 0.2);
    rootGroup.add(moleculeCluster);
    floatingObjects.push({
      mesh: moleculeCluster,
      basePos: moleculeCluster.position.clone(),
      ampY: 0.22,
      ampX: 0.1,
      speed: 0.66,
      phase: 1.3,
      rotSpeed: new THREE.Vector3(0.12, 0.22, 0.06)
    });

    // ------------------------------------------------------------------
    // 3. FLOATING MOLECULAR MICRO-PARTICLES (Instanced Depth Spheres)
    // ------------------------------------------------------------------
    const particleGroup = new THREE.Group();
    rootGroup.add(particleGroup);

    const particleColors = [0x248f89, 0x5fd3c6, 0x89c4e1, 0xd8eef7, 0x3b6e99];
    const particleData = [];
    const particleGeo = new THREE.SphereGeometry(1, 12, 12);

    for (let i = 0; i < 64; i++) {
      const mat = new THREE.MeshPhysicalMaterial({
        color: particleColors[i % particleColors.length],
        roughness: 0.2,
        metalness: 0.02,
        clearcoat: 0.8,
        transparent: true,
        opacity: 0.35 + (i % 5) * 0.1
      });
      const r = 0.045 + ((i * 37) % 100) / 100 * 0.095;
      const mesh = new THREE.Mesh(particleGeo, mat);
      mesh.scale.setScalar(r);

      const angle = (i / 64) * Math.PI * 2 + (i % 7) * 0.5;
      const rad = 2.4 + ((i * 53) % 100) / 100 * 3.4;
      const px = Math.cos(angle) * rad;
      const py = (((i * 29) % 100) / 100 - 0.5) * 9.5;
      const pz = (((i * 71) % 100) / 100 - 0.5) * 5.2;

      mesh.position.set(px, py, pz);
      particleGroup.add(mesh);

      particleData.push({
        mesh: mesh,
        baseX: px,
        baseY: py,
        baseZ: pz,
        speed: 0.35 + ((i * 19) % 100) / 100 * 0.55,
        phase: i * 0.62,
        amp: 0.14 + ((i * 13) % 100) / 100 * 0.24
      });
    }

    // ------------------------------------------------------------------
    // 4. SMOOTH POINTER PARALLAX & DRAG INTERACTION
    // ------------------------------------------------------------------
    let targetRotX = 0;
    let targetRotY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    container.addEventListener('pointermove', (e) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

      if (isDragging) {
        const dx = e.clientX - lastPointerX;
        const dy = e.clientY - lastPointerY;
        dragOffsetY += dx * 0.008;
        dragOffsetX = Math.max(-0.45, Math.min(0.45, dragOffsetX + dy * 0.006));
        lastPointerX = e.clientX;
        lastPointerY = e.clientY;
      } else {
        targetRotY = nx * 0.22;
        targetRotX = ny * 0.14;
      }
    });

    container.addEventListener('pointerdown', (e) => {
      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    });

    window.addEventListener('pointerup', () => {
      isDragging = false;
    });

    container.addEventListener('pointerleave', () => {
      if (!isDragging) {
        targetRotX = 0;
        targetRotY = 0;
      }
    });

    // Responsive camera adjustment so DNA stays prominently framed on all viewports
    function handleResize() {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      // Pull camera slightly back on narrower viewports so side capsules stay framed
      camera.position.z = w < 480 ? 15.8 : w < 768 ? 14.6 : 13.4;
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

    // Hide fallback if visible
    if (fallbackEl) fallbackEl.classList.add('hidden');
    canvas.classList.remove('hidden');

    // Animation loop (auto-pauses when tab is backgrounded)
    const clock = new THREE.Clock();
    let rafId = null;
    let isTabHidden = document.hidden;

    document.addEventListener('visibilitychange', () => {
      isTabHidden = document.hidden;
      if (!isTabHidden) {
        clock.getDelta();
      }
    });

    function animate() {
      rafId = requestAnimationFrame(animate);
      if (isTabHidden) return;

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        // Natural continuous DNA rotation + gentle vertical breathing
        dnaSpinGroup.rotation.y += dt * 0.34;
        dnaTiltGroup.position.y = 0.05 + Math.sin(elapsed * 0.75) * 0.16;

        // Floating pharmaceutical objects
        for (let i = 0; i < floatingObjects.length; i++) {
          const item = floatingObjects[i];
          item.mesh.position.y = item.basePos.y + Math.sin(elapsed * item.speed + item.phase) * item.ampY;
          item.mesh.position.x = item.basePos.x + Math.cos(elapsed * item.speed * 0.7 + item.phase) * item.ampX;
          item.mesh.rotation.x += dt * item.rotSpeed.x;
          item.mesh.rotation.y += dt * item.rotSpeed.y;
          item.mesh.rotation.z += dt * item.rotSpeed.z;
        }

        // Drifting molecular particles
        for (let i = 0; i < particleData.length; i++) {
          const p = particleData[i];
          p.mesh.position.y = p.baseY + Math.sin(elapsed * p.speed + p.phase) * p.amp;
          p.mesh.position.x = p.baseX + Math.cos(elapsed * p.speed * 0.65 + p.phase) * (p.amp * 0.65);
        }
      }

      // Smooth damped pointer parallax + user drag
      rootGroup.rotation.y += ((targetRotY + dragOffsetY) - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += ((targetRotX + dragOffsetX) - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    }

    animate();

    // Cleanup hook if ever needed
    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
      renderer.dispose();
    });
  }

  // Graceful non-WebGL fallback: animated 2D Canvas DNA + molecular visual
  function activateFallbackVisual(container, canvas, fallbackEl) {
    if (fallbackEl) {
      fallbackEl.classList.remove('hidden');
    }
    const ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    // Hide static SVG if 2D canvas animation works smoothly
    if (fallbackEl) fallbackEl.classList.add('hidden');
    canvas.classList.remove('hidden');

    let phase = 0;
    function drawFallback() {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 480;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      ctx.clearRect(0, 0, w, h);

      const cx = w * 0.5;
      const cy = h * 0.5;
      const amp = Math.min(w * 0.16, 78);
      const helixH = h * 0.78;
      const pairs = 20;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.28);

      // Draw base pairs sorted by depth
      for (let i = 0; i < pairs; i++) {
        const t = i / (pairs - 1);
        const y = (t - 0.5) * helixH;
        const a = t * Math.PI * 3.8 + phase;
        const x1 = Math.sin(a) * amp;
        const z1 = Math.cos(a);
        const x2 = Math.sin(a + 2.4) * amp;
        const z2 = Math.cos(a + 2.4);

        // Rung
        const grad = ctx.createLinearGradient(x1, y, x2, y);
        grad.addColorStop(0, '#248F89');
        grad.addColorStop(0.5, '#9BDAD5');
        grad.addColorStop(1, '#2B5373');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y);
        ctx.lineTo(x2, y);
        ctx.stroke();

        // Nodes
        ctx.fillStyle = '#248F89';
        ctx.beginPath();
        ctx.arc(x1, y, 6.5 + z1 * 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#243447';
        ctx.beginPath();
        ctx.arc(x2, y, 6.5 + z2 * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      phase += 0.015;
      requestAnimationFrame(drawFallback);
    }

    drawFallback();
  }

  window.addEventListener('DOMContentLoaded', initGenePharmHero3D);
})();

