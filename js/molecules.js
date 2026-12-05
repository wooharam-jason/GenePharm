// ============================================================================
// GenePharm Explorer — 2D Skeletal Chemical Structure Canvas Engine
// Preserves all 7 original CPIC drug structures + 12 additional small-molecule
// structures + biologic protein representation for Rasburicase.
// ============================================================================

function draw2DChemicalCanvas(moleculeType) {
  const canvas = document.getElementById('molecule-canvas');
  if (!canvas) return;

  const container = canvas.parentElement;
  const targetW = container && container.clientWidth > 0 ? container.clientWidth : 380;
  const targetH = 220;
  canvas.width = targetW;
  canvas.height = targetH;

  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, w, h);

  // Clean Light-Mode Laboratory Graph Grid
  ctx.strokeStyle = '#E6EFF5';
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 22) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }

  // Biologic protein drugs (e.g., Rasburicase) do not have a small-molecule 2D skeletal structure
  if (moleculeType === 'biologic-rasburicase') {
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-148, -54, 296, 108);
    ctx.strokeStyle = '#318F89';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 4]);
    ctx.strokeRect(-148, -54, 296, 108);
    ctx.setLineDash([]);
    const isEn = typeof getGenePharmLang === 'function' && getGenePharmLang() === 'en';
    ctx.fillStyle = '#20364D';
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(isEn ? 'BIOLOGIC DRUG (RECOMBINANT ENZYME)' : 'OBAT BIOLOGIS (ENZIM REKOMBINAN)', 0, -20);
    ctx.fillStyle = '#33485E';
    ctx.font = '11px "Inter", sans-serif';
    ctx.fillText(isEn ? 'Tetrameric Urate Oxidase (~34 kDa/subunit)' : 'Tetramer Urat Oksidase (~34 kDa/subunit)', 0, 4);
    ctx.fillStyle = '#318F89';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText(isEn ? 'Small-Molecule 2D Skeletal Structure: Not Applicable' : 'Struktur Rangka 2D Molekul Kecil: Not Applicable', 0, 28);
    ctx.restore();
    return;
  }

  ctx.save();
  ctx.translate(w / 2, h / 2);

  const scale = Math.min(1, (w - 24) / 340);
  if (scale < 1) {
    ctx.scale(scale, scale);
  }

  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.font = 'bold 11px "Inter", "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const colors = {
    C: '#20364D',
    N: '#0284C7',
    O: '#C81E3A',
    S: '#B45309',
    F: '#318F89',
    Cl: '#318F89',
    H: '#5E7387'
  };

  function drawBond(x1, y1, x2, y2, isDouble = false, color = '#20364D') {
    ctx.strokeStyle = color;
    if (!isDouble) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    } else {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 2.5;
      const ny = (dx / len) * 2.5;

      ctx.beginPath();
      ctx.moveTo(x1 + nx, y1 + ny);
      ctx.lineTo(x2 + nx, y2 + ny);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(x1 - nx, y1 - ny);
      ctx.lineTo(x2 - nx, y2 - ny);
      ctx.stroke();
    }
  }

  function drawTripleBond(x1, y1, x2, y2, color = '#1E3A52') {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = (-dy / len) * 3.2;
    const ny = (dx / len) * 3.2;
    drawBond(x1, y1, x2, y2, false, color);
    drawBond(x1 + nx, y1 + ny, x2 + nx, y2 + ny, false, color);
    drawBond(x1 - nx, y1 - ny, x2 - nx, y2 - ny, false, color);
  }

  function drawAtom(text, x, y, color) {
    ctx.fillStyle = '#FAFCFD';
    ctx.beginPath();
    ctx.arc(x, y, Math.max(9, text.length * 4.2), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
  }

  function polygon(cx, cy, r, sides, offset = 0) {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const a = ((Math.PI * 2) / sides) * i + offset;
      pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
    }
    return pts;
  }

  if (moleculeType === 'clopidogrel') {
    const r = 38;
    const pts = polygon(-40, -10, r, 6, -Math.PI / 6);
    drawBond(pts[0].x, pts[0].y, pts[1].x, pts[1].y);
    drawBond(pts[1].x, pts[1].y, pts[2].x, pts[2].y, true);
    drawBond(pts[2].x, pts[2].y, pts[3].x, pts[3].y);
    drawBond(pts[3].x, pts[3].y, pts[4].x, pts[4].y);
    drawBond(pts[4].x, pts[4].y, pts[5].x, pts[5].y);
    drawBond(pts[5].x, pts[5].y, pts[0].x, pts[0].y);

    const t1 = pts[0], t2 = pts[1];
    const ts = { x: -40 + r * 1.8, y: -25 };
    const tc1 = { x: -40 + r * 1.5, y: 15 };
    drawBond(t1.x, t1.y, ts.x, ts.y);
    drawBond(ts.x, ts.y, tc1.x, tc1.y);
    drawBond(tc1.x, tc1.y, t2.x, t2.y, true);

    drawAtom('N', pts[4].x, pts[4].y, colors.N);
    drawAtom('S', ts.x, ts.y, colors.S);

    const branchX = pts[4].x - 30, branchY = pts[4].y + 15;
    drawBond(pts[4].x, pts[4].y, branchX, branchY);

    const esterC = { x: branchX - 25, y: branchY - 25 };
    const esterO1 = { x: esterC.x - 15, y: esterC.y - 18 };
    const esterOMe = { x: esterC.x + 5, y: esterC.y - 25 };
    drawBond(branchX, branchY, esterC.x, esterC.y);
    drawBond(esterC.x, esterC.y, esterO1.x, esterO1.y, true);
    drawBond(esterC.x, esterC.y, esterOMe.x, esterOMe.y);
    drawAtom('O', esterO1.x, esterO1.y, colors.O);
    drawAtom('OCH3', esterOMe.x, esterOMe.y, colors.O);

    const phPts = polygon(branchX - 35, branchY + 35, 24, 6, 0);
    drawBond(branchX, branchY, phPts[3].x, phPts[3].y);
    for (let i = 0; i < 6; i++) drawBond(phPts[i].x, phPts[i].y, phPts[(i + 1) % 6].x, phPts[(i + 1) % 6].y, i % 2 === 0);
    drawAtom('Cl', phPts[2].x + 14, phPts[2].y + 10, colors.Cl);

  } else if (moleculeType === 'warfarin') {
    const bPts = polygon(-75, -10, 32, 6, -Math.PI / 6);
    for (let i = 0; i < 6; i++) drawBond(bPts[i].x, bPts[i].y, bPts[(i + 1) % 6].x, bPts[(i + 1) % 6].y, i % 2 === 0);

    const oLactone = { x: -20, y: -38 }, cCarbonyl = { x: 10, y: -22 }, c3 = { x: 10, y: 15 }, c4 = { x: -20, y: 30 };
    drawBond(bPts[0].x, bPts[0].y, oLactone.x, oLactone.y);
    drawBond(oLactone.x, oLactone.y, cCarbonyl.x, cCarbonyl.y);
    drawBond(cCarbonyl.x, cCarbonyl.y, c3.x, c3.y);
    drawBond(c3.x, c3.y, c4.x, c4.y, true);
    drawBond(c4.x, c4.y, bPts[1].x, bPts[1].y);

    const oxyLactone = { x: 28, y: -40 };
    drawBond(cCarbonyl.x, cCarbonyl.y, oxyLactone.x, oxyLactone.y, true);
    drawAtom('O', oLactone.x, oLactone.y, colors.O);
    drawAtom('O', oxyLactone.x, oxyLactone.y, colors.O);

    const oh4 = { x: -25, y: 55 };
    drawBond(c4.x, c4.y, oh4.x, oh4.y);
    drawAtom('OH', oh4.x, oh4.y, colors.O);

    const cSub = { x: 40, y: 35 };
    drawBond(c3.x, c3.y, cSub.x, cSub.y);

    const cKetone = { x: 55, y: 10 }, oKetone = { x: 75, y: -2 }, cMethyl = { x: 55, y: -15 };
    drawBond(cSub.x, cSub.y, cKetone.x, cKetone.y);
    drawBond(cKetone.x, cKetone.y, oKetone.x, oKetone.y, true);
    drawBond(cKetone.x, cKetone.y, cMethyl.x, cMethyl.y);
    drawAtom('O', oKetone.x, oKetone.y, colors.O);

    const phPts = polygon(85, 55, 24, 6, 0);
    drawBond(cSub.x, cSub.y, phPts[3].x, phPts[3].y);
    for (let i = 0; i < 6; i++) drawBond(phPts[i].x, phPts[i].y, phPts[(i + 1) % 6].x, phPts[(i + 1) % 6].y, i % 2 === 0);

  } else if (moleculeType === 'fluorouracil') {
    const pts = polygon(0, 0, 42, 6, -Math.PI / 6);
    drawBond(pts[0].x, pts[0].y, pts[1].x, pts[1].y, true);
    drawBond(pts[1].x, pts[1].y, pts[2].x, pts[2].y);
    drawBond(pts[2].x, pts[2].y, pts[3].x, pts[3].y);
    drawBond(pts[3].x, pts[3].y, pts[4].x, pts[4].y);
    drawBond(pts[4].x, pts[4].y, pts[5].x, pts[5].y);
    drawBond(pts[5].x, pts[5].y, pts[0].x, pts[0].y);

    drawAtom('NH', pts[4].x, pts[4].y, colors.N);
    drawAtom('NH', pts[2].x, pts[2].y, colors.N);

    const o2 = { x: pts[3].x - 28, y: pts[3].y };
    drawBond(pts[3].x, pts[3].y, o2.x, o2.y, true);
    drawAtom('O', o2.x, o2.y, colors.O);

    const o4 = { x: pts[1].x + 22, y: pts[1].y - 22 };
    drawBond(pts[1].x, pts[1].y, o4.x, o4.y, true);
    drawAtom('O', o4.x, o4.y, colors.O);

    const f5 = { x: pts[0].x + 28, y: pts[0].y + 12 };
    drawBond(pts[0].x, pts[0].y, f5.x, f5.y);
    drawAtom('F', f5.x, f5.y, colors.F);

  } else if (moleculeType === 'olaparib') {
    const bPts = polygon(-110, -15, 26, 6, -Math.PI / 6);
    for (let i = 0; i < 6; i++) drawBond(bPts[i].x, bPts[i].y, bPts[(i + 1) % 6].x, bPts[(i + 1) % 6].y, i % 2 === 0);

    const n1 = { x: -70, y: -38 }, nh2 = { x: -45, y: -25 }, c3 = { x: -45, y: 5 }, c4 = { x: -70, y: 15 };
    drawBond(bPts[0].x, bPts[0].y, n1.x, n1.y);
    drawBond(n1.x, n1.y, nh2.x, nh2.y);
    drawBond(nh2.x, nh2.y, c3.x, c3.y);
    drawBond(c3.x, c3.y, c4.x, c4.y, true);
    drawBond(c4.x, c4.y, bPts[1].x, bPts[1].y);

    const o1 = { x: -25, y: -30 };
    drawBond(nh2.x, nh2.y, o1.x, o1.y, true);
    drawAtom('N', n1.x, n1.y, colors.N);
    drawAtom('NH', nh2.x, nh2.y, colors.N);
    drawAtom('O', o1.x, o1.y, colors.O);

    const ch2 = { x: -70, y: 38 };
    drawBond(c4.x, c4.y, ch2.x, ch2.y);

    const fPhPts = polygon(-70, 56, 20, 6, 0);
    drawBond(ch2.x, ch2.y, fPhPts[3].x, fPhPts[3].y);
    for (let i = 0; i < 6; i++) drawBond(fPhPts[i].x, fPhPts[i].y, fPhPts[(i + 1) % 6].x, fPhPts[(i + 1) % 6].y, i % 2 === 0);
    drawAtom('F', fPhPts[0].x + 14, fPhPts[0].y, colors.F);

    const pipN1 = { x: -20, y: 15 }, pipC1 = { x: -5, y: 30 }, pipC2 = { x: 20, y: 30 }, pipN2 = { x: 35, y: 15 }, pipC3 = { x: 20, y: 0 }, pipC4 = { x: -5, y: 0 };
    drawBond(c3.x, c3.y, pipN1.x, pipN1.y);
    drawBond(pipN1.x, pipN1.y, pipC1.x, pipC1.y);
    drawBond(pipC1.x, pipC1.y, pipC2.x, pipC2.y);
    drawBond(pipC2.x, pipC2.y, pipN2.x, pipN2.y);
    drawBond(pipN2.x, pipN2.y, pipC3.x, pipC3.y);
    drawBond(pipC3.x, pipC3.y, pipC4.x, pipC4.y);
    drawBond(pipC4.x, pipC4.y, pipN1.x, pipN1.y);
    drawAtom('N', pipN1.x, pipN1.y, colors.N);
    drawAtom('N', pipN2.x, pipN2.y, colors.N);

    const cCO = { x: 60, y: 15 }, oCO = { x: 60, y: 35 };
    drawBond(pipN2.x, pipN2.y, cCO.x, cCO.y);
    drawBond(cCO.x, cCO.y, oCO.x, oCO.y, true);
    drawAtom('O', oCO.x, oCO.y, colors.O);

    const cp1 = { x: 85, y: 5 }, cp2 = { x: 105, y: 20 }, cp3 = { x: 85, y: 30 };
    drawBond(cCO.x, cCO.y, cp1.x, cp1.y);
    drawBond(cp1.x, cp1.y, cp2.x, cp2.y);
    drawBond(cp2.x, cp2.y, cp3.x, cp3.y);
    drawBond(cp3.x, cp3.y, cp1.x, cp1.y);

  } else if (moleculeType === 'ivacaftor') {
    const qPts = polygon(-105, 0, 26, 6, -Math.PI / 6);
    for (let i = 0; i < 6; i++) drawBond(qPts[i].x, qPts[i].y, qPts[(i + 1) % 6].x, qPts[(i + 1) % 6].y, i % 2 === 0);

    const qPyN = { x: -65, y: -22 }, qPyC2 = { x: -45, y: -10 }, qPyC3 = { x: -45, y: 15 }, qPyC4 = { x: -65, y: 25 };
    drawBond(qPts[0].x, qPts[0].y, qPyN.x, qPyN.y);
    drawBond(qPyN.x, qPyN.y, qPyC2.x, qPyC2.y);
    drawBond(qPyC2.x, qPyC2.y, qPyC3.x, qPyC3.y, true);
    drawBond(qPyC3.x, qPyC3.y, qPyC4.x, qPyC4.y);
    drawBond(qPyC4.x, qPyC4.y, qPts[1].x, qPts[1].y);

    const qO = { x: -65, y: 45 };
    drawBond(qPyC4.x, qPyC4.y, qO.x, qO.y, true);
    drawAtom('NH', qPyN.x, qPyN.y, colors.N);
    drawAtom('O', qO.x, qO.y, colors.O);

    const cAmide = { x: -20, y: -20 }, oAmide = { x: -20, y: -40 }, nhAmide = { x: 5, y: -10 };
    drawBond(qPyC2.x, qPyC2.y, cAmide.x, cAmide.y);
    drawBond(cAmide.x, cAmide.y, oAmide.x, oAmide.y, true);
    drawBond(cAmide.x, cAmide.y, nhAmide.x, nhAmide.y);
    drawAtom('O', oAmide.x, oAmide.y, colors.O);
    drawAtom('NH', nhAmide.x, nhAmide.y, colors.N);

    const phPts = polygon(50, 0, 25, 6, 0);
    drawBond(nhAmide.x, nhAmide.y, phPts[3].x, phPts[3].y);
    for (let i = 0; i < 6; i++) drawBond(phPts[i].x, phPts[i].y, phPts[(i + 1) % 6].x, phPts[(i + 1) % 6].y, i % 2 === 0);

    const ohPos = { x: phPts[2].x - 5, y: phPts[2].y + 18 };
    drawBond(phPts[2].x, phPts[2].y, ohPos.x, ohPos.y);
    drawAtom('OH', ohPos.x, ohPos.y, colors.O);

    const tbC = { x: phPts[0].x + 15, y: phPts[0].y };
    drawBond(phPts[0].x, phPts[0].y, tbC.x, tbC.y);
    drawBond(tbC.x, tbC.y, tbC.x + 12, tbC.y - 10);
    drawBond(tbC.x, tbC.y, tbC.x + 14, tbC.y);
    drawBond(tbC.x, tbC.y, tbC.x + 12, tbC.y + 10);

    const tbC2 = { x: phPts[5].x + 10, y: phPts[5].y - 12 };
    drawBond(phPts[5].x, phPts[5].y, tbC2.x, tbC2.y);
    drawBond(tbC2.x, tbC2.y, tbC2.x + 10, tbC2.y - 8);
    drawBond(tbC2.x, tbC2.y, tbC2.x + 10, tbC2.y + 8);

  } else if (moleculeType === 'simvastatin') {
    const d1 = polygon(-75, 15, 24, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(d1[i].x, d1[i].y, d1[(i + 1) % 6].x, d1[(i + 1) % 6].y);
    const d2 = polygon(-35, 15, 24, 6, 0);
    drawBond(d1[0].x, d1[0].y, d2[3].x, d2[3].y);
    drawBond(d2[3].x, d2[3].y, d2[4].x, d2[4].y, true);
    drawBond(d2[4].x, d2[4].y, d2[5].x, d2[5].y);
    drawBond(d2[5].x, d2[5].y, d2[0].x, d2[0].y, true);
    drawBond(d2[0].x, d2[0].y, d2[1].x, d2[1].y);
    drawBond(d2[1].x, d2[1].y, d1[1].x, d1[1].y);

    drawBond(d1[2].x, d1[2].y, -75, 48);

    const oEst = { x: -35, y: -15 }, cEst = { x: -35, y: -35 }, oEstCarbonyl = { x: -55, y: -40 };
    drawBond(d2[5].x, d2[5].y, oEst.x, oEst.y);
    drawBond(oEst.x, oEst.y, cEst.x, cEst.y);
    drawBond(cEst.x, cEst.y, oEstCarbonyl.x, oEstCarbonyl.y, true);
    drawAtom('O', oEst.x, oEst.y, colors.O);
    drawAtom('O', oEstCarbonyl.x, oEstCarbonyl.y, colors.O);

    const cQuat = { x: -15, y: -45 };
    drawBond(cEst.x, cEst.y, cQuat.x, cQuat.y);
    drawBond(cQuat.x, cQuat.y, cQuat.x - 5, cQuat.y - 15);
    drawBond(cQuat.x, cQuat.y, cQuat.x + 12, cQuat.y - 12);
    const cEt = { x: cQuat.x + 18, y: cQuat.y };
    drawBond(cQuat.x, cQuat.y, cEt.x, cEt.y);
    drawBond(cEt.x, cEt.y, cEt.x + 14, cEt.y + 8);

    const cEth1 = { x: -10, y: 15 }, cEth2 = { x: 10, y: 10 };
    drawBond(d2[0].x, d2[0].y, cEth1.x, cEth1.y);
    drawBond(cEth1.x, cEth1.y, cEth2.x, cEth2.y);

    const lC1 = { x: 30, y: 15 }, lC2 = { x: 48, y: 5 }, lC3 = { x: 68, y: 15 }, lC4 = { x: 68, y: 35 }, lO = { x: 48, y: 45 }, lCO = { x: 30, y: 35 };
    drawBond(cEth2.x, cEth2.y, lC1.x, lC1.y);
    drawBond(lC1.x, lC1.y, lC2.x, lC2.y);
    drawBond(lC2.x, lC2.y, lC3.x, lC3.y);
    drawBond(lC3.x, lC3.y, lC4.x, lC4.y);
    drawBond(lC4.x, lC4.y, lO.x, lO.y);
    drawBond(lO.x, lO.y, lCO.x, lCO.y);
    drawBond(lCO.x, lCO.y, lC1.x, lC1.y);

    const ohLac = { x: 48, y: -10 };
    drawBond(lC2.x, lC2.y, ohLac.x, ohLac.y);
    drawAtom('OH', ohLac.x, ohLac.y, colors.O);

    const oLacCarb = { x: 15, y: 45 };
    drawBond(lCO.x, lCO.y, oLacCarb.x, oLacCarb.y, true);
    drawAtom('O', oLacCarb.x, oLacCarb.y, colors.O);
    drawAtom('O', lO.x, lO.y, colors.O);

  } else if (moleculeType === 'abacavir') {
    const pts1 = polygon(-65, 0, 32, 6, 0);
    drawBond(pts1[0].x, pts1[0].y, pts1[1].x, pts1[1].y, true);
    drawBond(pts1[1].x, pts1[1].y, pts1[2].x, pts1[2].y);
    drawBond(pts1[2].x, pts1[2].y, pts1[3].x, pts1[3].y, true);
    drawBond(pts1[3].x, pts1[3].y, pts1[4].x, pts1[4].y);
    drawBond(pts1[4].x, pts1[4].y, pts1[5].x, pts1[5].y, true);
    drawBond(pts1[5].x, pts1[5].y, pts1[0].x, pts1[0].y);
    drawAtom('N', pts1[1].x, pts1[1].y, colors.N);
    drawAtom('N', pts1[3].x, pts1[3].y, colors.N);

    const nhCpr = { x: -110, y: -28 };
    drawBond(pts1[2].x, pts1[2].y, nhCpr.x, nhCpr.y);
    drawAtom('NH', nhCpr.x, nhCpr.y, colors.N);

    const cpr1 = { x: -130, y: -40 }, cpr2 = { x: -145, y: -25 }, cpr3 = { x: -130, y: -15 };
    drawBond(nhCpr.x - 12, nhCpr.y, cpr1.x, cpr1.y);
    drawBond(cpr1.x, cpr1.y, cpr2.x, cpr2.y);
    drawBond(cpr2.x, cpr2.y, cpr3.x, cpr3.y);
    drawBond(cpr3.x, cpr3.y, cpr1.x, cpr1.y);

    const nh2Sub = { x: -105, y: 25 };
    drawBond(pts1[4].x, pts1[4].y, nh2Sub.x, nh2Sub.y);
    drawAtom('NH2', nh2Sub.x, nh2Sub.y, colors.N);

    const imN7 = { x: -28, y: -25 }, imC8 = { x: -12, y: 0 }, imN9 = { x: -28, y: 25 };
    drawBond(pts1[0].x, pts1[0].y, imN7.x, imN7.y);
    drawBond(imN7.x, imN7.y, imC8.x, imC8.y, true);
    drawBond(imC8.x, imC8.y, imN9.x, imN9.y);
    drawBond(imN9.x, imN9.y, pts1[5].x, pts1[5].y);
    drawAtom('N', imN7.x, imN7.y, colors.N);
    drawAtom('N', imN9.x, imN9.y, colors.N);

    const pts2 = polygon(45, 15, 28, 5, -Math.PI / 2);
    drawBond(imN9.x, imN9.y, pts2[3].x, pts2[3].y);
    drawBond(pts2[0].x, pts2[0].y, pts2[1].x, pts2[1].y, true);
    drawBond(pts2[1].x, pts2[1].y, pts2[2].x, pts2[2].y);
    drawBond(pts2[2].x, pts2[2].y, pts2[3].x, pts2[3].y);
    drawBond(pts2[3].x, pts2[3].y, pts2[4].x, pts2[4].y);
    drawBond(pts2[4].x, pts2[4].y, pts2[0].x, pts2[0].y);

    const ch2oh = { x: pts2[0].x + 18, y: pts2[0].y - 20 };
    drawBond(pts2[0].x, pts2[0].y, ch2oh.x, ch2oh.y);
    drawAtom('CH2OH', ch2oh.x + 8, ch2oh.y, colors.O);

  } else if (moleculeType === 'carbamazepine') {
    // Dibenzazepine tricyclic + 5-carboxamide
    const lPts = polygon(-58, -10, 26, 6, 0);
    const rPts = polygon(58, -10, 26, 6, 0);
    for (let i = 0; i < 6; i++) {
      drawBond(lPts[i].x, lPts[i].y, lPts[(i + 1) % 6].x, lPts[(i + 1) % 6].y, i % 2 === 0);
      drawBond(rPts[i].x, rPts[i].y, rPts[(i + 1) % 6].x, rPts[(i + 1) % 6].y, i % 2 === 1);
    }
    // Central 7-membered azepine bridge: C=C top, N bottom
    drawBond(lPts[5].x, lPts[5].y, -15, -40);
    drawBond(-15, -40, 15, -40, true);
    drawBond(15, -40, rPts[4].x, rPts[4].y);
    const nAz = { x: 0, y: 22 };
    drawBond(lPts[0].x, lPts[0].y, nAz.x, nAz.y);
    drawBond(rPts[3].x, rPts[3].y, nAz.x, nAz.y);
    const cCarb = { x: 0, y: 50 }, oCarb = { x: -24, y: 65 }, nh2Carb = { x: 24, y: 65 };
    drawBond(nAz.x, nAz.y, cCarb.x, cCarb.y);
    drawBond(cCarb.x, cCarb.y, oCarb.x, oCarb.y, true);
    drawBond(cCarb.x, cCarb.y, nh2Carb.x, nh2Carb.y);
    drawAtom('N', nAz.x, nAz.y, colors.N);
    drawAtom('O', oCarb.x, oCarb.y, colors.O);
    drawAtom('NH2', nh2Carb.x, nh2Carb.y, colors.N);

  } else if (moleculeType === 'allopurinol') {
    // Pyrazolo[3,4-d]pyrimidin-4-one
    const pyr = polygon(-20, 0, 36, 6, 0);
    drawBond(pyr[0].x, pyr[0].y, pyr[1].x, pyr[1].y);
    drawBond(pyr[1].x, pyr[1].y, pyr[2].x, pyr[2].y, true);
    drawBond(pyr[2].x, pyr[2].y, pyr[3].x, pyr[3].y);
    drawBond(pyr[3].x, pyr[3].y, pyr[4].x, pyr[4].y);
    drawBond(pyr[4].x, pyr[4].y, pyr[5].x, pyr[5].y);
    drawBond(pyr[5].x, pyr[5].y, pyr[0].x, pyr[0].y, true);
    // Pyrazole ring fused to pts[0]-pts[5]
    const nP1 = { x: 42, y: -22 }, nP2 = { x: 54, y: 0 }, cP3 = { x: 42, y: 22 };
    drawBond(pyr[5].x, pyr[5].y, nP1.x, nP1.y);
    drawBond(nP1.x, nP1.y, nP2.x, nP2.y);
    drawBond(nP2.x, nP2.y, cP3.x, cP3.y, true);
    drawBond(cP3.x, cP3.y, pyr[0].x, pyr[0].y);
    // Carbonyl at C4 (pyr[4])
    const o4 = { x: pyr[4].x - 16, y: pyr[4].y - 28 };
    drawBond(pyr[4].x, pyr[4].y, o4.x, o4.y, true);
    drawAtom('NH', pyr[3].x, pyr[3].y, colors.N);
    drawAtom('N', pyr[1].x, pyr[1].y, colors.N);
    drawAtom('NH', nP1.x, nP1.y, colors.N);
    drawAtom('N', nP2.x, nP2.y, colors.N);
    drawAtom('O', o4.x, o4.y, colors.O);

  } else if (moleculeType === 'escitalopram') {
    // Cyanophthalane fused bicyclic + fluorophenyl + dimethylaminopropyl
    const bPts = polygon(-78, -5, 26, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(bPts[i].x, bPts[i].y, bPts[(i + 1) % 6].x, bPts[(i + 1) % 6].y, i % 2 === 0);
    // CN substituent on C5
    const cCN = { x: bPts[3].x - 24, y: bPts[3].y }, nCN = { x: cCN.x - 24, y: cCN.y };
    drawBond(bPts[3].x, bPts[3].y, cCN.x, cCN.y);
    drawTripleBond(cCN.x, cCN.y, nCN.x, nCN.y, colors.N);
    drawAtom('N', nCN.x, nCN.y, colors.N);
    // 5-membered isobenzofuran ring
    const ch2F = { x: -35, y: -32 }, oF = { x: -12, y: -15 }, cChiral = { x: -32, y: 15 };
    drawBond(bPts[5].x, bPts[5].y, ch2F.x, ch2F.y);
    drawBond(ch2F.x, ch2F.y, oF.x, oF.y);
    drawBond(oF.x, oF.y, cChiral.x, cChiral.y);
    drawBond(cChiral.x, cChiral.y, bPts[0].x, bPts[0].y);
    drawAtom('O', oF.x, oF.y, colors.O);
    // Fluorophenyl at chiral center
    const fPh = polygon(-32, 62, 22, 6, Math.PI / 6);
    drawBond(cChiral.x, cChiral.y, fPh[4].x, fPh[4].y);
    for (let i = 0; i < 6; i++) drawBond(fPh[i].x, fPh[i].y, fPh[(i + 1) % 6].x, fPh[(i + 1) % 6].y, i % 2 === 0);
    drawAtom('F', fPh[1].x, fPh[1].y + 16, colors.F);
    // Dimethylaminopropyl chain
    const p1 = { x: 2, y: 22 }, p2 = { x: 28, y: 8 }, p3 = { x: 54, y: 22 }, nAm = { x: 80, y: 8 };
    drawBond(cChiral.x, cChiral.y, p1.x, p1.y);
    drawBond(p1.x, p1.y, p2.x, p2.y);
    drawBond(p2.x, p2.y, p3.x, p3.y);
    drawBond(p3.x, p3.y, nAm.x, nAm.y);
    drawBond(nAm.x, nAm.y, nAm.x + 18, nAm.y - 16);
    drawBond(nAm.x, nAm.y, nAm.x + 18, nAm.y + 16);
    drawAtom('N', nAm.x, nAm.y, colors.N);

  } else if (moleculeType === 'omeprazole') {
    // Methoxy-benzimidazole + sulfoxide + substituted pyridine
    const bz = polygon(-95, 0, 24, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(bz[i].x, bz[i].y, bz[(i + 1) % 6].x, bz[(i + 1) % 6].y, i % 2 === 0);
    const oMe = { x: bz[3].x - 20, y: bz[3].y };
    drawBond(bz[3].x, bz[3].y, oMe.x, oMe.y);
    drawAtom('CH3O', oMe.x - 10, oMe.y, colors.O);
    const n1 = { x: -50, y: -20 }, c2 = { x: -34, y: 0 }, n3 = { x: -50, y: 20 };
    drawBond(bz[5].x, bz[5].y, n1.x, n1.y);
    drawBond(n1.x, n1.y, c2.x, c2.y, true);
    drawBond(c2.x, c2.y, n3.x, n3.y);
    drawBond(n3.x, n3.y, bz[0].x, bz[0].y);
    drawAtom('N', n1.x, n1.y, colors.N);
    drawAtom('NH', n3.x, n3.y, colors.N);
    // Sulfoxide S=O + CH2 bridge
    const sAtom = { x: -4, y: 0 }, oSul = { x: -4, y: -28 }, ch2 = { x: 24, y: 12 };
    drawBond(c2.x, c2.y, sAtom.x, sAtom.y);
    drawBond(sAtom.x, sAtom.y, oSul.x, oSul.y, true);
    drawBond(sAtom.x, sAtom.y, ch2.x, ch2.y);
    drawAtom('S', sAtom.x, sAtom.y, colors.S);
    drawAtom('O', oSul.x, oSul.y, colors.O);
    // Pyridine ring
    const py = polygon(72, 0, 26, 6, 0);
    drawBond(ch2.x, ch2.y, py[3].x, py[3].y);
    for (let i = 0; i < 6; i++) drawBond(py[i].x, py[i].y, py[(i + 1) % 6].x, py[(i + 1) % 6].y, i % 2 === 0);
    drawAtom('N', py[2].x, py[2].y, colors.N);
    drawBond(py[4].x, py[4].y, py[4].x - 10, py[4].y - 18);
    drawBond(py[5].x, py[5].y, py[5].x + 12, py[5].y - 18);
    drawAtom('OCH3', py[5].x + 18, py[5].y - 22, colors.O);
    drawBond(py[0].x, py[0].y, py[0].x + 20, py[0].y);

  } else if (moleculeType === 'tamoxifen') {
    // Triphenylethylene + dimethylaminoethoxy chain
    const c1 = { x: -16, y: 0 }, c2 = { x: 18, y: 0 };
    drawBond(c1.x, c1.y, c2.x, c2.y, true);
    // Ethyl group on c1
    drawBond(c1.x, c1.y, -40, -24);
    drawBond(-40, -24, -64, -12);
    // Phenyl 1 on c1
    const ph1 = polygon(-45, 42, 22, 6, Math.PI / 6);
    drawBond(c1.x, c1.y, ph1[4].x, ph1[4].y);
    for (let i = 0; i < 6; i++) drawBond(ph1[i].x, ph1[i].y, ph1[(i + 1) % 6].x, ph1[(i + 1) % 6].y, i % 2 === 0);
    // Phenyl 2 on c2
    const ph2 = polygon(26, -48, 22, 6, Math.PI / 6);
    drawBond(c2.x, c2.y, ph2[1].x, ph2[1].y);
    for (let i = 0; i < 6; i++) drawBond(ph2[i].x, ph2[i].y, ph2[(i + 1) % 6].x, ph2[(i + 1) % 6].y, i % 2 === 0);
    // Phenoxy-dimethylaminoethyl on c2
    const ph3 = polygon(55, 26, 22, 6, 0);
    drawBond(c2.x, c2.y, ph3[3].x, ph3[3].y);
    for (let i = 0; i < 6; i++) drawBond(ph3[i].x, ph3[i].y, ph3[(i + 1) % 6].x, ph3[(i + 1) % 6].y, i % 2 === 0);
    const oEt = { x: ph3[0].x + 20, y: ph3[0].y }, e1 = { x: oEt.x + 22, y: oEt.y - 14 }, e2 = { x: e1.x + 22, y: e1.y + 14 }, nMe = { x: e2.x + 22, y: e2.y - 12 };
    drawBond(ph3[0].x, ph3[0].y, oEt.x, oEt.y);
    drawBond(oEt.x, oEt.y, e1.x, e1.y);
    drawBond(e1.x, e1.y, e2.x, e2.y);
    drawBond(e2.x, e2.y, nMe.x, nMe.y);
    drawBond(nMe.x, nMe.y, nMe.x + 14, nMe.y - 16);
    drawBond(nMe.x, nMe.y, nMe.x + 18, nMe.y + 8);
    drawAtom('O', oEt.x, oEt.y, colors.O);
    drawAtom('N', nMe.x, nMe.y, colors.N);

  } else if (moleculeType === 'codeine') {
    // Morphinan skeleton: aromatic A-ring + dihydrofuran + C-ring + piperidine D-ring
    const aRing = polygon(-65, -25, 25, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(aRing[i].x, aRing[i].y, aRing[(i + 1) % 6].x, aRing[(i + 1) % 6].y, i % 2 === 0);
    const oMe = { x: aRing[3].x - 22, y: aRing[3].y };
    drawBond(aRing[3].x, aRing[3].y, oMe.x, oMe.y);
    drawAtom('CH3O', oMe.x - 10, oMe.y, colors.O);

    // Dihydrofuran + B/C fused rings
    const oBridge = { x: -32, y: 12 };
    const c5 = { x: -4, y: 24 }, c6 = { x: 24, y: 24 }, c7 = { x: 38, y: 0 }, c8 = { x: 24, y: -24 }, c14 = { x: -4, y: -24 };
    drawBond(aRing[1].x, aRing[1].y, oBridge.x, oBridge.y);
    drawBond(oBridge.x, oBridge.y, c5.x, c5.y);
    drawBond(c5.x, c5.y, c6.x, c6.y);
    drawBond(c6.x, c6.y, c7.x, c7.y);
    drawBond(c7.x, c7.y, c8.x, c8.y, true);
    drawBond(c8.x, c8.y, c14.x, c14.y);
    drawBond(c14.x, c14.y, aRing[0].x, aRing[0].y);
    drawBond(c14.x, c14.y, c5.x, c5.y);
    drawAtom('O', oBridge.x, oBridge.y, colors.O);

    const oh6 = { x: 34, y: 48 };
    drawBond(c6.x, c6.y, oh6.x, oh6.y);
    drawAtom('OH', oh6.x, oh6.y, colors.O);

    // Piperidine bridge to N-CH3
    const nPip = { x: -20, y: -56 }, ch2p = { x: 6, y: -52 };
    drawBond(aRing[5].x, aRing[5].y, nPip.x, nPip.y);
    drawBond(nPip.x, nPip.y, ch2p.x, ch2p.y);
    drawBond(ch2p.x, ch2p.y, c14.x, c14.y);
    drawBond(nPip.x, nPip.y, nPip.x - 22, nPip.y - 12);
    drawAtom('N', nPip.x, nPip.y, colors.N);

  } else if (moleculeType === 'atomoxetine') {
    // o-Tolyloxy + phenyl + N-methylpropanamine
    const ph1 = polygon(-85, 0, 26, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(ph1[i].x, ph1[i].y, ph1[(i + 1) % 6].x, ph1[(i + 1) % 6].y, i % 2 === 0);
    drawBond(ph1[5].x, ph1[5].y, ph1[5].x + 12, ph1[5].y - 20); // ortho-methyl
    const oEth = { x: -34, y: 0 }, cCh = { x: -6, y: -12 };
    drawBond(ph1[0].x, ph1[0].y, oEth.x, oEth.y);
    drawBond(oEth.x, oEth.y, cCh.x, cCh.y);
    drawAtom('O', oEth.x, oEth.y, colors.O);
    const ph2 = polygon(-6, 38, 24, 6, Math.PI / 6);
    drawBond(cCh.x, cCh.y, ph2[4].x, ph2[4].y);
    for (let i = 0; i < 6; i++) drawBond(ph2[i].x, ph2[i].y, ph2[(i + 1) % 6].x, ph2[(i + 1) % 6].y, i % 2 === 0);
    const c2 = { x: 24, y: -26 }, c3 = { x: 52, y: -12 }, nAm = { x: 80, y: -26 };
    drawBond(cCh.x, cCh.y, c2.x, c2.y);
    drawBond(c2.x, c2.y, c3.x, c3.y);
    drawBond(c3.x, c3.y, nAm.x, nAm.y);
    drawBond(nAm.x, nAm.y, nAm.x + 22, nAm.y + 12);
    drawAtom('NH', nAm.x, nAm.y, colors.N);

  } else if (moleculeType === 'mercaptopurine') {
    // Purine-6-thiol
    const pyr = polygon(-22, 0, 34, 6, 0);
    drawBond(pyr[0].x, pyr[0].y, pyr[1].x, pyr[1].y);
    drawBond(pyr[1].x, pyr[1].y, pyr[2].x, pyr[2].y, true);
    drawBond(pyr[2].x, pyr[2].y, pyr[3].x, pyr[3].y);
    drawBond(pyr[3].x, pyr[3].y, pyr[4].x, pyr[4].y);
    drawBond(pyr[4].x, pyr[4].y, pyr[5].x, pyr[5].y);
    drawBond(pyr[5].x, pyr[5].y, pyr[0].x, pyr[0].y, true);
    const imN7 = { x: 38, y: -22 }, imC8 = { x: 52, y: 0 }, imN9 = { x: 38, y: 22 };
    drawBond(pyr[5].x, pyr[5].y, imN7.x, imN7.y);
    drawBond(imN7.x, imN7.y, imC8.x, imC8.y, true);
    drawBond(imC8.x, imC8.y, imN9.x, imN9.y);
    drawBond(imN9.x, imN9.y, pyr[0].x, pyr[0].y);
    const sh = { x: pyr[4].x - 16, y: pyr[4].y - 28 };
    drawBond(pyr[4].x, pyr[4].y, sh.x, sh.y, true);
    drawAtom('NH', pyr[3].x, pyr[3].y, colors.N);
    drawAtom('N', pyr[1].x, pyr[1].y, colors.N);
    drawAtom('N', imN7.x, imN7.y, colors.N);
    drawAtom('NH', imN9.x, imN9.y, colors.N);
    drawAtom('S', sh.x, sh.y, colors.S);

  } else if (moleculeType === 'azathioprine') {
    // Purine + S-bridge + 1-methyl-4-nitroimidazole
    const pyr = polygon(-78, 0, 26, 6, 0);
    drawBond(pyr[0].x, pyr[0].y, pyr[1].x, pyr[1].y, true);
    drawBond(pyr[1].x, pyr[1].y, pyr[2].x, pyr[2].y);
    drawBond(pyr[2].x, pyr[2].y, pyr[3].x, pyr[3].y, true);
    drawBond(pyr[3].x, pyr[3].y, pyr[4].x, pyr[4].y);
    drawBond(pyr[4].x, pyr[4].y, pyr[5].x, pyr[5].y, true);
    drawBond(pyr[5].x, pyr[5].y, pyr[0].x, pyr[0].y);
    drawAtom('N', pyr[1].x, pyr[1].y, colors.N);
    drawAtom('N', pyr[3].x, pyr[3].y, colors.N);

    const imN7 = { x: -32, y: -18 }, imC8 = { x: -20, y: 0 }, imN9 = { x: -32, y: 18 };
    drawBond(pyr[5].x, pyr[5].y, imN7.x, imN7.y);
    drawBond(imN7.x, imN7.y, imC8.x, imC8.y, true);
    drawBond(imC8.x, imC8.y, imN9.x, imN9.y);
    drawBond(imN9.x, imN9.y, pyr[0].x, pyr[0].y);
    drawAtom('N', imN7.x, imN7.y, colors.N);
    drawAtom('NH', imN9.x, imN9.y, colors.N);

    const sLink = { x: -56, y: -44 };
    drawBond(pyr[4].x, pyr[4].y, sLink.x, sLink.y);
    drawAtom('S', sLink.x, sLink.y, colors.S);

    const im2 = polygon(45, -10, 26, 5, -Math.PI / 2);
    drawBond(sLink.x, sLink.y, im2[3].x, im2[3].y);
    drawBond(im2[0].x, im2[0].y, im2[1].x, im2[1].y, true);
    drawBond(im2[1].x, im2[1].y, im2[2].x, im2[2].y);
    drawBond(im2[2].x, im2[2].y, im2[3].x, im2[3].y, true);
    drawBond(im2[3].x, im2[3].y, im2[4].x, im2[4].y);
    drawBond(im2[4].x, im2[4].y, im2[0].x, im2[0].y);
    drawAtom('N', im2[4].x, im2[4].y, colors.N);
    drawAtom('N', im2[1].x, im2[1].y, colors.N);
    drawBond(im2[4].x, im2[4].y, im2[4].x + 22, im2[4].y + 10);
    const no2 = { x: im2[2].x - 6, y: im2[2].y + 30 };
    drawBond(im2[2].x, im2[2].y, no2.x, no2.y);
    drawAtom('NO2', no2.x, no2.y, colors.O);

  } else if (moleculeType === 'tacrolimus') {
    // 23-membered macrolide lactone ring schematic + pipecolate + cyclohexyl-methoxy
    const mac = polygon(0, 4, 54, 12, -Math.PI / 2);
    for (let i = 0; i < 12; i++) {
      drawBond(mac[i].x, mac[i].y, mac[(i + 1) % 12].x, mac[(i + 1) % 12].y, i === 6);
    }
    drawAtom('O', mac[0].x, mac[0].y, colors.O);
    drawAtom('N', mac[2].x, mac[2].y, colors.N);
    drawAtom('O', mac[10].x, mac[10].y, colors.O);
    // Diketo carbonyls & lactone carbonyl
    drawBond(mac[11].x, mac[11].y, mac[11].x - 12, mac[11].y - 18, true);
    drawAtom('O', mac[11].x - 14, mac[11].y - 22, colors.O);
    drawBond(mac[3].x, mac[3].y, mac[3].x + 20, mac[3].y - 6, true);
    drawAtom('O', mac[3].x + 24, mac[3].y - 8, colors.O);
    // Pipecolate 6-membered ring fused at mac[2]-mac[1]
    const pip = polygon(mac[2].x + 28, mac[2].y - 26, 20, 6, 0);
    drawBond(mac[2].x, mac[2].y, pip[3].x, pip[3].y);
    for (let i = 0; i < 6; i++) drawBond(pip[i].x, pip[i].y, pip[(i + 1) % 6].x, pip[(i + 1) % 6].y);
    // Cyclohexyl side chain off mac[9]
    const cyc = polygon(-96, 12, 22, 6, 0);
    drawBond(mac[9].x, mac[9].y, cyc[0].x, cyc[0].y);
    for (let i = 0; i < 6; i++) drawBond(cyc[i].x, cyc[i].y, cyc[(i + 1) % 6].x, cyc[(i + 1) % 6].y);
    drawBond(cyc[3].x, cyc[3].y, cyc[3].x - 18, cyc[3].y);
    drawAtom('OH', cyc[3].x - 22, cyc[3].y, colors.O);
    drawAtom('OCH3', cyc[2].x - 12, cyc[2].y + 18, colors.O);

  } else if (moleculeType === 'efavirenz') {
    // Chloro-benzoxazin-2-one + CF3 + cyclopropylethynyl
    const bz = polygon(-65, 0, 26, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(bz[i].x, bz[i].y, bz[(i + 1) % 6].x, bz[(i + 1) % 6].y, i % 2 === 0);
    drawBond(bz[3].x, bz[3].y, bz[3].x - 22, bz[3].y);
    drawAtom('Cl', bz[3].x - 26, bz[3].y, colors.Cl);

    const nhBx = { x: -24, y: 24 }, cCarb = { x: 4, y: 24 }, oBx = { x: 18, y: 0 }, cCh = { x: -12, y: -20 };
    drawBond(bz[1].x, bz[1].y, nhBx.x, nhBx.y);
    drawBond(nhBx.x, nhBx.y, cCarb.x, cCarb.y);
    drawBond(cCarb.x, cCarb.y, oBx.x, oBx.y);
    drawBond(oBx.x, oBx.y, cCh.x, cCh.y);
    drawBond(cCh.x, cCh.y, bz[5].x, bz[5].y);
    drawBond(cCarb.x, cCarb.y, cCarb.x + 18, cCarb.y + 20, true);
    drawAtom('NH', nhBx.x, nhBx.y, colors.N);
    drawAtom('O', oBx.x, oBx.y, colors.O);
    drawAtom('O', cCarb.x + 22, cCarb.y + 24, colors.O);

    // CF3 group
    const cf3 = { x: cCh.x - 14, y: cCh.y - 26 };
    drawBond(cCh.x, cCh.y, cf3.x, cf3.y);
    drawAtom('CF3', cf3.x, cf3.y - 6, colors.F);

    // Ethynyl + cyclopropyl
    const al1 = { x: cCh.x + 28, y: cCh.y - 20 }, al2 = { x: al1.x + 26, y: al1.y - 16 };
    drawBond(cCh.x, cCh.y, al1.x, al1.y);
    drawTripleBond(al1.x, al1.y, al2.x, al2.y);
    const cpr1 = { x: al2.x + 20, y: al2.y - 12 }, cpr2 = { x: cpr1.x + 20, y: cpr1.y + 8 }, cpr3 = { x: cpr1.x + 6, y: cpr1.y + 22 };
    drawBond(al2.x, al2.y, cpr1.x, cpr1.y);
    drawBond(cpr1.x, cpr1.y, cpr2.x, cpr2.y);
    drawBond(cpr2.x, cpr2.y, cpr3.x, cpr3.y);
    drawBond(cpr3.x, cpr3.y, cpr1.x, cpr1.y);

  } else if (moleculeType === 'irinotecan') {
    // Camptothecin pentacyclic core + bipiperidine carbamate
    const aR = polygon(-10, -10, 20, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(aR[i].x, aR[i].y, aR[(i + 1) % 6].x, aR[(i + 1) % 6].y, i % 2 === 0);
    const bR = polygon(24, -10, 20, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(bR[i].x, bR[i].y, bR[(i + 1) % 6].x, bR[(i + 1) % 6].y, i % 2 === 1);
    drawAtom('N', bR[1].x, bR[1].y, colors.N);

    const cR = polygon(55, -10, 18, 5, 0);
    for (let i = 0; i < 5; i++) drawBond(cR[i].x, cR[i].y, cR[(i + 1) % 5].x, cR[(i + 1) % 5].y);
    drawAtom('N', cR[2].x, cR[2].y, colors.N);

    const dR = polygon(86, -10, 20, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(dR[i].x, dR[i].y, dR[(i + 1) % 6].x, dR[(i + 1) % 6].y, i === 0);
    drawAtom('O', dR[5].x, dR[5].y - 16, colors.O);

    const eR = polygon(120, -10, 18, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(eR[i].x, eR[i].y, eR[(i + 1) % 6].x, eR[(i + 1) % 6].y);
    drawAtom('O', eR[1].x, eR[1].y, colors.O);
    drawAtom('OH', eR[5].x + 12, eR[5].y - 14, colors.O);

    // Carbamate O-C(=O)-N-bipiperidine to the left
    const oCarb = { x: aR[3].x - 18, y: aR[3].y }, cCarb = { x: oCarb.x - 18, y: oCarb.y - 14 };
    drawBond(aR[3].x, aR[3].y, oCarb.x, oCarb.y);
    drawBond(oCarb.x, oCarb.y, cCarb.x, cCarb.y);
    drawBond(cCarb.x, cCarb.y, cCarb.x, cCarb.y - 20, true);
    drawAtom('O', oCarb.x, oCarb.y, colors.O);
    drawAtom('O', cCarb.x, cCarb.y - 22, colors.O);

    const pip1 = polygon(cCarb.x - 24, cCarb.y + 10, 18, 6, 0);
    drawBond(cCarb.x, cCarb.y, pip1[0].x, pip1[0].y);
    for (let i = 0; i < 6; i++) drawBond(pip1[i].x, pip1[i].y, pip1[(i + 1) % 6].x, pip1[(i + 1) % 6].y);
    drawAtom('N', pip1[0].x, pip1[0].y, colors.N);

    const pip2 = polygon(pip1[3].x - 24, pip1[3].y + 18, 16, 6, 0);
    drawBond(pip1[3].x, pip1[3].y, pip2[0].x, pip2[0].y);
    for (let i = 0; i < 6; i++) drawBond(pip2[i].x, pip2[i].y, pip2[(i + 1) % 6].x, pip2[(i + 1) % 6].y);
    drawAtom('N', pip2[0].x, pip2[0].y, colors.N);

  } else {
    // Generic Ring Molecule (for user-added entries without PubChem 2D image)
    const pts = polygon(0, 0, 40, 6, 0);
    for (let i = 0; i < 6; i++) drawBond(pts[i].x, pts[i].y, pts[(i + 1) % 6].x, pts[(i + 1) % 6].y, i % 2 === 0);
    drawBond(pts[0].x, pts[0].y, pts[0].x + 30, pts[0].y);
    drawAtom('R', pts[0].x + 35, pts[0].y, colors.N);
    drawBond(pts[3].x, pts[3].y, pts[3].x - 30, pts[3].y);
    drawAtom('X', pts[3].x - 35, pts[3].y, colors.O);
  }

  ctx.restore();
}
