const STORAGE_LAST_KEY = "robocad2d_last_active_v1",
      STORAGE_CLOUD_CFG_KEY = "robocad2d_cloud_cfg_v1",
      STORAGE_CALIB_CFG_KEY = "robocad3d_calib_profiles_v1",
      $ = id => document.getElementById(id);

const opts = {
  chassis: true,
  walls: true,
  wheels: true,
  motors: true,
  elec: true,
  hardware: true,
  wire: true,
  grid: true,
  spin: false
};

let currentMatKey = "acrylic",
    customAcrylicHex = "#0ea5e9",
    wallColorMode = "sync",
    customWallHex3D = "#10b981",
    solidChassisHex = "#0ea5e9",
    solidWallHex = "#10b981",
    wallTranslucent3D = true,
    explodeDist = 0,
    loadedDesign = null;

/* ============================================================================
   PEMILIH LANGKAH (STEP SELECTOR: HALUS / NORMAL / CEPAT) & PRESS-AND-HOLD
   ============================================================================ */
const STEP_PRESETS = {
  fine:   { rot: 1,  scale: 0.01, offset: 0.1, label: "1° | 0.01× | 0.1mm" },
  normal: { rot: 15, scale: 0.05, offset: 0.5, label: "15° | 0.05× | 0.5mm" },
  coarse: { rot: 45, scale: 0.10, offset: 2.0, label: "45° | 0.10× | 2.0mm" }
};
let activeStepPreset = "normal";

function setStepPreset(presetKey) {
  if (!STEP_PRESETS[presetKey]) return;
  activeStepPreset = presetKey;
  document.querySelectorAll(".step-mode-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.stepPreset === presetKey);
  });
  const hint = $("stepModeHintText");
  if (hint) hint.textContent = STEP_PRESETS[presetKey].label;
}

function getStepAmountForProp(prop) {
  const cfg = STEP_PRESETS[activeStepPreset] || STEP_PRESETS.normal;
  if (prop === "rx" || prop === "ry" || prop === "rz") return cfg.rot;
  if (prop === "sx" || prop === "sy" || prop === "sz") return cfg.scale;
  return cfg.offset;
}

function applyStepDelta(prop, dir) {
  const tf = slotTransforms[activeEditSlot];
  if (!tf) return;
  const step = getStepAmountForProp(prop);
  const cur = Number(tf[prop]) || (prop.startsWith("s") ? 1 : 0);
  if (prop === "rx" || prop === "ry" || prop === "rz") {
    const next = Math.round((cur + dir * step) * 10) / 10;
    setSlotTransformProp(activeEditSlot, prop, ((next % 360) + 360) % 360);
  } else if (prop === "sx" || prop === "sy" || prop === "sz") {
    const next = Math.max(0.05, Math.min(10, +(cur + dir * step).toFixed(3)));
    setSlotTransformProp(activeEditSlot, prop, next);
  } else {
    const next = +(cur + dir * step).toFixed(2);
    setSlotTransformProp(activeEditSlot, prop, next);
  }
}

/* ============================================================================
   KOORDINAT STANDAR MEKANIK & CAD:
   - X : Searah sumbu komponen / lebar kiri-kanan (mm)
   - Y : Searah panjang depan-belakang sasis (mm)
   - Z : Sumbu ketinggian vertikal dari lantai/permukaan chasis (mm)
   ============================================================================ */
const customPartModels = {};
const slotTransforms = {
  wheel:   { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 },
  motor:   { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 },
  battery: { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 },
  mcu:     { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 },
  driver:  { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 },
  reg:     { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 }
};

const slotBaseDimensions = {
  wheel:   { x: 19, y: 48, z: 48 },
  motor:   { x: 52, y: 25, z: 25 },
  battery: { x: 42, y: 70, z: 18 },
  mcu:     { x: 28, y: 52, z: 8 },
  driver:  { x: 21, y: 21, z: 8 },
  reg:     { x: 17, y: 36, z: 8 }
};

let activeEditSlot = "motor",
    activeUploadSlot = null,
    occtInstancePromise = null;

function persistCalibProfiles() {
  try {
    localStorage.setItem(STORAGE_CALIB_CFG_KEY, JSON.stringify(slotTransforms));
  } catch (e) {}
}

function loadPersistedCalibProfiles() {
  try {
    const raw = localStorage.getItem(STORAGE_CALIB_CFG_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    Object.keys(slotTransforms).forEach(k => {
      if (parsed[k]) slotTransforms[k] = { ...slotTransforms[k], ...parsed[k] };
    });
  } catch (e) {}
}
loadPersistedCalibProfiles();

/* ============================================================================
   INISIALISASI SCENE, KAMERA, PENCAHAYAAN & RENDERER THREE.JS
   ============================================================================ */
const container = $("viewport3D"),
      canvas = $("glCanvas");

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x070b14);
scene.fog = new THREE.FogExp2(0x070b14, 0.00016);

const camera = new THREE.PerspectiveCamera(42, 1, 1, 6000);
let camMaxRadius = 950;
const camState = {
  target: new THREE.Vector3(0, 14, 0),
  radius: 290,
  theta: Math.PI * 0.24,
  phi: Math.PI * 0.34
};

function updateCameraTransform() {
  let maxPhi = Math.PI - 0.06;   // boleh memutar sampai melihat dari bawah body
  try { if (SIM && SIM.on) maxPhi = Math.PI * 0.49; } catch (e) {}   // simulator: tetap di atas lantai
  camState.phi = Math.max(0.06, Math.min(maxPhi, camState.phi));
  camState.radius = Math.max(65, Math.min(camMaxRadius, camState.radius));
  camera.position.set(
    camState.target.x + camState.radius * Math.sin(camState.phi) * Math.sin(camState.theta),
    camState.target.y + camState.radius * Math.cos(camState.phi),
    camState.target.z + camState.radius * Math.sin(camState.phi) * Math.cos(camState.theta)
  );
  camera.lookAt(camState.target);
}
updateCameraTransform();

const hemiLight = new THREE.HemisphereLight(0xe2e8f0, 0x475569, 0.8);
scene.add(hemiLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1.25);
dirLight.position.set(140, 240, 160);
dirLight.castShadow = true;
dirLight.shadow.mapSize.set(2048, 2048);
dirLight.shadow.bias = -0.0005;
scene.add(dirLight);

const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.4);
rimLight.position.set(-160, 110, -140);
scene.add(rimLight);

const fillLight = new THREE.DirectionalLight(0xe2e8f0, 0.5);
fillLight.position.set(-90, 80, 150);
scene.add(fillLight);

let lightScaleFactor = 1.0;
function setStudioLightIntensity(pctVal) {
  const pct = Math.max(45, Math.min(130, parseFloat(pctVal) || 82));
  lightScaleFactor = pct / 82;
  if ($("lightLevelLbl")) $("lightLevelLbl").textContent = `${Math.round(pct)}%`;
  renderer.toneMappingExposure = +(1.05 * lightScaleFactor).toFixed(2);
  hemiLight.intensity = +(0.8 * lightScaleFactor).toFixed(2);
  dirLight.intensity = +(1.25 * lightScaleFactor).toFixed(2);
  rimLight.intensity = +(0.4 * lightScaleFactor).toFixed(2);
  fillLight.intensity = +(0.5 * lightScaleFactor).toFixed(2);
}

const gridHelper = new THREE.GridHelper(460, 46, 0x1e3a5f, 0x111827);
scene.add(gridHelper);

const groundShadow = new THREE.Mesh(
  new THREE.PlaneGeometry(600, 600),
  new THREE.ShadowMaterial({ opacity: 0.36 })
);
groundShadow.rotation.x = -Math.PI / 2;
groundShadow.receiveShadow = true;
scene.add(groundShadow);

const robotGroup = new THREE.Group();
scene.add(robotGroup);

const layerGroups = {
  chassis: new THREE.Group(),
  walls: new THREE.Group(),
  wheels: new THREE.Group(),
  motors: new THREE.Group(),
  elec: new THREE.Group(),
  hardware: new THREE.Group(),
  wire: new THREE.Group()
};
Object.values(layerGroups).forEach(g => robotGroup.add(g));

function clearGroup(g) {
  while (g.children.length > 0) {
    const obj = g.children[0];
    g.remove(obj);
    if (obj.geometry && !obj.userData?.sharedGeo) obj.geometry.dispose();
  }
}


/* ===== Tepi bersih: buang diagonal triangulasi di bidang datar (termasuk T-junction) ===== */
function wireCleanSegments(posArr, indexArr, angleDeg) {
  const P = posArr, tri = [];
  const vi = indexArr ? (i => indexArr[i]) : (i => i);
  const nT = Math.floor((indexArr ? indexArr.length : P.length / 3) / 3);
  const cosT = Math.cos((angleDeg || 25) * Math.PI / 180), Q = 1000;
  const key = (x, y, z) => Math.round(x * Q) + "," + Math.round(y * Q) + "," + Math.round(z * Q);
  for (let t = 0; t < nT; t++) {
    const v = [0, 1, 2].map(k => { const i = vi(t * 3 + k) * 3; return [P[i], P[i + 1], P[i + 2]]; });
    const e1 = [v[1][0] - v[0][0], v[1][1] - v[0][1], v[1][2] - v[0][2]], e2 = [v[2][0] - v[0][0], v[2][1] - v[0][1], v[2][2] - v[0][2]];
    let nx = e1[1] * e2[2] - e1[2] * e2[1], ny = e1[2] * e2[0] - e1[0] * e2[2], nz = e1[0] * e2[1] - e1[1] * e2[0];
    const len = Math.hypot(nx, ny, nz); if (len < 1e-7) continue;           // segitiga degenerate dilewati
    nx /= len; ny /= len; nz /= len;
    tri.push({ v, n: [nx, ny, nz], d: nx * v[0][0] + ny * v[0][1] + nz * v[0][2], k: v.map(q => key(q[0], q[1], q[2])) });
  }
  const cell = 4, ck = (a, b, c) => a + "|" + b + "|" + c, grid = new Map();
  tri.forEach((T, id) => {
    const lo = [0, 1, 2].map(a => Math.min(T.v[0][a], T.v[1][a], T.v[2][a]) - 0.05), hi = [0, 1, 2].map(a => Math.max(T.v[0][a], T.v[1][a], T.v[2][a]) + 0.05);
    for (let a = Math.floor(lo[0] / cell); a <= Math.floor(hi[0] / cell); a++) for (let b = Math.floor(lo[1] / cell); b <= Math.floor(hi[1] / cell); b++) for (let c = Math.floor(lo[2] / cell); c <= Math.floor(hi[2] / cell); c++) { const k = ck(a, b, c); let l = grid.get(k); if (!l) grid.set(k, l = []); l.push(id); }
  });
  const edges = new Map();
  tri.forEach((T, id) => [[0, 1], [1, 2], [2, 0]].forEach(([a, b]) => {
    const ka = T.k[a], kb = T.k[b]; if (ka === kb) return;
    const k = ka < kb ? ka + ">" + kb : kb + ">" + ka; let e = edges.get(k); if (!e) edges.set(k, e = { a: T.v[a], b: T.v[b], t: [] }); e.t.push(id);
  }));
  const inTri = (T, p) => {
    const a = T.v[0], b = T.v[1], c = T.v[2], v0 = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v1 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v2 = [p[0] - a[0], p[1] - a[1], p[2] - a[2]];
    const d00 = v0[0] * v0[0] + v0[1] * v0[1] + v0[2] * v0[2], d01 = v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2], d02 = v0[0] * v2[0] + v0[1] * v2[1] + v0[2] * v2[2], d11 = v1[0] * v1[0] + v1[1] * v1[1] + v1[2] * v1[2], d12 = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
    const den = d00 * d11 - d01 * d01; if (Math.abs(den) < 1e-12) return false;
    const u = (d11 * d02 - d01 * d12) / den, w = (d00 * d12 - d01 * d02) / den; return u >= -1e-6 && w >= -1e-6 && u + w <= 1 + 1e-6;
  };
  const out = [];
  edges.forEach(e => {
    const T0 = tri[e.t[0]];
    if (e.t.length === 2) { const T1 = tri[e.t[1]], dot = T0.n[0] * T1.n[0] + T0.n[1] * T1.n[1] + T0.n[2] * T1.n[2]; if (dot >= cosT) return; }
    else if (e.t.length === 1) {
      // tepi tunggal: bila di sebelah luarnya masih ada segitiga koplanar -> hanya T-junction, bukan tepi asli
      const ex = e.b[0] - e.a[0], ey = e.b[1] - e.a[1], ez = e.b[2] - e.a[2], el = Math.hypot(ex, ey, ez) || 1;
      let dx = T0.n[1] * ez - T0.n[2] * ey, dy = T0.n[2] * ex - T0.n[0] * ez, dz = T0.n[0] * ey - T0.n[1] * ex; const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
      const c = [(T0.v[0][0] + T0.v[1][0] + T0.v[2][0]) / 3, (T0.v[0][1] + T0.v[1][1] + T0.v[2][1]) / 3, (T0.v[0][2] + T0.v[1][2] + T0.v[2][2]) / 3], m = [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2, (e.a[2] + e.b[2]) / 2];
      if ((c[0] - m[0]) * dx + (c[1] - m[1]) * dy + (c[2] - m[2]) * dz > 0) { dx = -dx; dy = -dy; dz = -dz; }   // arahkan keluar dari segitiga
      const eps = Math.min(0.02, el * 0.25), p = [m[0] + dx * eps, m[1] + dy * eps, m[2] + dz * eps], l = grid.get(ck(Math.floor(p[0] / cell), Math.floor(p[1] / cell), Math.floor(p[2] / cell)));
      if (l && l.some(id => { if (id === e.t[0]) return false; const T = tri[id]; return T.n[0] * T0.n[0] + T.n[1] * T0.n[1] + T.n[2] * T0.n[2] >= cosT && Math.abs(T.n[0] * p[0] + T.n[1] * p[1] + T.n[2] * p[2] - T.d) < 0.01 && inTri(T, p); })) return;
    }
    out.push(e.a[0], e.a[1], e.a[2], e.b[0], e.b[1], e.b[2]);
  });
  return new Float32Array(out);
}
function wireCleanGeometry(geo, angleDeg) {
  try {
    const pos = geo.attributes.position; if (!pos) return new THREE.EdgesGeometry(geo, angleDeg);
    const arr = wireCleanSegments(pos.array, geo.index ? geo.index.array : null, angleDeg);
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(arr, 3)); return g;
  } catch (e) { return new THREE.EdgesGeometry(geo, angleDeg); }
}

function addWireframeOverlay(mesh, colorHex = 0x38bdf8, opacity = 0.35) {
  const edges = new THREE.LineSegments(
    wireCleanGeometry(mesh.geometry, 25),
    new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity })
  );
  edges.position.copy(mesh.position);
  edges.rotation.copy(mesh.rotation);
  edges.scale.copy(mesh.scale);
  layerGroups.wire.add(edges);
  mesh.userData._ov = edges;                        // garis tepi ikut tampil/sembunyi bersama komponennya
}

/* ===== LAYER DETAIL: tiap komponen (deck, tiap dinding & segmen, roda, dinamo, modul, baut, spacer, caster) bisa di-ON/OFF ===== */
const LAYER_CATS = [["chassis", "📐 Plat Sasis"], ["walls", "🧱 Vertical Wall"], ["wheels", "🛞 Roda & Ban"], ["motors", "⚙️ Dinamo"], ["elec", "🔋 Elektronik"], ["hardware", "🔩 Baut & Spacer"]];
const layerReg = [];
const layerHidden = new Set();
try { (JSON.parse(localStorage.getItem("robocad3d_layers_v1") || "[]") || []).forEach(k => { if (typeof k === "string") layerHidden.add(k); }); } catch (e) {}
function layerSave() { try { localStorage.setItem("robocad3d_layers_v1", JSON.stringify([...layerHidden])); } catch (e) {} }
function layerRegister(id, label, parent) { if (!layerReg.some(r => r.id === id)) layerReg.push({ id, label, parent: parent || null }); }
function layerTag(obj, id, label, parent, owner) {
  if (!obj) return obj;
  obj.userData = obj.userData || {};
  obj.userData.layerId = id;
  if (owner) obj.userData.layerOwner = owner;
  layerRegister(id, label, parent);
  return obj;
}
function layerIsHidden(id) {
  if (!id) return false;
  const parts = id.split("/");
  for (let n = 1; n <= parts.length; n++) if (layerHidden.has(parts.slice(0, n).join("/"))) return true;
  return false;
}
function applyDetailLayers() {
  Object.keys(layerGroups).forEach(k => layerGroups[k].children.forEach(c => {
    const u = c.userData || {};
    if (!u.layerId) return;
    const v = !layerIsHidden(u.layerId) && !layerIsHidden(u.layerOwner);
    c.visible = v;
    if (u._ov) u._ov.visible = v;
  }));
}

function getChassisMaterial3D(matKey) {
  if (matKey === "solid") {
    return new THREE.MeshStandardMaterial({ color: new THREE.Color(solidChassisHex), roughness: 0.82, metalness: 0 });
  }
  if (matKey === "carbon") {
    return new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.35 });
  }
  if (matKey === "fr4") {
    return new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.62, metalness: 0.12 });
  }
  if (matKey === "alu") {
    return new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.38, metalness: 0.65 });
  }
  return new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(customAcrylicHex),
    roughness: 0.28,
    metalness: 0.04,
    transparent: true,
    opacity: 0.84,
    clearcoat: 0.45,
    clearcoatRoughness: 0.25
  });
}

// ===== Pelat dengan coakan yang menyilang / berada di luar tepi / saling tumpang tindih =====
// ExtrudeGeometry (earcut) rusak bila lubang keluar dari kontur atau bertabrakan. Jalur ini memotong bidang 2D secara geometris:
// segitiga kontur luar dikurangi poligon konveks lubang, lalu dinding tepi dibuat dari batas wilayah akhir.
const PB_EPS = 1e-9;
function pbArea(p) { let a = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; a += p[i].x * q.y - q.x * p[i].y; } return a / 2; }
function pbClean(poly) {
  let p = (poly || []).map(q => ({ x: +q.x, y: +q.y })).filter(q => Number.isFinite(q.x) && Number.isFinite(q.y));
  p = p.filter((q, i) => { const r = p[(i + 1) % p.length]; return Math.hypot(q.x - r.x, q.y - r.y) > 1e-7; });
  if (p.length >= 3 && pbArea(p) < 0) p.reverse();
  return p;
}
function pbCircle(h, n) { const out = []; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; out.push({ x: h.x + Math.cos(a) * h.d / 2, y: h.y + Math.sin(a) * h.d / 2 }); } return out; }
function pbInPoly(x, y, poly) {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) ins = !ins;
  }
  return ins;
}
function pbBBox(p) { let x0 = 1e18, x1 = -1e18, y0 = 1e18, y1 = -1e18; p.forEach(q => { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.y < y0) y0 = q.y; if (q.y > y1) y1 = q.y; }); return { x0, x1, y0, y1 }; }
function pbSegX(a, b, c, d) {   // 'cross' | 'touch' | null
  const o = (p, q, r) => (q.x - p.x) * (r.y - p.y) - (q.y - p.y) * (r.x - p.x), e = 1e-7;
  const o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
  if (((o1 > e && o2 < -e) || (o1 < -e && o2 > e)) && ((o3 > e && o4 < -e) || (o3 < -e && o4 > e))) return "cross";
  const on = (p, q, r) => Math.min(p.x, q.x) - e <= r.x && r.x <= Math.max(p.x, q.x) + e && Math.min(p.y, q.y) - e <= r.y && r.y <= Math.max(p.y, q.y) + e;
  if (Math.abs(o1) <= e && on(a, b, c)) return "touch"; if (Math.abs(o2) <= e && on(a, b, d)) return "touch";
  if (Math.abs(o3) <= e && on(c, d, a)) return "touch"; if (Math.abs(o4) <= e && on(c, d, b)) return "touch";
  return null;
}
// Perlu jalur boolean bila ada lubang yang keluar dari kontur, menyilang/menyentuh kontur, atau tumpang tindih dengan lubang lain
function pbNeeded(outer, inner, holes) {
  const O = pbClean(outer); if (O.length < 3) return false;
  const polys = [];
  (inner || []).forEach(q => { const c = pbClean(q); if (c.length >= 3) polys.push(c); });
  (holes || []).forEach(h => { if (h && h.d > 0.4) polys.push(pbCircle(h, 20)); });
  const bo = pbBBox(O);
  for (const P of polys) { const b = pbBBox(P); if (b.x1 < bo.x0 || b.x0 > bo.x1 || b.y1 < bo.y0 || b.y0 > bo.y1) return true; if (P.some(q => !pbInPoly(q.x, q.y, O))) return true; }
  const bb = polys.map(pbBBox), hit = (A, B) => { for (let i = 0; i < A.length; i++) for (let j = 0; j < B.length; j++) if (pbSegX(A[i], A[(i + 1) % A.length], B[j], B[(j + 1) % B.length])) return true; return false; };
  for (let i = 0; i < polys.length; i++) {
    if (hit(O, polys[i])) return true;
    for (let j = i + 1; j < polys.length; j++) { const a = bb[i], b = bb[j]; if (a.x1 < b.x0 || a.x0 > b.x1 || a.y1 < b.y0 || a.y0 > b.y1) continue; if (hit(polys[i], polys[j])) return true; }
  }
  return false;
}
function pbTriangulate(poly0) {              // ear clipping untuk poligon sederhana (ccw)
  const p = pbClean(poly0), idx = p.map((_, i) => i), tris = [];
  const inTri = (q, a, b, c) => { const d1 = (b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x), d2 = (c.x - b.x) * (q.y - b.y) - (c.y - b.y) * (q.x - b.x), d3 = (a.x - c.x) * (q.y - c.y) - (a.y - c.y) * (q.x - c.x); return d1 >= -1e-9 && d2 >= -1e-9 && d3 >= -1e-9; };
  let guard = 0;
  while (idx.length > 3 && guard++ < 20000) {
    let cut = false;
    for (let k = 0; k < idx.length; k++) {
      const ia = idx[(k + idx.length - 1) % idx.length], ib = idx[k], ic = idx[(k + 1) % idx.length], a = p[ia], b = p[ib], c = p[ic];
      const cr = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      if (Math.abs(cr) < 1e-9) { idx.splice(k, 1); cut = true; break; }
      if (cr < 0) continue;
      let ok = true;
      for (const j of idx) { if (j === ia || j === ib || j === ic) continue; const q = p[j]; if ((q.x === a.x && q.y === a.y) || (q.x === b.x && q.y === b.y) || (q.x === c.x && q.y === c.y)) continue; if (inTri(q, a, b, c)) { ok = false; break; } }
      if (!ok) continue;
      tris.push([a, b, c]); idx.splice(k, 1); cut = true; break;
    }
    if (!cut) { const ia = idx[idx.length - 1], ib = idx[0], ic = idx[1]; tris.push([p[ia], p[ib], p[ic]]); idx.splice(0, 1); }
  }
  if (idx.length === 3) tris.push([p[idx[0]], p[idx[1]], p[idx[2]]]);
  return tris.filter(t => Math.abs(pbArea(t)) > 1e-9).map(t => pbArea(t) < 0 ? [t[0], t[2], t[1]] : t);
}
function pbIsConvex(p) { for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], c = p[(i + 2) % p.length]; if ((b.x - a.x) * (c.y - b.y) - (b.y - a.y) * (c.x - b.x) < -1e-9) return false; } return true; }
function pbClipHalf(poly, a, b, keepLeft) {
  const sg = keepLeft ? 1 : -1, side = q => ((b.x - a.x) * (q.y - a.y) - (b.y - a.y) * (q.x - a.x)) * sg, out = [];
  for (let i = 0; i < poly.length; i++) {
    const cur = poly[i], nxt = poly[(i + 1) % poly.length], sc = side(cur), sn = side(nxt);
    if (sc >= 0) out.push(cur);
    if ((sc > 0 && sn < 0) || (sc < 0 && sn > 0)) { const t = sc / (sc - sn); out.push({ x: cur.x + (nxt.x - cur.x) * t, y: cur.y + (nxt.y - cur.y) * t }); }
  }
  return out;
}
function pbMinusConvex(piece, C) {
  const res = []; let rem = piece;
  for (let i = 0; i < C.length; i++) {
    const a = C[i], b = C[(i + 1) % C.length], out = pbClipHalf(rem, a, b, false);
    if (out.length >= 3 && Math.abs(pbArea(out)) > 1e-7) res.push(out);
    rem = pbClipHalf(rem, a, b, true); if (rem.length < 3) break;
  }
  return res;
}
// Hasil: { tris: [[a,b,c]…] (permukaan atas/bawah, ccw), sides: [[a,b]…] (batas wilayah, material di sisi kiri) }
function pbBuildPlate(outer, inner, holes) {
  const O = pbClean(outer); if (O.length < 3) return null;
  const hp = [], seen = new Set();
  const add = q => { const c = pbClean(q); if (c.length < 3) return; const key = c.map(v => v.x.toFixed(3) + "," + v.y.toFixed(3)).sort().join("|"); if (seen.has(key)) return; seen.add(key); hp.push(c); };
  (inner || []).forEach(add); (holes || []).forEach(h => { if (h && h.d > 0.4) add(pbCircle(h, 24)); });
  const bo = pbBBox(O), keep = hp.filter(P => { const b = pbBBox(P); return !(b.x1 < bo.x0 || b.x0 > bo.x1 || b.y1 < bo.y0 || b.y0 > bo.y1); });
  // potongan konveks tiap lubang
  const cvx = []; keep.forEach(P => { const parts = pbIsConvex(P) ? [P] : pbTriangulate(P); parts.forEach(c => cvx.push({ c, b: pbBBox(c) })); });
  let pieces = pbTriangulate(O);
  cvx.forEach(({ c, b }) => {
    const next = [];
    pieces.forEach(pc => {
      const pb = pbBBox(pc);
      if (pb.x1 < b.x0 || pb.x0 > b.x1 || pb.y1 < b.y0 || pb.y0 > b.y1) { next.push(pc); return; }
      pbMinusConvex(pc, c).forEach(r => next.push(r));
    });
    pieces = next;
  });
  const tris = [];
  pieces.forEach(pc => { for (let i = 1; i < pc.length - 1; i++) { const t = [pc[0], pc[i], pc[i + 1]]; if (Math.abs(pbArea(t)) > 1e-8) tris.push(t); } });
  // batas wilayah
  const inRegion = (x, y) => { if (!pbInPoly(x, y, O)) return false; for (const P of keep) { const b = pbBBox(P); if (x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1) continue; if (pbInPoly(x, y, P)) return false; } return true; };
  const all = [{ P: O, hole: false }, ...keep.map(P => ({ P, hole: true }))], boxes = all.map(o => pbBBox(o.P)), sides = [], seenSeg = new Set(), DEL = 0.003;
  all.forEach((o, oi) => {
    const P = o.P;
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length], dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy; if (L2 < 1e-12) continue;
      const ts = [0, 1], ex0 = Math.min(a.x, b.x) - 1e-6, ex1 = Math.max(a.x, b.x) + 1e-6, ey0 = Math.min(a.y, b.y) - 1e-6, ey1 = Math.max(a.y, b.y) + 1e-6;
      all.forEach((o2, oj) => {
        const bb = boxes[oj]; if (bb.x1 < ex0 || bb.x0 > ex1 || bb.y1 < ey0 || bb.y0 > ey1) return;
        const Q = o2.P;
        for (let j = 0; j < Q.length; j++) {
          if (oj === oi && (j === i || (j + 1) % Q.length === i || j === (i + 1) % P.length)) continue;
          const c = Q[j], d = Q[(j + 1) % Q.length], ex = dx, ey = dy, fx = d.x - c.x, fy = d.y - c.y, den = ex * fy - ey * fx;
          if (Math.abs(den) > 1e-12) { const t = ((c.x - a.x) * fy - (c.y - a.y) * fx) / den, u = ((c.x - a.x) * ey - (c.y - a.y) * ex) / den; if (t > 1e-9 && t < 1 - 1e-9 && u >= -1e-9 && u <= 1 + 1e-9) ts.push(t); }
          else { [c, d].forEach(q => { const cr = dx * (q.y - a.y) - dy * (q.x - a.x); if (Math.abs(cr) / Math.sqrt(L2) < 1e-6) { const t = ((q.x - a.x) * dx + (q.y - a.y) * dy) / L2; if (t > 1e-9 && t < 1 - 1e-9) ts.push(t); } }); }
        }
      });
      ts.sort((x, y) => x - y);
      for (let k = 0; k < ts.length - 1; k++) {
        if (ts[k + 1] - ts[k] < 1e-9) continue;
        const p0 = { x: a.x + dx * ts[k], y: a.y + dy * ts[k] }, p1 = { x: a.x + dx * ts[k + 1], y: a.y + dy * ts[k + 1] }, len = Math.hypot(p1.x - p0.x, p1.y - p0.y); if (len < 1e-6) continue;
        const mx = (p0.x + p1.x) / 2, my = (p0.y + p1.y) / 2, nx = -(p1.y - p0.y) / len, ny = (p1.x - p0.x) / len;   // normal kiri (ccw)
        // outer ccw: material di kiri; lubang ccw: material di kanan → arah dibalik
        const lx = mx + nx * DEL, ly = my + ny * DEL, rx = mx - nx * DEL, ry = my - ny * DEL;
        const matSide = o.hole ? inRegion(rx, ry) : inRegion(lx, ly), voidSide = o.hole ? inRegion(lx, ly) : inRegion(rx, ry);
        if (!matSide || voidSide) continue;
        const A = o.hole ? p1 : p0, B = o.hole ? p0 : p1, key = [A.x, A.y, B.x, B.y].map(v => v.toFixed(3)).join(",");
        if (seenSeg.has(key)) continue; seenSeg.add(key); sides.push([A, B]);
      }
    }
  });
  return { tris, sides };
}
function pbPlateMesh(outer, inner, holes, thickness, mat) {
  const r = pbBuildPlate(outer, inner, holes); if (!r || !r.tris.length) return null;
  const pos = [], T = thickness, push = (x, y, z) => pos.push(x, y, z);
  r.tris.forEach(([a, b, c]) => {          // atas (y = 0) normal +Y; bawah (y = −T) normal −Y; (x, y_cad) → (x, ·, −y_cad)
    push(a.x, 0, -a.y); push(b.x, 0, -b.y); push(c.x, 0, -c.y);
    push(a.x, -T, -a.y); push(c.x, -T, -c.y); push(b.x, -T, -b.y);
  });
  r.sides.forEach(([a, b]) => {            // dinding tepi: normal ke luar material = sisi kanan arah a→b
    const A = [a.x, 0, -a.y], B = [b.x, 0, -b.y], C = [b.x, -T, -b.y], D = [a.x, -T, -a.y], dx = b.x - a.x, dy = b.y - a.y;
    const nxw = dy, nzw = dx, ux = B[0] - A[0], uy = 0, uz = B[2] - A[2], vx = D[0] - A[0], vy = D[1] - A[1], vz = 0;
    const cx = uy * vz - uz * vy, cz = ux * vy - uy * vx, flip = (cx * nxw + cz * nzw) < 0;
    const t1 = flip ? [A, C, B] : [A, B, C], t2 = flip ? [A, D, C] : [A, C, D];
    t1.concat(t2).forEach(q => push(q[0], q[1], q[2]));
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals();
  const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
}
function createExtrudedPlateMesh(outerPts, innerPolys, holes, thickness, mat) {
  try { if (pbNeeded(outerPts, innerPolys, holes)) { const pm = pbPlateMesh(outerPts, innerPolys, holes, thickness, mat); if (pm) return pm; } } catch (e) { console.warn("plat: jalur boolean gagal, memakai ekstrusi biasa", e); }
  const shape = new THREE.Shape();
  outerPts.forEach((p, idx) => (idx === 0 ? shape.moveTo(p.x, p.y) : shape.lineTo(p.x, p.y)));
  shape.closePath();

  (innerPolys || []).forEach(poly => {
    if (!poly || poly.length < 3) return;
    const hole = new THREE.Path();
    poly.forEach((p, idx) => (idx === 0 ? hole.moveTo(p.x, p.y) : hole.lineTo(p.x, p.y)));
    hole.closePath();
    shape.holes.push(hole);
  });

  (holes || []).forEach(h => {
    if (!h || !h.d || h.d <= 0.4) return;
    const c = new THREE.Path();
    c.absarc(h.x, h.y, h.d / 2, 0, Math.PI * 2, true);
    shape.holes.push(c);
  });

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.22,
    bevelSize: 0.18,
    bevelSegments: 2,
    curveSegments: 16
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -thickness, 0);

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

const raycaster = new THREE.Raycaster(),
      tapNdc = new THREE.Vector2();

function inspectTappedPart(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  tapNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  tapNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(tapNdc, camera);

  const hits = raycaster.intersectObjects(robotGroup.children, true);
  if (hits.length > 0) {
    let obj = hits[0].object;
    while (obj && !obj.userData?.partLabel) obj = obj.parent;
    if (obj && obj.userData?.partLabel) {
      $("compInfoText").textContent = obj.userData.partLabel;
      const slot = obj.userData.slotKey;
      const tfBtn = $("btnPopupTransform");
      const expBtn = $("btnPopupExplore");
      if (slot && slotTransforms[slot]) {
        activeEditSlot = slot;
        if (tfBtn) tfBtn.style.display = "inline-flex";
        if (expBtn) expBtn.style.display = "inline-flex";
      } else {
        if (tfBtn) tfBtn.style.display = "none";
        if (expBtn) expBtn.style.display = "none";
      }
      $("compInfoPopup").classList.add("show");
      return;
    }
  }
  hideCompPopup();
}

function hideCompPopup() {
  $("compInfoPopup").classList.remove("show");
}

function buildFallbackPolygons(inp) {
  const W = parseFloat(inp.chassisWidth) || 165,
        L = parseFloat(inp.chassisLength) || 175,
        thick = parseFloat(inp.chassisThickness) || 3,
        hw = W / 2,
        hl = L / 2;
  const r = Math.min(parseFloat(inp.cornerRadius) || 12, hw * 0.4, hl * 0.4);
  const outer = [
    { x: -hw + r, y: -hl },
    { x: hw - r, y: -hl },
    { x: hw, y: -hl + r },
    { x: hw, y: hl - r },
    { x: hw - r, y: hl },
    { x: -hw + r, y: hl },
    { x: -hw, y: hl - r },
    { x: -hw, y: -hl + r }
  ];
  const wheelDia = parseFloat(inp.wheelDia) || 48,
        wheelWidth = parseFloat(inp.wheelWidth) || 19,
        clear = parseFloat(inp.wheelClearance) || 3;
  const inboard = (inp.wheelMountPos || "inboard") === "inboard",
        wellW = inboard ? (wheelWidth + clear * 2) : 0;
  const axlesY = (inp.driveType || "4wd") === "4wd" ? [45, -45] : [-25];
  const wheelCenterX = inboard ? (hw - wellW + clear + wheelWidth / 2) : (hw + wheelWidth / 2 + 2.5);
  const shaftOffsetZ = 12.5;
  const deckTopZ = wheelDia / 2 - shaftOffsetZ;

  return {
    outer,
    inner: [],
    holes: [],
    upper: null,
    verticalWalls: [],
    exactLayout: {
      wheelCenterX,
      wheelCenterXByAxle: axlesY.map(() => wheelCenterX),
      axlesY,
      wellWidth: wellW,
      tireElev: {
        axleCenterZ: wheelDia / 2,
        shaftOffsetAboveDeck: shaftOffsetZ,
        deckTopZ,
        groundClearance: deckTopZ - thick
      },
      motorBoxes: [],
      elecBoxes: [
        { key: "battery", cx: 0, cy: 24, w: 42, l: 70, deckLevel: "lower" },
        { key: "mcu", cx: -22, cy: -20, w: 28, l: 52, deckLevel: "lower" },
        { key: "driver", cx: 22, cy: -12, w: 21, l: 21, deckLevel: "lower" }
      ]
    }
  };
}

function getSlotInstanceCount(slotKey) {
  const inp = (loadedDesign && loadedDesign.inputs) || {};
  const is4wd = (inp.driveType || "4wd") === "4wd";
  if (slotKey === "wheel" || slotKey === "motor") return is4wd ? 4 : 2;
  if (slotKey === "driver") return parseInt(inp.driverCount) || 1;
  return 1;
}

function cloneCustomSlotMesh(slotKey, cadDims, label, alignBottom = false) {
  const entry = customPartModels[slotKey];
  if (!entry || !entry.template) return null;
  const wrapper = new THREE.Group();
  wrapper.userData.partLabel = label;
  wrapper.userData.slotKey = slotKey;

  const clone = entry.template.clone(true);
  const rx = Math.max(0.001, entry.rawSize.x || 1);
  const ry = Math.max(0.001, entry.rawSize.y || 1);
  const rz = Math.max(0.001, entry.rawSize.z || 1);

  const sx = cadDims.x / rx;
  const sy = cadDims.z / ry;
  const sz = cadDims.y / rz;
  const uniformScale = Math.min(sx, sy, sz);

  if (entry.baked) {
    clone.scale.set(1, 1, 1);   // GLB terkalibrasi: ukuran & posisi sudah final
    clone.position.set(0, 0, 0);
  } else {
    clone.scale.set(uniformScale, uniformScale, uniformScale);
    clone.position.set(
      -entry.rawCenter.x * uniformScale,
      alignBottom ? (-entry.rawMinY * uniformScale) : (-entry.rawCenter.y * uniformScale),
      -entry.rawCenter.z * uniformScale
    );
  }

  clone.traverse(ch => {
    if (ch.isMesh) {
      ch.castShadow = true;
      ch.receiveShadow = true;
    }
  });
  wrapper.add(clone);
  return wrapper;
}

function applyUnifiedSlotTransform(targetObj, slotKey, sideMirrorSign = 1) {
  const tf = slotTransforms[slotKey] || { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 };
  const uScale = Number.isFinite(tf.scale) ? tf.scale : 1;
  const scaleX = (Number.isFinite(tf.sx) ? tf.sx : 1) * uScale;
  const scaleY_cad = (Number.isFinite(tf.sy) ? tf.sy : 1) * uScale;
  const scaleZ_cad = (Number.isFinite(tf.sz) ? tf.sz : 1) * uScale;

  targetObj.scale.set(
    targetObj.scale.x * scaleX,
    targetObj.scale.y * scaleZ_cad,
    targetObj.scale.z * scaleY_cad
  );

  targetObj.position.x += (Number(tf.px) || 0) * sideMirrorSign;
  targetObj.position.y += (Number(tf.pz) || 0);
  targetObj.position.z -= (Number(tf.py) || 0);

  targetObj.rotation.x += THREE.MathUtils.degToRad(Number(tf.rx) || 0);
  targetObj.rotation.y += THREE.MathUtils.degToRad((Number(tf.rz) || 0) * sideMirrorSign);
  targetObj.rotation.z -= THREE.MathUtils.degToRad((Number(tf.ry) || 0) * sideMirrorSign);

  targetObj.userData.slotKey = slotKey;
  targetObj.traverse(ch => {
    ch.userData.slotKey = slotKey;
  });
}

function createWheelMesh(dia, width, tireType) {
  slotBaseDimensions.wheel = { x: width, y: dia, z: dia };
  if (customPartModels.wheel) {
    return cloneCustomSlotMesh("wheel", { x: width, y: dia, z: dia }, `Roda (${customPartModels.wheel.name})`, false);
  }
  const grp = new THREE.Group();
  grp.userData.partLabel = `Roda ${tireType.toUpperCase()} Ø${dia}×${width} mm`;
  grp.userData.slotKey = "wheel";

  const tireMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.1 });
  const rimCol = { silicone: 0x10b981, foam: 0x38bdf8, rubber: 0xf59e0b, omni: 0xf97316 }[tireType] || 0x10b981;
  const rimMat = new THREE.MeshStandardMaterial({ color: rimCol, roughness: 0.35, metalness: 0.35 });

  const tireGeo = new THREE.CylinderGeometry(dia / 2, dia / 2, width, 28);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMesh = new THREE.Mesh(tireGeo, tireMat);
  tireMesh.castShadow = true;
  grp.add(tireMesh);

  const rimGeo = new THREE.CylinderGeometry(dia * 0.32, dia * 0.32, width + 0.6, 20);
  rimGeo.rotateZ(Math.PI / 2);
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  grp.add(rimMesh);

  if (tireType === "omni") {
    const rollerMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.55 });
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI * 2 * i) / 8;
      const rGeo = new THREE.CylinderGeometry(width * 0.22, width * 0.22, dia * 0.26, 12);
      const rMesh = new THREE.Mesh(rGeo, rollerMat);
      rMesh.position.set(0, Math.cos(ang) * (dia * 0.44), Math.sin(ang) * (dia * 0.44));
      rMesh.rotation.x = ang + Math.PI / 2;
      grp.add(rMesh);
    }
  }
  return grp;
}

function createMotorMesh(motorKey, side, wheelCenterX, mountEdgeX, flipDir = 1) {
  const mSpec = loadedDesign?.cadPolygons?.exactLayout?.motorSpec;
  const specs = mSpec
    ? {
        l: mSpec.l,
        d: mSpec.w,
        h: mSpec.h || mSpec.w,
        gb: mSpec.gbLen || Math.round(mSpec.l * 0.38),
        sz: mSpec.shaftOffsetNatural || mSpec.shaftOffsetZ || ((mSpec.h || mSpec.w) / 2),   // tinggi as alami; elevasi ditambahkan saat penempatan
        sd: mSpec.shaftD || 4
      }
    : ({
        n20: { l: 24, d: 12, h: 10, gb: 9, sz: 5, sd: 3 },
        ga12_enc: { l: 32, d: 12, h: 10, gb: 10, sz: 5, sd: 3 },
        jga25_370: { l: 52, d: 25, h: 25, gb: 21, sz: 12.5, sd: 4 },
        jgb37_520: { l: 65, d: 37, h: 37, gb: 26, sz: 18.5, sd: 6 },
        tt_motor_lurus: { l: 18.5, d: 65.3, h: 22.4, gb: 36.4, sz: 11.2, sd: 5.5 },
        tt_motor_siku: { l: 45.1, d: 42, h: 22.8, gb: 42, sz: 11.4, sd: 5.5 },
        tt_motor_vertikal: { l: 18.5, d: 22.4, h: 65.3, gb: 36.4, sz: 11.5, sd: 5.5 },
        custom_motor: { l: 48, d: 24, h: 24, gb: 18, sz: 12, sd: 4 }
      }[motorKey] || { l: 52, d: 25, h: 25, gb: 21, sz: 12.5, sd: 4 });

  slotBaseDimensions.motor = { x: specs.l, y: specs.d, z: specs.h || specs.d };

  if (customPartModels.motor) {
    const mCustom = cloneCustomSlotMesh("motor", { x: specs.l, y: specs.d, z: specs.h || specs.d }, `Dinamo (${customPartModels.motor.name})`, true);
    if (side === "L") {
      mCustom.rotation.y += Math.PI;
    }
    return mCustom;
  }

  if (motorKey === "tt_motor_lurus" || motorKey === "tt_motor_vertikal" || motorKey === "tt_motor_siku") {
    return createTtMotorMesh(motorKey, side, specs, wheelCenterX, mountEdgeX, flipDir);
  }

  const grp = new THREE.Group();
  grp.userData.partLabel = `Dinamo ${motorKey.toUpperCase()} (${specs.l}×${specs.d}×${specs.h || specs.d} mm)`;
  grp.userData.slotKey = "motor";

  const sign = side === "L" ? -1 : 1;
  const isTT = motorKey.startsWith("tt_motor");
  const bodyMat = new THREE.MeshStandardMaterial({ color: isTT ? 0xfacc15 : 0x64748b, roughness: 0.35, metalness: isTT ? 0.12 : 0.72 });
  const gbMat = new THREE.MeshStandardMaterial({ color: isTT ? 0xeab308 : 0xb45309, roughness: 0.32, metalness: isTT ? 0.15 : 0.78 });
  const shaftMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.9 });

  const bodyLen = Math.max(6, specs.l - specs.gb);
  const bodyGeo = isTT
    ? new THREE.BoxGeometry(bodyLen, specs.h || specs.d, specs.d)
    : new THREE.CylinderGeometry(specs.d / 2, specs.d / 2, bodyLen, 20);
  if (!isTT) bodyGeo.rotateZ(Math.PI / 2);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.set(-sign * (specs.gb + bodyLen / 2), (specs.h || specs.d) / 2, 0);
  bodyMesh.castShadow = true;
  grp.add(bodyMesh);

  const gbGeo = isTT
    ? new THREE.BoxGeometry(specs.gb, specs.h || specs.d, specs.d)
    : new THREE.CylinderGeometry(specs.d / 2, specs.d / 2, specs.gb, 20);
  if (!isTT) gbGeo.rotateZ(Math.PI / 2);
  const gbMesh = new THREE.Mesh(gbGeo, gbMat);
  gbMesh.position.set(-sign * (specs.gb / 2), (specs.h || specs.d) / 2, 0);
  gbMesh.castShadow = true;
  grp.add(gbMesh);

  const shaftReach = Math.abs(wheelCenterX - mountEdgeX) + 4;
  const shaftGeo = new THREE.CylinderGeometry(specs.sd / 2, specs.sd / 2, shaftReach, 14);
  shaftGeo.rotateZ(Math.PI / 2);
  const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
  shaftMesh.position.set(sign * (shaftReach / 2), specs.sz, 0);
  grp.add(shaftMesh);

  return grp;
}

/* Dinamo TT Kuning Lurus / Vertikal: badan gearbox + dinamo sebagai kotak yang pas dengan box guidance (X=l, Y=d, Z=h).
   Asal grup: X=0 muka luar (menempel dinding), Y=0 permukaan deck, Z=0 garis as roda (sama seperti dinamo lain). */
function createTtMotorMesh(motorKey, side, specs, wheelCenterX, mountEdgeX, flipDir) {
  const sign = side === "L" ? -1 : 1, fd = flipDir === -1 ? -1 : 1;
  const L = specs.l, D = specs.d, Hh = specs.h, GB = Math.min(specs.gb, motorKey === "tt_motor_vertikal" ? Hh : D);
  const grp = new THREE.Group();
  grp.userData.partLabel = `Dinamo ${motorKey.toUpperCase()} (${L}×${D}×${Hh} mm)`;
  grp.userData.slotKey = "motor";
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35, metalness: 0.12 });
  const gbMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.32, metalness: 0.15 });
  const shaftMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.9 });
  const addBox = (dx, dy, dz, cx, cy, cz, mat) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(dx, dy, dz), mat);
    m.position.set(cx, cy, cz); m.castShadow = true; grp.add(m);
  };
  const cxBox = -sign * L / 2;
  let zc = 0;
  if (motorKey === "tt_motor_vertikal") {
    // berdiri: gearbox di bawah, dinamo di atas (pantat dinamo di atas); dasar gearbox = tinggi as - 12 mm bila dasar "ujung badan"
    const bottom = Math.max(0, (specs.sz || 11.5) - 11.5);
    addBox(L, GB, D, cxBox, bottom + GB / 2, 0, gbMat);
    addBox(L, Hh - GB, D, cxBox, bottom + GB + (Hh - GB) / 2, 0, bodyMat);
  } else if (motorKey === "tt_motor_siku") {
    // siku (gambar dimensi): rumah gearbox tebal 13,8 mm menempel di dinding, 42 mm panjang, ujung 11,15 mm dari as; dinamo menonjol ke dalam (sejajar as) 31,3 mm,
    // lebar 17,4 mm, merapat ke ujung rumah yang jauh dari as (sisi tab)
    const hz = fd * (D / 2 - 11.15);                       // pusat rumah gearbox (z three = -y CAD)
    zc = hz;
    const HOUS = Math.min(13.8, L), MOT = L - HOUS, mw = 17.4, mz = hz + fd * (D / 2 - mw / 2), mh = Math.min(15, Hh);
    addBox(HOUS, Hh, D, -sign * HOUS / 2, Hh / 2, hz, gbMat);
    if (MOT > 0.5) addBox(MOT, mh, mw, -sign * (HOUS + MOT / 2), Hh / 2, mz, bodyMat);
  } else {
    // lurus: sumbu panjang searah Y; gearbox di sisi +flipDir, ujung gearbox 11,5 mm dari as, kotak tergeser (D/2 − 11,5) dari as (sama dengan kotak dinamo di CAD 2D)
    const eEnd = motorKey === "tt_motor_siku" ? 11.15 : 11.5, yShift = fd * (D / 2 - eEnd), e = eEnd;
    zc = yShift;
    const gz0 = fd > 0 ? -e : e - GB;                                   // rentang z gearbox (z three = -y CAD)
    addBox(L, Hh, GB, cxBox, Hh / 2, gz0 + GB / 2, gbMat);
    const zEnd = fd * (D / 2 - eEnd + D / 2);                                    // ujung dinamo (sisi -flipDir), z three = -y CAD
    const mz0 = fd > 0 ? gz0 + GB : zEnd, mz1 = fd > 0 ? zEnd : gz0;
    if (mz1 - mz0 > 0.5) addBox(L, Hh, mz1 - mz0, cxBox, Hh / 2, (mz0 + mz1) / 2, bodyMat);
  }
  const shaftReach = Math.abs(wheelCenterX - mountEdgeX) + 4;
  const shaftGeo = new THREE.CylinderGeometry(specs.sd / 2, specs.sd / 2, shaftReach, 14);
  shaftGeo.rotateZ(Math.PI / 2);
  const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
  shaftMesh.position.set(sign * (shaftReach / 2), specs.sz, 0);
  grp.add(shaftMesh);
  grp.userData.ttBoxCenterZ = zc;      // dipakai pratinjau kalibrasi agar kotak dinamo pas di tengah box guidance
  return grp;
}

function createElectronicModuleMesh(key, w, l) {
  const slotKey = key === "driver2" ? "driver" : key;
  const batSpec = loadedDesign?.cadPolygons?.exactLayout?.batterySpec;
  const targetZ = key === "battery" ? (batSpec?.h || 18.4) : 8;

  slotBaseDimensions[slotKey] = { x: w, y: l, z: targetZ };
  if (customPartModels[slotKey]) {
    return cloneCustomSlotMesh(slotKey, { x: w, y: l, z: targetZ }, `${key.toUpperCase()} (${customPartModels[slotKey].name})`, true);
  }

  const grp = new THREE.Group();
  grp.userData.partLabel = `Modul ${key.toUpperCase()} (${w.toFixed(1)}×${l.toFixed(1)} mm)`;
  grp.userData.slotKey = slotKey;

  if (key === "battery") {
    const h = batSpec?.h || 18.4;
    const batMesh = new THREE.Mesh(
      new THREE.BoxGeometry(w, h, l),
      new THREE.MeshStandardMaterial({ color: 0x7e22ce, roughness: 0.42, metalness: 0.15 })
    );
    batMesh.position.y = h / 2;
    batMesh.castShadow = true;
    grp.add(batMesh);
    return grp;
  }

  const pcbCol = key === "mcu" ? 0x1e293b : (key.startsWith("driver") ? 0x0e7490 : 0x0369a1);
  const pcb = new THREE.Mesh(
    new THREE.BoxGeometry(w, 1.8, l),
    new THREE.MeshStandardMaterial({ color: pcbCol, roughness: 0.48 })
  );
  pcb.position.y = 0.9;
  pcb.castShadow = true;
  grp.add(pcb);

  const chip = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.52, 3.2, l * 0.46),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.5 })
  );
  chip.position.y = 3.2;
  grp.add(chip);
  return grp;
}

function intersectLines2D3D(pA, dA, pB, dB) {
  const det = dA.x * dB.y - dA.y * dB.x;
  if (Math.abs(det) < 1e-5) return null;
  const dx = pB.x - pA.x, dy = pB.y - pA.y;
  const t = (dx * dB.y - dy * dB.x) / det;
  return { x: pA.x + dA.x * t, y: pA.y + dA.y * t };
}

function wallSegAlign3D(w, i) {
  const a = w && Array.isArray(w.segAlign) ? w.segAlign[i] : null;
  return (a === "left" || a === "right" || a === "center") ? a : ((w && (w.align === "left" || w.align === "right")) ? w.align : "center");
}
function computeWallCornerJoints3D(walls, defaultCornerJoint = "tslot_corner") {
  const segs = [];
  (walls || []).forEach((w, wIdx) => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || 3;
    const clear = parseFloat(w.clearance) || 0.2;
    const wallH = parseFloat(w.height) || 25;
    const cType = w.cornerJoint || defaultCornerJoint;

    for (let i = 0; i < w.points.length - 1; i++) {
      const align = wallSegAlign3D(w, i);
      const p0 = w.points[i], p1 = w.points[i + 1];
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy);
      if (len < 4) continue;
      const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      const alignShift = align === "left" ? (thick / 2) : (align === "right" ? -(thick / 2) : 0);
      segs.push({
        wallId: w.id, segIdx: i, wIdx, p0, p1,
        c0: { x: p0.x + nx * alignShift, y: p0.y + ny * alignShift },
        c1: { x: p1.x + nx * alignShift, y: p1.y + ny * alignShift },
        ux, uy, nx, ny, len, thick, clear, wallH, align, cType
      });
    }
  });

  const endRoles = new Map();
  const cornerBolts = [];

  for (let i = 0; i < segs.length; i++) {
    for (let j = i + 1; j < segs.length; j++) {
      const A = segs[i], B = segs[j];
      const tol = Math.max(2.2, (A.thick + B.thick) * 0.85);
      const pairs = [
        { endA: "start", ptA: A.p0, cPtA: A.c0, dirA: { x: A.ux, y: A.uy }, endB: "start", ptB: B.p0, cPtB: B.c0, dirB: { x: B.ux, y: B.uy } },
        { endA: "start", ptA: A.p0, cPtA: A.c0, dirA: { x: A.ux, y: A.uy }, endB: "end", ptB: B.p1, cPtB: B.c1, dirB: { x: -B.ux, y: -B.uy } },
        { endA: "end", ptA: A.p1, cPtA: A.c1, dirA: { x: -A.ux, y: -A.uy }, endB: "start", ptB: B.p0, cPtB: B.c0, dirB: { x: B.ux, y: B.uy } },
        { endA: "end", ptA: A.p1, cPtA: A.c1, dirA: { x: -A.ux, y: -A.uy }, endB: "end", ptB: B.p1, cPtB: B.c1, dirB: { x: -B.ux, y: -B.uy } }
      ];

      pairs.forEach(pr => {
        const dRef = Math.hypot(pr.ptA.x - pr.ptB.x, pr.ptA.y - pr.ptB.y);
        const dOff = Math.hypot(pr.cPtA.x - pr.cPtB.x, pr.cPtA.y - pr.cPtB.y);
        if (Math.min(dRef, dOff) > tol) return;

        const dot = pr.dirA.x * pr.dirB.x + pr.dirA.y * pr.dirB.y;
        const sinTheta = Math.abs(pr.dirA.x * pr.dirB.y - pr.dirA.y * pr.dirB.x);
        if (Math.abs(dot) > 0.90 || sinTheta < 0.42) return;

        const jMode = A.cType || B.cType || defaultCornerJoint;
        if (jMode === "butt_joint") return;

        const keyA = `${A.wallId}:${A.segIdx}:${pr.endA}`;
        const keyB = `${B.wallId}:${B.segIdx}:${pr.endB}`;
        if (endRoles.has(keyA) || endRoles.has(keyB)) return;

        const inter = intersectLines2D3D(pr.cPtA, pr.dirA, pr.cPtB, pr.dirB) || {
          x: (pr.cPtA.x + pr.cPtB.x) / 2,
          y: (pr.cPtA.y + pr.cPtB.y) / 2
        };
        const tA = (inter.x - pr.cPtA.x) * pr.dirA.x + (inter.y - pr.cPtA.y) * pr.dirA.y;
        const tB = (inter.x - pr.cPtB.x) * pr.dirB.x + (inter.y - pr.cPtB.y) * pr.dirB.y;

        const halfMiterA = (B.thick * 0.5) / sinTheta;
        const halfMiterB = (A.thick * 0.5) / sinTheta;
        const cotTermA = (A.thick * 0.5) * Math.abs(dot) / sinTheta;
        const cotTermB = (B.thick * 0.5) * Math.abs(dot) / sinTheta;

        const trimTabA = tA + halfMiterA - cotTermA;
        const trimSlotB = tB - halfMiterB - cotTermB;
        const projThickA = Math.max(B.thick, B.thick / sinTheta - cotTermA);

        endRoles.set(keyA, { role: "tab", trimOffset: trimTabA, mateThick: projThickA, mateClear: B.clear, mode: jMode });
        endRoles.set(keyB, { role: "slot", trimOffset: trimSlotB, mateThick: Math.max(A.thick, (A.thick + cotTermB * 2) / sinTheta), mateClear: A.clear, mode: jMode });

        if (jMode === "tslot_corner") {
          cornerBolts.push({
            x: inter.x, y: inter.y, ux: pr.dirA.x, uy: pr.dirA.y,
            wallH: Math.min(A.wallH, B.wallH), thickB: B.thick
          });
        }
      });
    }
  }
  return { endRoles, cornerBolts };
}

let _wallSegCounter = 0;
function wallSegLabel3D() {          // A, B, ... Z, AA — sama dengan label panel dinding di DXF
  let n = _wallSegCounter++, t = "";
  do { t = String.fromCharCode(65 + (n % 26)) + t; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return t;
}
function buildVerticalWalls3D(walls, deckTopZ, deckThick, explodeOffset) {
  _wallSegCounter = 0;
  if (!Array.isArray(walls) || !walls.length) return;
  const hardwareMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.85 });
  const defaultCornerJoint = loadedDesign?.inputs?.wallCornerJoint || "tslot_corner";
  const cornerData = computeWallCornerJoints3D(walls, defaultCornerJoint);

  walls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    // Explode: tiap segmen dinding bergeser sendiri menjauhi titik tengah dinding (agar A, B, C... terpisah satu sama lain)
    const wcx = w.points.reduce((a, q) => a + q.x, 0) / w.points.length, wcy = w.points.reduce((a, q) => a + q.y, 0) / w.points.length;
    const explodeVec = (mx, my, ux, uy, tabW) => {
      if (!(explodeOffset > 0)) return { x: 0, y: 0 };
      let dx = mx - wcx, dy = my - wcy, dl = Math.hypot(dx, dy);
      if (dl < 1.5) { dx = mx; dy = my; dl = Math.hypot(dx, dy); }          // dinding lurus / satu segmen: menjauhi pusat sasis
      if (dl < 1.5) { dx = -uy; dy = ux; dl = 1; }
      const k = (2 * (tabW > 0 ? tabW : 8)) * Math.min(1, explodeOffset / 6) / dl;      // ofset = 2 × lebar tab
      return { x: dx * k, y: dy * k };
    };
    const thick = parseFloat(w.thickness) || 3;
    const clear = parseFloat(w.clearance) || 0.2;
    const wallH = parseFloat(w.height) || 25;
    const jType = w.jointType || "tslot";
    const wIdx = walls.indexOf(w), wId = `walls/${wIdx}`;
    layerRegister(wId, w.name || `Dinding ${wIdx + 1}`, "walls");
    const wallColorHex = wallColorMode === "solid"
      ? solidWallHex
      : (wallColorMode === "custom"
        ? customWallHex3D
        : (wallColorMode === "acrylic_clear" ? "#bae6fd" : (w.color || "#10b981")));
    const isSolidWall = wallColorMode === "solid" || wallColorMode === "solid_sync";
    const isClearMode = wallColorMode === "acrylic_clear" || (wallColorMode === "sync" && wallTranslucent3D);

    const wallMat = isClearMode
      ? new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(wallColorHex),
          roughness: 0.22,
          metalness: 0.04,
          transparent: true,
          opacity: 0.78,
          clearcoat: 0.45
        })
      : new THREE.MeshStandardMaterial({
          color: new THREE.Color(wallColorHex),
          roughness: isSolidWall ? 0.82 : 0.35,
          metalness: isSolidWall ? 0 : 0.12
        });

    for (let i = 0; i < w.points.length - 1; i++) {
      const align = wallSegAlign3D(w, i);
      const p0 = w.points[i], p1 = w.points[i + 1];
      const dx = p1.x - p0.x, dy = p1.y - p0.y, rawLen = Math.hypot(dx, dy);
      if (rawLen < 2) continue;
      const ux = dx / rawLen, uy = dy / rawLen;
      const nx = -uy, ny = ux;
      const alignShift = align === "left" ? (thick / 2) : (align === "right" ? -(thick / 2) : 0);
      const c0 = { x: p0.x + nx * alignShift, y: p0.y + ny * alignShift };

      const startCorner = cornerData.endRoles.get(`${w.id}:${i}:start`);
      const endCorner = cornerData.endRoles.get(`${w.id}:${i}:end`);

      const trimStart = startCorner ? startCorner.trimOffset : 0;
      const trimEnd = endCorner ? endCorner.trimOffset : 0;
      const effLen = Math.max(2, rawLen - trimStart - trimEnd);
      const effC0 = { x: c0.x + ux * trimStart, y: c0.y + uy * trimStart };

      const shape = new THREE.Shape();
      shape.moveTo(0, 0);

      const usable = effLen - 6;
      const tabs = [];
      if (Array.isArray(w.segTabs) && Array.isArray(w.segTabs[i])) {      // tab hasil editor (sudah dipotong di area coakan ban/dinamo)
        w.segTabs[i].forEach(t => { const s = Math.max(0, +t.s), e = Math.min(effLen, +t.e); if (e > s + 1) tabs.push({ s, e, mid: (s + e) / 2 }); });
      } else if (usable >= 8) {
        const cnt = usable >= 65 ? 3 : (usable >= 34 ? 2 : 1);
        const tLen = Math.max(6, Math.min(18, usable / (cnt * 2.2)));
        for (let k = 0; k < cnt; k++) {
          const mid = cnt === 1 ? effLen / 2 : effLen * (0.2 + (0.6 * k) / (cnt - 1));
          const s = Math.max(3, mid - tLen / 2), e = Math.min(effLen - 3, mid + tLen / 2);
          if (e > s + 2) tabs.push({ s, e, mid: (s + e) / 2 });
        }
      }

      const segTabW = tabs.reduce((m, t) => Math.max(m, t.e - t.s), 0);
      w._tabW = Math.max(w._tabW || 0, segTabW);
      const exv = explodeVec(effC0.x + ux * effLen / 2, effC0.y + uy * effLen / 2, ux, uy, segTabW || w._tabW);
      tabs.forEach(tb => {
        shape.lineTo(tb.s, 0);
        shape.lineTo(tb.s, -deckThick);
        shape.lineTo(tb.e, -deckThick);
        shape.lineTo(tb.e, 0);
      });
      shape.lineTo(effLen, 0);

      if (endCorner && endCorner.role === "tab" && wallH >= 12) {
        const tabDepth = endCorner.mateThick;
        const z1 = wallH * 0.28, z2 = wallH * 0.72;
        shape.lineTo(effLen, z1);
        shape.lineTo(effLen + tabDepth, z1);
        shape.lineTo(effLen + tabDepth, z2);
        shape.lineTo(effLen, z2);
      }
      shape.lineTo(effLen, wallH);
      if (w.upperJoin) tabs.slice().reverse().forEach(tb => {          // tab atas masuk slot Deck 2
        const topT = parseFloat(w.topTabT) || deckThick; shape.lineTo(tb.e, wallH); shape.lineTo(tb.e, wallH + topT); shape.lineTo(tb.s, wallH + topT); shape.lineTo(tb.s, wallH);
      });
      shape.lineTo(0, wallH);

      if (startCorner && startCorner.role === "tab" && wallH >= 12) {
        const tabDepth = startCorner.mateThick;
        const z1 = wallH * 0.28, z2 = wallH * 0.72;
        shape.lineTo(0, z2);
        shape.lineTo(-tabDepth, z2);
        shape.lineTo(-tabDepth, z1);
        shape.lineTo(0, z1);
      }
      shape.closePath();

      if (jType === "tslot" && effLen >= 14 && wallH >= 12) {
        const tCount = effLen >= 60 ? 2 : 1;
        for (let k = 0; k < tCount; k++) {
          const mid = tCount === 1 ? effLen / 2 : effLen * (0.3 + 0.4 * k);
          const bLen = Math.min(wallH - 3, 10.5);
          const hole = new THREE.Path();
          hole.moveTo(mid - 1.5, 0.2);
          hole.lineTo(mid - 1.5, 3.4);
          hole.lineTo(mid - 2.8, 3.4);
          hole.lineTo(mid - 2.8, 5.9);
          hole.lineTo(mid - 1.5, 5.9);
          hole.lineTo(mid - 1.5, bLen);
          hole.lineTo(mid + 1.5, bLen);
          hole.lineTo(mid + 1.5, 5.9);
          hole.lineTo(mid + 2.8, 5.9);
          hole.lineTo(mid + 2.8, 3.4);
          hole.lineTo(mid + 1.5, 3.4);
          hole.lineTo(mid + 1.5, 0.2);
          hole.closePath();
          shape.holes.push(hole);

          const bolt = new THREE.Mesh(
            new THREE.CylinderGeometry(1.5, 1.5, bLen + deckThick + 1.5, 10),
            hardwareMat
          );
          const wx = effC0.x + ux * mid, wy = effC0.y + uy * mid;
          bolt.position.set(wx + exv.x, deckTopZ + explodeOffset * 1.3 + (bLen - deckThick) / 2, -(wy + exv.y));
          bolt.userData.partLabel = "Baut & Mur T-Slot M3 (Vertical Wall)";
          layerTag(bolt, "hardware/tslot", "Baut T-Slot Dinding", "hardware", wId);
          layerGroups.hardware.add(bolt);
        }
      }

      if (endCorner && endCorner.role === "slot" && wallH >= 12) {
        const slotCut = new THREE.Path();
        const z1 = wallH * 0.28 - endCorner.mateClear, z2 = wallH * 0.72 + endCorner.mateClear;
        const inset = Math.min(effLen - 2, endCorner.mateThick + 1.5);
        slotCut.moveTo(effLen - inset, z1);
        slotCut.lineTo(effLen - 1.5, z1);
        slotCut.lineTo(effLen - 1.5, z2);
        slotCut.lineTo(effLen - inset, z2);
        slotCut.closePath();
        shape.holes.push(slotCut);
      }
      if (startCorner && startCorner.role === "slot" && wallH >= 12) {
        const slotCut = new THREE.Path();
        const z1 = wallH * 0.28 - startCorner.mateClear, z2 = wallH * 0.72 + startCorner.mateClear;
        const inset = Math.min(effLen - 2, startCorner.mateThick + 1.5);
        slotCut.moveTo(1.5, z1);
        slotCut.lineTo(inset, z1);
        slotCut.lineTo(inset, z2);
        slotCut.lineTo(1.5, z2);
        slotCut.closePath();
        shape.holes.push(slotCut);
      }

      // Lubang bracket dinamo (baut + as) dari index.html: posisi s dihitung dari awal segmen penuh, dikurangi trim sudut
      (Array.isArray(w.motorHoles) ? w.motorHoles : []).forEach(mh => {
        if (mh.seg !== i) return;
        const hx = mh.s - trimStart, hr = (parseFloat(mh.d) || 3) / 2, hy = parseFloat(mh.h);
        if (!(hr > 0) || !isFinite(hx) || !isFinite(hy)) return;
        if (hx - hr < 1 || hx + hr > effLen - 1 || hy - hr < 0.3 || hy + hr > wallH - 0.3) return;
        const circ = new THREE.Path();
        circ.absarc(hx, hy, hr, 0, Math.PI * 2, true);
        shape.holes.push(circ);
      });

      const geo = new THREE.ExtrudeGeometry(shape, { depth: thick, bevelEnabled: false });
      geo.translate(0, 0, -thick / 2);
      const mesh = new THREE.Mesh(geo, wallMat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(effC0.x + exv.x, deckTopZ + explodeOffset * 1.3, -(effC0.y + exv.y));
      mesh.rotation.y = Math.atan2(uy, ux);
      mesh.userData.partLabel = `${w.name || "Vertical Wall"} (${effLen.toFixed(1)}×${wallH}×${thick} mm • ${jType.toUpperCase()})`;
      const segLbl = wallSegLabel3D();
      layerTag(mesh, `${wId}/${segLbl}`, `Segmen ${segLbl} (${effLen.toFixed(0)} mm)`, wId);
      layerGroups.walls.add(mesh);
      addWireframeOverlay(mesh, 0x34d399, 0.35);
    }
  });

  cornerData.cornerBolts.forEach(cb => {
    const boltLen = 11.5;
    const cBolt = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, boltLen, 10), hardwareMat);
    cBolt.rotation.z = Math.PI / 2;
    cBolt.rotation.y = Math.atan2(cb.uy, cb.ux);
    let bx = cb.x + cb.ux * (boltLen / 2 - cb.thickB / 2);
    let by = cb.y + cb.uy * (boltLen / 2 - cb.thickB / 2);
    if (explodeOffset > 0) {                                           // ikut posisi rata-rata dua segmen yang disambung
      let ow = null, bd = 1e9;
      walls.forEach(w => { if (w.visible === false || !Array.isArray(w.points)) return; w.points.forEach(q => { const d = Math.hypot(q.x - cb.x, q.y - cb.y); if (d < bd) { bd = d; ow = w; } }); });
      if (ow) {
        const wcx = ow.points.reduce((a, q) => a + q.x, 0) / ow.points.length, wcy = ow.points.reduce((a, q) => a + q.y, 0) / ow.points.length;
        let dx = cb.x - wcx, dy = cb.y - wcy, dl = Math.hypot(dx, dy);
        if (dl >= 1.5) { const kk = 2 * (ow._tabW > 0 ? ow._tabW : 8) * Math.min(1, explodeOffset / 6); bx += dx / dl * kk; by += dy / dl * kk; }
      }
    }
    cBolt.position.set(bx, deckTopZ + explodeOffset * 1.3 + cb.wallH * 0.5, -by);
    cBolt.userData.partLabel = "Baut & Mur T-Slot Sudut 45°/90° (M3)";
    layerTag(cBolt, "hardware/corner", "Baut Sudut Dinding", "hardware");
    layerGroups.hardware.add(cBolt);
  });
}

/* ============================================================================
   3D ASSEMBLY INSPECTION
   Pemeriksaan kandidat interferensi memakai axis-aligned bounding box (AABB).
   Hasil adalah screening awal, bukan mesh-boolean/FEA dan perlu verifikasi visual.
   ============================================================================ */
function robocadAabbOverlap3D(a, b, minDepth = 0.5) {
  if (!a || !b || !a.min || !a.max || !b.min || !b.max) return null;
  const depth = {
    x: Math.min(a.max.x, b.max.x) - Math.max(a.min.x, b.min.x),
    y: Math.min(a.max.y, b.max.y) - Math.max(a.min.y, b.min.y),
    z: Math.min(a.max.z, b.max.z) - Math.max(a.min.z, b.min.z)
  };
  if (![depth.x, depth.y, depth.z].every(Number.isFinite)) return null;
  if (depth.x < minDepth || depth.y < minDepth || depth.z < minDepth) return null;
  return depth;
}

function robocadValidateAssemblyData3D(design) {
  const errors = [], warnings = [];
  if (!design || typeof design !== "object" || Array.isArray(design)) {
    return { ok: false, errors: ["Data desain tidak valid."], warnings };
  }
  const inp = design.inputs && typeof design.inputs === "object" ? design.inputs : {};
  const dims = ["chassisWidth", "chassisLength", "chassisThickness"];
  dims.forEach(k => {
    if (inp[k] !== undefined && inp[k] !== null && inp[k] !== "") {
      const n = Number(inp[k]);
      if (!Number.isFinite(n) || n <= 0 || n > 5000) errors.push(`${k}: dimensi harus angka positif ≤ 5000 mm.`);
    }
  });
  const layout = design.cadPolygons && design.cadPolygons.exactLayout;
  if (!layout) warnings.push("exactLayout tidak tersedia; viewer menggunakan geometri fallback bila tersedia.");
  if (design.cadPolygons && Array.isArray(design.cadPolygons.outer) && design.cadPolygons.outer.length < 3) {
    errors.push("Kontur utama memiliki kurang dari 3 titik.");
  }
  return { ok: errors.length === 0, errors, warnings };
}

function robocadObjectBounds3D(obj) {
  if (!obj || !obj.isObject3D) return null;
  obj.updateWorldMatrix(true, true);
  const box = new THREE.Box3().setFromObject(obj);
  if (box.isEmpty()) return null;
  const vals = [box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z];
  if (!vals.every(Number.isFinite)) return null;
  return box;
}

function inspectAssembly3D() {
  if (!loadedDesign) {
    showToast("⚠️ Belum ada desain 3D yang dimuat.");
    return;
  }
  const validation = robocadValidateAssemblyData3D(loadedDesign);
  const issues = [], notes = [...validation.warnings];
  validation.errors.forEach(x => issues.push({ type: "error", text: x }));

  const categories = [
    { key: "elec", label: "Elektronik" },
    { key: "motors", label: "Dinamo" },
    { key: "walls", label: "Dinding" }
  ];
  const objects = {};
  categories.forEach(c => {
    objects[c.key] = (layerGroups[c.key]?.children || []).map((obj, i) => {
      const box = robocadObjectBounds3D(obj);
      return box ? { obj, box, label: obj.userData?.partLabel || `${c.label} #${i + 1}` } : null;
    }).filter(Boolean);
  });

  // Pasangan ini dipilih untuk screening interferensi yang relevan.
  // Kontak motor-dinding dan komponen dengan plat sengaja tidak dinilai di sini
  // karena beberapa desain memakai sambungan/mounting yang memang saling bersentuhan.
  const pairs = [["elec", "motors"], ["elec", "walls"]];
  pairs.forEach(([ka, kb]) => {
    objects[ka].forEach(a => objects[kb].forEach(b => {
      const depth = robocadAabbOverlap3D(a.box, b.box, 0.5);
      if (depth) {
        const d = Math.min(depth.x, depth.y, depth.z);
        issues.push({ type: "candidate", text: `${a.label} ↔ ${b.label} (overlap AABB minimum ${d.toFixed(2)} mm)` });
      }
    }));
  });

  // Komponen non-roda tidak boleh menembus bidang lantai (Y=0).
  ["elec", "motors"].forEach(k => objects[k].forEach(item => {
    if (item.box.min.y < -0.5) issues.push({ type: "error", text: `${item.label} berada di bawah lantai (${item.box.min.y.toFixed(2)} mm).` });
  }));

  const counts = Object.entries(layerGroups).map(([k, g]) => `${k}: ${g.children.length}`).join(" · ");
  const status = $("assemblyInspectionStatus");
  const list = $("assemblyInspectionResults");
  const summary = $("assemblyInspectionSummary");
  const hardErrors = issues.filter(x => x.type === "error").length;
  const candidates = issues.filter(x => x.type === "candidate").length;
  if (summary) summary.textContent = hardErrors
    ? `${hardErrors} kesalahan data/posisi · ${candidates} kandidat interferensi`
    : candidates ? `Tidak ada kesalahan data dasar · ${candidates} kandidat interferensi AABB`
      : "Tidak ditemukan kandidat interferensi pada pasangan yang diperiksa.";
  if (status) status.textContent = `Desain: ${loadedDesign.name || "Tanpa nama"} · ${counts}`;
  if (list) {
    list.replaceChildren();
    if (!issues.length && !notes.length) {
      const li = document.createElement("div"); li.className = "inspect-result ok";
      li.textContent = "✓ Pemeriksaan screening selesai. Tidak ditemukan masalah pada aturan yang diperiksa.";
      list.appendChild(li);
    }
    issues.forEach(item => {
      const li = document.createElement("div");
      li.className = `inspect-result ${item.type === "error" ? "bad" : "warn"}`;
      li.textContent = `${item.type === "error" ? "✕" : "⚠"} ${item.text}`;
      list.appendChild(li);
    });
    notes.forEach(note => {
      const li = document.createElement("div"); li.className = "inspect-result note";
      li.textContent = `ℹ ${note}`; list.appendChild(li);
    });
  }
  $("assemblyInspectionModal")?.classList.add("show");
}

function closeAssemblyInspection3D() {
  $("assemblyInspectionModal")?.classList.remove("show");
}

function buildRobot3D(design) {
  const preflight = robocadValidateAssemblyData3D(design);
  if (!preflight.ok) {
    showToast(`⚠️ Desain 3D ditolak: ${preflight.errors[0]}`);
    return;
  }
  loadedDesign = design;
  layerReg.length = 0;
  Object.values(layerGroups).forEach(clearGroup);

  const inp = design.inputs || {};
  const polys = design.cadPolygons || buildFallbackPolygons(inp);
  const lay = polys.exactLayout || buildFallbackPolygons(inp).exactLayout;

  const thickness = parseFloat(inp.chassisThickness) || 3;
  const wheelDia = parseFloat(inp.wheelDia) || 48;
  const wheelWidth = parseFloat(inp.wheelWidth) || 19;
  const tireType = inp.tireType || "omni";
  const motorKey = inp.motorPreset || "jga25_370";

  const mSpec = lay.motorSpec;
  const defaultShaftOffsetZ = {
    n20: 5, ga12_enc: 5, jga25_370: 12.5, jgb37_520: 18.5,
    tt_motor_lurus: 11.2, tt_motor_siku: 11.4, tt_motor_vertikal: 11.5, custom_motor: 12
  }[motorKey] || 12.5;

  const shaftOffsetAboveDeck = mSpec?.shaftOffsetZ || (mSpec ? (mSpec.h || mSpec.w) / 2 : defaultShaftOffsetZ);
  const axleCenterZ = wheelDia / 2;
  const deckTopZ = +(axleCenterZ - shaftOffsetAboveDeck).toFixed(2);

  const plateMat = getChassisMaterial3D(currentMatKey);
  const lowerMesh = createExtrudedPlateMesh(polys.outer, polys.inner, polys.holes, thickness, plateMat);
  lowerMesh.position.y = deckTopZ;
  lowerMesh.userData.partLabel = `Plat Sasis Utama (${inp.chassisWidth || 165}×${inp.chassisLength || 175}×${thickness} mm)`;
  layerTag(lowerMesh, "chassis/deck1", "Plat Sasis Bawah (Deck 1)", "chassis");
  layerGroups.chassis.add(lowerMesh);
  addWireframeOverlay(lowerMesh, 0x38bdf8, 0.35);

  const wallsList = polys.verticalWalls || design.verticalWalls || [];
  buildVerticalWalls3D(wallsList, deckTopZ, thickness, explodeDist);

  // Deck 2 (dan modul di atasnya) naik cukup tinggi agar tidak lagi menyatu dengan ujung atas dinding vertikal
  const spHx = parseFloat(inp.spacerHeight) || 25;
  const wallTopMax = wallsList.filter(w => w.visible !== false).reduce((m, w) => Math.max(m, (parseFloat(w.height) || 25) + (w.upperJoin ? thickness : 0)), 0);
  const upperExtra = explodeDist > 0 ? Math.max(0, wallTopMax + 2 - spHx - explodeDist * 0.5) * Math.min(1, explodeDist / 2) : 0;
  if (polys.upper && inp.stackedChassis) {
    const spH = parseFloat(inp.spacerHeight) || 25;
    const upperTopZ = deckTopZ + spH + thickness + explodeDist * 1.8 + upperExtra;
    const upperMesh = createExtrudedPlateMesh(polys.upper.outer, polys.upper.cutouts, polys.upper.holes, thickness, plateMat);
    upperMesh.position.y = upperTopZ;
    upperMesh.userData.partLabel = `Plat Sasis Atas / Deck 2 (+${spH} mm)`;
    layerTag(upperMesh, "chassis/deck2", "Plat Sasis Atas (Deck 2)", "chassis");
    layerGroups.chassis.add(upperMesh);
    addWireframeOverlay(upperMesh, 0x38bdf8, 0.35);

    const spMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.85 });
    (polys.upper.holes || []).forEach(h => {
      if (!h.isSpacer) return;
      const spMesh = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, spH, 6), spMat);
      spMesh.position.set(h.x, deckTopZ + spH / 2 + explodeDist * 0.9 + upperExtra * 0.5, -h.y);
      spMesh.userData.partLabel = `Spacer Kuningan M3 (${spH} mm)`;
      layerTag(spMesh, "hardware/spacer", "Spacer Kuningan", "hardware");
      layerGroups.hardware.add(spMesh);
    });
  }

  // Pad mezanine dinamo (N20/GA12 dinaikkan di atas spacer agar plat utama turun)
  const mezzPads = Array.isArray(lay.mezzPads) ? lay.mezzPads : [];
  mezzPads.forEach((pd, pi) => {
    const padTopZ = deckTopZ + pd.elev + explodeDist * 0.7, pth = pd.thick || thickness;
    const pm = createExtrudedPlateMesh(pd.poly, pd.cutouts || [], [...pd.holes, ...pd.spacers.map(sp => ({ x: sp.x, y: sp.y, d: pd.spacerHoleD }))], pth, plateMat);
    pm.position.y = padTopZ;
    pm.userData.partLabel = `Pad Mezanine ${pd.label} (+${pd.elev.toFixed(1)} mm, tebal ${pth} mm)`;
    layerTag(pm, `chassis/pad${pi}`, `Pad Mezanine ${pd.label}`, "chassis");
    layerGroups.chassis.add(pm);
    addWireframeOverlay(pm, 0x38bdf8, 0.35);
    const pMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.85 });
    pd.spacers.forEach(sp => {
      const sm = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.6, Math.max(0.5, pd.spacerLen), 6), pMat);
      sm.position.set(sp.x, deckTopZ + pd.spacerLen / 2 + explodeDist * 0.35, -sp.y);
      sm.userData.partLabel = `Spacer Pad ${pd.label} M3 (${pd.spacerLen.toFixed(1)} mm)`;
      layerTag(sm, "hardware/spacer", "Spacer Kuningan", "hardware");
      layerGroups.hardware.add(sm);
    });
  });

  const axlesY = lay.axlesY || [0];
  const hw = (parseFloat(inp.chassisWidth) || 165) / 2;
  const mountEdgeX = hw - (lay.wellWidth || 0);
  const motorBodyLen = lay.motorSpec?.l || slotBaseDimensions.motor.x || 24;

  axlesY.forEach((ay, idx) => {
    const wx = (lay.wheelCenterXByAxle && lay.wheelCenterXByAxle[idx]) || lay.wheelCenterX || (hw + wheelWidth / 2);
    [-1, 1].forEach(sign => {
      const side = sign < 0 ? "L" : "R";
      const wMesh = createWheelMesh(wheelDia, wheelWidth, tireType);
      // Model velg kustom (GLB) hanya satu arah: sisi kiri diputar 180° (sumbu vertikal) agar simetris/mirror terhadap sasis
      if (customPartModels.wheel && side === "L" && wMesh.children.length) {
        const flipper = new THREE.Group();
        flipper.rotation.y = Math.PI;
        [...wMesh.children].forEach(ch => flipper.add(ch));
        wMesh.add(flipper);
      }
      wMesh.position.set(sign * (wx + explodeDist * 0.65), axleCenterZ, -ay);
      applyUnifiedSlotTransform(wMesh, "wheel", sign);
      wMesh.userData.simWheel = { side, r: wheelDia / 2, w: wheelWidth };
      const axName = axlesY.length === 1 ? "" : (axlesY.length === 2 ? (idx === 0 ? " Depan" : " Belakang") : ` As ${idx + 1}`);
      layerTag(wMesh, `wheels/${idx}${side}`, `Roda${axName} ${side === "L" ? "Kiri" : "Kanan"}`, "wheels");
      layerGroups.wheels.add(wMesh);

      const mBoxW = (lay.motorBoxes || []).find(b => b.id === `M_${side}_${idx}`);
      const mEdgeX = mountEdgeX - Math.max(0, parseFloat(mBoxW?.wallShift) || 0);   // gearbox bergeser ke dalam setebal dinding vertikal
      const mMesh = createMotorMesh(motorKey, side, wx, mEdgeX, (mBoxW && mBoxW.flipDir === -1) ? -1 : 1);
      const motorAnchorX = customPartModels.motor
        ? sign * Math.max(0, mEdgeX - motorBodyLen / 2)
        : sign * mEdgeX;
      mMesh.position.set(motorAnchorX, deckTopZ + explodeDist * (mezzPads.length ? 1.05 : 0.35) + (parseFloat(lay.motorSpec && lay.motorSpec.axleElev) || 0), -ay);   // dinamo braket dinding naik sebesar elevasi poros
      applyUnifiedSlotTransform(mMesh, "motor", sign);
      layerTag(mMesh, `motors/${idx}${side}`, `Dinamo${axName} ${side === "L" ? "Kiri" : "Kanan"}`, "motors");
      layerGroups.motors.add(mMesh);
    });
  });

  // Bola caster (wheel caster 2WD / ball caster LF): bola menyentuh lantai, dudukan sampai dasar plat
  (lay.casters || []).forEach(cb => {
    const r = (parseFloat(cb.ballDia) || 0) / 2;
    if (!(r > 0)) return;
    const plateBotY = deckTopZ - thickness;
    const ballMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.9 });
    const ball = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 24), ballMat);
    ball.position.set(cb.x || 0, r, -cb.y);
    ball.userData.partLabel = `Bola Caster Ø${cb.ballDia} mm${cb.auto ? " (otomatis = ground clearance)" : ""}`;
    layerTag(ball, "hardware/caster", "Bola Caster & Dudukan", "hardware");
    layerGroups.hardware.add(ball);
    const hh = plateBotY - r;
    if (hh > 0.05) {
      const hd = Math.max(r * 2 + 4, parseFloat(cb.housingDia) || 0);
      const hMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.8 });
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(hd / 2, hd / 2, hh, 28), hMat);
      housing.position.set(cb.x || 0, r + hh / 2, -cb.y);
      housing.userData.partLabel = `Dudukan Bola Caster (Ø${hd.toFixed(1)} × ${hh.toFixed(1)} mm)`;
      layerTag(housing, "hardware/caster", "Bola Caster & Dudukan", "hardware");
      layerGroups.hardware.add(housing);
    }
  });

  let eIdx = 0;
  (lay.elecBoxes || []).forEach(eb => {
    const spH = parseFloat(inp.spacerHeight) || 25;
    const baseZ = (inp.stackedChassis && eb.deckLevel === "upper")
      ? (deckTopZ + spH + thickness + explodeDist * 2.1 + upperExtra)
      : (deckTopZ + explodeDist * 0.75);
    const modMesh = createElectronicModuleMesh(eb.key, eb.w, eb.l);
    modMesh.position.set(eb.cx, baseZ, -eb.cy);
    const slotKey = eb.key === "driver2" ? "driver" : eb.key;
    applyUnifiedSlotTransform(modMesh, slotKey, 1);
    const eNames = { battery: "Baterai", mcu: "Mikrokontroler", driver: "Driver Motor", driver2: "Driver Motor 2", sensor: "Sensor", buck: "Stepdown", reg: "Stepdown 5V" };
    layerTag(modMesh, `elec/${eIdx++}`, `${eNames[eb.key] || ("Modul " + String(eb.key).toUpperCase())}${(inp.stackedChassis && eb.deckLevel === "upper") ? " • Deck 2" : ""}`, "elec");
    layerGroups.elec.add(modMesh);
  });

  const wallCount = wallsList.filter(w => w.visible !== false).length;
  $("hudDesignName").textContent = design.name || "RoboCAD_3D_Assembly";
  $("hudSpecsText").textContent = `${inp.chassisWidth || 165} × ${inp.chassisLength || 175} × ${thickness} mm • ${(inp.driveType || "4wd").toUpperCase()} • ${wallCount} Vertical Wall`;
  $("hudWallBadge").textContent = `🧱 ${wallCount} Dinding`;

  const cJointMap = {
    tslot_corner: "🔩 T-Slot Sudut 45°/90°",
    finger_joint: "🧩 Finger Joint",
    butt_joint: "📐 Butt Joint"
  };
  $("hudCornerBadge").textContent = cJointMap[inp.wallCornerJoint] || "🔩 T-Slot Sudut";
  applyLayerVisibility();
  renderLayerTree();
  updateAssetsHudBadge();
  wireReapply();
}

/* ===== WIREFRAME / OUTLINE: hanya garis tepi bentuk 3D (EdgesGeometry, sudut > 25°) ===== */
const WIRE = { mode: "off", color: "#38bdf8", edgeAngle: 25 };
try { const w = JSON.parse(localStorage.getItem("robocad3d_wire_v1") || "null"); if (w) { if (["off", "edges", "hidden"].includes(w.mode)) WIRE.mode = w.mode; if (/^#[0-9a-f]{6}$/i.test(w.color || "")) WIRE.color = w.color; } } catch (e) {}
function wireSave() { try { localStorage.setItem("robocad3d_wire_v1", JSON.stringify({ mode: WIRE.mode, color: WIRE.color })); } catch (e) {} }
function wireStrip() {
  const meshes = [], lines = [];
  robotGroup.traverse(o => { if (o.userData && o.userData._wireLine) lines.push(o); else if (o.isMesh && o.userData && o.userData._wireOrig) meshes.push(o); });
  lines.forEach(l => { if (l.parent) l.parent.remove(l); try { l.geometry.dispose(); l.material.dispose(); } catch (e) {} });
  meshes.forEach(m => { const mat = m.material; m.material = m.userData._wireOrig; delete m.userData._wireOrig; try { (Array.isArray(mat) ? mat : [mat]).forEach(x => x && x.dispose && x.dispose()); } catch (e) {} });
}
function wireApply(mode) {
  wireStrip();
  if (mode === "off") return;
  const bg = scene && scene.background && scene.background.isColor ? scene.background.clone() : new THREE.Color(0x070b14);
  const targets = [];
  robotGroup.traverse(o => { if (o.isMesh && o.geometry && o.geometry.attributes && o.geometry.attributes.position && !(o.userData && (o.userData._wireLine || o.userData.noWire))) targets.push(o); });
  targets.forEach(m => {
    let eg; try { eg = wireCleanGeometry(m.geometry, WIRE.edgeAngle); } catch (e) { return; }
    const line = new THREE.LineSegments(eg, new THREE.LineBasicMaterial({ color: WIRE.color }));
    line.userData._wireLine = true; line.raycast = function () {}; line.renderOrder = 2; line.frustumCulled = false;
    m.userData._wireOrig = m.material;
    m.material = mode === "edges" ? new THREE.MeshBasicMaterial({ visible: false })
      : new THREE.MeshBasicMaterial({ color: bg, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });   // garis di belakang tertutup permukaan
    m.add(line);
  });
}
function wireReapply() { if (WIRE.mode !== "off") wireApply(WIRE.mode); wireSyncUI(); }
function wireSyncUI() {
  [["off", "Off"], ["edges", "Edges"], ["hidden", "Hidden"]].forEach(([k, n]) => { const el = $("wireLbl" + n), it = $("wireItem" + n); if (el) el.textContent = WIRE.mode === k ? "●" : ""; if (it) it.classList.toggle("active", WIRE.mode === k); });
  const c = $("wireColor"); if (c) c.value = WIRE.color;
}
function setWireMode(mode) {
  WIRE.mode = ["edges", "hidden"].includes(mode) ? mode : "off";
  wireApply(WIRE.mode); wireSave(); wireSyncUI(); closeAllMenus();
  showToast(WIRE.mode === "off" ? "Tampilan solid" : (WIRE.mode === "edges" ? "Wireframe: outline saja" : "Outline dengan garis belakang tersembunyi"));
}
function setWireColor(hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return;
  WIRE.color = hex; wireSave();
  robotGroup.traverse(o => { if (o.userData && o.userData._wireLine && o.material) o.material.color.set(hex); });
}
function applyLayerVisibility() {
  Object.keys(layerGroups).forEach(k => {
    layerGroups[k].visible = Boolean(opts[k]);
  });
  gridHelper.visible = Boolean(opts.grid);
  applyDetailLayers();
}

let layerOpen = (() => { try { return JSON.parse(localStorage.getItem("robocad3d_layer_open_v1") || "{}") || {}; } catch (e) { return {}; } })();
function ltIsOpen(id, def) { return Object.prototype.hasOwnProperty.call(layerOpen, id) ? !!layerOpen[id] : def; }
function ltSave() { try { localStorage.setItem("robocad3d_layer_open_v1", JSON.stringify(layerOpen)); } catch (e) {} }
function ltToggleOpen(id, def) {
  layerOpen[id] = !ltIsOpen(id, def); ltSave();
  const box = $("layerTree"); if (!box) return;
  box.querySelectorAll("[data-ch]").forEach(el => { if (el.dataset.ch === id) el.style.display = layerOpen[id] ? "" : "none"; });
  box.querySelectorAll("[data-car]").forEach(el => { if (el.dataset.car === id) el.classList.toggle("open", layerOpen[id]); });
}
function ltExpandAll(open) {
  const box = $("layerTree"); if (!box) return;
  box.querySelectorAll("[data-car]").forEach(el => { layerOpen[el.dataset.car] = !!open; });
  ltSave(); renderLayerTree();
}
function renderLayerTree() {
  const box = $("layerTree");
  if (!box) return;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const kids = pid => layerReg.filter(r => r.parent === pid);
  const caret = (id, def, has) => has ? `<button type="button" class="lt-car ${ltIsOpen(id, def) ? "open" : ""}" data-car="${esc(id)}" onclick="event.preventDefault();event.stopPropagation();ltToggleOpen(this.dataset.car,${def})" aria-label="Lipat/buka">▸</button>` : `<span class="lt-car-sp"></span>`;
  const row = (r, depth, has) => `<label class="lt-row lt-d${depth}">${caret(r.id, false, has)}<input type="checkbox" data-lid="${esc(r.id)}" ${layerHidden.has(r.id) ? "" : "checked"} onchange="layerToggle(this.dataset.lid,this.checked)"><span>${esc(r.label)}</span>${has ? `<em>${kids(r.id).length}</em>` : ""}</label>`;
  let html = "";
  LAYER_CATS.forEach(([cat, label]) => {
    const ch = kids(cat);
    if (!ch.length) return;
    html += `<div class="lt-cat"><label class="lt-row lt-d0 lt-head">${caret(cat, false, true)}<input type="checkbox" data-cat="${cat}" ${opts[cat] ? "checked" : ""} onchange="layerToggleCat('${cat}',this.checked)"><span>${esc(label)}</span><em>${ch.length}</em></label>`;
    html += `<div data-ch="${esc(cat)}" style="${ltIsOpen(cat, false) ? "" : "display:none"}">`;
    ch.forEach(r => {
      const k2 = kids(r.id);
      html += row(r, 1, k2.length > 0);
      if (k2.length) { html += `<div data-ch="${esc(r.id)}" style="${ltIsOpen(r.id, false) ? "" : "display:none"}">`; k2.forEach(r2 => { html += row(r2, 2, false); }); html += "</div>"; }
    });
    html += "</div></div>";
  });
  box.innerHTML = html || '<div class="lt-empty">Belum ada komponen.</div>';
}
function layerToggle(id, on) {
  if (on) layerHidden.delete(id); else layerHidden.add(id);
  layerSave(); applyDetailLayers();
}
function layerToggleCat(cat, on) {
  opts[cat] = !!on;
  const chipId = { chassis: "chkChassis", walls: "chkWalls", wheels: "chkWheels", motors: "chkMotors", elec: "chkElec", hardware: "chkHardware" }[cat];
  const chip = chipId && $(chipId); if (chip) chip.classList.toggle("on", opts[cat]);
  applyLayerVisibility();
}
function layerAll(on) {
  if (on) layerHidden.clear(); else layerReg.forEach(r => { if (r.parent) layerHidden.add(r.id); });
  layerSave(); applyDetailLayers();
  const box = $("layerTree"); if (box) box.querySelectorAll("input[data-lid]").forEach(i => { i.checked = !layerHidden.has(i.dataset.lid); });
}
function toggleLayer3D(k, btn) {
  opts[k] = !opts[k];
  if (btn) btn.classList.toggle("on", opts[k]);
  applyLayerVisibility();
  const tc = document.querySelector(`#layerTree input[data-cat="${k}"]`); if (tc) tc.checked = !!opts[k];
}

function setExplodeDistance(val) {
  explodeDist = parseFloat(val) || 0;
  if ($("explodeValLbl")) $("explodeValLbl").textContent = `${explodeDist} mm`;
  if ($("explodeSlider")) $("explodeSlider").value = explodeDist;
  if (loadedDesign) buildRobot3D(loadedDesign);
}

function toggleQuickExplode() {
  setExplodeDistance(explodeDist > 0 ? 0 : 24);
}

function saveSolidPrefs3D() {
  try { localStorage.setItem("robocad3d_solid_v1", JSON.stringify({ mat: currentMatKey, wall: wallColorMode, ch: solidChassisHex, wh: solidWallHex })); } catch (e) {}
}
function loadSolidPrefs3D() {
  try {
    const o = JSON.parse(localStorage.getItem("robocad3d_solid_v1") || "null");
    if (!o) return;
    if (/^#[0-9a-f]{6}$/i.test(o.ch || "")) solidChassisHex = o.ch;
    if (/^#[0-9a-f]{6}$/i.test(o.wh || "")) solidWallHex = o.wh;
    if (o.mat === "solid") currentMatKey = "solid";
    if (o.wall === "solid" || o.wall === "solid_sync") wallColorMode = o.wall;
  } catch (e) {}
  const a = document.getElementById("solidChassisPick"), b = document.getElementById("solidWallPick");
  if (a) a.value = solidChassisHex; if (b) b.value = solidWallHex;
}
loadSolidPrefs3D();
let solidRebuildT = 0;
function setSolidHex(which, hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex || "")) return;
  if (which === "wall") { solidWallHex = hex; wallColorMode = "solid"; } else { solidChassisHex = hex; currentMatKey = "solid"; }
  saveSolidPrefs3D();
  clearTimeout(solidRebuildT);
  solidRebuildT = setTimeout(() => { if (loadedDesign) buildRobot3D(loadedDesign); }, 90);   // rebuild diringankan saat warna digeser
}

function setChassisMaterial(matKey) {
  currentMatKey = matKey;
  saveSolidPrefs3D();
  if (loadedDesign) buildRobot3D(loadedDesign);
  closeAllMenus();
}

function setWallColorMode3D(mode) {
  wallColorMode = mode;
  saveSolidPrefs3D();
  if (loadedDesign) buildRobot3D(loadedDesign);
  closeAllMenus();
}

function applyStudioPreset(preset) {
  if (preset === "blueprint") {
    scene.background = new THREE.Color(0x07192e);
    scene.fog = new THREE.FogExp2(0x07192e, 0.00016);
  } else if (preset === "warm") {
    scene.background = new THREE.Color(0x141210);
    scene.fog = new THREE.FogExp2(0x141210, 0.00016);
  } else {
    scene.background = new THREE.Color(0x070b14);
    scene.fog = new THREE.FogExp2(0x070b14, 0.00016);
  }
  closeAllMenus();
}

function toggleAutoSpin() {
  opts.spin = !opts.spin;
  if ($("spinStateLbl")) $("spinStateLbl").textContent = opts.spin ? "ON" : "OFF";
  closeAllMenus();
}

function setCameraPreset(mode) {
  if (mode === "top") {
    camState.theta = 0; camState.phi = 0.08; camState.radius = 320;
  } else if (mode === "bottom") {
    camState.theta = 0; camState.phi = Math.PI - 0.08; camState.radius = 320;
  } else if (mode === "front") {
    camState.theta = 0; camState.phi = Math.PI * 0.44; camState.radius = 285;
  } else if (mode === "side") {
    camState.theta = Math.PI * 0.5; camState.phi = Math.PI * 0.44; camState.radius = 285;
  } else {
    camState.theta = Math.PI * 0.24; camState.phi = Math.PI * 0.34; camState.radius = 290;
  }
  updateCameraTransform();
  closeCamPopup();
}

function zoomCamera(factor) {
  camState.radius *= factor;
  updateCameraTransform();
}

function toggleCamPopup(ev) {
  if (ev) ev.stopPropagation();
  const pop = $("camPopupMenu"), trig = $("camCapsuleTrigger");
  if (!pop) return;
  const willOpen = !pop.classList.contains("open");
  closeAllMenus();
  if (willOpen) {
    pop.classList.add("open");
    if (trig) trig.classList.add("active");
  }
}

function closeCamPopup() {
  const pop = $("camPopupMenu"), trig = $("camCapsuleTrigger");
  if (pop) pop.classList.remove("open");
  if (trig) trig.classList.remove("active");
}

function toggleDropMenu(menuId, btn, ev) {
  if (ev) ev.stopPropagation();
  const menu = $(menuId);
  const wasOpen = menu.classList.contains("open");
  closeAllMenus();
  if (!wasOpen) {
    const r = btn.getBoundingClientRect();
    menu.style.top = `${r.bottom + 6}px`;
    { const hud = document.querySelector(".bottom-hud"), lim = (hud ? hud.getBoundingClientRect().top : window.innerHeight) - 8; menu.style.maxHeight = `${Math.max(120, lim - (r.bottom + 6))}px`; }   // jangan menjulur ke bawah footer
    if (menu.classList.contains("align-right")) {
      menu.style.right = `${Math.max(10, window.innerWidth - r.right)}px`;
      menu.style.left = "auto";
    } else {
      menu.style.left = `${Math.max(10, r.left)}px`;
      menu.style.right = "auto";
    }
    menu.classList.add("open");
  }
}

function closeAllMenus() {
  document.querySelectorAll(".dropdown-panel").forEach(m => m.classList.remove("open"));
  closeCamPopup();
}
window.addEventListener("click", closeAllMenus);

const pointers3D = new Map();
let lastPinch3D = 0, downPos3D = { x: 0, y: 0 }, moved3D = false;

canvas.addEventListener("pointerdown", e => {
  closeAllMenus();
  pointers3D.set(e.pointerId, { x: e.clientX, y: e.clientY });
  downPos3D = { x: e.clientX, y: e.clientY };
  moved3D = false;
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
});

canvas.addEventListener("pointermove", e => {
  if (!pointers3D.has(e.pointerId)) return;
  const prev = pointers3D.get(e.pointerId);
  pointers3D.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (Math.hypot(e.clientX - downPos3D.x, e.clientY - downPos3D.y) > 5) moved3D = true;

  if (pointers3D.size >= 2) {
    const pts = [...pointers3D.values()];
    const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
    if (lastPinch3D > 5 && dist > 5) {
      camState.radius *= lastPinch3D / dist;
      updateCameraTransform();
    }
    lastPinch3D = dist;
    return;
  }

  camState.theta -= (e.clientX - prev.x) * 0.008;
  camState.phi -= (e.clientY - prev.y) * 0.008;
  updateCameraTransform();
});

canvas.addEventListener("pointercancel", e => { pointers3D.delete(e.pointerId); if (pointers3D.size < 2) lastPinch3D = 0; });
canvas.addEventListener("lostpointercapture", e => { pointers3D.delete(e.pointerId); if (pointers3D.size < 2) lastPinch3D = 0; });
canvas.addEventListener("pointerup", e => {
  pointers3D.delete(e.pointerId);
  if (pointers3D.size < 2) lastPinch3D = 0;
  if (!moved3D && pointers3D.size === 0 && !SIM.on) inspectTappedPart(e.clientX, e.clientY);
});

canvas.addEventListener("wheel", e => {
  e.preventDefault();
  zoomCamera(e.deltaY > 0 ? 1.09 : 0.91);
}, { passive: false });

/* ============================================================================
   SISTEM AUTO-SYNC DATABASE GLB DARI FOLDER GITHUB ASSETS/ & EXPLORE ASSETS
   ============================================================================ */
let githubAssetsCatalog = [];
let explorerTargetSlot = "motor";
let returnToCalibOnExplorerClose = false;

const ASSET_SLOT_LABELS = {
  motor: "⚙️ Dinamo / Gearbox",
  wheel: "🛞 Ban & Roda",
  battery: "🔋 Paket Baterai",
  mcu: "🧠 Mikrokontroler (MCU)",
  driver: "🔌 Driver Motor",
  reg: "⚡ Step-Up / Step-Down Reg"
};

function getGitHubRepoSettings() {
  let owner = "dreborn2k", repo = "RoboCad", branch = "main", token = "";
  try {
    const cfg = JSON.parse(localStorage.getItem(STORAGE_CLOUD_CFG_KEY) || "{}");
    if (cfg.owner) owner = cfg.owner;
    if (cfg.repo) repo = cfg.repo;
    if (cfg.branch) branch = cfg.branch;
    if (cfg.token) token = cfg.token;
  } catch (e) {}

  if (window.location.hostname.endsWith(".github.io")) {
    const hostOwner = window.location.hostname.split(".")[0];
    const seg = window.location.pathname.split("/").filter(Boolean);
    if (hostOwner) {
      owner = hostOwner;
      if (seg.length) repo = seg[0];
    }
  }

  const modalRepo = ($("calibGhRepo")?.value || $("explorerGhRepo")?.value || "").trim();
  if (modalRepo && modalRepo.includes("/")) {
    const parts = modalRepo.split("/");
    if (parts[0] && parts[1]) {
      owner = parts[0].trim();
      repo = parts[1].trim();
    }
  }

  const modalBranch = ($("calibGhBranch")?.value || $("explorerGhBranch")?.value || "").trim();
  if (modalBranch) branch = modalBranch;

  const modalToken = ($("calibGhToken")?.value || $("explorerGhToken")?.value || "").trim();
  if (modalToken) token = modalToken;

  if ($("calibGhRepo") && !$("calibGhRepo").value) $("calibGhRepo").value = `${owner}/${repo}`;
  if ($("explorerGhRepo") && !$("explorerGhRepo").value) $("explorerGhRepo").value = `${owner}/${repo}`;
  if ($("calibGhBranch") && !$("calibGhBranch").value) $("calibGhBranch").value = branch;
  if ($("explorerGhBranch") && !$("explorerGhBranch").value) $("explorerGhBranch").value = branch;

  return { owner, repo, branch, token };
}

function getSlotCandidateSlugs(slotKey) {
  const inp = (loadedDesign && loadedDesign.inputs) || {};
  const list = [];
  if (slotKey === "motor") {
    const m = inp.motorPreset || "jga25_370";
    list.push(m, `motor_${m}`);
    if (m.startsWith("tt_motor")) list.push("tt_motor", "tt_yellow");
  } else if (slotKey === "wheel") {
    const tp = inp.tirePreset || "omni_48";
    const dia = inp.wheelDia || 48;
    const tt = inp.tireType || "omni";
    list.push(tp, `wheel_${dia}mm`, `${tt}_${dia}`, `tire_${dia}mm`);
  } else if (slotKey === "battery") {
    const bt = inp.batteryType || "liion_18650";
    const cnt = inp.batteryCount || 2;
    list.push(`${bt}_${cnt}s`, bt, `battery_${bt}`);
  } else if (slotKey === "mcu") {
    const mcu = inp.mcuPreset || "esp32_devkit";
    list.push(mcu, `mcu_${mcu}`);
  } else if (slotKey === "driver") {
    const drv = inp.driverPreset || "tb6612";
    list.push(drv, `driver_${drv}`);
  } else if (slotKey === "reg") {
    const reg = inp.regPreset || "mt3608";
    list.push(reg, `reg_${reg}`);
  }
  return list.map(s => String(s).toLowerCase().replace(/[^a-z0-9_-]/g, "_"));
}

function getTargetRepoAssetFilename(slotKey) {
  const slugs = getSlotCandidateSlugs(slotKey);
  return `${slugs[0] || slotKey}.glb`;
}

function parseGLTFArrayBuffer(arrayBuffer, displayName, slotKey, callback) {
  const loader = new THREE.GLTFLoader();
  loader.parse(arrayBuffer, "", gltf => {
    const box = new THREE.Box3().setFromObject(gltf.scene);
    const size = new THREE.Vector3(), center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    let baked = false;
    gltf.scene.traverse(o => { if (o.userData && o.userData.robocadBaked) baked = true; });
    customPartModels[slotKey] = {
      name: displayName,
      template: gltf.scene,
      rawSize: size,
      rawCenter: center,
      rawMinY: box.min.y,
      baked
    };
    if (baked && slotTransforms[slotKey]) {
      // GLB hasil kalibrasi sudah memuat rotasi/skala/offset: jangan diterapkan lagi (mencegah transformasi ganda).
      // Profil hanya di-reset saat aset baked ini baru (tanda tangan nama+ukuran berbeda); edit lanjutan tetap tersimpan.
      const sig = `${displayName}:${arrayBuffer.byteLength}`;
      if (slotTransforms[slotKey].bakedSig !== sig) {
        slotTransforms[slotKey] = { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0, bakedSig: sig };
        persistCalibProfiles();
        if (typeof syncFloatingTfUI === "function") syncFloatingTfUI();
      }
    }
    if (loadedDesign) buildRobot3D(loadedDesign);
    if ($("custom3DModal")?.classList.contains("show") && activeEditSlot === slotKey) {
      syncModalTfUI();
      renderCalibPreview();
    }
    if (callback) callback(true);
  }, err => {
    console.warn("Gagal parse GLB:", displayName, err);
    if (callback) callback(false);
  });
}

async function loadAssetFromUrlIntoSlot(assetItem, slotKey, silent = false) {
  try {
    const res = await fetch(assetItem.downloadUrl, { cache: "no-cache" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = await res.arrayBuffer();
    return await new Promise(resolve => {
      parseGLTFArrayBuffer(buf, assetItem.name, slotKey, ok => {
        if (ok && !silent) {
          showToast(`✅ ${assetItem.name} dipasang ke ${ASSET_SLOT_LABELS[slotKey] || slotKey}`);
        }
        resolve(ok);
      });
    });
  } catch (err) {
    if (!silent) showToast(`⚠️ Gagal memuat ${assetItem.name}`);
    return false;
  }
}

async function fetchGitHubAssetsList(showNotification = false) {
  const { owner, repo, branch, token } = getGitHubRepoSettings();
  const statusEl = $("assetExplorerStatus");
  if (statusEl) statusEl.textContent = `⏳ Memindai folder assets/ di ${owner}/${repo} (${branch})...`;

  const headers = { "Accept": "application/vnd.github+json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const foundMap = new Map();
  let lastHttpErr = "";

  for (const folderName of ["assets", "Assets"]) {
    try {
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${folderName}?ref=${encodeURIComponent(branch)}`;
      const res = await fetch(apiUrl, { headers });
      if (!res.ok) {
        lastHttpErr = `HTTP ${res.status}`;
        continue;
      }
      const items = await res.json();
      if (Array.isArray(items)) {
        items.filter(it => it.type === "file" && /\.(glb|gltf)$/i.test(it.name)).forEach(it => {
          const cleanName = it.name.toLowerCase();
          if (!foundMap.has(cleanName)) {
            foundMap.set(cleanName, {
              name: it.name,
              path: it.path,
              sizeKB: Math.max(1, Math.round((it.size || 0) / 1024)),
              downloadUrl: it.download_url || `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${it.path}`
            });
          }
        });
      }
    } catch (e) {
      lastHttpErr = e.message || "Network Error";
    }
  }

  if (foundMap.size === 0) {
    try {
      const treeUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/trees/${encodeURIComponent(branch)}?recursive=1`;
      const tRes = await fetch(treeUrl, { headers });
      if (tRes.ok) {
        const tData = await tRes.json();
        (tData.tree || []).filter(n => n.type === "blob" && /^assets\/.+\.(glb|gltf)$/i.test(n.path)).forEach(n => {
          const fileName = n.path.split("/").pop();
          const cleanName = fileName.toLowerCase();
          if (!foundMap.has(cleanName)) {
            foundMap.set(cleanName, {
              name: fileName,
              path: n.path,
              sizeKB: Math.max(1, Math.round((n.size || 0) / 1024)),
              downloadUrl: `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${n.path}`
            });
          }
        });
      } else if (!lastHttpErr) {
        lastHttpErr = `HTTP ${tRes.status}`;
      }
    } catch (e) {}
  }

  githubAssetsCatalog = [...foundMap.values()];

  if ($("assetExplorerModal")?.classList.contains("show")) renderExplorerAssetsList();
  updateAssetsHudBadge();

  if (githubAssetsCatalog.length > 0) {
    if (statusEl) statusEl.textContent = `✓ Ditemukan ${githubAssetsCatalog.length} file .GLB di ${owner}/${repo}/assets/`;
    if (showNotification) showToast(`🗂️ ${githubAssetsCatalog.length} aset GLB dimuat dari GitHub!`);
  } else {
    const rateHint = lastHttpErr.includes("403")
      ? " (Rate Limit API — masukkan GitHub Token di atas)"
      : (lastHttpErr.includes("404") ? " (Repo/folder assets/ tidak ditemukan atau Private)" : "");
    if (statusEl) {
      statusEl.textContent = `⚠️ 0 file ditemukan di ${owner}/${repo}/assets/ ${lastHttpErr ? `[${lastHttpErr}]` : ""}${rateHint}`;
    }
  }
  return githubAssetsCatalog;
}

async function autoSyncAllAssetsFromDatabase(notify = false) {
  const catalog = githubAssetsCatalog.length ? githubAssetsCatalog : await fetchGitHubAssetsList(false);
  if (!catalog.length) {
    if (notify) showToast("⚠️ Tidak ada file .GLB ditemukan di folder assets/.");
    return 0;
  }
  let syncedCount = 0;
  for (const slotKey of Object.keys(slotTransforms)) {
    const candidates = getSlotCandidateSlugs(slotKey);
    const match = catalog.find(item => {
      const base = item.name.replace(/\.(glb|gltf)$/i, "").toLowerCase();
      return candidates.some(c => base === c || base.includes(c) || c.includes(base));
    });
    if (match) {
      const currentName = customPartModels[slotKey]?.name;
      if (currentName !== match.name) {
        const ok = await loadAssetFromUrlIntoSlot(match, slotKey, true);
        if (ok) syncedCount++;
      } else {
        syncedCount++;
      }
    }
  }
  updateAssetsHudBadge();
  if (notify) {
    showToast(
      syncedCount > 0
        ? `⚡ ${syncedCount} komponen otomatis tersinkron dengan database GLB!`
        : "ℹ️ Belum ada nama file .GLB di assets/ yang cocok dengan komponen aktif."
    );
  }
  return syncedCount;
}

function updateAssetsHudBadge() {
  const badge = $("hudAssetsBadge");
  if (!badge) return;
  const loadedCnt = Object.keys(customPartModels).length;
  const dbCnt = githubAssetsCatalog.length;
  badge.textContent = dbCnt > 0 ? `📦 Assets GLB (${loadedCnt}/${dbCnt})` : `📦 Database Assets`;
}

function openAssetExplorerModal(targetSlot = null) {
  const calibModalEl = $("custom3DModal");
  if (calibModalEl && calibModalEl.classList.contains("show")) {
    returnToCalibOnExplorerClose = true;
    calibModalEl.classList.remove("show");
  } else {
    returnToCalibOnExplorerClose = false;
  }

  if (targetSlot && slotTransforms[targetSlot]) explorerTargetSlot = targetSlot;
  else explorerTargetSlot = activeEditSlot || "motor";

  const { owner, repo, branch, token } = getGitHubRepoSettings();
  if ($("explorerGhRepo")) $("explorerGhRepo").value = `${owner}/${repo}`;
  if ($("explorerGhBranch")) $("explorerGhBranch").value = branch;
  if ($("explorerGhToken") && token) $("explorerGhToken").value = token;

  const sel = $("explorerSlotSelect");
  if (sel) {
    sel.innerHTML = Object.keys(ASSET_SLOT_LABELS)
      .map(k => `<option value="${k}" ${k === explorerTargetSlot ? "selected" : ""}>${ASSET_SLOT_LABELS[k]}</option>`)
      .join("");
  }
  $("assetExplorerModal").classList.add("show");
  if (githubAssetsCatalog.length > 0) renderExplorerAssetsList();
  fetchGitHubAssetsList(false);
}

function closeAssetExplorerModal() {
  $("assetExplorerModal").classList.remove("show");
  if (returnToCalibOnExplorerClose) {
    returnToCalibOnExplorerClose = false;
    activeEditSlot = explorerTargetSlot || activeEditSlot;
    buildCalibSlotDropdown();
    syncModalTfUI();
    $("custom3DModal").classList.add("show");
    setTimeout(resizeCalibCanvas, 40);
  }
}

function selectExplorerSlot(slotKey) {
  explorerTargetSlot = slotKey;
  renderExplorerAssetsList();
}

function filterExplorerAssets() {
  renderExplorerAssetsList();
}

function renderExplorerAssetsList() {
  const listEl = $("assetExplorerList");
  if (!listEl) return;
  const q = ($("explorerSearchInput")?.value || "").trim().toLowerCase();
  const filtered = githubAssetsCatalog.filter(it => !q || it.name.toLowerCase().includes(q));
  if (!filtered.length) {
    listEl.innerHTML = `<div class="spec-box" style="text-align:center;">Tidak ada file .GLB yang cocok. Pastikan file sudah di-push ke folder <code>assets/</code> di GitHub.</div>`;
    return;
  }
  const activeFile = customPartModels[explorerTargetSlot]?.name;
  listEl.innerHTML = filtered
    .map((it, idx) => {
      const isApplied = activeFile === it.name;
      return `<div class="saved-item">
        <div style="display:flex;flex-direction:column;min-width:0;flex:1;">
          <span style="font-size:11.5px;font-weight:700;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">📦 ${it.name}</span>
          <span style="font-size:9.5px;font-family:var(--font-mono);color:var(--text-muted);">${it.path} • ${it.sizeKB} KB</span>
        </div>
        <button type="button" class="hdr-btn ${isApplied ? "success" : "primary"}" style="height:26px;font-size:10px;" onclick="applyCatalogAssetByIndex(${idx})">${isApplied ? "✓ Terpasang" : "Pasang"}</button>
      </div>`;
    })
    .join("");
}

async function applyCatalogAssetByIndex(filteredIdx) {
  const q = ($("explorerSearchInput")?.value || "").trim().toLowerCase();
  const filtered = githubAssetsCatalog.filter(it => !q || it.name.toLowerCase().includes(q));
  const item = filtered[filteredIdx];
  if (!item) return;
  $("assetExplorerStatus").textContent = `⏳ Mengunduh & memasang ${item.name}...`;
  const ok = await loadAssetFromUrlIntoSlot(item, explorerTargetSlot, false);
  if (ok) {
    $("assetExplorerStatus").textContent = `✅ ${item.name} aktif pada ${ASSET_SLOT_LABELS[explorerTargetSlot]}.`;
    renderExplorerAssetsList();
    if (returnToCalibOnExplorerClose) closeAssetExplorerModal();
  }
}

/* ============================================================================
   MODAL CEK 3D KOMPONEN, PREVIEW 3D INTERAKTIF & PUSH GLB KE GITHUB
   ============================================================================ */
let calibRenderer = null,
    calibScene = null,
    calibCamera = null,
    calibPivot = null,
    calibAnimId = null;

const calibCam = { theta: 0.65, phi: 1.05, radius: 95, dragging: false, lx: 0, ly: 0 };

function createCADAxesHelper(len = 36) {
  const grp = new THREE.Group();
  const matX = new THREE.LineBasicMaterial({ color: 0xef4444 });
  const geoX = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(len, 0, 0)]);
  grp.add(new THREE.Line(geoX, matX));

  const matY = new THREE.LineBasicMaterial({ color: 0x22c55e });
  const geoY = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -len)]);
  grp.add(new THREE.Line(geoY, matY));

  const matZ = new THREE.LineBasicMaterial({ color: 0x3b82f6 });
  const geoZ = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, len, 0)]);
  grp.add(new THREE.Line(geoZ, matZ));
  return grp;
}

function initCalibPreviewEngine() {
  const c = $("calibCanvas");
  if (!c || calibRenderer) return;
  calibRenderer = new THREE.WebGLRenderer({ canvas: c, antialias: true });
  calibRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  calibScene = new THREE.Scene();
  calibScene.background = new THREE.Color(0x080c14);
  calibCamera = new THREE.PerspectiveCamera(40, 1, 0.5, 1000);

  calibScene.add(new THREE.HemisphereLight(0xffffff, 0x1e293b, 0.85));
  const dl = new THREE.DirectionalLight(0xffffff, 0.9);
  dl.position.set(60, 100, 80);
  calibScene.add(dl);

  calibScene.add(new THREE.GridHelper(120, 12, 0x334155, 0x1e293b));
  calibScene.add(createCADAxesHelper(36));

  calibPivot = new THREE.Group();
  calibScene.add(calibPivot);

  c.addEventListener("pointerdown", e => {
    calibCam.dragging = true;
    calibCam.lx = e.clientX;
    calibCam.ly = e.clientY;
    try { c.setPointerCapture(e.pointerId); } catch (err) {}
  });

  c.addEventListener("pointermove", e => {
    if (!calibCam.dragging) return;
    calibCam.theta -= (e.clientX - calibCam.lx) * 0.012;
    calibCam.phi = Math.max(0.15, Math.min(Math.PI - 0.15, calibCam.phi - (e.clientY - calibCam.ly) * 0.012));
    calibCam.lx = e.clientX;
    calibCam.ly = e.clientY;
    renderCalibPreview();
  });

  c.addEventListener("pointerup", () => {
    calibCam.dragging = false;
  });

  c.addEventListener("wheel", e => {
    e.preventDefault();
    calibCam.radius = Math.max(25, Math.min(280, calibCam.radius * (e.deltaY > 0 ? 1.1 : 0.9)));
    renderCalibPreview();
  }, { passive: false });
}

function getSlotReferenceDimensions(slotKey) {
  const inp = (loadedDesign && loadedDesign.inputs) || {};
  const lay = loadedDesign?.cadPolygons?.exactLayout || {};

  if (slotKey === "wheel") {
    const w = parseFloat(inp.wheelWidth) || 19;
    const d = parseFloat(inp.wheelDia) || 48;
    return { x: w, y: d, z: d, alignBottom: false, note: `Ban Lebar(X) ${w} × Dia(Y/Z) Ø${d} mm` };
  }
  if (slotKey === "motor") {
    const ms = lay.motorSpec;
    if (ms) {
      return {
        x: ms.l, y: ms.w, z: ms.h || ms.w, alignBottom: true,
        note: `Body Motor (X×Y×Z): ${ms.l} × ${ms.w} × ${ms.h || ms.w} mm`
      };
    }
    const mKey = inp.motorPreset || "jga25_370";
    const fb = {
      n20: { x: 24, y: 12, z: 10 },
      ga12_enc: { x: 32, y: 12, z: 10 },
      jga25_370: { x: 52, y: 25, z: 25 },
      jgb37_520: { x: 65, y: 37, z: 37 },
      tt_motor_lurus: { x: 18.5, y: 65.3, z: 22.4 },
      tt_motor_siku: { x: 45.1, y: 42, z: 22.8 },
      tt_motor_vertikal: { x: 18.5, y: 22.4, z: 65.3 },
      custom_motor: {
        x: parseFloat(inp.custMotorL) || 48,
        y: parseFloat(inp.custMotorW) || 24,
        z: parseFloat(inp.custMotorW) || 24
      }
    }[mKey] || { x: 52, y: 25, z: 25 };
    return { ...fb, alignBottom: true, note: `Body Motor (X×Y×Z): ${fb.x} × ${fb.y} × ${fb.z} mm` };
  }
  if (slotKey === "battery") {
    const bs = lay.batterySpec;
    if (bs) {
      return {
        x: bs.w, y: bs.l, z: bs.h || 18.4, alignBottom: true,
        note: `Paket Baterai (X×Y×Z): ${bs.w.toFixed(1)} × ${bs.l.toFixed(1)} × ${(bs.h || 18.4).toFixed(1)} mm`
      };
    }
    const eb = (lay.elecBoxes || []).find(b => b.key === "battery");
    const bx = eb ? eb.w : 41.8, by = eb ? eb.l : 70;
    return { x: bx, y: by, z: 18.4, alignBottom: true, note: `Paket Baterai (X×Y×Z): ${bx.toFixed(1)} × ${by.toFixed(1)} × 18.4 mm` };
  }

  const eb = (lay.elecBoxes || []).find(b => b.key === slotKey);
  const mcuMap = {
    esp01: [14.3, 24.7], esp32_c3: [18, 22.5], wemos_d1_mini: [25.6, 34.2],
    arduino_nano: [18, 45], esp32_devkit: [28, 51.5], esp32_s3: [25.4, 62.7],
    stm32_bp: [22.8, 53], rpi_pico: [21, 51], arduino_uno: [53.4, 68.6]
  };
  const drvMap = {
    drv8833: [16, 18.5], tb6612: [20.5, 20.5], mx1508: [21, 24.7], l298n: [43, 43], bts7960: [50, 50]
  };
  const regMap = {
    mt3608: [17, 36], xl6009: [21, 43], lm2596: [21, 43], mini360: [11, 17], pololu_5v: [11.4, 17.8]
  };

  let dx = 28, dy = 51.5;
  if (eb) { dx = eb.w; dy = eb.l; }
  else if (slotKey === "mcu") [dx, dy] = mcuMap[inp.mcuPreset] || [28, 51.5];
  else if (slotKey === "driver") [dx, dy] = drvMap[inp.driverPreset] || [20.5, 20.5];
  else if (slotKey === "reg") [dx, dy] = regMap[inp.regPreset] || [17, 36];

  return { x: dx, y: dy, z: 8, alignBottom: true, note: `Footprint (X×Y×Z): ${dx.toFixed(1)} × ${dy.toFixed(1)} × 8.0 mm` };
}

function createDimensionBoxHelper(dims) {
  const grp = new THREE.Group();
  const boxGeo = new THREE.BoxGeometry(dims.x, dims.z, dims.y);
  const edges = new THREE.EdgesGeometry(boxGeo);
  const lineMat = new THREE.LineDashedMaterial({
    color: 0x38bdf8, dashSize: 2.2, gapSize: 1.4, transparent: true, opacity: 0.92
  });
  const wireBox = new THREE.LineSegments(edges, lineMat);
  wireBox.computeLineDistances();

  const fillBox = new THREE.Mesh(
    boxGeo,
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide
    })
  );

  const yThreePos = dims.alignBottom ? (dims.z / 2) : 0;
  wireBox.position.y = yThreePos;
  fillBox.position.y = yThreePos;
  grp.add(wireBox, fillBox);

  return grp;
}

function buildCalibTargetObject() {
  const inp = (loadedDesign && loadedDesign.inputs) || {};
  const refDims = getSlotReferenceDimensions(activeEditSlot);
  slotBaseDimensions[activeEditSlot] = { x: refDims.x, y: refDims.y, z: refDims.z };
  let obj = null;

  if (activeEditSlot === "wheel") {
    obj = createWheelMesh(parseFloat(inp.wheelDia) || 48, parseFloat(inp.wheelWidth) || 19, inp.tireType || "omni");
  } else if (activeEditSlot === "motor") {
    obj = createMotorMesh(inp.motorPreset || "jga25_370", "R", 60, 40, 1);
    if (!customPartModels.motor) { obj.position.x = refDims.x / 2; if (obj.userData && obj.userData.ttBoxCenterZ) obj.position.z -= obj.userData.ttBoxCenterZ; }
  } else {
    obj = createElectronicModuleMesh(activeEditSlot, refDims.x, refDims.y);
  }
  applyUnifiedSlotTransform(obj, activeEditSlot, 1);
  obj.userData.robocadBaked = true;   // penanda: transformasi kalibrasi sudah tertanam di file GLB ini
  return obj;
}

function renderCalibPreview() {
  if (!calibRenderer || !calibPivot || !calibCamera) return;
  while (calibPivot.children.length > 0) calibPivot.remove(calibPivot.children[0]);
  const targetObj = buildCalibTargetObject();
  calibPivot.add(targetObj);

  const refDims = getSlotReferenceDimensions(activeEditSlot);
  if ($("chkCalibDimBox")?.checked) {
    calibPivot.add(createDimensionBoxHelper(refDims));
  }

  const targetThreeY = refDims.alignBottom ? (refDims.z * 0.45) : 0;
  calibCamera.position.set(
    calibCam.radius * Math.sin(calibCam.phi) * Math.sin(calibCam.theta),
    targetThreeY + calibCam.radius * Math.cos(calibCam.phi),
    calibCam.radius * Math.sin(calibCam.phi) * Math.cos(calibCam.theta)
  );
  calibCamera.lookAt(0, targetThreeY, 0);
  calibRenderer.render(calibScene, calibCamera);
}

function resizeCalibCanvas() {
  const c = $("calibCanvas");
  if (!c || !calibRenderer || !calibCamera) return;
  const rect = c.getBoundingClientRect();
  const w = Math.max(220, rect.width || 340);
  const h = Math.max(200, rect.height || 260);
  calibRenderer.setSize(w, h, false);
  calibCamera.aspect = w / h;
  calibCamera.updateProjectionMatrix();
  renderCalibPreview();
}

function buildCalibSlotDropdown() {
  const sel = $("calibSlotSelect");
  if (!sel) return;
  const inp = (loadedDesign && loadedDesign.inputs) || {};
  const labels = {
    motor: `⚙️ Dinamo (${(inp.motorPreset || "jga25_370").toUpperCase()})`,
    wheel: `🛞 Ban & Roda (Ø${inp.wheelDia || 48}×${inp.wheelWidth || 19} mm)`,
    battery: `🔋 Baterai (${(inp.batteryType || "liion_18650").toUpperCase()})`,
    mcu: `🧠 MCU (${(inp.mcuPreset || "esp32_devkit").toUpperCase()})`,
    driver: `🔌 Driver (${(inp.driverPreset || "tb6612").toUpperCase()})`,
    reg: `⚡ Regulator (${(inp.regPreset || "mt3608").toUpperCase()})`
  };
  sel.innerHTML = Object.keys(labels)
    .map(k => `<option value="${k}" ${k === activeEditSlot ? "selected" : ""}>${labels[k]}</option>`)
    .join("");
}

function openCalibModal(slotKey = null) {
  if (slotKey && slotTransforms[slotKey]) activeEditSlot = slotKey;
  initCalibPreviewEngine();
  buildCalibSlotDropdown();

  const { owner, repo, branch, token } = getGitHubRepoSettings();
  if ($("calibGhRepo")) $("calibGhRepo").value = `${owner}/${repo}`;
  if ($("calibGhBranch")) $("calibGhBranch").value = branch;
  if ($("calibGhToken") && token) $("calibGhToken").value = token;

  syncModalTfUI();
  $("custom3DModal").classList.add("show");
  setTimeout(resizeCalibCanvas, 40);
}

function closeCalibModal() {
  $("custom3DModal").classList.remove("show");
  if (calibAnimId) {
    cancelAnimationFrame(calibAnimId);
    calibAnimId = null;
  }
}

function openFloatingTfHud(slotKey = null) {
  if (slotKey && slotTransforms[slotKey]) activeEditSlot = slotKey;
  syncFloatingTfUI();
  $("floatingTfHud").classList.add("show");
  hideCompPopup();
}

function closeFloatingTfHud() {
  $("floatingTfHud").classList.remove("show");
}

function formatDroDisplay(prop, val) {
  const num = Number(val) || 0;
  if (prop === "rx" || prop === "ry" || prop === "rz") return `${num}°`;
  if (prop === "sx" || prop === "sy" || prop === "sz") return num.toFixed(2);
  return num.toFixed(1);
}

function syncFloatingTfUI() {
  const tf = slotTransforms[activeEditSlot] || { scale: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 };
  const cnt = getSlotInstanceCount(activeEditSlot);
  if ($("hudTfTitle")) $("hudTfTitle").textContent = ASSET_SLOT_LABELS[activeEditSlot] || activeEditSlot;
  if ($("hudTfCountBadge")) $("hudTfCountBadge").textContent = cnt > 1 ? `${cnt}× Kembaran` : "1× Unit";
  if ($("hudTfScaleSlider")) $("hudTfScaleSlider").value = tf.scale;
  if ($("hudTfScaleVal")) $("hudTfScaleVal").textContent = `${Math.round(tf.scale * 100)}%`;

  [["hudTfPosX", "px"], ["hudTfPosY", "py"], ["hudTfPosZ", "pz"]].forEach(([id, prop]) => {
    const el = $(id);
    if (el && el.readOnly) el.value = formatDroDisplay(prop, tf[prop]);
  });
}

function syncModalTfUI() {
  const tf = slotTransforms[activeEditSlot] || { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 };
  const refDims = getSlotReferenceDimensions(activeEditSlot);
  slotBaseDimensions[activeEditSlot] = { x: refDims.x, y: refDims.y, z: refDims.z };
  const cnt = getSlotInstanceCount(activeEditSlot);
  const activeFile = customPartModels[activeEditSlot];

  if ($("modalTfCountBadge")) $("modalTfCountBadge").textContent = cnt > 1 ? `${cnt}× Unit Ukuran Sama` : "1× Unit";
  if ($("calibFileNameLabel")) $("calibFileNameLabel").textContent = activeFile ? activeFile.name : "Pilih File 3D...";
  if ($("calibRefPill")) {
    $("calibRefPill").textContent = `REF (X×Y×Z): ${refDims.x.toFixed(1)} × ${refDims.y.toFixed(1)} × ${refDims.z.toFixed(1)} mm`;
  }
  if ($("calibDimNote")) {
    $("calibDimNote").innerHTML = `Kotak Biru: <b>${refDims.note}</b> • Tahan −/+ untuk geser kontinu.`;
  }

  const repoFile = `assets/${getTargetRepoAssetFilename(activeEditSlot)}`;
  if ($("calibTargetRepoFile")) $("calibTargetRepoFile").textContent = repoFile;

  const fieldMap = [
    ["modalTfRotX", "rx"], ["modalTfRotY", "ry"], ["modalTfRotZ", "rz"],
    ["modalTfScaleX", "sx"], ["modalTfScaleY", "sy"], ["modalTfScaleZ", "sz"],
    ["modalTfPosX", "px"], ["modalTfPosY", "py"], ["modalTfPosZ", "pz"]
  ];
  fieldMap.forEach(([id, prop]) => {
    const el = $(id);
    if (el && el.readOnly) {
      el.value = formatDroDisplay(prop, tf[prop] ?? (prop.startsWith("s") ? 1 : 0));
    }
  });
}

function selectEditSlot(slotKey) {
  activeEditSlot = slotKey;
  const refDims = getSlotReferenceDimensions(slotKey);
  const maxDim = Math.max(refDims.x, refDims.y, refDims.z, 20);
  calibCam.radius = Math.max(42, Math.min(180, maxDim * 2.15));
  syncFloatingTfUI();
  syncModalTfUI();
  renderCalibPreview();
}

function setSlotTransformProp(slotKey, prop, val) {
  if (!slotTransforms[slotKey]) return;
  const num = Number.isFinite(val) ? val : 0;
  if (prop === "scale") {
    slotTransforms[slotKey].scale = Math.max(0.1, Math.min(5, num || 1));
  } else if (prop === "sx" || prop === "sy" || prop === "sz") {
    slotTransforms[slotKey][prop] = Math.max(0.05, Math.min(10, num || 1));
  } else {
    slotTransforms[slotKey][prop] = num;
  }
  persistCalibProfiles();
  syncFloatingTfUI();
  syncModalTfUI();
  if (loadedDesign) buildRobot3D(loadedDesign);
  if ($("custom3DModal")?.classList.contains("show")) renderCalibPreview();
}

function rotateSlotAxis(slotKey, axisProp, deltaDeg) {
  if (!slotTransforms[slotKey]) return;
  slotTransforms[slotKey][axisProp] = (((slotTransforms[slotKey][axisProp] || 0) + deltaDeg) % 360 + 360) % 360;
  persistCalibProfiles();
  syncFloatingTfUI();
  syncModalTfUI();
  if (loadedDesign) buildRobot3D(loadedDesign);
  renderCalibPreview();
}

function resetSlotTransform(slotKey) {
  if (!slotTransforms[slotKey]) return;
  slotTransforms[slotKey] = { scale: 1, sx: 1, sy: 1, sz: 1, px: 0, py: 0, pz: 0, rx: 0, ry: 0, rz: 0 };
  persistCalibProfiles();
  syncFloatingTfUI();
  syncModalTfUI();
  if (loadedDesign) buildRobot3D(loadedDesign);
  renderCalibPreview();
  showToast(`↺ Transformasi ${ASSET_SLOT_LABELS[slotKey]} direset`);
}

/* ============================================================================
   EVENT HANDLER PRESS-AND-HOLD STEPPER (−/+) & DOUBLE-TAP DRO MANUAL INPUT
   ============================================================================ */
let holdDelayTimer = null;
let holdRepeatTimer = null;

function stopStepperHold() {
  if (holdDelayTimer) {
    clearTimeout(holdDelayTimer);
    holdDelayTimer = null;
  }
  if (holdRepeatTimer) {
    clearInterval(holdRepeatTimer);
    holdRepeatTimer = null;
  }
  document.querySelectorAll(".step-btn.holding").forEach(b => b.classList.remove("holding"));
}

function initStepperHoldAndDroControls() {
  document.querySelectorAll(".step-btn[data-hold-prop]").forEach(btn => {
    const prop = btn.dataset.holdProp;
    const dir = parseInt(btn.dataset.holdDir, 10) || 1;

    btn.addEventListener("pointerdown", e => {
      e.preventDefault();
      e.stopPropagation();
      stopStepperHold();
      btn.classList.add("holding");
      try { btn.setPointerCapture(e.pointerId); } catch (err) {}

      // Eksekusi 1 langkah langsung saat ketuk pertama
      applyStepDelta(prop, dir);

      // Jika ditahan > 0.35 detik (350 ms), jalankan kontinu real-time
      holdDelayTimer = setTimeout(() => {
        holdRepeatTimer = setInterval(() => {
          applyStepDelta(prop, dir);
        }, 55);
      }, 350);
    });

    btn.addEventListener("pointerup", stopStepperHold);
    btn.addEventListener("pointercancel", stopStepperHold);
    btn.addEventListener("pointerleave", stopStepperHold);
  });

  // Mode Read-Only DRO default; Double-Tap untuk masuk mode ketik manual
  document.querySelectorAll("input.dro-input[data-dro-prop]").forEach(inp => {
    const prop = inp.dataset.droProp;
    let lastTapTime = 0;

    const unlockManualInput = () => {
      if (!inp.readOnly) return;
      const curVal = Number(slotTransforms[activeEditSlot]?.[prop]) || (prop.startsWith("s") ? 1 : 0);
      inp.readOnly = false;
      inp.value = String(curVal);
      inp.focus();
      inp.select();
    };

    const commitManualInput = () => {
      if (inp.readOnly) return;
      const clean = String(inp.value || "").replace(",", ".").replace(/[^0-9.-]/g, "").trim();
      const parsed = parseFloat(clean);
      inp.readOnly = true;
      if (Number.isFinite(parsed)) {
        setSlotTransformProp(activeEditSlot, prop, parsed);
      } else {
        syncFloatingTfUI();
        syncModalTfUI();
      }
    };

    inp.addEventListener("dblclick", e => {
      e.preventDefault();
      unlockManualInput();
    });

    inp.addEventListener("pointerup", e => {
      if (!inp.readOnly) return;
      const now = Date.now();
      if (now - lastTapTime < 340) {
        e.preventDefault();
        unlockManualInput();
      }
      lastTapTime = now;
    });

    inp.addEventListener("keydown", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        inp.blur();
      } else if (e.key === "Escape") {
        inp.readOnly = true;
        syncFloatingTfUI();
        syncModalTfUI();
      }
    });

    inp.addEventListener("blur", commitManualInput);
  });
}

window.addEventListener("pointerup", stopStepperHold);
window.addEventListener("pointercancel", stopStepperHold);

function exportCalibrationJSON() {
  const blob = new Blob(
    [JSON.stringify({ app: "RoboCAD_3D_Calibration", coordSystem: "X_axis_Y_depth_Z_height", profiles: slotTransforms }, null, 2)],
    { type: "application/json" }
  );
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "robocad_3d_calibration.json";
  a.click();
  showToast("📤 Profil kalibrasi 3D diekspor ke JSON!");
}

function importCalibrationJSON(event) {
  const f = event.target.files && event.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = e => {
    try {
      const data = JSON.parse(e.target.result);
      const prof = data.profiles || data;
      Object.keys(slotTransforms).forEach(k => {
        if (prof[k]) slotTransforms[k] = { ...slotTransforms[k], ...prof[k] };
      });
      persistCalibProfiles();
      syncModalTfUI();
      syncFloatingTfUI();
      if (loadedDesign) buildRobot3D(loadedDesign);
      renderCalibPreview();
      showToast("📂 Profil kalibrasi 3D berhasil dimuat!");
    } catch (err) {
      showToast("⚠️ File JSON kalibrasi tidak valid.");
    }
    event.target.value = "";
  };
  r.readAsText(f);
}

/* ============================================================================
   EKSPOR GLB TERKALIBRASI & DIRECT PUSH KE GITHUB REPOSITORY
   ============================================================================ */
function exportCalibratedGroupToGLBBuffer(callback) {
  const wm = WIRE.mode; if (wm !== "off") wireApply("off");       // garis outline tidak ikut ekspor
  const targetObj = buildCalibTargetObject();
  const exporter = new THREE.GLTFExporter();
  exporter.parse(targetObj, glbBuffer => { if (wm !== "off") wireApply(wm); callback(glbBuffer); }, { binary: true });
}

function finalizeBakedExport(slotKey, fileName, buf) {
  if (!slotTransforms[slotKey]) return;
  parseGLTFArrayBuffer(buf, fileName, slotKey, () => {});   // memuat ulang hasil ekspor -> baked + reset profil otomatis
}

function downloadCalibratedGLB() {
  const fileName = getTargetRepoAssetFilename(activeEditSlot);
  exportCalibratedGroupToGLBBuffer(buf => {
    const blob = new Blob([buf], { type: "model/gltf-binary" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = fileName;
    a.click();
    showToast(`💾 File ${fileName} berhasil diunduh!`);
    finalizeBakedExport(activeEditSlot, fileName, buf);
  });
}

async function pushCalibratedAssetToGitHub() {
  const repoRaw = ($("calibGhRepo")?.value || "").trim();
  const branch = ($("calibGhBranch")?.value || "main").trim() || "main";
  const token = ($("calibGhToken")?.value || "").trim();
  if (!repoRaw.includes("/") || !token) {
    showToast("⚠️ Isi Repository (owner/repo) dan GitHub Token terlebih dahulu.");
    return;
  }
  const [owner, repo] = repoRaw.split("/");
  try {
    const prev = JSON.parse(localStorage.getItem(STORAGE_CLOUD_CFG_KEY) || "{}");
    localStorage.setItem(STORAGE_CLOUD_CFG_KEY, JSON.stringify({ ...prev, owner, repo, branch, token }));
  } catch (e) {}

  const fileName = getTargetRepoAssetFilename(activeEditSlot);
  const pushedSlot = activeEditSlot;
  const filePath = `assets/${fileName}`;
  const btn = $("btnPushGlbGitHub");
  if (btn) { btn.disabled = true; btn.textContent = "⏳ Mengunggah..."; }

  exportCalibratedGroupToGLBBuffer(async buf => {
    try {
      const bytes = new Uint8Array(buf);
      let bin = "";
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
      const base64Content = btoa(bin);

      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${filePath}`;
      const headers = {
        "Accept": "application/vnd.github+json",
        "Authorization": `Bearer ${token}`,
        "Content-Type": "application/json"
      };

      let sha = null;
      const checkRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
      if (checkRes.ok) {
        const ex = await checkRes.json();
        if (ex && ex.sha) sha = ex.sha;
      }

      const body = { message: `Upload calibrated 3D asset: ${filePath}`, content: base64Content, branch };
      if (sha) body.sha = sha;

      const putRes = await fetch(apiUrl, { method: "PUT", headers, body: JSON.stringify(body) });
      if (!putRes.ok) throw new Error(`HTTP ${putRes.status}`);

      showToast(`🚀 Sukses push ${filePath} ke GitHub!`);
      finalizeBakedExport(pushedSlot, fileName, buf);
      await fetchGitHubAssetsList(false);
    } catch (err) {
      showToast(`⚠️ Gagal push ke GitHub: ${err.message}`);
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = "🚀 Push GLB ke GitHub"; }
    }
  });
}

function triggerCustom3DUpload(slotKey) {
  activeUploadSlot = slotKey || activeEditSlot;
  $("custom3DPartInput").click();
}

/* Parser STL (biner & ASCII) -> BufferGeometry datar (tanpa dependensi CDN) */
function parseSTLToGeometry(buf) {
  const dv = new DataView(buf);
  let pos = null;
  const n = buf.byteLength >= 84 ? dv.getUint32(80, true) : 0;
  if (buf.byteLength >= 84 && 84 + n * 50 === buf.byteLength) {
    pos = new Float32Array(n * 9);
    let o = 84;
    for (let i = 0; i < n; i++) {
      o += 12;
      for (let k = 0; k < 9; k++) { pos[i * 9 + k] = dv.getFloat32(o, true); o += 4; }
      o += 2;
    }
  } else {
    const txt = new TextDecoder().decode(new Uint8Array(buf));
    const out = [];
    const re = /vertex\s+([-+0-9.eE]+)\s+([-+0-9.eE]+)\s+([-+0-9.eE]+)/g;
    let m;
    while ((m = re.exec(txt))) out.push(+m[1], +m[2], +m[3]);
    if (out.length < 9 || out.length % 9) throw new Error("File STL kosong atau rusak.");
    pos = new Float32Array(out);
  }
  for (let i = 0; i < pos.length; i++) if (!Number.isFinite(pos[i])) throw new Error("STL berisi nilai tidak valid.");
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

async function handleCustom3DPartUpload(event) {
  const file = event.target.files && event.target.files[0];
  const slotKey = activeUploadSlot || activeEditSlot;
  if (!file || !slotKey) return;
  const ext = file.name.split(".").pop().toLowerCase();

  try {
    const buf = await file.arrayBuffer();
    if (ext === "glb" || ext === "gltf") {
      parseGLTFArrayBuffer(buf, file.name, slotKey, ok => {
        if (ok) showToast(`✅ ${file.name} berhasil dipasang ke ${ASSET_SLOT_LABELS[slotKey]}!`);
      });
    } else if (ext === "stl") {
      const g = parseSTLToGeometry(buf);
      const grp = new THREE.Group();
      grp.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.45 })));
      const box = new THREE.Box3().setFromObject(grp);
      const size = new THREE.Vector3(), center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      customPartModels[slotKey] = { name: file.name, template: grp, rawSize: size, rawCenter: center, rawMinY: box.min.y };
      if (loadedDesign) buildRobot3D(loadedDesign);
      syncModalTfUI();
      renderCalibPreview();
      showToast(`✅ STL ${file.name} dipasang ke ${ASSET_SLOT_LABELS[slotKey]} (${g.attributes.position.count / 3} segitiga).`);
    } else if (ext === "step" || ext === "stp") {
      showToast("⏳ Mengonversi file STEP ke mesh 3D...");
      if (!occtInstancePromise && typeof occtimportjs === "function") {
        occtInstancePromise = occtimportjs();
      }
      const occt = await occtInstancePromise;
      const stepBytes = new Uint8Array(buf);
      let res;
      try { res = occt.ReadStepFile(stepBytes); } catch (e1) { res = occt.ReadStepFile(stepBytes, null); }
      if (!res || !res.success || !Array.isArray(res.meshes) || !res.meshes.length) {
        throw new Error("Mesh kosong atau format STEP tidak didukung.");
      }

      const grp = new THREE.Group();
      res.meshes.forEach(m => {
        if (!m.attributes || !m.attributes.position) return;
        const g = new THREE.BufferGeometry();
        g.setAttribute("position", new THREE.Float32BufferAttribute(m.attributes.position.array, 3));
        if (m.attributes.normal) g.setAttribute("normal", new THREE.Float32BufferAttribute(m.attributes.normal.array, 3));
        if (m.index) g.setIndex(new THREE.BufferAttribute(new Uint32Array(m.index.array), 1));
        if (!m.attributes.normal) g.computeVertexNormals();
        const col = m.color ? new THREE.Color(m.color[0], m.color[1], m.color[2]) : new THREE.Color(0x94a3b8);
        grp.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: col, roughness: 0.4, metalness: 0.5 })));
      });

      const box = new THREE.Box3().setFromObject(grp);
      const size = new THREE.Vector3(), center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      customPartModels[slotKey] = {
        name: file.name,
        template: grp,
        rawSize: size,
        rawCenter: center,
        rawMinY: box.min.y
      };

      if (loadedDesign) buildRobot3D(loadedDesign);
      syncModalTfUI();
      renderCalibPreview();
      showToast(`✅ STEP ${file.name} berhasil dipasang!`);
    }
  } catch (err) {
    console.error("Error memuat 3D:", err);
    showToast(`⚠️ Gagal memuat 3D: ${err && err.message ? err.message : "Format tidak valid"}`);
  } finally {
    event.target.value = "";
  }
}

/* ============================================================================
   SCREENSHOT, EXPORT STL, CLOUD DESIGNS & SIKLUS ANIMASI
   ============================================================================ */
function captureScreenshot() {
  renderer.render(scene, camera);
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = `${(loadedDesign?.name || "RoboCAD_3D").replace(/[^a-zA-Z0-9_-]/g, "_")}.png`;
  a.click();
  showToast("📸 Screenshot 3D disimpan!");
}

function isActuallyVisible(obj) {
  for (let o = obj; o; o = o.parent) { if (o.visible === false) return false; if (o === robotGroup) break; }
  return true;
}

function exportAssemblySTL() {
  let stl = "solid RoboCAD_Assembly\n";
  const vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3(), n = new THREE.Vector3();

  robotGroup.updateMatrixWorld(true);
  robotGroup.traverse(obj => {
    if (!obj.isMesh || !isActuallyVisible(obj) || !obj.geometry) return;
    const pos = obj.geometry.attributes.position;
    if (!pos) return;
    const idx = obj.geometry.index;
    const triCount = idx ? idx.count / 3 : pos.count / 3;
    for (let i = 0; i < triCount; i++) {
      const i0 = idx ? idx.getX(i * 3) : i * 3;
      const i1 = idx ? idx.getX(i * 3 + 1) : i * 3 + 1;
      const i2 = idx ? idx.getX(i * 3 + 2) : i * 3 + 2;
      vA.fromBufferAttribute(pos, i0).applyMatrix4(obj.matrixWorld);
      vB.fromBufferAttribute(pos, i1).applyMatrix4(obj.matrixWorld);
      vC.fromBufferAttribute(pos, i2).applyMatrix4(obj.matrixWorld);
      n.subVectors(vB, vA).cross(vC.clone().sub(vA)).normalize();
      stl += `facet normal ${n.x} ${n.y} ${n.z}\n  outer loop\n    vertex ${vA.x} ${vA.y} ${vA.z}\n    vertex ${vB.x} ${vB.y} ${vB.z}\n    vertex ${vC.x} ${vC.y} ${vC.z}\n  endloop\nendfacet\n`;
    }
  });
  stl += "endsolid RoboCAD_Assembly\n";

  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([stl], { type: "application/sla" }));
  a.download = `${(loadedDesign?.name || "RoboCAD_3D").replace(/[^a-zA-Z0-9_-]/g, "_")}.stl`;
  a.click();
  showToast("📦 File 3D STL berhasil diekspor!");
}

async function reloadFromLocalStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_LAST_KEY);
    if (raw) {
      buildRobot3D(JSON.parse(raw));
      showToast("🔄 Model 3D disinkronkan dengan Editor 2D.");
      await autoSyncAllAssetsFromDatabase(false);
      return;
    }
  } catch (e) {}
  buildRobot3D({ name: "Soccer_Bot_4WD_Demo", inputs: {} });
  await autoSyncAllAssetsFromDatabase(false);
}

function handleImport3DJson(event) {
  const f = event.target.files && event.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = async e => {
    try {
      buildRobot3D(JSON.parse(e.target.result));
      showToast(`📂 Desain "${f.name}" dimuat!`);
      await autoSyncAllAssetsFromDatabase(false);
    } catch (err) {
      showToast("⚠️ Gagal membaca JSON.");
    }
    event.target.value = "";
  };
  r.readAsText(f);
}

function openCloudModal3D() {
  const { owner, repo } = getGitHubRepoSettings();
  $("ghOwner3D").value = owner;
  $("ghRepo3D").value = repo;
  $("cloudModal3D").classList.add("show");
}

function closeCloudModal3D() {
  $("cloudModal3D").classList.remove("show");
}

async function fetchCloudDesigns3D() {
  const owner = $("ghOwner3D").value.trim(), repo = $("ghRepo3D").value.trim();
  if (!owner || !repo) return;
  const listEl = $("cloudList3D");
  listEl.innerHTML = `<div class="spec-box">⏳ Memuat folder Save/...</div>`;
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/Save`);
    const items = await res.json();
    const files = (Array.isArray(items) ? items : []).filter(it => it.name.endsWith(".json"));
    listEl.innerHTML = files.length
      ? files.map(f => `<div class="saved-item"><span>☁️ ${f.name}</span><button type="button" class="hdr-btn primary" onclick="loadCloud3DFile('${f.download_url}')">Buka</button></div>`).join("")
      : `<div class="spec-box">Folder Save/ kosong.</div>`;
  } catch (err) {
    listEl.innerHTML = `<div class="spec-box">⚠️ Gagal mengakses GitHub.</div>`;
  }
}

async function loadCloud3DFile(url) {
  try {
    const res = await fetch(url);
    buildRobot3D(await res.json());
    closeCloudModal3D();
    showToast("☁️ Desain Cloud berhasil dimuat!");
    await autoSyncAllAssetsFromDatabase(false);
  } catch (err) {
    showToast("⚠️ Gagal memuat desain.");
  }
}

function showToast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._tm);
  t._tm = setTimeout(() => t.classList.remove("show"), 2600);
}

function onResize3D() {
  const w = container.clientWidth || window.innerWidth,
        h = container.clientHeight || (window.innerHeight - 48);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  if ($("custom3DModal")?.classList.contains("show")) resizeCalibCanvas();
}
window.addEventListener("resize", onResize3D);

/* ============================================================================
   SIMULATOR 3D — navigation pad, penggerak diferensial (kinematik)
   Satuan mm. Maju = −Z (Y CAD = −Z three). Sudut heading positif = belok kiri.
   Data kecepatan/percepatan diambil dari perhitungan editor 2D (lay.sim).
   ============================================================================ */
const SIM = {
  on: false, arena: null, arenaKind: "none",
  keys: { up: false, down: false, left: false, right: false, brake: false },
  pad: { up: false, down: false, left: false, right: false, brake: false },
  px: 0, pz: 0, th: 0, vL: 0, vR: 0, last: 0,
  pivotZ: 0, hw: 70, hl: 80, track: 140, vmax: 1000, acc: 3000,
  ball: null, msg: "", outTimer: 0,
  opp: null, oppOn: true, oppScale: 0.9, roundOver: false, roundT: 0,
  wheels: [], trail: null, auto: false, pidI: 0, pidPrev: 0, lastE: 0, lostT: 0,
  lfPts: null, sensN: 5, sensW: 60, sensZ: -80, lap: 0, lapT: 0, lastLap: 0, bestLap: 0, lapIdxPrev: 0, lapReady: false
};
function simCfg() {
  const d = loadedDesign || {}, inp = d.inputs || {}, lay = (d.cadPolygons && d.cadPolygons.exactLayout) || {}, sm = lay.sim || {};
  const axles = (lay.axlesY && lay.axlesY.length) ? lay.axlesY : [0];
  SIM.pivotZ = -axles.reduce((a, b) => a + b, 0) / axles.length;
  SIM.hw = (parseFloat(inp.chassisWidth) || 140) / 2 + 8;
  SIM.hl = (parseFloat(inp.chassisLength) || 150) / 2;
  const wx = (lay.wheelCenterXByAxle && lay.wheelCenterXByAxle[0]) || lay.wheelCenterX || (SIM.hw - 8);
  SIM.track = Math.max(40, 2 * wx);
  SIM.vmax = Math.max(100, (parseFloat(sm.speedMs) || 1.0) * 1000);
  SIM.acc = Math.max(400, Math.min(20000, (parseFloat(sm.accel) || 3) * 1000));
  SIM.mu = Math.max(0.2, parseFloat(sm.mu) || 0.8);
  SIM.yawK = Math.max(0, parseFloat(sm.yawK) || 0);                           // radius girasi (mm) dari inersia yaw desain
  SIM.load = Math.max(0.2, Math.min(1, parseFloat(sm.drivenLoad) || 1));
  SIM.brakeAcc = Math.max(SIM.acc, SIM.mu * 9810 * SIM.load);                 // pengereman dibatasi traksi ban
  SIM.role = inp.robotRole || "soccer";
  SIM.ballR = (parseFloat(inp.ballDia) || 43) / 2;
  SIM.bodyHw = (parseFloat(inp.chassisWidth) || 140) / 2;
  SIM.thrust = Math.max(0.3, parseFloat(sm.thrustN) || ((parseFloat(sm.accel) || 3) * ((parseFloat(sm.massG) || 300) / 1000)));   // gaya dorong efektif (N)
  const lf = sm.lf || null;
  SIM.sensN = Math.max(2, parseInt(lf && lf.n || inp.sensorChannels) || 5);
  SIM.sensW = Math.max(20, parseFloat(lf && lf.w || inp.sensorBarWidth) || 60);
  SIM.sensZ = -(lf && Number.isFinite(parseFloat(lf.y)) ? parseFloat(lf.y) : SIM.hl + 40);   // y CAD sensor depan → z lokal = −y
}
// Langkah kecepatan satu roda (model dinamo DC, dibatasi traksi ban) — dipakai pemain dan lawan
// Batas percepatan sudut dari inersia yaw: α = a·track/(2k²) (a dibatasi traksi). Aktif bila radius girasi diketahui.
function simYawOn() { const el = document.getElementById("simYawOn"); return !el || el.checked; }
function simYawLimit(vL0, vR0, vL, vR, dt) {
  const k = SIM.yawK; if (!(k > 5) || !simYawOn()) return [vL, vR];
  const kk = k / 1000, tr = SIM.track / 1000, a = Math.min(SIM.acc, SIM.mu * 9810 * SIM.load) / 1000, al = a * tr / (2 * kk * kk);
  const om0 = (vR0 - vL0) / SIM.track, om1 = (vR - vL) / SIM.track, mx = al * dt, om = om0 + Math.max(-mx, Math.min(mx, om1 - om0)), vm = (vL + vR) / 2;
  return [vm - om * SIM.track / 2, vm + om * SIM.track / 2];
}
// Noise & latensi sensor garis (probabilitas salah baca per siklus + tunda baca)
function simNoiseCfg() { const g = id => { const e = document.getElementById(id), v = e ? parseFloat(e.value) : 0; return Number.isFinite(v) ? Math.max(0, v) : 0; }; return { p: Math.min(0.5, g("pidNoise") / 100), lat: Math.min(300, g("pidLat")) }; }
function simSensorFilter(on, dt, buf, rng) {
  const c = simNoiseCfg(); let out = on.slice();
  if (c.p > 0) for (let i = 0; i < out.length; i++) if (rng() < c.p) out[i] = !out[i];
  if (c.lat > 0) { const n = Math.max(1, Math.round(c.lat / 1000 / dt)); buf.push(out); while (buf.length > n + 1) buf.shift(); out = buf[0]; } else if (buf.length) buf.length = 0;
  return out;
}
function simRngSeed(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function simWheelStep(v0, tg, brake, dt) {
  const aTr = SIM.mu * 9810 * SIM.load, k = Math.abs(v0) / SIM.vmax;
  let d;
  if (brake) d = SIM.brakeAcc;
  else if (tg !== 0 && (v0 === 0 || Math.sign(tg) === Math.sign(v0)) && Math.abs(tg) > Math.abs(v0)) d = Math.min(aTr, SIM.acc * Math.max(0.04, 1 - k));   // menambah kecepatan
  else if (tg === 0) d = Math.min(aTr, SIM.acc * 0.6);                                                                                                  // lepas gas: engine brake
  else d = Math.min(aTr, SIM.acc * (1 + Math.min(1, k)));                                                                                               // melambat / berbalik arah
  d *= dt;
  return v0 + Math.max(-d, Math.min(d, tg - v0));
}
function simTex(w, h, draw, rep) {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c);
  try { t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); } catch (_) {}
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep[0], rep[1]); }
  return t;
}
function simNoise(ctx, w, h, n, a) {
  for (let i = 0; i < n; i++) { const v = Math.random() > 0.5 ? 255 : 0; ctx.fillStyle = `rgba(${v},${v},${v},${a})`; ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5); }
}
function simClearArena() {
  if (SIM.arena) {
    scene.remove(SIM.arena);
    SIM.arena.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } });
    SIM.arena = null;
  }
  SIM.ball = null; SIM.ballMesh = null;
  simOppDispose(); simTrailsDispose(); simSensorMarkersDispose();
  SIM.lfPts = null; SIM.auto = false; simSyncArenaBtns();
}
function simEnvOn() {
  if (SIM.env) return;
  SIM.env = { bg: scene.background, fog: scene.fog, lp: dirLight.position.clone(), sc: { l: dirLight.shadow.camera.left, r: dirLight.shadow.camera.right, t: dirLight.shadow.camera.top, b: dirLight.shadow.camera.bottom, n: dirLight.shadow.camera.near, f: dirLight.shadow.camera.far }, cast: [] };
  scene.background = simTex(4, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#0d2038"); gr.addColorStop(1, "#4b6c8c"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  scene.fog = null;
  SIM.env.near = camera.near; camera.near = 30; camera.updateProjectionMatrix();
  const sc = dirLight.shadow.camera; sc.left = -380; sc.right = 380; sc.top = 380; sc.bottom = -380; sc.near = 10; sc.far = 1400; sc.updateProjectionMatrix();
  dirLight.shadow.bias = -0.0004; dirLight.shadow.normalBias = 0.6;
  if (!SIM.lightTargetAdded) { scene.add(dirLight.target); SIM.lightTargetAdded = true; }
  robotGroup.traverse(o => { if (o.isMesh && !o.castShadow) { SIM.env.cast.push(o); o.castShadow = true; } });
}
function simEnvOff() {
  const e = SIM.env; if (!e) return;
  scene.background = e.bg; scene.fog = e.fog;
  camera.near = e.near || 1; camera.updateProjectionMatrix();
  dirLight.position.copy(e.lp); dirLight.target.position.set(0, 0, 0); dirLight.target.updateMatrixWorld();
  const sc = dirLight.shadow.camera; sc.left = e.sc.l; sc.right = e.sc.r; sc.top = e.sc.t; sc.bottom = e.sc.b; sc.near = e.sc.n; sc.far = e.sc.f; sc.updateProjectionMatrix();
  dirLight.shadow.bias = -0.0005; dirLight.shadow.normalBias = 0;
  e.cast.forEach(o => { o.castShadow = false; });
  SIM.env = null;
}
function simLightFollow() {
  dirLight.position.set(SIM.px + 140, 240, SIM.pz + 160);
  dirLight.target.position.set(SIM.px, 0, SIM.pz);
  dirLight.target.updateMatrixWorld();
}
function simBuildArena(kind) {
  simCfg();
  simClearArena();
  if (kind === "auto" || !kind) kind = SIM.role === "sumo" ? "sumo" : (SIM.role === "line_follower" ? "lf" : "soccer");
  SIM.arenaKind = kind; SIM.start = null;
  if (kind === "none") { SIM.bounds = null; simResetPose(); return; }
  const g = new THREE.Group();
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const flat = (geo, mat, y) => { const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.y = y; m.receiveShadow = true; return m; };
  const box = (w, h, d, x, y, z, mat, cast) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.receiveShadow = true; m.castShadow = !!cast; g.add(m); return m; };
  const outside = (c, y) => { const m = flat(new THREE.PlaneGeometry(12000, 12000), std({ color: c, roughness: 1, metalness: 0 }), y); g.add(m); };
  if (kind === "sumo") {
    outside(0x2b3342, -50);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(410, 410, 50, 128, 1, true), std({ color: 0x3a4152, roughness: 0.7, metalness: 0.1 }));   // dinding samping saja
    body.position.y = -25; body.receiveShadow = true; body.castShadow = true; g.add(body);
    g.add(flat(new THREE.CircleGeometry(410, 128), std({ color: 0xf1f5f9, roughness: 0.55, metalness: 0, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }), 0));
    const tex = simTex(512, 512, (c, w, h) => { c.fillStyle = "#101114"; c.fillRect(0, 0, w, h); simNoise(c, w, h, 1500, 0.035); }, [2, 2]);
    g.add(flat(new THREE.CircleGeometry(385, 128), std({ map: tex, color: 0xffffff, roughness: 0.45, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 0.6));
    const redM = std({ color: 0xb91c1c, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    [-1, 1].forEach(sg => { const m = flat(new THREE.PlaneGeometry(10, 24), redM, 1.2); m.position.x = sg * 45; g.add(m); });
    SIM.bounds = { type: "circle", r: 410 };
  } else if (kind === "soccer") {
    const FW = 1220, FL = 1830;
    outside(0x161d2b, -1.5);
    const grass = simTex(512, 1024, (c, w, h) => {
      for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#23823f" : "#1d7138"; c.fillRect(0, i * h / 12, w, h / 12 + 1); }
      simNoise(c, w, h, 14000, 0.05);
    });
    g.add(flat(new THREE.PlaneGeometry(FW, FL), std({ map: grass, color: 0xffffff, roughness: 0.95, metalness: 0 }), 0));
    const lineM = std({ color: 0xf8fafc, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const strip = (w, d, x, z) => { const m = flat(new THREE.PlaneGeometry(w, d), lineM, 0.7); m.position.x = x; m.position.z = z; g.add(m); };
    strip(FW, 8, 0, 0);
    strip(FW, 8, 0, -FL / 2 + 4); strip(FW, 8, 0, FL / 2 - 4);
    strip(8, FL, -FW / 2 + 4, 0); strip(8, FL, FW / 2 - 4, 0);
    g.add(flat(new THREE.RingGeometry(147, 155, 96), std({ color: 0xf8fafc, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 1.0));
    const wallM = std({ color: 0xe5e7eb, roughness: 0.55, metalness: 0.05 }), GW = 300;
    [-1, 1].forEach(sg => {                                                               // dinding ujung dengan bukaan gawang
      const segW = (FW + 48 - GW) / 2;
      [-1, 1].forEach(sx => box(segW, 60, 24, sx * (GW / 2 + segW / 2), 30, sg * (FL / 2 + 12), wallM, true));
      const gm = std({ color: sg < 0 ? 0xfbbf24 : 0x38bdf8, roughness: 0.5 });          // gawang kuning / biru
      box(GW + 24, 90, 8, 0, 45, sg * (FL / 2 + 78), gm, true);
      [-1, 1].forEach(sx => box(8, 90, 66, sx * (GW / 2 + 8), 45, sg * (FL / 2 + 45), gm, true));
      box(GW + 24, 8, 66, 0, 90, sg * (FL / 2 + 45), gm, true);
    });
    [-1, 1].forEach(sx => box(24, 60, FL, sx * (FW / 2 + 12), 30, 0, wallM, true));
    SIM.bounds = { type: "rect", hx: FW / 2, hz: FL / 2 };
    const bt = simTex(256, 128, (c, w, h) => { c.fillStyle = "#f97316"; c.fillRect(0, 0, w, h); c.fillStyle = "#7c2d12"; c.fillRect(0, h / 2 - 5, w, 10); for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(i * w / 8 + 16, h / 4, 8, 0, 7); c.fill(); c.beginPath(); c.arc(i * w / 8 + 16, h * 3 / 4, 8, 0, 7); c.fill(); } });
    const bm = new THREE.Mesh(new THREE.SphereGeometry(SIM.ballR, 48, 32), std({ map: bt, roughness: 0.35, metalness: 0.1 }));
    bm.castShadow = true; g.add(bm);
    SIM.ballMesh = bm; SIM.ball = { x: 0, z: -300, vx: 0, vz: 0 };
    bm.position.set(SIM.ball.x, SIM.ballR, SIM.ball.z);
  } else if (kind === "lf") {
    outside(0x1b2230, -1.5);
    const paper = simTex(512, 512, (c, w, h) => { c.fillStyle = "#f2f2ef"; c.fillRect(0, 0, w, h); simNoise(c, w, h, 9000, 0.035); }, [3, 2]);
    g.add(flat(new THREE.PlaneGeometry(1700, 1200), std({ map: paper, color: 0xffffff, roughness: 0.9, metalness: 0 }), 0));
    if (SIM.trackSel === "custom" && SIM.customTrack && SIM.customTrack.length >= 20) { simLfCustomBuild(g, std, box); } else {
    const P = [[-480, -190], [-190, -330], [250, -300], [520, -110], [430, 150], [110, 250], [-110, 110], [-300, 290], [-520, 200]].map(a => new THREE.Vector3(a[0], 0.3, a[1]));
    const curve = new THREE.CatmullRomCurve3(P, true, "catmullrom", 0.5), N = 480, hw = 10, pos = [], idx = [];
    for (let i = 0; i < N; i++) {
      const u = i / N, pt = curve.getPoint(u), tg = curve.getTangent(u), nx = tg.z, nz = -tg.x;
      pos.push(pt.x + nx * hw, 0.7, pt.z + nz * hw, pt.x - nx * hw, 0.7, pt.z - nz * hw);
      const a = 2 * i, b = a + 1, c = 2 * ((i + 1) % N), d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const line = new THREE.Mesh(geo, std({ color: 0x0b0b0c, roughness: 0.6, metalness: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); line.receiveShadow = true; g.add(line);
    SIM.lfPts = []; for (let i = 0; i < N; i++) { const q = curve.getPoint(i / N); SIM.lfPts.push({ x: q.x, z: q.z }); }   // titik garis untuk pembacaan sensor
    simLfDefaults();
    const p0 = curve.getPoint(0), t0 = curve.getTangent(0);
    const sl = box(70, 0.4, 14, p0.x, 1.4, p0.z, std({ color: 0xdc2626, roughness: 0.6 })); sl.rotation.y = Math.atan2(t0.x, t0.z);
    SIM.start = { x: p0.x, z: p0.z, th: Math.atan2(-t0.x, -t0.z) };
    SIM.bounds = { type: "rect", hx: 850, hz: 600 };
    }
  }
  scene.add(g); SIM.arena = g;
  simTrailsInit();
  if (kind === "sumo" && SIM.oppOn) simOppBuild();
  if (kind === "lf") simSensorMarkersBuild();
  simSyncArenaBtns();
  simResetPose();
  if (SIM.on && $("simCamSel").value === "free") simFitView();
}
let simGMax = 0;
function simToggleUnit() { SIM.kmh = !SIM.kmh; }
function simSyncBtns() {
  const a = $("simArenaSel"), c = $("simCamSel");
  $("simArenaLb").textContent = a.options[a.selectedIndex].textContent;
  $("simCamLb").textContent = c.options[c.selectedIndex].textContent;
}
function simCycle(which) {
  const sel = $(which === "arena" ? "simArenaSel" : "simCamSel");
  sel.selectedIndex = (sel.selectedIndex + 1) % sel.options.length;
  simSyncBtns();
  if (which === "arena") simBuildArena(sel.value); else simCamChanged(sel.value);
}
function simUpdateHud(v, om, deg, vlim) {
  const gmax = Math.max(0.5, Math.ceil((vlim / 1000) / 0.5) * 0.5);                 // skala speedometer (m/s), kelipatan 0,5
  if (gmax !== simGMax) {
    simGMax = gmax;
    let t = "";
    for (let i = 0; i <= 10; i++) {
      const a = (-90 + i * 18) * Math.PI / 180, major = i % 2 === 0, r1 = major ? 62 : 67, r2 = 72;
      t += `<line x1="${(100 + r1 * Math.sin(a)).toFixed(1)}" y1="${(100 - r1 * Math.cos(a)).toFixed(1)}" x2="${(100 + r2 * Math.sin(a)).toFixed(1)}" y2="${(100 - r2 * Math.cos(a)).toFixed(1)}" stroke="${major ? "#94a3b8" : "#475569"}" stroke-width="${major ? 1.6 : 1}"/>`;
      if (i % 5 === 0) t += `<text x="${(100 + 50 * Math.sin(a)).toFixed(1)}" y="${(100 - 50 * Math.cos(a) + 3).toFixed(1)}" text-anchor="middle" font-size="8" fill="#94a3b8">${(gmax * i / 10).toFixed(gmax >= 2 ? 0 : 1)}</text>`;
    }
    $("simGTicks").innerHTML = t;
  }
  const ms = Math.abs(v) / 1000, ratio = Math.max(0, Math.min(1, ms / gmax));
  $("simGNeedle").setAttribute("transform", `rotate(${(-90 + ratio * 180).toFixed(1)} 100 100)`);
  const arc = $("simGArc");
  arc.setAttribute("stroke-dashoffset", (251.33 * (1 - ratio)).toFixed(1));
  arc.setAttribute("stroke", ratio < 0.6 ? "#10b981" : (ratio < 0.85 ? "#f59e0b" : "#ef4444"));
  const mTxt = `${ms.toFixed(2)} m/s`, kTxt = `${(ms * 3.6).toFixed(1)} km/j`;
  $("simGV").textContent = (v < -1 ? "R " : "") + (SIM.kmh ? kTxt : mTxt);
  $("simGK").textContent = SIM.kmh ? mTxt : kTxt;
  $("simPar").textContent = `Vmaks ${(SIM.vmax / 1000).toFixed(2)} m/s · a₀ ${(SIM.acc / 1000).toFixed(1)} m/s² · μ ${SIM.mu.toFixed(2)}`;
  $("simStat").textContent = `Heading ${deg.toFixed(0)}° · Putar ${(om * 180 / Math.PI).toFixed(0)}°/s · X ${SIM.px.toFixed(0)} Y ${(-SIM.pz).toFixed(0)}`;
}
function simFitView() {
  simCfg();
  const k = SIM.arenaKind;
  let hx = 300, hz = 300;
  if (k === "sumo") { hx = hz = 430; } else if (k === "soccer") { hx = 640; hz = 945; } else if (k === "lf") { hx = 620; hz = 400; }
  const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight, aspect = Math.max(0.2, w / h);
  const tanV = Math.tan(camera.fov * Math.PI / 360);
  let theta = 0, halfW = hx, halfH = hz;
  if (hz > hx && aspect > 1) { theta = Math.PI / 2; halfW = hz; halfH = hx; }     // sisi panjang lapangan = sisi panjang layar
  camState.target.set(0, 0, 0);
  camState.theta = theta; camState.phi = 0.5;
  camState.radius = 1.2 * Math.max(halfH / tanV, halfW / (tanV * aspect));
  updateCameraTransform();
}
function simCamChanged(mode) {
  if (mode === "free") simFitView();
  else { camState.radius = Math.min(camState.radius, 520); camState.phi = 0.75; updateCameraTransform(); }
}
function simResetPose() {
  SIM.px = 0; SIM.pz = SIM.arenaKind === "soccer" ? 560 : 0;
  SIM.th = 0; SIM.vL = 0; SIM.vR = 0; SIM.outTimer = 0; SIM.msg = ""; SIM.fall = 0; SIM.fallV = 0;
  if (SIM.arenaKind === "lf" && SIM.start) { SIM.px = SIM.start.x; SIM.pz = SIM.start.z; SIM.th = SIM.start.th; }
  if (SIM.arenaKind === "soccer" && SIM.ball) { SIM.ball.x = 0; SIM.ball.z = -300; SIM.ball.vx = 0; SIM.ball.vz = 0; }
  if (SIM.arenaKind === "sumo") SIM.pz = 150;
  SIM.roundOver = false; SIM.roundT = 0; SIM.pidI = 0; SIM.pidPrev = 0; SIM.lastE = 0; SIM.lostT = 0;
  SIM.lap = 0; SIM.lapT = 0; SIM.lastLap = 0; SIM.lapIdxPrev = 0; SIM.lapReady = false; SIM.lapProg = 0;
  if (SIM.opp) { const o = SIM.opp; o.x = 0; o.z = -150; o.th = Math.PI; o.vL = 0; o.vR = 0; o.fall = 0; o.fallV = 0; o.out = false; simOppApply(); }
  simTrailsClear();
  simApplyPose();
}
function simApplyPose() {
  const s = Math.sin(SIM.th), c = Math.cos(SIM.th), pz = SIM.pivotZ;
  robotGroup.rotation.y = SIM.th;
  robotGroup.position.set(SIM.px - pz * s, -(SIM.fall || 0), SIM.pz - pz * c);
}
function simCorners() {
  const s = Math.sin(SIM.th), c = Math.cos(SIM.th), out = [];
  [[-SIM.hw, -SIM.hl], [SIM.hw, -SIM.hl], [SIM.hw, SIM.hl], [-SIM.hw, SIM.hl]].forEach(([lx, lz]) => {
    out.push({ x: robotGroup.position.x + lx * c + lz * s, z: robotGroup.position.z - lx * s + lz * c });
  });
  return out;
}
function simInput() {
  const k = SIM.keys, p = SIM.pad;
  let t = ((k.up || p.up) ? 1 : 0) - ((k.down || p.down) ? 1 : 0);
  let st = ((k.right || p.right) ? 1 : 0) - ((k.left || p.left) ? 1 : 0);
  if (t !== 0 && st !== 0) { st *= 0.7; }              // diagonal: belok lebih landai
  let brake = k.brake || p.brake;
  let gp = null;
  if (SIM.gpOn) { try { gp = (navigator.getGamepads && navigator.getGamepads()[0]) || null; } catch (_) { SIM.gpOn = false; } }   // hanya dipanggil setelah gamepad terdeteksi (hindari spam peringatan di iframe/konsol)
  if (gp) {
    const ay = Math.abs(gp.axes[1]) > 0.12 ? -gp.axes[1] : 0, ax = Math.abs(gp.axes[0]) > 0.12 ? gp.axes[0] : 0;
    if (ay || ax) { t = ay; st = ax; }
    if (gp.buttons[0] && gp.buttons[0].pressed) brake = true;
  }
  return { t: Math.max(-1, Math.min(1, t)), st: Math.max(-1, Math.min(1, st)), brake };
}
function simStep(dt) {
  const inp = simInput(), vmax = SIM.vmax * (parseFloat($("simSpdSlider").value) || 100) / 100;
  let tL = Math.max(-1, Math.min(1, inp.t + inp.st * 0.45)) * vmax, tR = Math.max(-1, Math.min(1, inp.t - inp.st * 0.45)) * vmax;
  if (SIM.auto && SIM.arenaKind === "lf" && (inp.t || inp.st || inp.brake)) { SIM.auto = false; simSyncArenaBtns(); }   // kontrol manual mematikan auto
  if (SIM.auto && SIM.arenaKind === "lf" && SIM.lfPts) { const ac = simAutoControl(dt); tL = ac.tl * vmax; tR = ac.tr * vmax; }
  if (inp.brake) { tL = 0; tR = 0; }
  if (SIM.outTimer > 0) { tL = 0; tR = 0; }
  const vL0 = SIM.vL, vR0 = SIM.vR;
  SIM.vL = simWheelStep(SIM.vL, tL, inp.brake, dt); SIM.vR = simWheelStep(SIM.vR, tR, inp.brake, dt);
  [SIM.vL, SIM.vR] = simYawLimit(vL0, vR0, SIM.vL, SIM.vR, dt);
  const v = (SIM.vL + SIM.vR) / 2, om = (SIM.vR - SIM.vL) / SIM.track;
  const px0 = SIM.px, pz0 = SIM.pz, th0 = SIM.th;
  SIM.th += om * dt;
  SIM.px += -Math.sin(SIM.th) * v * dt;
  SIM.pz += -Math.cos(SIM.th) * v * dt;
  if (SIM.arenaKind === "sumo" && SIM.outTimer > 0) { SIM.fallV = (SIM.fallV || 0) + 9810 * dt; SIM.fall = Math.min(50, (SIM.fall || 0) + SIM.fallV * dt); }
  simApplyPose();
  simLightFollow();
  if (SIM.arenaKind === "sumo" && SIM.opp) { simOppStep(dt); simSumoContact(); simApplyPose(); }
  if (SIM.arenaKind !== "none" && !SIM.roundOver) SIM.roundT += dt;
  // batas arena
  const b = SIM.bounds, cs = simCorners();
  if (SIM.arenaKind === "sumo" && b) {
    if (SIM.outTimer === 0 && cs.some(q => Math.hypot(q.x, q.z) > b.r)) SIM.outTimer = 1;
    const o = SIM.opp;
    if (o && !o.out && simObbCorners(o.x, o.z, o.th).some(q => Math.hypot(q.x, q.z) > b.r)) o.out = true;
    const po = SIM.outTimer > 0, oo = !!(o && o.out);
    if (po || oo) {
      SIM.roundOver = true;
      SIM.msg = !o ? "KELUAR DOHYO! Tekan RESET." : (po && oo ? "SERI! Keduanya keluar. Tekan RESET." : (po ? "KALAH! Keluar dohyo. Tekan RESET." : "MENANG! Lawan keluar dohyo. Tekan RESET."));
    }
  } else if (b && b.type === "rect") {
    const lim = SIM.arenaKind === "lf" ? 1e9 : 1;
    if (cs.some(q => Math.abs(q.x) > b.hx || Math.abs(q.z) > b.hz)) {
      SIM.px = px0; SIM.pz = pz0; SIM.th = th0; SIM.vL *= 0.2; SIM.vR *= 0.2; simApplyPose();
    }
  }
  simWheelsUpdate(dt, inp, vL0, vR0, v, om);
  if (SIM.arenaKind === "lf" && SIM.lfPts) simLapUpdate(dt);
  // bola soccer
  const bl = SIM.ball;
  if (bl && SIM.bounds) {
    const r = SIM.ballR, hx = SIM.bounds.hx - r, hz = SIM.bounds.hz - r;
    bl.x += bl.vx * dt; bl.z += bl.vz * dt;
    const damp = Math.exp(-0.9 * dt); bl.vx *= damp; bl.vz *= damp;
    if (bl.x > hx) { bl.x = hx; bl.vx = -Math.abs(bl.vx) * 0.6; } if (bl.x < -hx) { bl.x = -hx; bl.vx = Math.abs(bl.vx) * 0.6; }
    if (bl.z > hz) { bl.z = hz; bl.vz = -Math.abs(bl.vz) * 0.6; } if (bl.z < -hz) { bl.z = -hz; bl.vz = Math.abs(bl.vz) * 0.6; }
    const s = Math.sin(SIM.th), c = Math.cos(SIM.th), dx = bl.x - robotGroup.position.x, dz = bl.z - robotGroup.position.z;
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    const cx = Math.max(-SIM.hw, Math.min(SIM.hw, lx)), cz = Math.max(-SIM.hl, Math.min(SIM.hl, lz));
    let nx = lx - cx, nz = lz - cz, dist = Math.hypot(nx, nz);
    if (dist < r) {
      if (dist < 1e-6) { nx = 0; nz = -1; dist = 1; }
      nx /= dist; nz /= dist;
      const wnx = nx * c + nz * s, wnz = -nx * s + nz * c;               // normal di koordinat dunia
      bl.x += wnx * (r - dist); bl.z += wnz * (r - dist);
      const rvx = bl.vx + Math.sin(SIM.th) * v, rvz = bl.vz + Math.cos(SIM.th) * v, vn = rvx * wnx + rvz * wnz;
      if (vn < 0) { bl.vx -= 1.5 * vn * wnx; bl.vz -= 1.5 * vn * wnz; }
    }
    SIM.ballMesh.position.set(bl.x, r, bl.z);
    SIM.ballMesh.rotation.x += (bl.vz * dt) / r; SIM.ballMesh.rotation.z -= (bl.vx * dt) / r;
  }
  // kamera
  const cm = $("simCamSel").value;
  if (cm !== "free") {
    camState.target.x += (SIM.px - camState.target.x) * Math.min(1, dt * 6);
    camState.target.z += (SIM.pz - camState.target.z) * Math.min(1, dt * 6);
    if (cm === "chase") {
      let d = SIM.th - camState.theta; d = Math.atan2(Math.sin(d), Math.cos(d));
      camState.theta += d * Math.min(1, dt * 3);
    }
    updateCameraTransform();
  }
  const deg = ((SIM.th * 180 / Math.PI) % 360 + 360) % 360;
  simUpdateHud(v, om, deg, vmax);
  if (SIM.arenaKind === "sumo" && SIM.opp) $("simStat").textContent += ` · Ronde ${SIM.roundT.toFixed(1)} s`;
  $("simMsg").textContent = SIM.msg;
}
// ===== Roda berputar + jejak ban (visual; selip = permintaan traksi mendekati μ·g·beban roda) =====
const SIM_TRAIL_MAX = 3000;
function simCollectWheels() {
  const key = layerGroups.wheels.children.length + ":" + (layerGroups.wheels.children[0] ? layerGroups.wheels.children[0].uuid : "");
  if (SIM.wheelsKey === key) return;
  SIM.wheelsKey = key;
  SIM.wheels = layerGroups.wheels.children.filter(c => c.userData && c.userData.simWheel).map(c => ({ m: c, side: c.userData.simWheel.side, r: c.userData.simWheel.r || 20, w: c.userData.simWheel.w || 15, q0: c.quaternion.clone(), ang: 0, prev: null }));
}
function simWheelsRestore() {
  (SIM.wheels || []).forEach(w => { try { w.m.quaternion.copy(w.q0); } catch (_) {} });
  SIM.wheels = []; SIM.wheelsKey = null;
}
function simTrailsInit() {
  simTrailsDispose();
  const pos = new Float32Array(SIM_TRAIL_MAX * 12), idx = [];
  for (let i = 0; i < SIM_TRAIL_MAX; i++) { const o = i * 4; idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setIndex(idx);
  const mat = new THREE.MeshBasicMaterial({ color: 0x050608, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; mesh.renderOrder = 2;
  scene.add(mesh);
  SIM.trail = { mesh, geo, pos, n: 0 };
}
function simTrailsDispose() {
  const t = SIM.trail; if (!t) return;
  scene.remove(t.mesh); try { t.geo.dispose(); t.mesh.material.dispose(); } catch (_) {}
  SIM.trail = null;
}
function simTrailsClear() {
  const t = SIM.trail; if (!t) return;
  t.pos.fill(0); t.n = 0; t.geo.attributes.position.needsUpdate = true;
  (SIM.wheels || []).forEach(w => { w.prev = null; });
}
function simTrailsAddQuad(x0, z0, x1, z1, hw) {
  const t = SIM.trail; if (!t) return;
  const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz); if (L < 1e-6) return;
  const px = -dz / L * hw, pz = dx / L * hw, y = 1.8, o = (t.n % SIM_TRAIL_MAX) * 12, P = t.pos;
  P[o] = x0 + px; P[o + 1] = y; P[o + 2] = z0 + pz; P[o + 3] = x0 - px; P[o + 4] = y; P[o + 5] = z0 - pz;
  P[o + 6] = x1 + px; P[o + 7] = y; P[o + 8] = z1 + pz; P[o + 9] = x1 - px; P[o + 10] = y; P[o + 11] = z1 - pz;
  t.n++; t.dirty = true;
}
function simWheelsUpdate(dt, inp, vL0, vR0, v, om) {
  simCollectWheels();
  if (!SIM.wheels.length) return;
  const aTr = SIM.mu * 9810 * SIM.load, s = Math.sin(SIM.th), c = Math.cos(SIM.th), gp = robotGroup.position;
  const latSlip = Math.abs(v * om) >= 0.85 * SIM.mu * 9810 && Math.abs(v) > 60;
  const ax = new THREE.Vector3(1, 0, 0), qx = SIM.qTmp || (SIM.qTmp = new THREE.Quaternion());
  SIM.wheels.forEach(w => {
    const vw = w.side === "L" ? SIM.vL : SIM.vR, vw0 = w.side === "L" ? vL0 : vR0;
    w.ang -= vw * dt / w.r;                                           // maju (−Z) = putaran negatif terhadap sumbu X
    qx.setFromAxisAngle(ax, w.ang); w.m.quaternion.copy(qx).multiply(w.q0);   // putar di sumbu X robot (tidak terpengaruh flip kiri/kanan)
    const lx = w.m.position.x, lz = w.m.position.z, wx = gp.x + lx * c + lz * s, wz = gp.z - lx * s + lz * c;
    const slip = (Math.abs(vw - vw0) / Math.max(1e-6, dt) >= 0.85 * aTr && Math.abs(vw) > 60) || (inp.brake && Math.abs(vw0) > 120) || latSlip;
    if (slip && SIM.outTimer === 0) {
      if (w.prev) { const d = Math.hypot(wx - w.prev.x, wz - w.prev.z); if (d >= 3) { simTrailsAddQuad(w.prev.x, w.prev.z, wx, wz, w.w * 0.4); w.prev = { x: wx, z: wz }; } }
      else w.prev = { x: wx, z: wz };
    } else w.prev = null;
  });
  const t = SIM.trail; if (t && t.dirty) { t.geo.attributes.position.needsUpdate = true; t.dirty = false; }
}

// ===== Lawan Sumo =====
function simObbCorners(cx, cz, th) {
  const s = Math.sin(th), c = Math.cos(th), out = [];
  [[-SIM.hw, -SIM.hl], [SIM.hw, -SIM.hl], [SIM.hw, SIM.hl], [-SIM.hw, SIM.hl]].forEach(([lx, lz]) => out.push({ x: cx + lx * c + lz * s, z: cz - lx * s + lz * c }));
  return out;
}
function simObbOverlap(a, b) {
  const axes = []; [a, b].forEach(q => { const s = Math.sin(q.th), c = Math.cos(q.th); axes.push([c, -s], [s, c]); });
  let best = null;
  for (const n of axes) {
    const ra = (A, B) => { const s = Math.sin(A.th), c = Math.cos(A.th); return SIM.hw * Math.abs(n[0] * c - n[1] * s) + SIM.hl * Math.abs(n[0] * s + n[1] * c); };
    const dist = (b.x - a.x) * n[0] + (b.z - a.z) * n[1], ov = ra(a) + ra(b) - Math.abs(dist);
    if (ov <= 0) return null;
    if (!best || ov < best.depth) best = { depth: ov, nx: dist < 0 ? -n[0] : n[0], nz: dist < 0 ? -n[1] : n[1] };
  }
  return best;
}
function simOppBuild() {
  simOppDispose();
  const hw = SIM.bodyHw || SIM.hw - 8, hl = SIM.hl, g = new THREE.Group();
  const mat = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const add = (geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(hw * 2, 20, hl * 2), mat(0xdc2626, 0.5, 0.15), 0, 16, 0);
  add(new THREE.BoxGeometry(hw * 1.5, 6, hl * 1.2), mat(0x7f1d1d, 0.5, 0.2), 0, 29, hl * 0.1);
  add(new THREE.BoxGeometry(hw * 2 + 6, 12, 4), mat(0x94a3b8, 0.35, 0.6), 0, 8, -hl - 2);       // pisau depan
  [[-1, -0.55], [1, -0.55], [-1, 0.55], [1, 0.55]].forEach(([sx, fz]) => { const geo = new THREE.CylinderGeometry(14, 14, 12, 20); geo.rotateZ(Math.PI / 2); add(geo, mat(0x111827, 0.8, 0.1), sx * (hw + 4), 14, fz * hl); });
  scene.add(g);
  SIM.opp = { g, x: 0, z: -150, th: Math.PI, vL: 0, vR: 0, fall: 0, fallV: 0, out: false };
  simOppApply();
}
function simOppDispose() {
  const o = SIM.opp; if (!o) return;
  scene.remove(o.g); o.g.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.material) m.material.dispose(); });
  SIM.opp = null;
}
function simOppApply() { const o = SIM.opp; if (!o) return; o.g.position.set(o.x, -o.fall, o.z); o.g.rotation.y = o.th; }
function simOppStep(dt) {
  const o = SIM.opp; if (!o) return;
  let tL = 0, tR = 0;
  if (!o.out && !SIM.roundOver) {
    const R = (SIM.bounds && SIM.bounds.r) || 410, dc = Math.hypot(o.x, o.z), fx = -Math.sin(o.th), fz = -Math.cos(o.th), pc = robotGroup.position;
    let tx = pc.x - o.x, tz = pc.z - o.z, base = 0.85;
    if (dc > R - SIM.hl - 55) { tx = -o.x; tz = -o.z; base = 0.55; }          // dekat tepi dohyo: kembali ke tengah
    const len = Math.hypot(tx, tz) || 1; tx /= len; tz /= len;
    const cross = fx * tz - fz * tx, dot = fx * tx + fz * tz, ang = Math.atan2(-cross, dot);   // ang > 0: target di kiri
    const turn = Math.max(-1, Math.min(1, ang * 1.8)), thr = base * Math.max(0.25, dot), vm = SIM.vmax * SIM.oppScale;
    tL = Math.max(-1, Math.min(1, thr - turn * 0.55)) * vm; tR = Math.max(-1, Math.min(1, thr + turn * 0.55)) * vm;
    o.cmd = Math.abs(thr);
  } else o.cmd = 0;
  o.vL = simWheelStep(o.vL, tL, false, dt); o.vR = simWheelStep(o.vR, tR, false, dt);
  const v = (o.vL + o.vR) / 2, om = (o.vR - o.vL) / SIM.track;
  o.th += om * dt; o.x += -Math.sin(o.th) * v * dt; o.z += -Math.cos(o.th) * v * dt;
  if (o.out) { o.fallV += 9810 * dt; o.fall = Math.min(50, o.fall + o.fallV * dt); }
  simOppApply();
}
function simSumoContact() {
  const o = SIM.opp; if (!o || o.out || SIM.outTimer > 0) return;
  const pc = robotGroup.position, hit = simObbOverlap({ x: pc.x, z: pc.z, th: SIM.th }, { x: o.x, z: o.z, th: o.th });
  if (!hit) return;
  // dorong: gaya tiap robot = gaya dorong efektif × gas × kesejajaran arah hadap dengan normal kontak; yang lebih kuat mendorong yang lain lebih jauh
  const fpx = -Math.sin(SIM.th), fpz = -Math.cos(SIM.th), fox = -Math.sin(o.th), foz = -Math.cos(o.th);
  const thrP = Math.max(0.15, Math.abs(SIM.vL + SIM.vR) / 2 / Math.max(1, SIM.vmax)), thrO = Math.max(0.15, o.cmd || 0);
  const alP = Math.max(0.05, fpx * hit.nx + fpz * hit.nz), alO = Math.max(0.05, -(fox * hit.nx + foz * hit.nz));
  const Fp = SIM.thrust * thrP * alP, Fo = SIM.thrust * SIM.oppScale * thrO * alO, share = Fp / (Fp + Fo + 1e-9);
  SIM.px -= hit.nx * hit.depth * (1 - share); SIM.pz -= hit.nz * hit.depth * (1 - share);
  o.x += hit.nx * hit.depth * share; o.z += hit.nz * hit.depth * share;
  simOppApply();
}

// ===== Auto Line Follower: sensor array + PID + lap timer =====
function simSensorMarkersBuild() {
  simSensorMarkersDispose();
  SIM.sensMarks = [];
  for (let i = 0; i < SIM.sensN; i++) {
    const lx = SIM.sensN > 1 ? -SIM.sensW / 2 + i * SIM.sensW / (SIM.sensN - 1) : 0;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.2, 14), new THREE.MeshBasicMaterial({ color: 0x64748b }));
    m.position.set(lx, 1.4, SIM.sensZ); robotGroup.add(m); SIM.sensMarks.push(m);
  }
}
function simSensorMarkersDispose() {
  (SIM.sensMarks || []).forEach(m => { robotGroup.remove(m); try { m.geometry.dispose(); m.material.dispose(); } catch (_) {} });
  SIM.sensMarks = [];
}
function simLfSensors() {
  const n = SIM.sensN, w = SIM.sensW, s = Math.sin(SIM.th), c = Math.cos(SIM.th), gp = robotGroup.position, out = [];
  for (let i = 0; i < n; i++) { const lx = n > 1 ? -w / 2 + i * w / (n - 1) : 0, lz = SIM.sensZ; out.push({ x: gp.x + lx * c + lz * s, z: gp.z - lx * s + lz * c, lx }); }
  return out;
}
function simLineDist(x, z) {
  const P = SIM.lfPts, n = P.length; let best = 1e9, bi = 0;
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz;
    let t = L2 > 0 ? ((x - a.x) * dx + (z - a.z) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t));
    const d = Math.hypot(x - (a.x + t * dx), z - (a.z + t * dz));
    if (d < best) { best = d; bi = i; }
  }
  return { d: best, idx: bi };
}
// Kecepatan dasar awal auto LF dari radius tikungan terkecil: v = √(0,6·μ·g·R) (agar tidak melewati batas traksi ban)
function simLfDefaults() {
  const P = SIM.lfPts, M = P.length, st = 4; let rmin = 1e9;
  for (let i = 0; i < M; i++) {
    const a = P[i], b = P[(i + st) % M], c = P[(i + 2 * st) % M];
    const ab = Math.hypot(b.x - a.x, b.z - a.z), bc = Math.hypot(c.x - b.x, c.z - b.z), ca = Math.hypot(a.x - c.x, a.z - c.z), ar2 = Math.abs((b.x - a.x) * (c.z - a.z) - (b.z - a.z) * (c.x - a.x));
    if (ar2 > 1e-6) rmin = Math.min(rmin, ab * bc * ca / (2 * ar2));
  }
  SIM.lfRmin = rmin;
  const vSafe = Math.sqrt(0.6 * SIM.mu * 9810 * rmin), pct = Math.max(10, Math.min(80, Math.round(100 * vSafe / SIM.vmax / 5) * 5)); SIM.lfBaseDef = pct;
  const el = document.getElementById("pidBase"); if (el && !SIM.pidBaseTouched) el.value = pct;
}
function simPidParams() {
  const g = id => { const el = document.getElementById(id); const v = el ? parseFloat(el.value) : NaN; return Number.isFinite(v) ? v : 0; };
  return { kp: g("pidKp"), ki: g("pidKi"), kd: g("pidKd"), base: Math.max(5, Math.min(100, g("pidBase") || 55)) };
}
// Perhitungan PID murni (dipakai simulasi langsung dan optimasi headless)
function simPidCompute(P, on, lxs, sensW, st, dt) {
  let sum = 0, cnt = 0;
  for (let i = 0; i < on.length; i++) if (on[i]) { sum += lxs[i]; cnt++; }
  let e;
  if (cnt) { e = (sum / cnt) / (sensW / 2); st.lostT = 0; st.lastE = e; }
  else { st.lostT += dt; e = (st.lastE >= 0 ? 1 : -1) * 1.25; }          // garis hilang: belok keras ke sisi terakhir
  st.I = Math.max(-1, Math.min(1, st.I + e * dt));
  const dE = dt > 0 ? (e - st.prev) / dt : 0; st.prev = e;
  const u = P.kp * e + P.ki * st.I + P.kd * dE, b = P.base / 100 * (1 - 0.4 * Math.min(1, Math.abs(e)));   // melambat di tikungan
  st.e = e; st.u = u;
  return { tl: Math.max(-1, Math.min(1, b + u)), tr: Math.max(-1, Math.min(1, b - u)) };
}
function simAutoControl(dt) {
  const P = simPidParams(), ss = simLfSensors(), rd = [], lxs = [];
  ss.forEach(p => { rd.push(simLineDist(p.x, p.z).d <= 11); lxs.push(p.lx); });
  const rdT = rd.slice(); rd.splice(0, rd.length, ...simSensorFilter(rdT, dt, SIM.sensBuf || (SIM.sensBuf = []), Math.random));   // noise/latensi
  const st = { I: SIM.pidI, prev: SIM.pidPrev, lastE: SIM.lastE, lostT: SIM.lostT };
  const o = simPidCompute(P, rd, lxs, SIM.sensW, st, dt);
  SIM.pidI = st.I; SIM.pidPrev = st.prev; SIM.lastE = st.lastE; SIM.lostT = st.lostT; SIM.pidE = st.e; SIM.pidU = st.u;
  (SIM.sensMarks || []).forEach((m, i) => { try { m.material.color.setHex(rd[i] ? 0x22c55e : 0x64748b); } catch (_) {} });
  const el = document.getElementById("simPidSens"); if (el) el.textContent = rd.map(x => x ? "●" : "○").join("");
  return o;
}
function simLapUpdate(dt) {
  const pc = robotGroup.position, near = simLineDist(pc.x, pc.z), n = SIM.lfPts.length;
  if (near.d <= 120) {                                                          // progres lintasan kumulatif (tahan terhadap simpangan sesaat)
    let dl = near.idx - SIM.lapIdxPrev; if (dl > n / 2) dl -= n; if (dl < -n / 2) dl += n;
    SIM.lapProg = (SIM.lapProg || 0) + dl; SIM.lapIdxPrev = near.idx;
    if (SIM.lapProg >= n) { SIM.lap++; SIM.lastLap = SIM.lapT; if (!SIM.bestLap || SIM.lapT < SIM.bestLap) SIM.bestLap = SIM.lapT; SIM.lapT = 0; SIM.lapProg -= n; }
    else if (SIM.lapProg < -n * 0.5) SIM.lapProg = 0;
  }
  SIM.lapT += dt;
  const el = document.getElementById("simPidLap");
  if (el) el.textContent = `Lap ${SIM.lap} · ${SIM.lapT.toFixed(1)} s · Terakhir ${SIM.lastLap ? SIM.lastLap.toFixed(1) + " s" : "—"} · Terbaik ${SIM.bestLap ? SIM.bestLap.toFixed(1) + " s" : "—"}` + (SIM.lostT > 0.4 ? " · garis hilang" : "");
}

// ===== Optimasi parameter Line Follower: simulasi headless (tanpa render) =====
function simNearWin(x, z, P, i0, win) {
  const n = P.length; let best = 1e18, bi = i0;
  for (let k = -win; k <= win; k++) {
    let i = (i0 + k) % n; if (i < 0) i += n;
    const a = P[i], b = P[(i + 1) % n], dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz;
    let t = L2 > 0 ? ((x - a.x) * dx + (z - a.z) * dz) / L2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const ex = x - (a.x + t * dx), ez = z - (a.z + t * dz), d2 = ex * ex + ez * ez;
    if (d2 < best) { best = d2; bi = i; }
  }
  SIM._ni = bi; return Math.sqrt(best);
}
// Satu putaran penuh tanpa render. Mengembalikan waktu lap, simpangan (RMS e), hilang garis, kegetaran kendali, dan porsi selip.
function simLfRun(P, vmax, maxT, dtIn) {
  const pts = SIM.lfPts, n = pts.length, N = SIM.sensN, W = SIM.sensW, sz = SIM.sensZ, piv = SIM.pivotZ, dt = dtIn || 1 / 60, S = SIM.start, WIN = 60;
  const lxs = [], on = new Array(N), muG = SIM.mu * 9810;
  for (let i = 0; i < N; i++) lxs.push(N > 1 ? -W / 2 + i * W / (N - 1) : 0);
  let px = S.x, pz = S.z, th = S.th, vL = 0, vR = 0, idx = 0, prog = 0, T = 0, lost = 0, off = 0, sE = 0, sDu = 0, uPrev = 0, slip = 0, steps = 0, lapT = Infinity;
  const st = { I: 0, prev: 0, lastE: 0, lostT: 0 }, sbuf = [], srng = simRngSeed(7);
  while (T < maxT) {
    const s = Math.sin(th), c = Math.cos(th), gx = px - piv * s, gz = pz - piv * c;
    let cnt = 0;
    for (let i = 0; i < N; i++) {
      const wx = gx + lxs[i] * c + sz * s, wz = gz - lxs[i] * s + sz * c;
      on[i] = simNearWin(wx, wz, pts, idx, WIN) <= 11; if (on[i]) cnt++;
    }
    const o = simPidCompute(P, simSensorFilter(on, dt, sbuf, srng), lxs, W, st, dt);
    if (!cnt) lost += dt;
    sE += st.e * st.e; sDu += Math.abs(st.u - uPrev); uPrev = st.u; steps++;
    const vL0 = vL, vR0 = vR;
    vL = simWheelStep(vL, o.tl * vmax, false, dt); vR = simWheelStep(vR, o.tr * vmax, false, dt);
    [vL, vR] = simYawLimit(vL0, vR0, vL, vR, dt);
    const v = (vL + vR) / 2, om = (vR - vL) / SIM.track;
    th += om * dt; px += -Math.sin(th) * v * dt; pz += -Math.cos(th) * v * dt;
    if (Math.abs(v * om) > 0.95 * muG) slip += dt;
    let dc = simNearWin(px, pz, pts, idx, WIN);
    if (dc > 150) dc = simNearWin(px, pz, pts, idx, n >> 1);
    let dl = SIM._ni - idx; if (dl > n / 2) dl -= n; if (dl < -n / 2) dl += n;
    prog += dl; idx = SIM._ni; T += dt;
    off = dc > 40 ? off + dt : 0;
    if (off > 1.0 || prog < -n * 0.2) break;
    if (prog >= n) { lapT = T; break; }
  }
  return { ok: lapT < Infinity, lapT, T, lost, rmsE: Math.sqrt(sE / Math.max(1, steps)), chat: sDu / Math.max(1, steps), slipF: slip / Math.max(T, dt), prog: Math.max(0, prog) / n };
}
function simLfRunRobust(P, vmax, maxT) {       // uji ketahanan: gesekan ban −20%, frame drop (1/30 s), layar 120 Hz (1/120 s)
  const mu = SIM.mu, bk = SIM.brakeAcc; let ok = true, lost = 0;
  const one = (m, dt) => {
    try { SIM.mu = mu * m; SIM.brakeAcc = Math.max(SIM.acc, SIM.mu * 9810 * SIM.load); const r = simLfRun(P, vmax, maxT, dt); if (!r.ok) ok = false; lost = Math.max(lost, r.lost); }
    finally { SIM.mu = mu; SIM.brakeAcc = bk; }
  };
  one(0.8, 1 / 60); one(1, 1 / 30); one(1, 1 / 120);
  return { ok: ok && lost <= 0.5, lost };
}
const OPT_MODES = { stab: { w1: 3, w2: 1.0, lp: 200 }, bal: { w1: 1.5, w2: 0.5, lp: 80 }, fast: { w1: 0.3, w2: 0, lp: 25 } };
function simLfScore(r, m) {
  if (!r.ok) return 1e6 - r.prog * 1e5 + r.lost;
  return r.lapT * (1 + m.w1 * r.rmsE + m.w2 * Math.min(4, r.chat / 0.05) + 4 * r.slipF) + m.lp * r.lost;
}
let simOptBusy = false;
async function simLfOptimize() {
  if (simOptBusy || SIM.arenaKind !== "lf" || !SIM.lfPts || !SIM.start) return;
  simOptBusy = true;
  const res = document.getElementById("optRes"), btn = document.getElementById("optGo"), top = document.getElementById("optTop");
  btn.disabled = true; top.innerHTML = "";
  const tick = () => new Promise(r => setTimeout(r, 0));
  try {
    const mode = OPT_MODES[document.getElementById("optMode").value] || OPT_MODES.bal;
    const vmax = SIM.vmax * (parseFloat($("simSpdSlider").value) || 100) / 100, cur = simPidParams();
    const base0 = Math.max(10, Math.min(80, SIM.lfBaseDef || cur.base)), clampB = v => Math.max(10, Math.min(90, Math.round(v / 5) * 5));
    const baseline = simLfRun(cur, vmax, 90), maxT = Math.min(90, baseline.ok ? baseline.lapT * 2.5 + 5 : 60);
    const jobs = [], bases = [...new Set([0.6, 0.8, 1, 1.25, 1.6, 2.0].map(m => clampB(base0 * m)))];
    for (const b of bases) for (const kp of [0.5, 0.8, 1.2, 1.8, 2.6, 3.6]) for (const kd of [0, 0.03, 0.06, 0.1, 0.16, 0.25]) jobs.push({ kp, ki: 0, kd, base: b });
    const out = [], seen = new Set(), key = q => [q.kp, q.ki, q.kd, q.base].map(v => +v.toFixed(3)).join("|");
    const runJobs = async (list, label, from, to) => {
      for (let i = 0; i < list.length; i++) {
        const q = list[i], k = key(q); if (seen.has(k)) continue; seen.add(k);
        const r = simLfRun(q, vmax, maxT); out.push({ P: q, r, s: simLfScore(r, mode) });
        if (i % 6 === 5) { res.textContent = `${label} ${Math.round(from + (to - from) * (i + 1) / list.length)}%`; await tick(); }
      }
    };
    await runJobs(jobs, "Mencari…", 0, 70);
    out.sort((x, y) => x.s - y.s);
    const b0 = out[0].P, ref = [];
    for (const mk of [0.8, 0.9, 1.1, 1.25]) for (const md of [0.7, 0.85, 1.15, 1.4]) for (const mb of [0.9, 1, 1.1]) for (const ki of [0, 0.05])
      ref.push({ kp: +(b0.kp * mk).toFixed(2), ki, kd: +(b0.kd > 0 ? b0.kd * md : (md > 1 ? 0.02 : 0)).toFixed(3), base: clampB(b0.base * mb) });
    await runJobs(ref, "Menyempurnakan…", 70, 95);
    out.sort((x, y) => x.s - y.s);
    const modeKey = document.getElementById("optMode").value, cand = out.filter(t => t.r.ok).slice(0, 12);
    cand.forEach(t => { t.rb = simLfRunRobust(t.P, vmax, maxT); t.rbOk = t.rb.ok; });
    let ordered = cand.slice();
    if (modeKey !== "fast") {                                   // Stabil/Seimbang: utamakan yang tahan uji; Seimbang boleh selisih ≤15% dari yang tercepat
      const rob = cand.filter(t => t.rbOk), lim = cand.length ? cand[0].s * 1.15 : 0;
      const pick = modeKey === "stab" ? rob : rob.filter(t => t.s <= lim);
      ordered = (pick.length ? pick : rob).concat(cand.filter(t => !(pick.length ? pick : rob).includes(t)));
    }
    const topN = ordered.slice(0, 3);
    if (!topN.length) { res.textContent = "Tidak ada parameter yang menyelesaikan lintasan ini. Coba lintasan yang lebih landai atau kecepatan maks lebih rendah."; return; }
    const f = q => `Kp ${q.kp} · Ki ${q.ki} · Kd ${q.kd} · Dasar ${q.base}%`;
    const apply = t => {
      const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
      set("pidKp", t.P.kp); set("pidKi", t.P.ki); set("pidKd", t.P.kd); set("pidBase", t.P.base); SIM.pidBaseTouched = true;
      simResetPose();
      if (typeof showToast === "function") showToast("Parameter diterapkan: " + f(t.P));
    };
    const best = topN[0];
    const d = baseline.ok ? Math.round(100 * (best.r.lapT - baseline.lapT) / baseline.lapT) : null;
    res.textContent = `${f(best.P)} → lap ≈ ${best.r.lapT.toFixed(1)} s` + (baseline.ok ? ` (saat ini ${baseline.lapT.toFixed(1)} s, ${d > 0 ? "+" : ""}${d}%)` : " (pengaturan saat ini tidak menyelesaikan lintasan)") +
      ` · simpangan ${best.r.rmsE.toFixed(2)} · hilang garis ${best.r.lost.toFixed(1)} s · uji ketahanan (μ −20%, frame drop): ${best.rbOk ? "lolos" : "tidak lolos"}. Hasil perkiraan model simulator.`;
    topN.forEach((t, i) => {
      if (!t.r.ok) return;
      const bt = document.createElement("button"); bt.textContent = `#${i + 1} ${t.r.lapT.toFixed(1)}s${t.rbOk ? " ✓" : ""}`; bt.title = f(t.P);
      bt.onclick = () => { apply(t); res.textContent = f(t.P) + ` → lap ≈ ${t.r.lapT.toFixed(1)} s (diterapkan)`; }; top.appendChild(bt);
    });
    apply(best);
  } catch (e) { res.textContent = "Gagal: " + (e && e.message || e); }
  finally { btn.disabled = false; simOptBusy = false; }
}

// ===== Lintasan manual: gambar / unggah =====
const TRK_KEY = "robocad3d_lftrack_v1", TRK_SEL = "robocad3d_lftracksel_v1", TRK = { draft: null, raw: [], drawing: false, s: 1, dpr: 1, info: "", err: false };
function trkDist(a, b) { return Math.hypot(a[0] - b[0], a[1] - b[1]); }
function trkLen(p) { let L = 0; for (let i = 0; i < p.length; i++) L += trkDist(p[i], p[(i + 1) % p.length]); return L; }
function trkResample(p, step) {
  const n = p.length, cum = [0]; for (let i = 0; i < n; i++) cum.push(cum[i] + trkDist(p[i], p[(i + 1) % n]));
  const L = cum[n], m = Math.max(8, Math.round(L / step)), out = []; let j = 0;
  for (let k = 0; k < m; k++) {
    const d = k * L / m; while (j < n - 1 && cum[j + 1] < d) j++;
    const a = p[j], b = p[(j + 1) % n], sg = (cum[j + 1] - cum[j]) || 1, t = Math.max(0, Math.min(1, (d - cum[j]) / sg));
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}
function trkSmooth(p, passes) {
  for (let k = 0; k < passes; k++) { const n = p.length; p = p.map((q, i) => { const a = p[(i - 1 + n) % n], b = p[(i + 1) % n]; return [(a[0] + 2 * q[0] + b[0]) / 4, (a[1] + 2 * q[1] + b[1]) / 4]; }); }
  return p;
}
function trkChaikin(p) {
  const out = [], n = p.length; for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; out.push([.75 * a[0] + .25 * b[0], .75 * a[1] + .25 * b[1]], [.25 * a[0] + .75 * b[0], .25 * a[1] + .75 * b[1]]); }
  return out;
}
function trkMinRadius(p) {
  const n = p.length, st = 4; let r = 1e9;
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + st) % n], c = p[(i + 2 * st) % n], ab = trkDist(a, b), bc = trkDist(b, c), ca = trkDist(c, a), ar2 = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
    if (ar2 > 1e-6) r = Math.min(r, ab * bc * ca / (2 * ar2));
  }
  return r;
}
function trkSelfCross(p) {
  const q = []; for (let i = 0; i < p.length; i += 3) q.push(p[i]); const n = q.length;
  const ccw = (a, b, c) => (c[1] - a[1]) * (b[0] - a[0]) > (b[1] - a[1]) * (c[0] - a[0]);
  for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) {
    if (i === 0 && j === n - 1) continue;
    const a = q[i], b = q[(i + 1) % n], c = q[j], d = q[(j + 1) % n];
    if (ccw(a, c, d) !== ccw(b, c, d) && ccw(a, b, c) !== ccw(a, b, d)) return true;
  }
  return false;
}
// raw: titik [x,z] (mm). Hasil: titik rapat 6 mm tertutup + peringatan
function trkProcess(raw, o) {
  o = o || {}; let p = []; raw.forEach(q => { if (!p.length || trkDist(p[p.length - 1], q) > 0.5) p.push(q); });
  if (p.length < 4) return { err: "Terlalu sedikit titik. Gambar garis yang lebih panjang." };
  const warn = [], gap = trkDist(p[0], p[p.length - 1]);
  if (gap > 80 && !o.noGap) warn.push(`ujung tidak bertemu (${gap.toFixed(0)} mm), ditutup otomatis`);
  p = trkResample(p, o.chaikin === false ? 6 : 15);
  if (o.chaikin !== false) { p = trkSmooth(p, o.smooth == null ? 3 : o.smooth); p = trkChaikin(trkChaikin(p)); p = trkResample(p, 6); }
  const L = trkLen(p); if (L < 600) return { err: `Lintasan terlalu pendek (${L.toFixed(0)} mm, minimal 600 mm).` };
  const rmin = trkMinRadius(p), cross = trkSelfCross(p);
  if (rmin < 35) warn.push(`tikungan terlalu tajam (radius ${rmin.toFixed(0)} mm, garis 20 mm)`);
  if (cross) warn.push("lintasan berpotongan sendiri");
  if (L > 12000) warn.push("lintasan sangat panjang");
  return { pts: p, warn, len: L, rmin, cross };
}
function trkFit(p, fitMm) {
  let x0 = 1e18, x1 = -1e18, z0 = 1e18, z1 = -1e18; p.forEach(q => { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[1]); z1 = Math.max(z1, q[1]); });
  const w = Math.max(1e-6, x1 - x0), h = Math.max(1e-6, z1 - z0), sc = Math.min(fitMm / Math.max(w, h), 1600 / w, 1100 / h), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  return p.map(q => [(q[0] - cx) * sc, (q[1] - cz) * sc]);
}
function trkFromJson(text) {
  const j = JSON.parse(text), a = Array.isArray(j) ? j : (j.points || j.pts || j.track);
  if (!Array.isArray(a)) throw new Error("JSON harus berupa [[x,y],…] atau {points:[…]}");
  const p = a.map(q => Array.isArray(q) ? [+q[0], +q[1]] : [+q.x, +(q.z !== undefined ? q.z : q.y)]).filter(q => Number.isFinite(q[0]) && Number.isFinite(q[1]));
  if (p.length < 4) throw new Error("Titik kurang dari 4"); return p;
}
function trkFromSvg(text) {
  const doc = new DOMParser().parseFromString(text, "image/svg+xml");
  if (doc.querySelector("parsererror")) throw new Error("SVG tidak valid");
  const els = [...doc.querySelectorAll("path,polyline,polygon")]; if (!els.length) throw new Error("SVG tidak berisi path, polyline, atau polygon");
  const holder = document.createElement("div"); holder.style.cssText = "position:absolute;left:-9999px;top:0;width:0;height:0;overflow:hidden";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); holder.appendChild(svg); document.body.appendChild(holder);
  let best = null, bl = 0;
  try {
    els.forEach(el => {
      const c = document.importNode(el, true); svg.appendChild(c); const pts = []; let L = 0;
      if (c.tagName.toLowerCase() === "path") { L = c.getTotalLength(); const m = Math.max(40, Math.min(1200, Math.round(L / 3))); for (let i = 0; i < m; i++) { const q = c.getPointAtLength(L * i / m); pts.push([q.x, q.y]); } }
      else { const nums = (c.getAttribute("points") || "").trim().split(/[\s,]+/).map(Number).filter(Number.isFinite); for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]); L = trkLen(pts); }
      if (L > bl && pts.length >= 4) { bl = L; best = pts; }
    });
  } finally { holder.remove(); }
  if (!best) throw new Error("Tidak ada garis yang bisa dibaca di SVG"); return best;
}
async function trkFromImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error("Gambar tidak bisa dibaca")); im.src = url; });
    const sc = Math.min(1, 420 / Math.max(img.width, img.height)), w = Math.max(8, Math.round(img.width * sc)), h = Math.max(8, Math.round(img.height * sc));
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const cx = cv.getContext("2d"); cx.fillStyle = "#fff"; cx.fillRect(0, 0, w, h); cx.drawImage(img, 0, 0, w, h);
    const d = cx.getImageData(0, 0, w, h).data, g = new Uint8Array(w * h), hist = new Array(256).fill(0);
    for (let i = 0; i < w * h; i++) { const v = Math.round(0.299 * d[4 * i] + 0.587 * d[4 * i + 1] + 0.114 * d[4 * i + 2]); g[i] = v; hist[v]++; }
    let sum = 0; for (let t = 0; t < 256; t++) sum += t * hist[t];
    let wB = 0, sB = 0, mx = -1, thr = 128; for (let t = 0; t < 256; t++) { wB += hist[t]; if (!wB) continue; const wF = w * h - wB; if (!wF) break; sB += t * hist[t]; const mB = sB / wB, mF = (sum - sB) / wF, v = wB * wF * (mB - mF) * (mB - mF); if (v > mx) { mx = v; thr = t; } }
    let dark = 0; for (let i = 0; i < w * h; i++) if (g[i] <= thr) dark++;
    const lineDark = dark <= w * h - dark, m = new Uint8Array(w * h); for (let i = 0; i < w * h; i++) m[i] = (lineDark ? g[i] <= thr : g[i] > thr) ? 1 : 0;
    for (let x = 0; x < w; x++) { m[x] = 0; m[(h - 1) * w + x] = 0; } for (let y = 0; y < h; y++) { m[y * w] = 0; m[y * w + w - 1] = 0; }
    let changed = true, guard = 0;
    while (changed && guard++ < 60) {
      changed = false;
      for (let pass = 0; pass < 2; pass++) {
        const del = [];
        for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
          const i = y * w + x; if (!m[i]) continue;
          const p2 = m[i - w], p3 = m[i - w + 1], p4 = m[i + 1], p5 = m[i + w + 1], p6 = m[i + w], p7 = m[i + w - 1], p8 = m[i - 1], p9 = m[i - w - 1], B = p2 + p3 + p4 + p5 + p6 + p7 + p8 + p9;
          if (B < 2 || B > 6) continue;
          const seq = [p2, p3, p4, p5, p6, p7, p8, p9, p2]; let A = 0; for (let k = 0; k < 8; k++) if (!seq[k] && seq[k + 1]) A++;
          if (A !== 1) continue;
          if (pass === 0) { if (p2 * p4 * p6 || p4 * p6 * p8) continue; } else { if (p2 * p4 * p8 || p2 * p6 * p8) continue; }
          del.push(i);
        }
        if (del.length) { changed = true; del.forEach(i => { m[i] = 0; }); }
      }
    }
    let total = 0, start = -1; for (let i = 0; i < w * h; i++) if (m[i]) { total++; if (start < 0) start = i; }
    if (total < 20) throw new Error("Garis tidak ditemukan. Pakai gambar garis gelap di latar terang.");
    const vis = new Uint8Array(w * h), order = [start]; vis[start] = 1; let cur = start;
    const nb = [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1];
    for (;;) { let nx = -1; for (const o of nb) { const j = cur + o; if (j >= 0 && j < w * h && m[j] && !vis[j]) { nx = j; break; } } if (nx < 0) break; vis[nx] = 1; order.push(nx); cur = nx; }
    const cov = order.length / total; if (cov < 0.6) throw new Error("Garis tidak terbaca sebagai satu lintasan tertutup (ada percabangan atau lebih dari satu garis).");
    const warn = []; if (cov < 0.85) warn.push(`hanya ${Math.round(cov * 100)}% garis terbaca (ada cabang)`);
    return { pts: order.map(i => [i % w, Math.floor(i / w)]), warn };
  } finally { URL.revokeObjectURL(url); }
}
function trkMsg(html, err) { TRK.info = html; TRK.err = !!err; const el = document.getElementById("trkInfo"); if (el) { el.innerHTML = html; el.classList.toggle("err", !!err); } }
function trkShowInfo(r, extra) {
  const warn = (r.warn || []).concat(extra || []);
  trkMsg(`Panjang ${(r.len / 1000).toFixed(2)} m · radius min ${r.rmin > 9999 ? "—" : r.rmin.toFixed(0) + " mm"}` + (warn.length ? ` · <span class="w">⚠ ${warn.join("; ")}</span>` : " · ✓ siap dipakai"));
}
function simTrkIsOpen() { const m = document.getElementById("trkModal"); return !!(m && m.classList.contains("show")); }
function trkLayout() {
  const cv = document.getElementById("trkCv"), W = Math.max(280, Math.min(window.innerWidth - 20, (window.innerHeight - 110) * 1700 / 1200)), H = W * 1200 / 1700, dpr = Math.min(2, window.devicePixelRatio || 1);
  cv.style.width = W + "px"; cv.style.height = H + "px"; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); TRK.s = W / 1700; TRK.dpr = dpr;
}
function trkRender() {
  const cv = document.getElementById("trkCv"), g = cv.getContext("2d"), s = TRK.s, d = TRK.dpr, X = x => (x + 850) * s, Y = z => (z + 600) * s;
  g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = "#f2f2ef"; g.fillRect(0, 0, 1700 * s, 1200 * s);
  g.strokeStyle = "rgba(0,0,0,.06)"; g.lineWidth = 1; for (let x = -800; x <= 800; x += 100) { g.beginPath(); g.moveTo(X(x), 0); g.lineTo(X(x), 1200 * s); g.stroke(); } for (let z = -600; z <= 600; z += 100) { g.beginPath(); g.moveTo(0, Y(z)); g.lineTo(1700 * s, Y(z)); g.stroke(); }
  const path = (p, close) => { g.beginPath(); p.forEach((q, i) => { i ? g.lineTo(X(q[0]), Y(q[1])) : g.moveTo(X(q[0]), Y(q[1])); }); if (close) g.closePath(); };
  if (TRK.draft) {
    g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = "#0b0b0c"; g.lineWidth = Math.max(2, 20 * s); path(TRK.draft, true); g.stroke();
    const a = TRK.draft[0], b = TRK.draft[Math.min(3, TRK.draft.length - 1)], ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    g.save(); g.translate(X(a[0]), Y(a[1])); g.rotate(ang); g.fillStyle = "#dc2626"; g.fillRect(-4 * s, -35 * s, 14 * s, 70 * s); g.fillStyle = "#16a34a"; g.beginPath(); g.moveTo(70 * s, 0); g.lineTo(35 * s, -22 * s); g.lineTo(35 * s, 22 * s); g.fill(); g.restore();
  }
  if (TRK.raw.length > 1) { g.strokeStyle = "#2563eb"; g.lineWidth = 2; g.lineJoin = "round"; path(TRK.raw, false); g.stroke(); }
}
function simTrkOpen() {
  const m = document.getElementById("trkModal"); m.classList.add("show");
  SIM.pad.up = SIM.pad.down = SIM.pad.left = SIM.pad.right = false;
  trkLayout(); TRK.raw = []; TRK.draft = SIM.customTrack ? SIM.customTrack.map(a => a.slice()) : null;
  if (TRK.draft) { const r = { len: trkLen(TRK.draft), rmin: trkMinRadius(TRK.draft), warn: [] }; trkShowInfo(r); } else trkMsg("Gambar lintasan tertutup dengan jari atau mouse. Unggah: SVG, JSON [[x,y],…], atau foto/gambar garis gelap di latar terang.");
  trkRender();
}
function simTrkClose() { document.getElementById("trkModal").classList.remove("show"); TRK.drawing = false; }
function trkClear() { TRK.draft = null; TRK.raw = []; trkMsg("Kanvas dikosongkan. Gambar lintasan baru."); trkRender(); }
function trkSetDraft(r, extra) {
  if (r.err) { TRK.draft = null; trkMsg(r.err, true); } else { TRK.draft = r.pts; trkShowInfo(r, extra); }
  TRK.raw = []; trkRender();
}
function trkTemplate(kind) {
  const pts = [];
  if (kind === "oval") { for (let i = 0; i < 160; i++) { const t = i / 160 * Math.PI * 2; pts.push([650 * Math.cos(t), 380 * Math.sin(t)]); } }
  else { const hx = 650, hz = 380, r = 170; const c = [[hx - r, -hz + r, -Math.PI / 2], [hx - r, hz - r, 0], [-hx + r, hz - r, Math.PI / 2], [-hx + r, -hz + r, Math.PI]]; c.forEach(([cx, cz, a0]) => { for (let k = 0; k <= 14; k++) { const a = a0 + k / 14 * Math.PI / 2; pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); } }); }
  trkSetDraft(trkProcess(pts, { chaikin: false, noGap: true }));
}
async function trkUpload(inp) {
  const f = inp.files && inp.files[0]; inp.value = ""; if (!f) return;
  trkMsg("Memproses " + f.name + "…");
  try {
    const nm = f.name.toLowerCase(); let raw, opts, extra = [];
    if (/\.json$/.test(nm) || f.type === "application/json") { raw = trkFromJson(await f.text()); opts = { chaikin: false }; }
    else if (/\.svg$/.test(nm) || f.type === "image/svg+xml") { raw = trkFromSvg(await f.text()); opts = { chaikin: false }; }
    else { const r = await trkFromImage(f); raw = r.pts; extra = r.warn; opts = { smooth: 4, chaikin: true }; }
    const fit = Math.max(300, Math.min(1600, parseFloat(document.getElementById("trkFit").value) || 1400));
    trkSetDraft(trkProcess(trkFit(raw, fit), opts), extra);
  } catch (e) { trkMsg("Gagal: " + (e && e.message || e), true); }
}
function trkApply() {
  if (!TRK.draft) { trkMsg("Belum ada lintasan. Gambar atau unggah dulu.", true); return; }
  SIM.customTrack = TRK.draft.map(a => [Math.round(a[0] * 10) / 10, Math.round(a[1] * 10) / 10]); SIM.trackSel = "custom";
  try { localStorage.setItem(TRK_KEY, JSON.stringify(SIM.customTrack)); localStorage.setItem(TRK_SEL, "custom"); } catch (_) {}
  trkSyncSel(); simTrkClose();
  if (SIM.arenaKind === "lf") { simClearArena(); simBuildArena("lf"); }
}
function trkSyncSel() {
  const sel = document.getElementById("trkSel"); if (!sel) return;
  sel.options[1].disabled = !(SIM.customTrack && SIM.customTrack.length >= 20); sel.value = SIM.trackSel === "custom" && !sel.options[1].disabled ? "custom" : "default";
}
function simTrkSel(v) {
  SIM.trackSel = v === "custom" && SIM.customTrack ? "custom" : "default";
  try { localStorage.setItem(TRK_SEL, SIM.trackSel); } catch (_) {}
  if (SIM.arenaKind === "lf") { simClearArena(); simBuildArena("lf"); }
}
function simLfCustomBuild(g, std, box) {
  const P = SIM.customTrack.map(a => ({ x: a[0], z: a[1] })), n = P.length, hw = 10, pos = [], idx = [];
  for (let i = 0; i < n; i++) {
    const a = P[(i - 1 + n) % n], b = P[(i + 1) % n]; let tx = b.x - a.x, tz = b.z - a.z; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
    const nx = tz, nz = -tx; pos.push(P[i].x + nx * hw, 0.7, P[i].z + nz * hw, P[i].x - nx * hw, 0.7, P[i].z - nz * hw);
    const aa = 2 * i, bb = aa + 1, cc = 2 * ((i + 1) % n), dd = cc + 1; idx.push(aa, bb, cc, bb, dd, cc);
  }
  const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
  const line = new THREE.Mesh(geo, std({ color: 0x0b0b0c, roughness: 0.6, metalness: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); line.receiveShadow = true; g.add(line);
  SIM.lfPts = P; simLfDefaults();
  let tx = P[1].x - P[0].x, tz = P[1].z - P[0].z; const L = Math.hypot(tx, tz) || 1; tx /= L; tz /= L;
  const sl = box(70, 0.4, 14, P[0].x, 1.4, P[0].z, std({ color: 0xdc2626, roughness: 0.6 })); sl.rotation.y = Math.atan2(tx, tz);
  SIM.start = { x: P[0].x, z: P[0].z, th: Math.atan2(-tx, -tz) };
  SIM.bounds = { type: "rect", hx: 850, hz: 600 };
}
(function initTrk() {
  try { const t = JSON.parse(localStorage.getItem(TRK_KEY) || "null"); if (Array.isArray(t) && t.length >= 20 && t.every(q => Array.isArray(q) && Number.isFinite(q[0]) && Number.isFinite(q[1]))) SIM.customTrack = t; SIM.trackSel = (localStorage.getItem(TRK_SEL) === "custom" && SIM.customTrack) ? "custom" : "default"; } catch (_) { SIM.trackSel = "default"; }
  trkSyncSel();
  const cv = document.getElementById("trkCv"); if (!cv) return;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / TRK.s - 850, (e.clientY - r.top) / TRK.s - 600]; };
  cv.addEventListener("pointerdown", e => { e.preventDefault(); TRK.drawing = true; TRK.draft = null; TRK.raw = [pt(e)]; try { cv.setPointerCapture(e.pointerId); } catch (_) {} trkRender(); });
  cv.addEventListener("pointermove", e => { if (!TRK.drawing) return; const q = pt(e), l = TRK.raw[TRK.raw.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) * TRK.s >= 3) { TRK.raw.push(q); trkRender(); } });
  const end = () => { if (!TRK.drawing) return; TRK.drawing = false; if (TRK.raw.length < 8) { TRK.raw = []; trkMsg("Garis terlalu pendek. Gambar lintasan tertutup.", true); trkRender(); return; } trkSetDraft(trkProcess(TRK.raw, { smooth: 3, chaikin: true })); };
  cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
  window.addEventListener("resize", () => { if (simTrkIsOpen()) { trkLayout(); trkRender(); } });
})();
function simPidAutoMin() {                    // layar pendek: panel ciut otomatis (bisa dibuka lagi dengan klik judulnya)
  const tiny = window.innerHeight < 560, pp = document.getElementById("simPid");
  if (pp && SIM.pidTiny !== tiny) { SIM.pidTiny = tiny; pp.classList.toggle("min", tiny); }
}
window.addEventListener("resize", simPidAutoMin);
function simSyncArenaBtns() {
  simPidAutoMin();
  const lf = SIM.arenaKind === "lf" && SIM.on, sumo = SIM.arenaKind === "sumo" && SIM.on;
  const a = document.getElementById("simBtnAuto"), o = document.getElementById("simBtnOpp"), pp = document.getElementById("simPid");
  if (a) { a.style.display = lf ? "" : "none"; a.classList.toggle("on", !!SIM.auto); }
  if (o) { o.style.display = sumo ? "" : "none"; o.classList.toggle("on", !!SIM.opp); }
  if (pp) pp.classList.toggle("show", lf);
  document.body.classList.toggle("sim-x1", lf || sumo);
}
function simToggleAuto() {
  if (SIM.arenaKind !== "lf") return;
  SIM.auto = !SIM.auto; SIM.pidI = 0; SIM.pidPrev = 0; SIM.lostT = 0;
  Object.keys(SIM.keys).forEach(k => { SIM.keys[k] = false; });
  simSyncArenaBtns();
}
function simToggleOpp() {
  if (SIM.arenaKind !== "sumo") return;
  SIM.oppOn = !SIM.opp;
  if (SIM.oppOn) simOppBuild(); else simOppDispose();
  SIM.roundOver = false; SIM.outTimer = 0; SIM.msg = ""; SIM.fall = 0; SIM.fallV = 0;
  simResetPose(); simSyncArenaBtns();
}
function simSwapPads() {
  const d = $("simDpad"); if (!d) return;
  const on = d.classList.toggle("swap");
  SIM.pad.up = SIM.pad.down = SIM.pad.left = SIM.pad.right = false;
  d.querySelectorAll("span").forEach(c => c.classList.remove("on"));
  try { localStorage.setItem("robocad3d_padswap_v1", on ? "1" : "0"); } catch (_) {}
  if (typeof showToast === "function") showToast(on ? "Pad ditukar: Kiri/Kanan di kiri, Maju/Mundur di kanan" : "Pad: Maju/Mundur di kiri, Kiri/Kanan di kanan");
}
function toggleSimulator(force) {
  const on = typeof force === "boolean" ? force : !SIM.on;
  if (on === SIM.on) return;
  SIM.on = on;
  document.body.classList.toggle("sim-full", on);           // layar penuh khusus simulator
  $("simDpad").classList.toggle("show", on);
  $("btnSimToggle").style.outline = on ? "1px solid var(--accent)" : "";
  camMaxRadius = on ? 4200 : 950;
  onResize3D();
  if (on) {
    closeAllMenus();
    SIM.last = 0; simGMax = 0;
    simSyncBtns(); simEnvOn();
    simBuildArena($("simArenaSel").value);
    if ($("simCamSel").value !== "free") simCamChanged($("simCamSel").value);
  } else {
    simClearArena(); simEnvOff(); simWheelsRestore(); simSyncArenaBtns();
    robotGroup.position.set(0, 0, 0); robotGroup.rotation.y = 0;
    camState.target.set(0, 14, 0); camState.radius = Math.min(camState.radius, 950); updateCameraTransform();
    Object.keys(SIM.keys).forEach(k => { SIM.keys[k] = false; }); Object.keys(SIM.pad).forEach(k => { SIM.pad[k] = false; });
  }
  requestAnimationFrame(() => { onResize3D(); if (on && $("simCamSel").value === "free") simFitView(); });
}
window.addEventListener("resize", () => { if (SIM.on && $("simCamSel").value === "free") simFitView(); });
window.addEventListener("gamepadconnected", () => { SIM.gpOn = true; });
window.addEventListener("gamepaddisconnected", () => { try { SIM.gpOn = [...navigator.getGamepads()].some(g => g); } catch (_) { SIM.gpOn = false; } });
(function initSimInputs() {
  const map = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down", ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right", Space: "brake" };
  const typing = e => /^(INPUT|SELECT|TEXTAREA)$/.test((e.target && e.target.tagName) || "") && e.target.type !== "range";
  window.addEventListener("keydown", e => {
    if (!SIM.on) return;
    if (e.code === "Escape" && simTrkIsOpen()) { simTrkClose(); return; }
    if (typing(e) || simTrkIsOpen()) return;
    if (e.code === "Escape") { toggleSimulator(false); return; }
    if (e.code === "KeyR") { simResetPose(); return; }
    const k = map[e.code]; if (!k) return;
    SIM.keys[k] = true; e.preventDefault();
  });
  window.addEventListener("keyup", e => { const k = map[e.code]; if (k) SIM.keys[k] = false; });
  window.addEventListener("blur", () => Object.keys(SIM.keys).forEach(k => { SIM.keys[k] = false; }));
  document.querySelectorAll("#simBtns button").forEach(btn => {
    const k = btn.dataset.k;
    const down = e => { e.preventDefault(); if (k === "reset") { simResetPose(); return; } if (k === "swap") { simSwapPads(); return; } if (k === "opp") { simToggleOpp(); return; } if (k === "auto") { simToggleAuto(); return; } SIM.pad.brake = true; btn.classList.add("on"); try { btn.setPointerCapture(e.pointerId); } catch (_) {} };
    const up = () => { if (k === "opp" || k === "auto") return; if (k !== "reset" && k !== "swap") SIM.pad.brake = false; btn.classList.remove("on"); };
    btn.addEventListener("pointerdown", down);
    btn.addEventListener("pointerup", up); btn.addEventListener("pointercancel", up); btn.addEventListener("pointerleave", up);
  });
  // Dua pad transparan terpisah (dua ibu jari): Maju/Mundur dan Kiri/Kanan. Posisi keduanya bisa ditukar (⇄).
  const makePad = (el, onDir) => {
    const cells = [...el.querySelectorAll("span")]; let pid = null;
    const set = e => {
      const r = el.getBoundingClientRect();
      const key = onDir((e.clientX - (r.left + r.width / 2)) / (r.width / 2), (e.clientY - (r.top + r.height / 2)) / (r.height / 2));
      cells.forEach(c => c.classList.toggle("on", c.dataset.k === key));
    };
    const end = e => { if (e.pointerId !== pid) return; pid = null; onDir(null, null); cells.forEach(c => c.classList.remove("on")); };
    el.addEventListener("pointerdown", e => { if (!SIM.on || pid !== null) return; e.preventDefault(); pid = e.pointerId; try { el.setPointerCapture(e.pointerId); } catch (_) {} set(e); });
    el.addEventListener("pointermove", e => { if (e.pointerId === pid) set(e); });
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end); el.addEventListener("lostpointercapture", end);
  };
  makePad(document.getElementById("simPadFB"), (ax, ay) => { const P = SIM.pad; if (ax === null) { P.up = P.down = false; return null; } P.up = ay < 0; P.down = !P.up; return P.up ? "up" : "down"; });
  makePad(document.getElementById("simPadLR"), (ax, ay) => { const P = SIM.pad; if (ax === null) { P.left = P.right = false; return null; } P.left = ax < 0; P.right = !P.left; return P.left ? "left" : "right"; });
  try { if (localStorage.getItem("robocad3d_padswap_v1") === "1") document.getElementById("simDpad").classList.add("swap"); } catch (_) {}
})();

function animate3D() {
  requestAnimationFrame(animate3D);
  if (SIM.on) {
    const now = performance.now(), dt = SIM.last ? Math.min(0.05, (now - SIM.last) / 1000) : 0;
    SIM.last = now;
    if (dt > 0) simStep(dt);
  }
  if (opts.spin) {
    camState.theta += 0.005;
    updateCameraTransform();
  }
  renderer.render(scene, camera);
}

initStepperHoldAndDroControls();
setStepPreset("normal");
onResize3D();
reloadFromLocalStorage();
animate3D();
