/**
 * RoboCAD 3D Viewer - Babylon.js Controller
 */
(function() {
  'use strict';
  const state = RoboCAD.state;
  let engine, scene, camera, chassisMesh, robotRoot;

  function init() {
    const container = document.getElementById('viewer3DContainer');
    if (!container) return;

    engine = new BABYLON.Engine(container, true, { preserveDrawingBuffer: true, stencil: true });
    scene = new BABYLON.Scene(engine);
    scene.clearColor = new BABYLON.Color4(0.04, 0.05, 0.1, 1);

    camera = new BABYLON.ArcRotateCamera('cam', Math.PI/4, Math.PI/3, 250, BABYLON.Vector3.Zero(), scene);
    camera.attachControl(container, true);
    camera.wheelPrecision = 20;
    camera.minZ = 0.1;

    const light = new BABYLON.HemisphericLight('light', new BABYLON.Vector3(0, 1, 0), scene);
    light.intensity = 0.9;

    robotRoot = new BABYLON.TransformNode('robotRoot', scene);

    // Grid
    const grid = BABYLON.MeshBuilder.CreateGround('grid', { width: 300, height: 300, subdivisions: 30 }, scene);
    const gridMat = new BABYLON.StandardMaterial('gridMat', scene);
    gridMat.wireframe = true;
    gridMat.emissiveColor = new BABYLON.Color3(0.2, 0.3, 0.5);
    gridMat.alpha = 0.3;
    grid.material = gridMat;

    buildRobot();

    engine.runRenderLoop(() => scene.render());
    window.addEventListener('resize', () => engine.resize());

    // FPS
    setInterval(() => {
      const el = document.getElementById('fpsCounter');
      if (el) el.textContent = 'FPS: ' + engine.getFps().toFixed(0);
    }, 500);

    // Hide loading
    setTimeout(() => {
      const ov = document.getElementById('loadingOverlay');
      if (ov) ov.hidden = true;
    }, 500);
  }

  function buildRobot() {
    if (robotRoot) robotRoot.dispose();
    robotRoot = new BABYLON.TransformNode('robotRoot', scene);

    const s = state.getAll();
    const L = s.chassis.length, W = s.chassis.width, T = s.chassis.thickness;

    // Chassis plate
    chassisMesh = BABYLON.MeshBuilder.CreateBox('chassis', { width: L, height: T, depth: W }, scene);
    chassisMesh.parent = robotRoot;
    const mat = new BABYLON.StandardMaterial('chassisMat', scene);
    mat.diffuseColor = new BABYLON.Color3(0.9, 0.95, 1);
    mat.alpha = 0.3;
    chassisMesh.material = mat;

    // Wheels (4x)
    if (document.getElementById('showWheels')?.checked !== false) {
      const D = s.tire.diameter, TW = s.tire.width;
      const wb = s.wheels.wheelbase / 2;
      const positions = s.wheels.drive === '4wd'
        ? [[-wb, 0, -W/2+D/2+2], [wb, 0, -W/2+D/2+2], [-wb, 0, W/2-D/2-2], [wb, 0, W/2-D/2-2]]
        : [[0, 0, -W/2+D/2+2], [0, 0, W/2-D/2-2]];

      positions.forEach((p, i) => {
        const wheel = BABYLON.MeshBuilder.CreateCylinder('wheel'+i, { diameter: D, height: TW, tessellation: 24 }, scene);
        wheel.position = new BABYLON.Vector3(p[0], p[1], p[2]);
        wheel.rotation.x = Math.PI/2;
        wheel.parent = robotRoot;
        const wm = new BABYLON.StandardMaterial('wm'+i, scene);
        wm.diffuseColor = new BABYLON.Color3(0.2, 0.2, 0.2);
        wheel.material = wm;
      });
    }

    // Components
    if (document.getElementById('showMotors')?.checked !== false) {
      addComponent('battery', 55, 20, 30, new BABYLON.Color3(0.1, 0.7, 0.4), s.components.battery);
      addComponent('mcu', 22.5, 5, 18, new BABYLON.Color3(0.5, 0.3, 0.9), s.components.mcu);
      addComponent('driver', 18.5, 5, 16, new BABYLON.Color3(0.9, 0.2, 0.2), s.components.driver);
    }

    // Outline
    if (document.getElementById('showOutline')?.checked !== false) {
      const outline = BABYLON.MeshBuilder.CreateBox('outline', { width: L+0.5, height: T+0.5, depth: W+0.5 }, scene);
      const om = new BABYLON.StandardMaterial('om', scene);
      om.wireframe = true;
      om.emissiveColor = new BABYLON.Color3(0, 1, 1);
      outline.material = om;
      outline.parent = robotRoot;
    }
  }

  function addComponent(name, w, h, d, color, pos) {
    const m = BABYLON.MeshBuilder.CreateBox(name, { width: w, height: h, depth: d }, scene);
    m.position = new BABYLON.Vector3(pos.x, T/2 + h/2, pos.y);
    m.rotation.y = pos.rot * Math.PI / 180;
    m.parent = robotRoot;
    const mat = new BABYLON.StandardMaterial(name+'Mat', scene);
    mat.diffuseColor = color;
    m.material = mat;
  }
  let T = 3;

  // === State sync ===
  state.on('change', () => buildRobot());
  state.on('load', () => buildRobot());

  // === Tabs ===
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => { c.classList.remove('active'); c.hidden = true; });
      btn.classList.add('active');
      const panel = document.getElementById('tab-' + btn.dataset.tab);
      if (panel) { panel.classList.add('active'); panel.hidden = false; }
    });
  });

  // === Display toggles ===
  ['showMotors','showWheels','showOutline','showGrid'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.onchange = () => buildRobot();
  });

  document.getElementById('showAutoRotate')?.addEventListener('change', (e) => {
    if (e.target.checked) {
      scene.registerBeforeRender(() => { camera.alpha += 0.005; });
    } else {
      scene.unregisterBeforeRender(() => { camera.alpha += 0.005; });
    }
  });

  // === Material ===
  document.getElementById('material3D')?.addEventListener('change', (e) => {
    const mats = {
      acrylic: { c: [0.9,0.95,1], a: 0.3 },
      carbon: { c: [0.1,0.1,0.1], a: 1 },
      alu: { c: [0.75,0.75,0.78], a: 1 },
      fr4: { c: [0.1,0.4,0.2], a: 1 }
    };
    const m = mats[e.target.value];
    if (chassisMesh && chassisMesh.material) {
      chassisMesh.material.diffuseColor = new BABYLON.Color3(...m.c);
      chassisMesh.material.alpha = m.a;
    }
  });

  // === Background ===
  document.getElementById('bgTheme')?.addEventListener('change', (e) => {
    const themes = {
      dark: [0.04,0.05,0.1,1],
      light: [0.95,0.95,0.97,1],
      blueprint: [0.05,0.1,0.25,1]
    };
    scene.clearColor = new BABYLON.Color4(...(themes[e.target.value] || themes.dark));
  });

  document.getElementById('customBg')?.addEventListener('input', (e) => {
    const hex = e.target.value;
    const r = parseInt(hex.substr(1,2),16)/255;
    const g = parseInt(hex.substr(3,2),16)/255;
    const b = parseInt(hex.substr(5,2),16)/255;
    scene.clearColor = new BABYLON.Color4(r,g,b,1);
  });

  // === Camera presets ===
  document.querySelectorAll('[data-cam]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targets = {
        iso: { alpha: Math.PI/4, beta: Math.PI/3, radius: 250 },
        top: { alpha: 0, beta: 0.01, radius: 300 },
        front: { alpha: Math.PI/2, beta: Math.PI/2, radius: 250 },
        side: { alpha: 0, beta: Math.PI/2, radius: 250 }
      };
      const t = targets[btn.dataset.cam];
      if (t) {
        BABYLON.Animation.CreateAndStartAnimation('a', camera, 'alpha', 30, 20, camera.alpha, t.alpha, 0);
        BABYLON.Animation.CreateAndStartAnimation('b', camera, 'beta', 30, 20, camera.beta, t.beta, 0);
        BABYLON.Animation.CreateAndStartAnimation('r', camera, 'radius', 30, 20, camera.radius, t.radius, 0);
      }
    });
  });

  document.getElementById('btnZoomIn3D').onclick = () => { camera.radius = Math.max(50, camera.radius * 0.8); };
  document.getElementById('btnZoomOut3D').onclick = () => { camera.radius = Math.min(800, camera.radius * 1.2); };
  document.getElementById('btnResetCam').onclick = () => { camera.alpha = Math.PI/4; camera.beta = Math.PI/3; camera.radius = 250; };

  // === Token toggle ===
  const tokenInput = document.getElementById('ghToken');
  const tokenBtn = document.getElementById('btnToggleToken');
  if (tokenInput && tokenBtn) {
    tokenBtn.onclick = () => {
      tokenInput.type = tokenInput.type === 'password' ? 'text' : 'password';
    };
    const saved = localStorage.getItem('robocad_gh_token');
    if (saved) {
      tokenInput.value = saved;
      const st = document.getElementById('tokenStatus');
      if (st) { st.textContent = '✓ Token tersimpan (lokal)'; st.classList.add('saved'); }
    }
    tokenInput.onchange = () => {
      localStorage.setItem('robocad_gh_token', tokenInput.value);
    };
  }

  // === GitHub Push ===
  document.getElementById('btnPushGLB')?.addEventListener('click', async () => {
    const api = document.getElementById('ghApi').value;
    const repo = document.getElementById('ghRepo').value;
    const branch = document.getElementById('ghBranch').value;
    const token = document.getElementById('ghToken').value;
    const target = document.getElementById('ghTarget').value;
    if (!repo || !token) { alert('Repo dan Token wajib diisi'); return; }
    alert('🚀 Push GLB ke GitHub (simulasi)\nRepo: ' + repo + '\nFile: ' + target);
    // TODO: Implementasi real GitHub API
  });

  // === Capture ===
  document.getElementById('btnCapture').onclick = () => document.getElementById('modalCapture').hidden = false;
  document.querySelectorAll('#modalCapture [data-close]').forEach(b => b.onclick = () => document.getElementById('modalCapture').hidden = true);
  document.getElementById('btnDoCapture').onclick = () => {
    BABYLON.Tools.CreateScreenshot(engine, camera, { width: 1920, height: 1080 });
    document.getElementById('modalCapture').hidden = true;
  };

  // === Sync 2D ===
  document.getElementById('btnSync2D').onclick = () => {
    alert('🔄 Sync dari 2D (simulasi)');
  };

  // === Init ===
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
  console.log('[RoboCAD] 3D Viewer ready');
})();
