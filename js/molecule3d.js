// ============================================================================
// GenePharm — Reusable Interactive 3D Molecular Structure Viewer
// Scientifically accurate Ball-and-Stick 3D renderer powered by Three.js.
// Fetches real 3D conformer SDF structures from PubChem (by CID, SMILES, or
// drug name) with RCSB PDB Ligand & NCI CACTUS 3D fallbacks for macrocycles
// (e.g. Tacrolimus), CPK coloring, accurate single/double/triple/aromatic
// bonds, Orbit/Zoom/Pan/Reset controls, caching, and clean GPU disposal.
// ============================================================================

(function (global) {
  'use strict';

  const SDF_CACHE_PREFIX = 'genepharm_sdf3d_v1_';
  const SDF_CACHE_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
  const memorySdfCache = new Map();

  // Official RCSB PDB Chemical Component Dictionary IDs for large macrocycles
  // whose heavy-atom count exceeds PubChem's 50-atom 3D conformer generator cap.
  const RCSB_LIGAND_3D_MAP = {
    '445643': 'FK5', // Tacrolimus (C44H69NO12, experimentally refined 3D geometry)
    'tacrolimus': 'FK5'
  };

  // Standard CPK Element Coloring & Proportional Visual Radii (Angstroms scaled)
  const CPK_ELEMENTS = {
    C:  { color: 0x333840, radius: 0.36, label: 'Carbon' },       // Dark gray / charcoal
    H:  { color: 0xf8fafc, radius: 0.23, label: 'Hydrogen' },     // Crisp white
    O:  { color: 0xdc2626, radius: 0.34, label: 'Oxygen' },       // Red
    N:  { color: 0x2563eb, radius: 0.35, label: 'Nitrogen' },     // Blue
    S:  { color: 0xeab308, radius: 0.42, label: 'Sulfur' },       // Yellow
    F:  { color: 0x4ade80, radius: 0.31, label: 'Fluorine' },     // Light green
    Cl: { color: 0x16a34a, radius: 0.41, label: 'Chlorine' },     // Green
    P:  { color: 0xf97316, radius: 0.43, label: 'Phosphorus' },   // Orange
    Br: { color: 0x991b1b, radius: 0.44, label: 'Bromine' },      // Dark red
    I:  { color: 0x7e22ce, radius: 0.47, label: 'Iodine' },       // Violet
    B:  { color: 0xfb923c, radius: 0.37, label: 'Boron' },
    Si: { color: 0xd4a373, radius: 0.42, label: 'Silicon' },
    Na: { color: 0x8b5cf6, radius: 0.45, label: 'Sodium' },
    K:  { color: 0x7c3aed, radius: 0.48, label: 'Potassium' },
    Ca: { color: 0x22c55e, radius: 0.46, label: 'Calcium' },
    Fe: { color: 0xc2410c, radius: 0.45, label: 'Iron' }
  };

  const DEFAULT_ELEMENT = { color: 0x64748b, radius: 0.36, label: 'Atom' };

  function normalizeElementSymbol(raw) {
    const cleaned = String(raw || '').trim().replace(/[^A-Za-z]/g, '');
    if (!cleaned) return 'C';
    return cleaned.charAt(0).toUpperCase() + cleaned.slice(1).toLowerCase();
  }

  function getElementStyle(symbol) {
    const el = normalizeElementSymbol(symbol);
    return CPK_ELEMENTS[el] || DEFAULT_ELEMENT;
  }

  function isWebGLSupported() {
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

  // --------------------------------------------------------------------------
  // MDL MOL / SDF Parser (Supports both V2000 and V3000 records accurately)
  // Preserves exact 3D coordinates, atom elements, and bond orders (1/2/3/4)
  // --------------------------------------------------------------------------
  function parseSDF(sdfText) {
    if (!sdfText || typeof sdfText !== 'string') return null;
    const lines = sdfText.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    if (lines.length < 5) return null;

    const countsLine = lines[3] || '';
    if (countsLine.includes('V3000')) {
      return parseV3000(lines);
    }
    return parseV2000(lines);
  }

  function parseV2000(lines) {
    const countsLine = lines[3] || '';
    let atomCount = parseInt(countsLine.slice(0, 3).trim(), 10);
    let bondCount = parseInt(countsLine.slice(3, 6).trim(), 10);

    // Fallback whitespace split if non-fixed-width formatting
    if (isNaN(atomCount) || isNaN(bondCount)) {
      const parts = countsLine.trim().split(/\s+/);
      atomCount = parseInt(parts[0], 10);
      bondCount = parseInt(parts[1], 10);
    }
    if (!atomCount || atomCount <= 0 || isNaN(atomCount)) return null;
    if (isNaN(bondCount) || bondCount < 0) bondCount = 0;

    const atoms = [];
    const atomStart = 4;
    for (let i = 0; i < atomCount; i++) {
      const line = lines[atomStart + i];
      if (!line) break;
      let x = parseFloat(line.slice(0, 10).trim());
      let y = parseFloat(line.slice(10, 20).trim());
      let z = parseFloat(line.slice(20, 30).trim());
      let el = line.slice(31, 34).trim();

      if (isNaN(x) || isNaN(y) || isNaN(z) || !el) {
        const parts = line.trim().split(/\s+/);
        x = parseFloat(parts[0]);
        y = parseFloat(parts[1]);
        z = parseFloat(parts[2]);
        el = parts[3] || 'C';
      }
      if (isNaN(x) || isNaN(y) || isNaN(z)) continue;
      atoms.push({
        index: atoms.length,
        x,
        y,
        z,
        element: normalizeElementSymbol(el)
      });
    }

    const bonds = [];
    const bondStart = atomStart + atomCount;
    for (let i = 0; i < bondCount; i++) {
      const line = lines[bondStart + i];
      if (!line || line.startsWith('M  ')) break;
      let a1 = parseInt(line.slice(0, 3).trim(), 10);
      let a2 = parseInt(line.slice(3, 6).trim(), 10);
      let order = parseInt(line.slice(6, 9).trim(), 10);

      if (isNaN(a1) || isNaN(a2) || isNaN(order)) {
        const parts = line.trim().split(/\s+/);
        a1 = parseInt(parts[0], 10);
        a2 = parseInt(parts[1], 10);
        order = parseInt(parts[2], 10);
      }
      if (a1 >= 1 && a2 >= 1 && a1 <= atoms.length && a2 <= atoms.length) {
        bonds.push({
          a1: a1 - 1,
          a2: a2 - 1,
          order: order || 1 // 1=single, 2=double, 3=triple, 4=aromatic
        });
      }
    }

    if (atoms.length === 0) return null;
    const is3D = atoms.some(a => Math.abs(a.z) > 0.001);
    return { atoms, bonds, is3D };
  }

  function parseV3000(lines) {
    const atoms = [];
    const bonds = [];
    const idToIdx = new Map();
    let mode = null;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.includes('BEGIN ATOM')) { mode = 'ATOM'; continue; }
      if (line.includes('END ATOM')) { mode = null; continue; }
      if (line.includes('BEGIN BOND')) { mode = 'BOND'; continue; }
      if (line.includes('END BOND')) { mode = null; continue; }
      if (!line.startsWith('M  V30')) continue;

      const parts = line.replace(/^M\s+V30\s+/, '').trim().split(/\s+/);
      if (mode === 'ATOM' && parts.length >= 5) {
        const id = parseInt(parts[0], 10);
        const el = normalizeElementSymbol(parts[1]);
        const x = parseFloat(parts[2]);
        const y = parseFloat(parts[3]);
        const z = parseFloat(parts[4]);
        if (!isNaN(x) && !isNaN(y) && !isNaN(z)) {
          idToIdx.set(id, atoms.length);
          atoms.push({ index: atoms.length, x, y, z, element: el });
        }
      } else if (mode === 'BOND' && parts.length >= 4) {
        const order = parseInt(parts[1], 10) || 1;
        const idx1 = idToIdx.get(parseInt(parts[2], 10));
        const idx2 = idToIdx.get(parseInt(parts[3], 10));
        if (idx1 !== undefined && idx2 !== undefined) {
          bonds.push({ a1: idx1, a2: idx2, order });
        }
      }
    }

    if (atoms.length === 0) return null;
    const is3D = atoms.some(a => Math.abs(a.z) > 0.001);
    return { atoms, bonds, is3D };
  }

  // --------------------------------------------------------------------------
  // Caching Helpers (Memory + localStorage with TTL)
  // --------------------------------------------------------------------------
  function readCachedSdf(cacheKey) {
    if (memorySdfCache.has(cacheKey)) {
      return memorySdfCache.get(cacheKey);
    }
    try {
      const raw = localStorage.getItem(SDF_CACHE_PREFIX + cacheKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && parsed.sdf && Date.now() - parsed.ts < SDF_CACHE_TTL_MS) {
        memorySdfCache.set(cacheKey, parsed);
        return parsed;
      }
    } catch (_) {}
    return null;
  }

  function writeCachedSdf(cacheKey, payload) {
    const entry = { ...payload, ts: Date.now() };
    memorySdfCache.set(cacheKey, entry);
    try {
      localStorage.setItem(SDF_CACHE_PREFIX + cacheKey, JSON.stringify(entry));
    } catch (_) {
      // Ignore quota errors cleanly; memory cache still works
    }
  }

  async function fetchTextWithTimeout(url, options = {}, timeoutMs = 9500) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, { ...options, signal: controller.signal });
      if (!res.ok) return null;
      const text = await res.text();
      if (!text || text.trim().length < 40) return null;
      return text;
    } catch (_) {
      return null;
    } finally {
      clearTimeout(timer);
    }
  }

  // --------------------------------------------------------------------------
  // Multi-Source Scientifically Accurate 3D Conformer Resolver
  // Priority:
  //   1. PubChem 3D Conformer SDF by CID
  //   2. RCSB PDB Idealized 3D Ligand SDF (for large macrocycles e.g. Tacrolimus)
  //   3. PubChem 3D Conformer SDF by SMILES (for user-added compounds)
  //   4. PubChem 3D Conformer SDF by Generic Drug Name
  //   5. NCI CACTUS 3D SDF Resolver by SMILES
  //   6. PubChem 2D SDF fallback (clearly labeled if no 3D conformer exists)
  // --------------------------------------------------------------------------
  async function resolveCompound3DSDF(compound) {
    const cid = compound.pubchemCid ? String(compound.pubchemCid).trim() : '';
    const rawSmiles = compound.smiles && compound.smiles !== 'Data Not Available' && !/^Not Applicable/i.test(compound.smiles)
      ? String(compound.smiles).trim()
      : '';
    const cleanName = String(compound.genericDrugName || compound.drugName || '')
      .split('(')[0]
      .trim();

    const cacheKey = cid
      ? `cid_${cid}`
      : rawSmiles
        ? `smi_${rawSmiles.slice(0, 64)}`
        : `name_${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_')}`;

    const cached = readCachedSdf(cacheKey);
    if (cached) {
      return { ...cached, fromCache: true };
    }

    const attempts = [];

    // 1. PubChem 3D by CID
    if (cid && /^\d+$/.test(cid)) {
      attempts.push({
        source: `PubChem 3D Conformer (CID ${cid})`,
        is3DExpected: true,
        run: () => fetchTextWithTimeout(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${encodeURIComponent(cid)}/SDF?record_type=3d`)
      });
    }

    // 2. RCSB PDB Ligand Idealized 3D SDF (gold-standard for macrocycles like Tacrolimus)
    const ccdId = RCSB_LIGAND_3D_MAP[cid] || RCSB_LIGAND_3D_MAP[cleanName.toLowerCase()];
    if (ccdId) {
      attempts.push({
        source: `RCSB PDB 3D Idealized Structure (${ccdId})`,
        is3DExpected: true,
        run: () => fetchTextWithTimeout(`https://files.rcsb.org/ligands/download/${encodeURIComponent(ccdId)}_ideal.sdf`)
      });
    }

    // 3. PubChem 3D by SMILES (POST avoids URL encoding issues with # / \ +)
    if (rawSmiles) {
      attempts.push({
        source: 'PubChem 3D Conformer (SMILES)',
        is3DExpected: true,
        run: () => fetchTextWithTimeout(
          'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/smiles/SDF?record_type=3d',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `smiles=${encodeURIComponent(rawSmiles)}`
          }
        )
      });
    }

    // 4. PubChem 3D by Drug Name
    if (cleanName) {
      attempts.push({
        source: `PubChem 3D Conformer (${cleanName})`,
        is3DExpected: true,
        run: () => fetchTextWithTimeout(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/name/${encodeURIComponent(cleanName)}/SDF?record_type=3d`)
      });
    }

    // 5. NCI CACTUS 3D SDF Resolver (supports large or custom SMILES structures)
    if (rawSmiles) {
      attempts.push({
        source: 'NCI CACTUS 3D Structure Resolver',
        is3DExpected: true,
        run: () => fetchTextWithTimeout(`https://cactus.nci.nih.gov/chemical/structure/${encodeURIComponent(rawSmiles)}/sdf?get3d=true`, {}, 10000)
      });
    }

    // 6. Last-resort PubChem 2D SDF (if compound has no 3D conformer anywhere)
    if (cid && /^\d+$/.test(cid)) {
      attempts.push({
        source: `PubChem 2D Structure Projection (CID ${cid})`,
        is3DExpected: false,
        run: () => fetchTextWithTimeout(`https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${encodeURIComponent(cid)}/SDF?record_type=2d`)
      });
    }

    for (const attempt of attempts) {
      const sdf = await attempt.run();
      if (sdf) {
        const parsed = parseSDF(sdf);
        if (parsed && parsed.atoms.length > 0) {
          const result = {
            sdf,
            source: attempt.source,
            is3D: parsed.is3D
          };
          writeCachedSdf(cacheKey, result);
          return { ...result, fromCache: false };
        }
      }
    }

    return null;
  }

  // --------------------------------------------------------------------------
  // Procedural Bright Studio Environment Map for Crisp Scientific Shading
  // --------------------------------------------------------------------------
  function createMolecularStudioEnv(renderer) {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0xf6fafc);

    const panels = [
      { pos: [0, 9, 2], rot: [Math.PI / 2, 0, 0], color: 0xffffff, size: [18, 18] },
      { pos: [-9, 3, 4], rot: [0, Math.PI / 2, 0], color: 0xe6f6f4, size: [14, 12] },
      { pos: [9, 2, 3], rot: [0, -Math.PI / 2, 0], color: 0xeaf4fa, size: [14, 12] },
      { pos: [0, -8, 0], rot: [-Math.PI / 2, 0, 0], color: 0xeef3f7, size: [18, 18] }
    ];

    panels.forEach(p => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(p.size[0], p.size[1]),
        new THREE.MeshBasicMaterial({ color: p.color, side: THREE.DoubleSide })
      );
      m.position.set(p.pos[0], p.pos[1], p.pos[2]);
      m.rotation.set(p.rot[0], p.rot[1], p.rot[2]);
      envScene.add(m);
    });

    const rt = pmrem.fromScene(envScene, 0.04);
    pmrem.dispose();
    return rt.texture;
  }

  // --------------------------------------------------------------------------
  // Reusable Three.js Interactive 3D Molecule Viewer Component
  // --------------------------------------------------------------------------
  class GenePharmMolecule3DViewer {
    constructor(options) {
      this.stageEl = typeof options.container === 'string'
        ? document.getElementById(options.container)
        : options.container;
      this.canvasEl = typeof options.canvas === 'string'
        ? document.getElementById(options.canvas)
        : options.canvas;
      this.loadingEl = options.loadingEl ? document.getElementById(options.loadingEl) : null;
      this.statusBadgeEl = options.statusBadgeEl ? document.getElementById(options.statusBadgeEl) : null;
      this.fallbackBoxEl = options.fallbackBoxEl ? document.getElementById(options.fallbackBoxEl) : null;
      this.fallback2DCanvasId = options.fallback2DCanvasId || null;

      this.renderer = null;
      this.scene = null;
      this.camera = null;
      this.moleculeGroup = null;
      this.shadowPlane = null;
      this.envTexture = null;

      // Shared geometries & cached materials to minimize allocations
      this.sphereGeo = null;
      this.cylGeo = null;
      this.materialCache = new Map();

      // Current loaded data & options
      this.currentData = null;
      this.currentCompound = null;
      this.loadSeq = 0;
      this.showHydrogens = true;
      this.autoRotate = true;
      this.interactionMode = 'rotate'; // 'rotate' or 'pan'

      // Smooth damped orbital camera state
      this.spherical = { radius: 14, theta: 0.45, phi: Math.PI / 2 - 0.18 };
      this.targetSpherical = { radius: 14, theta: 0.45, phi: Math.PI / 2 - 0.18 };
      this.defaultRadius = 14;
      this.panOffset = null;
      this.targetPanOffset = null;

      // Pointer & touch gesture state
      this.activePointers = new Map();
      this.isDragging = false;
      this.dragAction = 'rotate';
      this.lastPointer = { x: 0, y: 0 };
      this.lastPinchDist = null;

      this.rafId = null;
      this.isInitialized = false;
      this.isWebGLReady = false;
      this.resizeObserver = null;

      this._init();
    }

    _init() {
      if (!this.stageEl || !this.canvasEl) return;
      if (typeof THREE === 'undefined' || !isWebGLSupported()) {
        this.isWebGLReady = false;
        return;
      }

      try {
        const w = this.stageEl.clientWidth || 440;
        const h = this.stageEl.clientHeight || 310;

        this.renderer = new THREE.WebGLRenderer({
          canvas: this.canvasEl,
          antialias: true,
          alpha: true,
          preserveDrawingBuffer: true, // Enables crisp A4 print dossier output
          powerPreference: 'high-performance'
        });
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        this.renderer.setSize(w, h, false);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.08;
        if ('outputColorSpace' in this.renderer && THREE.SRGBColorSpace) {
          this.renderer.outputColorSpace = THREE.SRGBColorSpace;
        }

        this.scene = new THREE.Scene();
        this.envTexture = createMolecularStudioEnv(this.renderer);
        this.scene.environment = this.envTexture;

        this.camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 200);
        this.panOffset = new THREE.Vector3(0, 0, 0);
        this.targetPanOffset = new THREE.Vector3(0, 0, 0);

        // Clean Scientific Studio Lighting with Soft Shadow
        const hemi = new THREE.HemisphereLight(0xffffff, 0xd9e9f2, 1.05);
        this.scene.add(hemi);

        const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
        keyLight.position.set(10, 16, 12);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.width = 1024;
        keyLight.shadow.mapSize.height = 1024;
        keyLight.shadow.camera.near = 2;
        keyLight.shadow.camera.far = 45;
        keyLight.shadow.camera.left = -12;
        keyLight.shadow.camera.right = 12;
        keyLight.shadow.camera.top = 12;
        keyLight.shadow.camera.bottom = -12;
        keyLight.shadow.bias = -0.0005;
        this.scene.add(keyLight);

        const fillLight = new THREE.DirectionalLight(0xd4f2ee, 0.72);
        fillLight.position.set(-10, -4, 8);
        this.scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0xcbe6f7, 0.68);
        rimLight.position.set(0, 6, -12);
        this.scene.add(rimLight);

        // Subtle Ground Shadow Catcher Plane (soft scientific depth without distraction)
        const shadowGeo = new THREE.PlaneGeometry(36, 36);
        const shadowMat = new THREE.ShadowMaterial({ opacity: 0.085 });
        this.shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
        this.shadowPlane.rotation.x = -Math.PI / 2;
        this.shadowPlane.position.y = -4.2;
        this.shadowPlane.receiveShadow = true;
        this.scene.add(this.shadowPlane);

        this.moleculeGroup = new THREE.Group();
        this.scene.add(this.moleculeGroup);

        // Shared unit geometries (scaled per atom/bond for optimal GPU performance)
        this.sphereGeo = new THREE.SphereGeometry(1, 26, 22);
        this.cylGeo = new THREE.CylinderGeometry(1, 1, 1, 16, 1);

        this._bindControls();
        this._bindResize();
        this._startRenderLoop();

        this.isInitialized = true;
        this.isWebGLReady = true;
      } catch (err) {
        console.warn('3D WebGL Molecule Viewer initialization failed, using fallback:', err);
        this.isWebGLReady = false;
      }
    }

    _getElementMaterial(symbol) {
      const key = normalizeElementSymbol(symbol);
      if (this.materialCache.has(key)) {
        return this.materialCache.get(key);
      }
      const style = getElementStyle(key);
      const isDark = key === 'C';
      const isWhite = key === 'H';
      const mat = new THREE.MeshPhysicalMaterial({
        color: style.color,
        roughness: isDark ? 0.28 : isWhite ? 0.22 : 0.2,
        metalness: isDark ? 0.08 : 0.04,
        clearcoat: 0.9,
        clearcoatRoughness: 0.14,
        reflectivity: 0.85
      });
      this.materialCache.set(key, mat);
      return mat;
    }

    _bindControls() {
      const el = this.canvasEl;
      el.style.touchAction = 'none';

      // Prevent context menu on right-click drag (used for panning)
      el.addEventListener('contextmenu', (e) => e.preventDefault());

      el.addEventListener('pointerdown', (e) => {
        el.setPointerCapture(e.pointerId);
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (this.activePointers.size === 1) {
          this.isDragging = true;
          this.lastPointer = { x: e.clientX, y: e.clientY };
          // Right click, middle click, Shift+drag, or explicit Pan mode => Pan
          if (e.button === 2 || e.button === 1 || e.shiftKey || this.interactionMode === 'pan') {
            this.dragAction = 'pan';
          } else {
            this.dragAction = 'rotate';
          }
          // Pause auto-rotate when user takes direct control
          this.autoRotate = false;
          this._notifyUiState();
        } else if (this.activePointers.size === 2) {
          const pts = Array.from(this.activePointers.values());
          this.lastPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          this.lastPointer = {
            x: (pts[0].x + pts[1].x) * 0.5,
            y: (pts[0].y + pts[1].y) * 0.5
          };
        }
      });

      el.addEventListener('pointermove', (e) => {
        if (!this.activePointers.has(e.pointerId)) return;
        this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (this.activePointers.size === 2) {
          const pts = Array.from(this.activePointers.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
          if (this.lastPinchDist && dist > 0) {
            const zoomFactor = this.lastPinchDist / dist;
            this.targetSpherical.radius = this._clampRadius(this.targetSpherical.radius * zoomFactor);
          }
          this.lastPinchDist = dist;

          const mid = { x: (pts[0].x + pts[1].x) * 0.5, y: (pts[0].y + pts[1].y) * 0.5 };
          this._applyPanDelta(mid.x - this.lastPointer.x, mid.y - this.lastPointer.y);
          this.lastPointer = mid;
          return;
        }

        if (!this.isDragging) return;
        const dx = e.clientX - this.lastPointer.x;
        const dy = e.clientY - this.lastPointer.y;
        this.lastPointer = { x: e.clientX, y: e.clientY };

        if (this.dragAction === 'pan') {
          this._applyPanDelta(dx, dy);
        } else {
          this.targetSpherical.theta -= dx * 0.0095;
          this.targetSpherical.phi = Math.max(0.12, Math.min(Math.PI - 0.12, this.targetSpherical.phi - dy * 0.0095));
        }
      });

      const releasePointer = (e) => {
        this.activePointers.delete(e.pointerId);
        if (this.activePointers.size < 2) {
          this.lastPinchDist = null;
        }
        if (this.activePointers.size === 0) {
          this.isDragging = false;
        }
      };

      el.addEventListener('pointerup', releasePointer);
      el.addEventListener('pointercancel', releasePointer);

      // Smooth Scroll Wheel Zoom (prevents page jump while hovering canvas)
      el.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY > 0 ? 1.09 : 0.915;
        this.targetSpherical.radius = this._clampRadius(this.targetSpherical.radius * factor);
      }, { passive: false });
    }

    _clampRadius(r) {
      const minR = Math.max(3.2, this.defaultRadius * 0.32);
      const maxR = Math.max(28, this.defaultRadius * 2.8);
      return Math.max(minR, Math.min(maxR, r));
    }

    _applyPanDelta(dx, dy) {
      if (!this.camera || !this.targetPanOffset) return;
      const panScale = this.targetSpherical.radius * 0.0018;
      const right = new THREE.Vector3();
      const up = new THREE.Vector3();
      this.camera.matrixWorld.extractBasis(right, up, new THREE.Vector3());
      this.targetPanOffset.addScaledVector(right, -dx * panScale);
      this.targetPanOffset.addScaledVector(up, dy * panScale);
      // Clamp pan so molecule cannot get completely lost off-screen
      const maxPan = this.defaultRadius * 0.85;
      this.targetPanOffset.clampLength(0, maxPan);
    }

    _bindResize() {
      const onResize = () => this.resize();
      if (typeof ResizeObserver !== 'undefined') {
        this.resizeObserver = new ResizeObserver(onResize);
        this.resizeObserver.observe(this.stageEl);
      } else {
        window.addEventListener('resize', onResize);
      }
    }

    resize() {
      if (!this.renderer || !this.camera || !this.stageEl) return;
      const w = this.stageEl.clientWidth;
      const h = this.stageEl.clientHeight;
      if (w <= 0 || h <= 0) return;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(w, h, false);
    }

    _startRenderLoop() {
      const clock = new THREE.Clock();
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let tabHidden = document.hidden;
      document.addEventListener('visibilitychange', () => {
        tabHidden = document.hidden;
        if (!tabHidden) clock.getDelta();
      });

      const tick = () => {
        this.rafId = requestAnimationFrame(tick);
        if (tabHidden || !this.renderer || !this.scene || !this.camera) return;
        if (this.canvasEl.classList.contains('hidden')) return;

        const dt = Math.min(clock.getDelta(), 0.05);

        if (this.autoRotate && !this.isDragging && !reducedMotion && this.moleculeGroup.children.length > 0) {
          this.targetSpherical.theta += dt * 0.36;
        }

        // Smooth damping interpolation
        const damp = 0.14;
        this.spherical.radius += (this.targetSpherical.radius - this.spherical.radius) * damp;
        this.spherical.theta += (this.targetSpherical.theta - this.spherical.theta) * damp;
        this.spherical.phi += (this.targetSpherical.phi - this.spherical.phi) * damp;
        this.panOffset.lerp(this.targetPanOffset, damp);

        const sinPhi = Math.sin(this.spherical.phi);
        const x = this.spherical.radius * sinPhi * Math.sin(this.spherical.theta);
        const y = this.spherical.radius * Math.cos(this.spherical.phi);
        const z = this.spherical.radius * sinPhi * Math.cos(this.spherical.theta);

        this.camera.position.set(
          x + this.panOffset.x,
          y + this.panOffset.y,
          z + this.panOffset.z
        );
        this.camera.lookAt(this.panOffset);

        this.renderer.render(this.scene, this.camera);
      };

      tick();
    }

    clearMolecule() {
      if (!this.moleculeGroup) return;
      // Remove meshes without disposing shared sphereGeo/cylGeo/materialCache
      while (this.moleculeGroup.children.length > 0) {
        const child = this.moleculeGroup.children[0];
        this.moleculeGroup.remove(child);
      }
    }

    _buildMoleculeMeshes(parsed) {
      this.clearMolecule();
      if (!parsed || !parsed.atoms || parsed.atoms.length === 0) return;

      // Filter explicit hydrogens if user toggled them off
      const visibleAtomSet = new Set();
      parsed.atoms.forEach((a, idx) => {
        if (this.showHydrogens || a.element !== 'H') {
          visibleAtomSet.add(idx);
        }
      });

      // Compute centroid & bounding radius across all atoms for consistent centering
      let cx = 0, cy = 0, cz = 0;
      parsed.atoms.forEach(a => { cx += a.x; cy += a.y; cz += a.z; });
      const n = parsed.atoms.length;
      cx /= n; cy /= n; cz /= n;

      const centered = parsed.atoms.map(a => ({
        ...a,
        vec: new THREE.Vector3(a.x - cx, a.y - cy, a.z - cz)
      }));

      // Bounding sphere radius & lowest Y for soft shadow positioning
      let maxDist = 1.5;
      let minY = 0;
      centered.forEach(a => {
        const d = a.vec.length();
        if (d > maxDist) maxDist = d;
        if (a.vec.y < minY) minY = a.vec.y;
      });

      // Scale atom & bond radii slightly down for very large macrocycles (e.g., Tacrolimus)
      const sizeScale = maxDist > 7.5 ? 0.84 : maxDist > 5.5 ? 0.92 : 1.0;

      // 1. Place Atom Spheres (CPK Colored, Proportional Radii)
      centered.forEach((atom, idx) => {
        if (!visibleAtomSet.has(idx)) return;
        const style = getElementStyle(atom.element);
        const mesh = new THREE.Mesh(this.sphereGeo, this._getElementMaterial(atom.element));
        mesh.position.copy(atom.vec);
        const r = style.radius * sizeScale;
        mesh.scale.set(r, r, r);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        this.moleculeGroup.add(mesh);
      });

      // 2. Place Chemical Bonds (Single, Double, Triple, Aromatic) with Dual-Atom Coloring
      const yAxis = new THREE.Vector3(0, 1, 0);
      const bondBaseRadius = 0.095 * sizeScale;

      // Build neighbor lookup to pick clean plane normals for double/aromatic bonds
      const neighbors = Array.from({ length: centered.length }, () => []);
      parsed.bonds.forEach(b => {
        neighbors[b.a1].push(b.a2);
        neighbors[b.a2].push(b.a1);
      });

      const addSplitBondCylinder = (p1, p2, el1, el2, radius, dashed = false) => {
        const diff = new THREE.Vector3().subVectors(p2, p1);
        const len = diff.length();
        if (len < 0.001) return;
        const unit = diff.clone().normalize();
        const quat = new THREE.Quaternion().setFromUnitVectors(yAxis, unit);

        if (!dashed) {
          const halfLen = len * 0.5;
          const m1 = new THREE.Mesh(this.cylGeo, this._getElementMaterial(el1));
          m1.position.copy(p1).addScaledVector(unit, halfLen * 0.5);
          m1.quaternion.copy(quat);
          m1.scale.set(radius, halfLen, radius);
          m1.castShadow = true;
          this.moleculeGroup.add(m1);

          const m2 = new THREE.Mesh(this.cylGeo, this._getElementMaterial(el2));
          m2.position.copy(p1).addScaledVector(unit, halfLen * 1.5);
          m2.quaternion.copy(quat);
          m2.scale.set(radius, halfLen, radius);
          m2.castShadow = true;
          this.moleculeGroup.add(m2);
        } else {
          // Aromatic delocalized partial bond segments
          const segCount = 3;
          const segLen = (len * 0.62) / segCount;
          for (let s = 0; s < segCount; s++) {
            const frac = 0.22 + (s / (segCount - 1)) * 0.56;
            const mat = frac < 0.5 ? this._getElementMaterial(el1) : this._getElementMaterial(el2);
            const seg = new THREE.Mesh(this.cylGeo, mat);
            seg.position.copy(p1).addScaledVector(unit, len * frac);
            seg.quaternion.copy(quat);
            seg.scale.set(radius * 0.85, segLen, radius * 0.85);
            this.moleculeGroup.add(seg);
          }
        }
      };

      parsed.bonds.forEach(bond => {
        if (!visibleAtomSet.has(bond.a1) || !visibleAtomSet.has(bond.a2)) return;
        const a1 = centered[bond.a1];
        const a2 = centered[bond.a2];
        const p1 = a1.vec;
        const p2 = a2.vec;
        const bondDir = new THREE.Vector3().subVectors(p2, p1).normalize();

        // Determine a perpendicular offset vector aligned with local molecular plane
        let perp = null;
        const candidateNeighbors = [...neighbors[bond.a1], ...neighbors[bond.a2]];
        for (const nIdx of candidateNeighbors) {
          if (nIdx === bond.a1 || nIdx === bond.a2) continue;
          const refVec = new THREE.Vector3().subVectors(centered[nIdx].vec, p1);
          const proj = refVec.clone().addScaledVector(bondDir, -refVec.dot(bondDir));
          if (proj.lengthSq() > 0.04) {
            perp = proj.normalize();
            break;
          }
        }
        if (!perp) {
          const fallbackAxis = Math.abs(bondDir.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
          perp = new THREE.Vector3().crossVectors(bondDir, fallbackAxis).normalize();
        }

        const order = bond.order;
        if (order === 2) {
          // Double bond: two parallel cylinders offset symmetrically
          const off = perp.clone().multiplyScalar(0.088 * sizeScale);
          addSplitBondCylinder(p1.clone().add(off), p2.clone().add(off), a1.element, a2.element, bondBaseRadius * 0.72);
          addSplitBondCylinder(p1.clone().sub(off), p2.clone().sub(off), a1.element, a2.element, bondBaseRadius * 0.72);
        } else if (order === 3) {
          // Triple bond: center + two parallel cylinders
          const off = perp.clone().multiplyScalar(0.115 * sizeScale);
          addSplitBondCylinder(p1, p2, a1.element, a2.element, bondBaseRadius * 0.65);
          addSplitBondCylinder(p1.clone().add(off), p2.clone().add(off), a1.element, a2.element, bondBaseRadius * 0.62);
          addSplitBondCylinder(p1.clone().sub(off), p2.clone().sub(off), a1.element, a2.element, bondBaseRadius * 0.62);
        } else if (order === 4) {
          // Aromatic bond: solid outer sigma bond + dashed inner pi resonance bond
          const off = perp.clone().multiplyScalar(0.082 * sizeScale);
          addSplitBondCylinder(p1.clone().sub(off), p2.clone().sub(off), a1.element, a2.element, bondBaseRadius * 0.78, false);
          addSplitBondCylinder(p1.clone().add(off), p2.clone().add(off), a1.element, a2.element, bondBaseRadius * 0.72, true);
        } else {
          // Single bond
          addSplitBondCylinder(p1, p2, a1.element, a2.element, bondBaseRadius);
        }
      });

      // Position soft shadow catcher smoothly beneath the molecule
      if (this.shadowPlane) {
        this.shadowPlane.position.y = Math.min(-2.4, minY - 1.35);
      }

      // Auto-fit camera distance to bounding radius so full molecule is clearly visible
      const fovRad = (this.camera.fov * Math.PI) / 180;
      const fitDist = Math.max(6.2, ((maxDist + 0.9) / Math.sin(fovRad / 2)) * 1.18);
      this.defaultRadius = fitDist;
      this.resetView(true);
    }

    resetView(immediate = false) {
      this.targetSpherical.radius = this.defaultRadius;
      this.targetSpherical.theta = 0.45;
      this.targetSpherical.phi = Math.PI / 2 - 0.18;
      if (this.targetPanOffset) this.targetPanOffset.set(0, 0, 0);

      if (immediate) {
        this.spherical.radius = this.targetSpherical.radius;
        this.spherical.theta = this.targetSpherical.theta;
        this.spherical.phi = this.targetSpherical.phi;
        if (this.panOffset) this.panOffset.set(0, 0, 0);
      }
    }

    setAutoRotate(enabled) {
      this.autoRotate = Boolean(enabled);
      this._notifyUiState();
    }

    toggleAutoRotate() {
      this.setAutoRotate(!this.autoRotate);
      return this.autoRotate;
    }

    setInteractionMode(mode) {
      this.interactionMode = mode === 'pan' ? 'pan' : 'rotate';
      if (this.canvasEl) {
        this.canvasEl.style.cursor = this.interactionMode === 'pan' ? 'move' : 'grab';
      }
      this._notifyUiState();
    }

    toggleInteractionMode() {
      this.setInteractionMode(this.interactionMode === 'rotate' ? 'pan' : 'rotate');
      return this.interactionMode;
    }

    toggleHydrogens() {
      this.showHydrogens = !this.showHydrogens;
      if (this.currentData && this.isWebGLReady) {
        this._buildMoleculeMeshes(this.currentData);
      }
      this._notifyUiState();
      return this.showHydrogens;
    }

    _notifyUiState() {
      if (typeof this.onUiStateChange === 'function') {
        this.onUiStateChange({
          autoRotate: this.autoRotate,
          interactionMode: this.interactionMode,
          showHydrogens: this.showHydrogens
        });
      }
    }

    _setLoading(visible, message = 'Memuat struktur molekul 3D...') {
      if (!this.loadingEl) return;
      this.loadingEl.classList.toggle('hidden', !visible);
      const label = this.loadingEl.querySelector('[data-loading-label]');
      if (label) label.textContent = message;
    }

    _setStatusBadge(text, tone = 'teal') {
      if (!this.statusBadgeEl) return;
      this.statusBadgeEl.textContent = text;
      const styles = {
        teal: 'bg-[#E8F6F5] text-[#1D5E5A] border-[#B9E2DF]',
        slate: 'bg-[#EAF4FA] text-[#20364D] border-[#CFE4F2]',
        amber: 'bg-[#FEF7E6] text-[#9A5B06] border-[#F3D58D]'
      };
      this.statusBadgeEl.className = `inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border text-[10px] font-mono font-semibold ${styles[tone] || styles.teal}`;
    }

    _showFallback(title, subtitle, show2DFallback = false, moleculeType = 'generic') {
      this.clearMolecule();
      if (this.canvasEl) this.canvasEl.classList.add('hidden');
      const fallback2DEl = this.fallback2DCanvasId ? document.getElementById(this.fallback2DCanvasId) : null;

      if (show2DFallback && fallback2DEl && typeof global.draw2DChemicalCanvas === 'function') {
        fallback2DEl.classList.remove('hidden');
        global.draw2DChemicalCanvas(moleculeType);
        if (this.fallbackBoxEl) this.fallbackBoxEl.classList.add('hidden');
        return;
      }

      if (fallback2DEl) fallback2DEl.classList.add('hidden');
      if (this.fallbackBoxEl) {
        this.fallbackBoxEl.classList.remove('hidden');
        const tEl = this.fallbackBoxEl.querySelector('[data-fallback-title]');
        const sEl = this.fallbackBoxEl.querySelector('[data-fallback-subtitle]');
        if (tEl) tEl.textContent = title;
        if (sEl) sEl.textContent = subtitle;
      }
    }

    _hideFallback() {
      if (this.fallbackBoxEl) this.fallbackBoxEl.classList.add('hidden');
      const fallback2DEl = this.fallback2DCanvasId ? document.getElementById(this.fallback2DCanvasId) : null;
      if (fallback2DEl) fallback2DEl.classList.add('hidden');
      if (this.canvasEl) this.canvasEl.classList.remove('hidden');
    }

    async loadCompound(compound) {
      const seq = ++this.loadSeq;
      this.currentCompound = compound;
      this.currentData = null;

      const tr = (k, p, fb) => (typeof global.t === 'function' ? global.t(k, p) : (fb || k));
      const drugLabel = (compound.genericDrugName || compound.drugName || 'Compound').split('(')[0].trim();

      // 1. Handle Biologic Macromolecules (e.g., Rasburicase recombinant tetramer enzyme)
      if (compound.moleculeType === 'biologic-rasburicase' || (!compound.pubchemCid && /Not Applicable|Protein|Biologis/i.test(compound.formula || ''))) {
        this._setLoading(false);
        this._setStatusBadge(tr('chem.biologicBadge', null, 'Biologic Macromolecule'), 'slate');
        this._showFallback(
          tr('chem.biologicTitle', null, 'BIOLOGIC DRUG (RECOMBINANT ENZYME)'),
          tr('chem.biologicSub'),
          false
        );
        return;
      }

      // 2. WebGL Unsupported Fallback
      if (!this.isWebGLReady) {
        this._setLoading(false);
        this._setStatusBadge(tr('chem.noWebglBadge'), 'amber');
        this._showFallback(
          tr('chem.noWebglTitle'),
          tr('chem.noWebglSub'),
          true,
          compound.moleculeType || 'generic'
        );
        return;
      }

      // 3. Fetch Scientifically Accurate 3D Conformer SDF
      this._hideFallback();
      this.clearMolecule();
      this._setLoading(true, tr('chem.loadingDrug', { drug: drugLabel }));
      this._setStatusBadge(tr('chem.loadingBadge'), 'slate');

      const resolved = await resolveCompound3DSDF(compound);
      if (seq !== this.loadSeq) return; // Stale request guard on fast switching

      this._setLoading(false);

      if (!resolved || !resolved.sdf) {
        this._setStatusBadge(tr('chem.unavailBadge'), 'amber');
        this._showFallback(
          tr('chem.unavailTitle', { drug: drugLabel }),
          tr('chem.unavailSub'),
          Boolean(compound.moleculeType && compound.moleculeType !== 'generic'),
          compound.moleculeType || 'generic'
        );
        return;
      }

      const parsed = parseSDF(resolved.sdf);
      if (!parsed || parsed.atoms.length === 0) {
        this._setStatusBadge(tr('chem.invalidBadge'), 'amber');
        this._showFallback(
          tr('chem.invalidTitle'),
          tr('chem.invalidSub'),
          false
        );
        return;
      }

      this.currentData = parsed;
      this.lastResolvedSource = resolved.source;
      this.autoRotate = true;
      this._notifyUiState();
      this._buildMoleculeMeshes(parsed);

      const atomCount = parsed.atoms.length;
      const bondCount = parsed.bonds.length;
      const badgeLabel = parsed.is3D
        ? tr('chem.atomsBonds', { source: resolved.source, atoms: atomCount, bonds: bondCount })
        : tr('chem.proj2d', { source: resolved.source });
      this._setStatusBadge(badgeLabel, parsed.is3D ? 'teal' : 'amber');
    }

    refreshLanguage() {
      if (!this.currentCompound) return;
      const tr = (k, p) => (typeof global.t === 'function' ? global.t(k, p) : k);
      if (this.currentData && this.lastResolvedSource) {
        const badgeLabel = this.currentData.is3D
          ? tr('chem.atomsBonds', { source: this.lastResolvedSource, atoms: this.currentData.atoms.length, bonds: this.currentData.bonds.length })
          : tr('chem.proj2d', { source: this.lastResolvedSource });
        this._setStatusBadge(badgeLabel, this.currentData.is3D ? 'teal' : 'amber');
      } else {
        this.loadCompound(this.currentCompound);
      }
      this._notifyUiState();
    }

    renderSnapshotNow() {
      if (this.renderer && this.scene && this.camera && !this.canvasEl.classList.contains('hidden')) {
        this.renderer.render(this.scene, this.camera);
      }
    }

    dispose() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this.resizeObserver) this.resizeObserver.disconnect();
      this.clearMolecule();
      if (this.sphereGeo) this.sphereGeo.dispose();
      if (this.cylGeo) this.cylGeo.dispose();
      this.materialCache.forEach(mat => mat.dispose());
      this.materialCache.clear();
      if (this.envTexture) this.envTexture.dispose();
      if (this.renderer) this.renderer.dispose();
    }
  }

  // Export reusable class & helper utilities globally
  global.GenePharmMolecule3DViewer = GenePharmMolecule3DViewer;
  global.parseMoleculeSDF = parseSDF;
  global.CPK_ELEMENTS = CPK_ELEMENTS;
})(window);

