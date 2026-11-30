/**
 * RoboCAD 2D Editor - Main Controller
 */
(function() {
  'use strict';
  const state = RoboCAD.state;
  const canvas = new RoboCAD.Canvas2D('cadCanvas');

  // === SIDEBAR TOGGLE (MOBILE) ===
  const sidebar = document.getElementById('paramPanel');
  const backdrop = document.getElementById('sidebarBackdrop');
  const btnToggle = document.getElementById('btnToggleSidebar');
  const btnClose = document.getElementById('btnCloseSidebar');

  function openSidebar() {
    if (sidebar) sidebar.classList.add('open');
    if (backdrop) {
      backdrop.classList.add('show');
      backdrop.hidden = false;
    }
    console.log('[App] Sidebar opened');
  }

  function closeSidebar() {
    if (sidebar) sidebar.classList.remove('open');
    if (backdrop) {
      backdrop.classList.remove('show');
      backdrop.hidden = true;
    }
    console.log('[App] Sidebar closed');
  }

  function toggleSidebar() {
    if (sidebar && sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  // Pasang event listener dengan aman
  if (btnToggle) {
    btnToggle.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      toggleSidebar();
    });
    console.log('[App] btnToggle listener attached');
  } else {
    console.warn('[App] btnToggleSidebar not found!');
  }

  if (btnClose) {
    btnClose.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      closeSidebar();
    });
  }

  if (backdrop) {
    backdrop.addEventListener('click', function() {
      closeSidebar();
    });
  }

  // === TAB NAVIGATION ===
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => { c.classList.remove('active'); c.hidden = true; });
      btn.classList.add('active');
      const panel = document.getElementById('tab-' + btn.dataset.tab);
      if (panel) { panel.classList.add('active'); panel.hidden = false; }
    });
  });

  // === MODE TABS ===
  document.querySelectorAll('.mode-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyPreset(btn.dataset.mode);
    });
  });

  function applyPreset(mode) {
    const presets = {
      sumo: { 'chassis.length': 100, 'chassis.width': 100, 'wheels.drive': '4wd' },
      soccer4: { 'chassis.length': 150, 'chassis.width': 120, 'wheels.drive': '4wd' },
      soccer2: { 'chassis.length': 140, 'chassis.width': 110, 'wheels.drive': '2wd-rear' },
      lf: { 'chassis.length': 180, 'chassis.width': 90, 'wheels.drive': '2wd-rear', 'chassis.shape': 'tbone' }
    };
    if (presets[mode]) state.batch(presets[mode]);
  }

  // === FORM BINDING ===
  const bindings = {
    'length': 'chassis.length', 'width': 'chassis.width', 'thickness': 'chassis.thickness',
    'radius': 'chassis.radius', 'frontRatio': 'chassis.frontRatio', 'chassisShape': 'chassis.shape',
    'category': 'project.category',
    'motorModel': 'motor.model', 'motorRPM': 'motor.rpm', 'motorVolt': 'motor.volt',
    'gearRatio': 'motor.gearRatio', 'motorOrient': 'motor.orient',
    'tirePreset': 'tire.preset', 'tireDia': 'tire.diameter', 'tireWidth': 'tire.width', 'tireTread': 'tire.tread',
    'batteryType': 'battery.type', 'batteryQty': 'battery.qty', 'batteryLayout': 'battery.layout',
    'mcuModel': 'mcu.model', 'driverModel': 'driver.model', 'driverQty': 'driver.qty', 'regulator': 'regulator.type',
    'driveType': 'wheels.drive', 'wheelPos': 'wheels.position', 'wheelClearance': 'wheels.clearance',
    'dogbone': 'wheels.dogbone', 'wheelbase': 'wheels.wheelbase', 'axisOffset': 'wheels.axisOffset',
    'weightPattern': 'weightReduction.pattern', 'wRows': 'weightReduction.rows', 'wCols': 'weightReduction.cols',
    'zipTieSlots': 'weightReduction.zipTie',
    'ballShape': 'module.ball.shape', 'ballDiam': 'module.ball.diam', 'ballDepth': 'module.ball.depth', 'ballWidth': 'module.ball.width',
    'sensorShape': 'module.sensor.shape', 'sensorCh': 'module.sensor.ch',
    'sensorHeadW': 'module.sensor.headW', 'sensorHeadL': 'module.sensor.headL',
    'sensorBody': 'module.sensor.body', 'sensorNeck': 'module.sensor.neck', 'neckTruss': 'module.sensor.neckTruss',
    'curveDeg': 'module.sensor.curveDeg', 'curveDir': 'module.sensor.curveDir',
    'casterPattern': 'module.caster.pattern', 'casterOffY': 'module.caster.offY',
    'casterPitchX': 'module.caster.pitchX', 'casterPitchY': 'module.caster.pitchY',
    'casterBolt': 'module.caster.bolt', 'casterHole': 'module.caster.hole',
    'tofCount': 'module.tof.count', 'tofAngle': 'module.tof.angle',
    'spacerHeight': 'deck.spacerHeight', 'spacerHole': 'deck.spacerHole', 'spacerMode': 'deck.mode',
    'spacerEdgeX': 'deck.edgeX', 'spacerEdgeY': 'deck.edgeY',
    'compX': 'components.battery.x', 'compY': 'components.battery.y', 'compRot': 'components.battery.rot',
    'showCoG': 'cog.show'
  };

  Object.entries(bindings).forEach(([id, path]) => {
    const el = document.getElementById(id);
    if (!el) return;
    const ev = (el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(ev, (e) => {
      let val = el.type === 'checkbox' ? e.target.checked : e.target.value;
      if (el.type === 'number' || el.type === 'range') val = parseFloat(val);
      state.set(path, val);
    });
  });

  // === STATE → UI SYNC ===
  state.on('change', ({ path, value }) => {
    if (path === 'spacerMode') {
      const edge = document.getElementById('spacerEdgeInputs');
      const coord = document.getElementById('spacerCoordInputs');
      if (edge) edge.hidden = value !== 'edge';
      if (coord) coord.hidden = value !== 'coord';
    }
    if (path === 'motorModel') {
      const custom = document.getElementById('motorCustomInputs');
      if (custom) custom.hidden = value !== 'custom';
    }
    if (path === 'sensorShape') {
      const curved = document.getElementById('curvedSensorOpts');
      if (curved) curved.hidden = value !== 'curved';
    }
    if (path === 'chassis.frontRatio') {
      const el = document.getElementById('frontRatioVal');
      if (el) el.textContent = value + '%';
    }
    if (path === 'module.sensor.curveDeg') {
      const el = document.getElementById('curveDegVal');
      if (el) el.textContent = value + '°';
    }
    if (path === 'wheels.axisOffset') {
      const el = document.getElementById('axisOffVal');
      if (el) el.textContent = value + '%';
    }
    if (path === 'components.battery.rot') {
      const el = document.getElementById('compRotVal');
      if (el) el.textContent = value + '°';
    }
    if (path === 'module.caster.offY') {
      const el = document.getElementById('casterPosY');
      if (el) el.textContent = '+' + value + '.0 mm (Auto-sync)';
    }
    canvas.render(state.getAll());
  });

  state.on('stats:update', ({ stats, cog }) => {
    setText('statSpeed', stats.speed + ' m/s');
    setText('statWeight', stats.weight + ' g');
    setText('statCut', stats.cutLength + ' mm');
    setText('statCoG', cog.delta + ' mm');
    setText('cogCurX', cog.current.x);
    setText('cogCurY', (cog.current.y >= 0 ? '+' : '') + cog.current.y);
    setText('cogDelta', cog.delta);
    setText('topSpeed', stats.speed + ' m/s');
    setText('stallTorque', stats.stallTorque + ' N·m');
    setText('accel', stats.accel + ' m/s²');
    setText('currentDraw', stats.current + ' A');
    setText('runtime', stats.runtime + ' min');
    canvas.render(state.getAll());
  });

  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  // === TOOLBAR ===
  document.getElementById('btnUndo').onclick = () => state.undo();
  document.getElementById('btnViews').onclick = () => canvas.toggleViews();
  document.getElementById('btnGrid').onclick = () => canvas.toggleGrid();
  document.getElementById('btnZoomIn').onclick = () => canvas.zoomIn();
  document.getElementById('btnZoomOut').onclick = () => canvas.zoomOut();
  document.getElementById('btnCenter').onclick = () => canvas.center();

  // === KEYBOARD ===
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'z') {
      e.preventDefault();
      e.shiftKey ? state.redo() : state.undo();
    }
    const comp = state.get('components.battery');
    if (e.key === 'ArrowUp') state.set('components.battery.y', comp.y - 1);
    if (e.key === 'ArrowDown') state.set('components.battery.y', comp.y + 1);
    if (e.key === 'ArrowLeft') state.set('components.battery.x', comp.x - 1);
    if (e.key === 'ArrowRight') state.set('components.battery.x', comp.x + 1);
    if (e.key === 'r' || e.key === 'R') {
      state.set('components.battery.rot', (comp.rot + 90) % 360);
    }
  });

  // === MODALS ===
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('.modal').hidden = true);
  });

  document.getElementById('btnCheckDesign').onclick = () => {
    document.getElementById('modalCheck').hidden = false;
    runDesignCheck();
  };

  document.getElementById('btnSaveAs').onclick = () => document.getElementById('modalSave').hidden = false;
  document.getElementById('btnOpen').onclick = () => { loadSavedList(); document.getElementById('modalOpen').hidden = false; };
  document.getElementById('btnShowBOM').onclick = () => { showBOM(); document.getElementById('modalBOM').hidden = false; };
  document.getElementById('btnShowGuide').onclick = () => document.getElementById('modalGuide').hidden = false;

  document.getElementById('btnSaveLocal').onclick = () => {
    const name = document.getElementById('saveName').value || 'Untitled';
    const data = state.getAll();
    data.project.name = name;
    const saved = JSON.parse(localStorage.getItem('robocad_saved') || '[]');
    saved.push({ name, date: new Date().toISOString(), data });
    localStorage.setItem('robocad_saved', JSON.stringify(saved));
    alert('✓ Tersimpan di browser');
    document.getElementById('modalSave').hidden = true;
  };

  document.getElementById('btnSaveJSON').onclick = () => {
    const data = state.getAll();
    RoboCAD.exporters.downloadFile(JSON.stringify(data, null, 2), (data.project.name || 'robocad') + '.json', 'application/json');
    document.getElementById('modalSave').hidden = true;
  };

  document.getElementById('fileOpen').onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target.result);
        const validation = RoboCAD.validators.validateProject(data);
        state.load({ ...data, ...validation.patched });
        document.getElementById('modalOpen').hidden = true;
      } catch (err) {
        alert('File tidak valid: ' + err.message);
      }
    };
    reader.readAsText(file);
  };

  function loadSavedList() {
    const saved = JSON.parse(localStorage.getItem('robocad_saved') || '[]');
    const list = document.getElementById('savedList');
    list.innerHTML = saved.map((s, i) =>
      `<li style="cursor:pointer" data-idx="${i}">${s.name} <small>(${new Date(s.date).toLocaleString()})</small></li>`
    ).join('') || '<li><em>Belum ada</em></li>';
    list.querySelectorAll('li[data-idx]').forEach(li => {
      li.onclick = () => {
        const idx = +li.dataset.idx;
        state.load(saved[idx].data);
        document.getElementById('modalOpen').hidden = true;
      };
    });
  }

  function showBOM() {
    const txt = RoboCAD.exporters.exportBOM(state.getAll());
    document.getElementById('bomContent').innerHTML = `<pre style="white-space:pre-wrap;font-size:11px">${txt}</pre>`;
  }

  document.getElementById('btnCopyBOM').onclick = () => {
    navigator.clipboard.writeText(RoboCAD.exporters.exportBOM(state.getAll()));
    alert('✓ Disalin');
  };

  document.getElementById('btnWaBOM').onclick = () => {
    const txt = encodeURIComponent(RoboCAD.exporters.exportBOM(state.getAll()));
    window.open(`https://wa.me/628551291055?text=${txt}`, '_blank');
  };

  // === EXPORT ===
  document.getElementById('btnExportDXF').onclick = () => RoboCAD.exporters.exportDXF(state.getAll());
  document.getElementById('btnExportSVG').onclick = () => RoboCAD.exporters.exportSVG(state.getAll());
  document.getElementById('btnExportBOM').onclick = () => showBOM();

  // === DESIGN CHECK ===
  function runDesignCheck() {
    const s = state.getAll();
    const checks = [];
    checks.push({ pass: s.chassis.length <= 250 && s.chassis.width <= 250, msg: 'Dimensi sasis dalam batas aman' });
    checks.push({ pass: s.motor.rpm >= 100, msg: 'RPM motor memadai' });
    checks.push({ pass: s.tire.diameter >= 30, msg: 'Diameter ban sesuai' });
    checks.push({ pass: s.stats.weight < 1000, msg: 'Berat total < 1kg' });
    checks.push({ pass: s.cog.delta < 10, msg: 'CoG deviation < 10mm' });

    const prog = document.getElementById('checkProgress');
    const list = document.getElementById('checkList');
    list.innerHTML = '';
    let i = 0;
    const interval = setInterval(() => {
      if (i >= checks.length) {
        clearInterval(interval);
        const score = Math.round(checks.filter(c => c.pass).length / checks.length * 100);
        document.getElementById('checkScore').innerHTML = `Skor Kesiapan: <b>${score}/100</b>`;
        document.getElementById('checkStatus').textContent = score === 100 ? '✓ SIAP POTONG' : '⚠️ Perlu perbaikan';
        return;
      }
      prog.style.width = ((i+1)/checks.length*100) + '%';
      const c = checks[i];
      list.innerHTML += `<li class="${c.pass?'pass':'fail'}">${c.pass?'✓':'✗'} ${c.msg}</li>`;
      i++;
    }, 200);
  }

  document.getElementById('btnAutoFix').onclick = () => {
    state.batch({
      'chassis.length': Math.min(200, state.get('chassis.length')),
      'chassis.width': Math.min(200, state.get('chassis.width')),
      'motor.rpm': Math.max(200, state.get('motor.rpm'))
    });
    runDesignCheck();
  };
  document.getElementById('btnRecheck').onclick = runDesignCheck;

  // === CHIP SELECTOR ===
  document.querySelectorAll('.chip').forEach(chip => {
    chip.onclick = () => {
      document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    };
  });

  // === D-PAD ===
  document.querySelectorAll('.dpad button').forEach(btn => {
    btn.onclick = () => {
      const comp = state.get('components.battery');
      const dir = btn.dataset.dir;
      if (dir === 'up') state.set('components.battery.y', comp.y - 1);
      if (dir === 'down') state.set('components.battery.y', comp.y + 1);
      if (dir === 'left') state.set('components.battery.x', comp.x - 1);
      if (dir === 'right') state.set('components.battery.x', comp.x + 1);
    };
  });

  // === SAFE SPACER ===
  document.getElementById('btnSafeSpacer').onclick = () => {
    state.batch({ 'deck.mode': 'edge', 'deck.edgeX': 15, 'deck.edgeY': 15 });
  };

  // === APPLY TIRE RECOMMENDATION ===
  document.getElementById('btnApplyRecommend').onclick = () => {
    state.batch({ 'tire.diameter': 48, 'tire.width': 19 });
  };

  // === AUTO ARRANGE ===
  document.getElementById('btnAutoArrange').onclick = () => {
    const L = state.get('chassis.length');
    const W = state.get('chassis.width');
    state.batch({
      'components.battery.x': 0, 'components.battery.y': 0,
      'components.mcu.x': L/4, 'components.mcu.y': -W/4,
      'components.driver.x': -L/4, 'components.driver.y': W/4
    });
  };

  // === INIT ===
  console.log('[RoboCAD] 2D Editor ready');
  state.emit('init', state.getAll());
})();


// Force test: tampilkan sidebar 3 detik setelah load
setTimeout(() => {
  console.log('[Test] Forcing sidebar open...');
  if (sidebar) {
    sidebar.style.transform = 'translateX(0)';
    sidebar.style.position = 'fixed';
    sidebar.style.left = '0';
    sidebar.style.top = '52px';
    sidebar.style.bottom = '0';
    sidebar.style.width = '85%';
    sidebar.style.zIndex = '100';
  }
}, 3000);
