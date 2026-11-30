/**
 * RoboCAD Exporters - DXF R12 & SVG 1:1
 */
(function(window) {
  'use strict';

  function exportDXF(state) {
    const { length: L, width: W, radius: R, shape } = state.chassis;
    let dxf = '0\nSECTION\n2\nHEADER\n0\nENDSEC\n';
    dxf += '0\nSECTION\n2\nTABLES\n';
    dxf += '0\nTABLE\n2\nLAYER\n';
    // Layers
    ['CUT_OUTER,1', 'CUT_INNER,4', 'DRILL,2', 'ENGRAVE,6'].forEach(l => {
      const [name, color] = l.split(',');
      dxf += `0\nLAYER\n2\n${name}\n70\n0\n62\n${color}\n6\nCONTINUOUS\n`;
    });
    dxf += '0\nENDTAB\n0\nENDSEC\n';
    dxf += '0\nSECTION\n2\nENTITIES\n';

    // Outer contour (CUT_OUTER)
    const pts = generateChassisPoints(state);
    for (let i = 0; i < pts.length; i++) {
      const p1 = pts[i], p2 = pts[(i+1) % pts.length];
      dxf += `0\nLINE\n8\nCUT_OUTER\n10\n${p1.x}\n20\n${p1.y}\n30\n0\n11\n${p2.x}\n21\n${p2.y}\n31\n0\n`;
    }

    // Spacer holes (DRILL)
    if (state.deck.enabled) {
      const sp = getSpacerPoints(state);
      sp.forEach(p => {
        dxf += `0\nCIRCLE\n8\nDRILL\n10\n${p.x}\n20\n${p.y}\n30\n0\n40\n${state.deck.spacerHole/2}\n`;
      });
    }

    // Weight reduction (CUT_INNER)
    if (state.weightReduction.pattern !== 'none') {
      // Generate hex/oct/slot centers
      const cells = generateWeightCells(state);
      cells.forEach(c => {
        dxf += `0\nCIRCLE\n8\nCUT_INNER\n10\n${c.x}\n20\n${c.y}\n30\n0\n40\n${c.r}\n`;
      });
    }

    dxf += '0\nENDSEC\n0\nEOF';
    downloadFile(dxf, `${state.project.name || 'robocad'}.dxf`, 'application/dxf');
  }

  function exportSVG(state) {
    const { length: L, width: W } = state.chassis;
    const pad = 20;
    const svgW = L + pad*2 + 60; // +kalibrasi box
    const svgH = W + pad*2;
    let svg = `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${svgW}mm" height="${svgH}mm" viewBox="0 0 ${svgW} ${svgH}">\n`;
    svg += `<g transform="translate(${pad},${pad})">\n`;
    svg += `<path d="${generateChassisPath(state)}" fill="none" stroke="red" stroke-width="0.1"/>\n`;

    if (state.deck.enabled) {
      const sp = getSpacerPoints(state);
      sp.forEach(p => {
        svg += `<circle cx="${p.x}" cy="${p.y}" r="${state.deck.spacerHole/2}" fill="none" stroke="yellow" stroke-width="0.1"/>\n`;
      });
    }
    svg += `</g>\n`;
    // Kalibrasi box 50mm
    svg += `<g transform="translate(${L+pad+10},${pad})">\n`;
    svg += `<rect width="50" height="50" fill="none" stroke="black" stroke-width="0.2"/>\n`;
    svg += `<text x="25" y="55" text-anchor="middle" font-size="4">50 mm</text>\n`;
    svg += `</g>\n</svg>`;
    downloadFile(svg, `${state.project.name || 'robocad'}.svg`, 'image/svg+xml');
  }

  function generateChassisPoints(state) {
    const { length: L, width: W, radius: R, shape } = state.chassis;
    const pts = [];
    const steps = 8;
    if (shape === 'square') {
      pts.push({x:0,y:0},{x:L,y:0},{x:L,y:W},{x:0,y:W});
    } else {
      const r = Math.min(R, L/2, W/2);
      pts.push({x:r,y:0},{x:L-r,y:0});
      for (let i = 1; i <= steps; i++) {
        const a = -Math.PI/2 + (Math.PI/2) * i/steps;
        pts.push({x: L-r + Math.cos(a)*r, y: r + Math.sin(a)*r});
      }
      pts.push({x:L,y:W-r});
      for (let i = 1; i <= steps; i++) {
        const a = 0 + (Math.PI/2) * i/steps;
        pts.push({x: L-r + Math.cos(a)*r, y: W-r + Math.sin(a)*r});
      }
      pts.push({x:L-r,y:W});
      for (let i = 1; i <= steps; i++) {
        const a = Math.PI/2 + (Math.PI/2) * i/steps;
        pts.push({x: r + Math.cos(a)*r, y: W-r + Math.sin(a)*r});
      }
      pts.push({x:0,y:W-r});
      for (let i = 1; i <= steps; i++) {
        const a = Math.PI + (Math.PI/2) * i/steps;
        pts.push({x: r + Math.cos(a)*r, y: r + Math.sin(a)*r});
      }
    }
    return pts;
  }

  function generateChassisPath(state) {
    const pts = generateChassisPoints(state);
    return 'M ' + pts.map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' L ') + ' Z';
  }

  function getSpacerPoints(state) {
    const { length: L, width: W } = state.chassis;
    const m = state.deck;
    if (m.mode === 'edge') {
      return [{x:m.edgeX,y:m.edgeY},{x:L-m.edgeX,y:m.edgeY},{x:L-m.edgeX,y:W-m.edgeY},{x:m.edgeX,y:W-m.edgeY}];
    } else if (m.mode === 'coord') {
      return m.coords;
    }
    return [{x:15,y:15},{x:L-15,y:15},{x:L-15,y:W-15},{x:15,y:W-15}];
  }

  function generateWeightCells(state) {
    const { length: L, width: W } = state.chassis;
    const { pattern, rows, cols } = state.weightReduction;
    const cells = [];
    const cellW = (L - 20) / cols;
    const cellH = (W - 20) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = 10 + cellW * c + cellW/2;
        const cy = 10 + cellH * r + cellH/2;
        cells.push({ x: cx, y: cy, r: Math.min(cellW, cellH) * 0.3 });
      }
    }
    return cells;
  }

  function exportBOM(state) {
    const lines = [];
    lines.push(`=== BOM: ${state.project.name} ===`);
    lines.push(`Sasis: ${state.chassis.length}×${state.chassis.width}×${state.chassis.thickness}mm (${state.chassis.shape})`);
    lines.push(`Motor: ${state.motor.model} × 4, ${state.motor.rpm}RPM, ${state.motor.volt}`);
    lines.push(`Ban: Ø${state.tire.diameter}×${state.tire.width}mm (${state.tire.tread})`);
    lines.push(`Baterai: ${state.battery.type} × ${state.battery.qty}`);
    lines.push(`MCU: ${state.mcu.model}`);
    lines.push(`Driver: ${state.driver.model} × ${state.driver.qty}`);
    lines.push(`Regulator: ${state.regulator.type}`);
    lines.push(`Sensor IR: ${state.module.sensor.ch} channel (${state.module.sensor.shape})`);
    lines.push(`\n=== Estimasi ===`);
    lines.push(`Berat: ${state.stats.weight}g`);
    lines.push(`Laser Cut: ${state.stats.cutLength}mm`);
    lines.push(`Top Speed: ${state.stats.speed} m/s`);
    return lines.join('\n');
  }

  function downloadFile(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  window.RoboCAD = window.RoboCAD || {};
  window.RoboCAD.exporters = { exportDXF, exportSVG, exportBOM, downloadFile };
})(window);
