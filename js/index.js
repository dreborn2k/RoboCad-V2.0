const $ = id => document.getElementById(id),
CANVAS_MONO = '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace',
MOTOR_DB = {
  n20:{name:"N20 Micro Metal",short:"N20",l:24,w:12,h:10,gbLen:9,shaftOffsetZ:5,shaftD:3,holeD:1.8,mountSpan:18,torqueBase:.7,weight:10,form:"cyl"},
  ga12_enc:{name:"GA12-N20 Encoder",short:"GA12-Enc",l:32,w:12,h:10,gbLen:10,shaftOffsetZ:5,shaftD:3,holeD:1.8,mountSpan:18,torqueBase:.8,weight:14,form:"cyl"},
  jga25_370:{name:"JGA25-370",short:"JGA25-370",l:52,w:25,h:25,gbLen:21,shaftOffsetZ:12.5,shaftD:4,holeD:3.2,mountSpan:0,wallBracket:"jga25",torqueBase:2.5,weight:85,form:"cyl"},
  jgb37_520:{name:"JGB37-520",short:"JGB37-520",l:65,w:37,h:37,gbLen:26,shaftOffsetZ:18.5,shaftD:6,holeD:3.2,mountSpan:0,wallBracket:"jgb37",torqueBase:6.5,weight:155,form:"cyl"},
  tt_motor_lurus:{name:"TT Kuning Lurus",short:"TT Lurus",l:18.5,w:65.3,h:22.4,gbLen:36.4,shaftOffsetZ:11.2,shaftD:5.5,holeD:3.2,torqueBase:1.2,weight:30,form:"tt_lurus",mountSpan:0,wallBracket:"tt"},
  tt_motor_siku:{name:"TT Kuning Siku 90°",short:"TT Siku",l:45.1,w:42,h:22.8,gbLen:42,shaftOffsetZ:11.4,shaftD:5.5,holeD:3.2,torqueBase:1.2,weight:32,form:"tt_siku",mountSpan:0,wallBracket:"tt"},
  tt_motor_vertikal:{name:"TT Kuning Vertikal",short:"TT Vertikal",l:18.5,w:22.4,h:65.3,gbLen:36.4,shaftOffsetZ:14.5,shaftD:5.5,holeD:3,torqueBase:1.2,weight:32,form:"tt_vertikal",mountSpan:0,wallBracket:"tt"},
  custom_motor:{name:"Custom Motor",short:"Custom",l:48,w:24,h:24,gbLen:18,shaftOffsetZ:12,shaftD:4,holeD:3.2,mountSpan:0,wallBracket:"custom",torqueBase:2.2,weight:65,form:"cyl"}
},
TIRE_PRESET_DB = {mini_silicone:{dia:32,width:15,type:"silicone"},lf_foam:{dia:34,width:22,type:"foam"},omni_48:{dia:48,width:19,type:"omni"},omni_58:{dia:58,width:26,type:"omni"},yellow_tt:{dia:65,width:26,type:"rubber"}},
TIRE_DB = {silicone:{name:"Silicone High-Grip",short:"Silicone",mu:.92,color:"#10b981",density:.0012},foam:{name:"Foam Ringan",short:"Foam",mu:.68,color:"#38bdf8",density:.0004},rubber:{name:"Rubber Off-road",short:"Rubber",mu:.8,color:"#94a3b8",density:.0011},omni:{name:"Omni Wheel",short:"Omni",mu:.72,color:"#f59e0b",density:.0013}},
BATTERY_CELL_DB = {liion_18650:{name:"18650",cellW:18.4,cellL:65,volt:3.7,weight:46,isPack:false},liion_14500:{name:"14500",cellW:14.5,cellL:50.5,volt:3.7,weight:21,isPack:false},lipo_2s_500:{name:"LiPo 2S 500",cellW:30,cellL:55,volt:7.4,weight:32,isPack:true},lipo_2s_1000:{name:"LiPo 2S 1000",cellW:34,cellL:70,volt:7.4,weight:58,isPack:true},lipo_3s_850:{name:"LiPo 3S 850",cellW:35,cellL:68,volt:11.1,weight:76,isPack:true},aa_nimh:{name:"AA NiMH",cellW:14.5,cellL:50.5,volt:1.2,weight:26,isPack:false}},
MCU_DB = {esp01:{name:"ESP-01",w:14.3,l:24.7,color:"#ec4899",weight:2},esp32_c3:{name:"ESP32-C3",w:18,l:22.5,color:"#ec4899",weight:4},wemos_d1_mini:{name:"WeMos D1 Mini",w:25.6,l:34.2,color:"#ec4899",weight:5},arduino_nano:{name:"Arduino Nano",w:18,l:45,color:"#ec4899",weight:7},esp32_devkit:{name:"ESP32 DevKit",w:28,l:51.5,color:"#ec4899",weight:10},esp32_s3:{name:"ESP32-S3",w:25.4,l:62.7,color:"#ec4899",weight:11},stm32_bp:{name:"STM32 Pill",w:22.8,l:53,color:"#ec4899",weight:8},rpi_pico:{name:"RPi Pico",w:21,l:51,color:"#ec4899",weight:7},arduino_uno:{name:"Arduino Uno",w:53.4,l:68.6,color:"#ec4899",weight:25}},
DRIVER_DB = {drv8833:{name:"DRV8833",w:16,l:18.5,color:"#06b6d4",weight:3},tb6612:{name:"TB6612FNG",w:20.5,l:20.5,color:"#06b6d4",weight:4},mx1508:{name:"MX1508",w:21,l:24.7,color:"#06b6d4",weight:5},l298n:{name:"L298N",w:43,l:43,color:"#06b6d4",weight:26},bts7960:{name:"BTS7960",w:50,l:50,color:"#06b6d4",weight:65}},
REG_DB = {none:{name:"Direct",w:0,l:0,mode:"none",color:"#f97316",weight:0},mt3608:{name:"MT3608 Up",w:17,l:36,mode:"up",color:"#f97316",weight:5},xl6009:{name:"XL6009 Up",w:21,l:43,mode:"up",color:"#f97316",weight:11},lm2596:{name:"LM2596 Down",w:21,l:43,mode:"down",color:"#f97316",weight:11},mini360:{name:"Mini-360 Buck",w:11,l:17,mode:"down",color:"#f97316",weight:3},pololu_5v:{name:"Pololu S7V7",w:11.4,l:17.8,mode:"both",color:"#f97316",weight:3}},
STORAGE_LAST_KEY = "robocad2d_last_active_v1",
STORAGE_LIBRARY_KEY = "robocad2d_saved_library_v1",
STORAGE_CLOUD_CFG_KEY = "robocad2d_cloud_cfg_v1",
MAX_UNDO = 12;

let asmSkipNextParamUndo = false, assemblyAxleConstraintMode = "none";
let currentProjectName = "Soccer_4WD_Default",
selectedCompKey = "battery",
activeMainTabKey = "sasis",
mobileSheetCollapsed = false,
state = {},
importedChassisPolygon = null,
dxfFreshStart = false,
geom = {},
auditTimer = null,
lastAuditResults = [];

const mobileSubTabIndex = { sasis: 0, penggerak: 0, elektronik: 0, layout: 0 },
undoStack = [],
layers = {dim:true,elec:true,cog:true,ortho:true,grid:true,cleanBlueprint:false},
compTransform = {battery:{x:0,y:24,rot:0,deck:"lower"},mcu:{x:-22,y:-20,rot:0,deck:"lower"},driver:{x:22,y:-12,rot:0,deck:"lower"},driver2:{x:22,y:-36,rot:0,deck:"lower"},reg:{x:0,y:-62,rot:90,deck:"lower"}},
view = {zoom:2.1,baseFitZoom:2.1,panX:0,panY:0,mode:"none",dragTarget:null,dragOffsetX:0,dragOffsetY:0,lastX:0,lastY:0,pinchDist:0,userAdjusted:false},
canvas = $("cadCanvas"),
ctx = canvas.getContext("2d");

let verticalWalls = [],
selectedWallId = null,
selectedWallPointIdx = 0,
wallDrawActive = false,
wallJoyPanMode = false,
wallDraftPoints = [],
wallDraftAligns = [],
wallDrawAlign = "center",
wallEditSegIdx = -1,
wallCursor = {x:0,y:0},
wallGridStep = 5,
wallSnapChassis = true,
wallSnappedActive = false,
wallSnapSegment = null;
let redoStack = [], osnapOn = true, osnapHover = null, osnapFrozen = null, measureMode = false, measurePts = [], measureDown = null, objFlash = null, objSel = null, objPanelSig = "", objGroupsOpen = {}, cadHoverWorld = { x: 0, y: 0 }, cadHoverRaf = 0;
let customPads = null, cpSel = -1, cpSpSel = -1, cpMode = "none", cpDraft = [], cpDrag = null;
let chGridSnap = true, chSel = new Set(), chMulti = false, chBlank = false, customChassisPoly = null, chDrawActive = false, chSelPt = -1, chSnapNote = "", customChassisConstraints = [], assemblyConstraints = [];

function hexToRgba(hex, alpha = 0.28) {
  const clean = (hex || "#10b981").replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map(c => c + c).join("") : clean.padEnd(6, "0");
  const num = parseInt(full, 16);
  return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
}

function toggleDropdown(menuId, event) {
  if (event) event.stopPropagation();
  const menu = $(menuId), wasOpen = menu.classList.contains("open");
  closeDropdowns();
  if (!wasOpen) menu.classList.add("open");
}
function closeDropdowns() { document.querySelectorAll(".dropdown-menu").forEach(m => m.classList.remove("open")); document.querySelectorAll(".mb-btn.open").forEach(b => b.classList.remove("open")); }
/* Menu bar gaya Office: klik membuka, lalu geser ke menu lain cukup dengan hover (desktop) */
function mbSync() {
  const on = { dim: layers.dim, elec: layers.elec, cog: layers.cog, ortho: layers.ortho, grid: layers.grid, blueprint: layers.cleanBlueprint, snap: osnapOn, objects: !!($("objPanel") && $("objPanel").classList.contains("visible")) };
  document.querySelectorAll(".mb-menu [data-chk]").forEach(b => b.classList.toggle("on", !!on[b.dataset.chk]));
}
function mbOpen(id) {
  closeDropdowns(); const m = $(id); if (!m) return; const btn = document.querySelector(`.mb-btn[data-menu="${id}"]`);
  mbSync(); m.classList.add("open"); if (btn) btn.classList.add("open");
  const r = (btn || m).getBoundingClientRect();
  m.style.maxHeight = (window.innerHeight - r.bottom - 8) + "px";
  m.style.left = Math.max(4, Math.min(r.left, window.innerWidth - m.offsetWidth - 4)) + "px"; m.style.top = (r.bottom + 1) + "px";
}
function mbToggle(id, ev) { if (ev) ev.stopPropagation(); const m = $(id); if (m && m.classList.contains("open")) closeDropdowns(); else mbOpen(id); }
document.addEventListener("mouseover", e => { const b = e.target.closest && e.target.closest(".mb-btn"); if (b && !b.classList.contains("open") && document.querySelector(".mb-btn.open")) mbOpen(b.dataset.menu); });
function menuDeleteSel() {
  if (objSel && objSel.type) return objDelete(objSel.type, objSel.id);
  if (typeof selectedWallId !== "undefined" && selectedWallId) return deleteSelectedWall();
  showToast("Pilih dinding atau pad terlebih dahulu (lewat Browser Objek atau klik di kanvas).");
}
window.addEventListener("click", () => { closeDropdowns(); const vm = $("viewMenu"); if (vm) vm.classList.remove("open"); });
function toggleViewMenu(e) {
  if (e) e.stopPropagation(); closeDropdowns(); const vm = $("viewMenu"); if (!vm) return;
  const open = !vm.classList.contains("open"); vm.classList.toggle("open", open);
  if (open) { const r = $("pillView").getBoundingClientRect(); vm.style.position = "fixed"; vm.style.zIndex = "300"; vm.style.top = (r.bottom + 4) + "px"; vm.style.left = "auto"; vm.style.right = Math.max(4, window.innerWidth - r.right) + "px"; if (typeof mbSync === "function") mbSync(); }
}

/* ============================================================================
   MOBILE BOTTOM SHEET, HORIZONTAL SUB-TABS & THUMB STEPPERS
   ============================================================================ */
function setMobileSheetCollapsed(collapsed) {
  mobileSheetCollapsed = Boolean(collapsed);
  const panel = $("panelSettings");
  if (!panel) return;
  panel.classList.toggle("sheet-collapsed", mobileSheetCollapsed);
  if (window.innerWidth < 768) {
    setTimeout(() => { resizeCanvas(); if (!view.userAdjusted) fitView(true); }, 260);
  }
}

function toggleMobileSheetCollapse() { setMobileSheetCollapsed(!mobileSheetCollapsed); }

function selectMobileSubTab(tabKey, subIdx) {
  mobileSubTabIndex[tabKey] = subIdx;
  const pane = $("pane_" + tabKey);
  if (!pane) return;
  const boxes = [...pane.querySelectorAll(":scope > .section-box")];
  boxes.forEach((box, idx) => box.classList.toggle("mobile-sub-active", idx === subIdx));
  const strip = $("subPillStrip");
  if (strip) [...strip.querySelectorAll(".sub-pill-btn")].forEach((btn, idx) => btn.classList.toggle("active", idx === subIdx));
  const activeBox = boxes[subIdx];
  const titleEl = $("drawerActiveCatTitle");
  if (activeBox && titleEl) titleEl.textContent = activeBox.querySelector(".section-title span")?.textContent || activeBox.dataset.subLabel || "Pengaturan";
}

function buildMobileSubPills(tabKey) {
  const strip = $("subPillStrip"), pane = $("pane_" + tabKey);
  if (!strip || !pane) return;
  const boxes = [...pane.querySelectorAll(":scope > .section-box")];
  const activeIdx = Math.min(mobileSubTabIndex[tabKey] || 0, Math.max(0, boxes.length - 1));
  strip.innerHTML = boxes.map((box, idx) => {
    const lbl = box.dataset.subLabel || box.querySelector(".section-title span")?.textContent || `Bagian ${idx + 1}`;
    return `<button type="button" class="sub-pill-btn ${idx === activeIdx ? "active" : ""}" onclick="selectMobileSubTab('${tabKey}', ${idx})">${lbl}</button>`;
  }).join("");
  selectMobileSubTab(tabKey, activeIdx);
}

function switchMainTab(tabKey) {
  const wasSameTab = activeMainTabKey === tabKey;
  activeMainTabKey = tabKey;
  if (window.innerWidth < 768) {
    if (mobileSheetCollapsed) setMobileSheetCollapsed(false);
    else if (wasSameTab) { setMobileSheetCollapsed(true); return; }
  }
  ["sasis","penggerak","elektronik","layout"].forEach(k => {
    const b = $("navTab_" + k), p = $("pane_" + k);
    if (b) b.classList.toggle("active", k === tabKey);
    if (p) p.classList.toggle("active", k === tabKey);
  });
  buildMobileSubPills(tabKey);
}

function enhanceNumberInputsWithSteppers() {
  document.querySelectorAll('.tab-scroll input[type="number"]').forEach(inp => {
    if (inp.parentElement && inp.parentElement.classList.contains("stepper-wrap")) return;
    if (inp.parentElement && inp.parentElement.style && inp.parentElement.style.gridTemplateColumns) return;
    const wrap = document.createElement("div");
    wrap.className = "stepper-wrap";
    inp.parentNode.insertBefore(wrap, inp);
    const btnMinus = document.createElement("button"); btnMinus.type = "button"; btnMinus.className = "step-btn"; btnMinus.textContent = "−";
    const btnPlus = document.createElement("button"); btnPlus.type = "button"; btnPlus.className = "step-btn"; btnPlus.textContent = "+";
    const applyDelta = sign => {
      const step = parseFloat(inp.dataset.step) || parseFloat(inp.step) || 1;
      const cur = parseFloat(inp.value) || 0;
      const minV = inp.min !== "" ? parseFloat(inp.min) : -99999;
      const maxV = inp.max !== "" ? parseFloat(inp.max) : 99999;
      const decimals = (String(step).split(".")[1] || "").length;
      inp.value = Math.max(minV, Math.min(maxV, +(cur + sign * step).toFixed(decimals)));
      inp.dispatchEvent(new Event("input", { bubbles: true }));
    };
    btnMinus.addEventListener("click", () => applyDelta(-1));
    btnPlus.addEventListener("click", () => applyDelta(1));
    wrap.appendChild(btnMinus); wrap.appendChild(inp); wrap.appendChild(btnPlus);
  });
}

function pushUndoSnapshot() {
  if (typeof proSkipUndoPush !== "undefined" && proSkipUndoPush) return;
  try {
    const snap = JSON.stringify(serializeDesign(currentProjectName));
    if (undoStack.length && undoStack[undoStack.length - 1] === snap) return;
    undoStack.push(snap); redoStack.length = 0;
    if (undoStack.length > MAX_UNDO) undoStack.shift();
  } catch (e) {}
}

function undoAction() {
  if (!undoStack.length) return showToast("Tidak ada riwayat perubahan untuk di-Undo.");
  try { redoStack.push(JSON.stringify(serializeDesign(currentProjectName))); if (redoStack.length > MAX_UNDO) redoStack.shift(); } catch (e) {}
  try { loadDesignPayload(JSON.parse(undoStack.pop()), "↩️ Perubahan dibatalkan (Undo)", false); } catch (e) {}
}

function hideCtxBar() {
  $("ctxCompBar").classList.remove("visible");
  const cb = $("cursorBadge");
  if (cb && window.innerWidth >= 768) cb.style.display = "block";
}

function getEffectiveCompDeck(key) {
  if (!state || !state.stackedChassis) return "lower";
  const tf = compTransform[key] || {};
  if (tf.deck === "upper" || tf.deck === "lower") return tf.deck;
  return key === "battery" ? "lower" : "upper";
}

function syncDeckControlsUI() {
  const isStacked = Boolean(state && state.stackedChassis);
  const deckRow = $("compDeckRow"), deckSel = $("compDeckSelect"), ctxBtn = $("ctxDeckToggleBtn");
  const curDeck = getEffectiveCompDeck(selectedCompKey);
  if (deckRow) deckRow.style.display = isStacked ? "flex" : "none";
  if (deckSel) deckSel.value = curDeck;
  if (ctxBtn) {
    ctxBtn.style.display = isStacked ? "inline-flex" : "none";
    ctxBtn.textContent = curDeck === "upper" ? "Deck 2 ▲" : "Deck 1 ▼";
  }
}

function setSelectedCompDeck(newDeck) {
  if (!state || !state.stackedChassis) return;
  const targetDeck = newDeck === "upper" ? "upper" : "lower";
  pushUndoSnapshot();
  compTransform[selectedCompKey].deck = targetDeck;
  syncDeckControlsUI(); computeGeometry(); renderCAD(); autoSaveLastState();
  showToast(`📐 ${getCompDimensions(selectedCompKey).label} dipindah ke ${targetDeck === "upper" ? "Deck 2 (Atas)" : "Deck 1 (Bawah)"}`);
}
function onCompDeckChange() { const sel = $("compDeckSelect"); if (sel) setSelectedCompDeck(sel.value); }
function toggleSelectedCompDeck() { setSelectedCompDeck(getEffectiveCompDeck(selectedCompKey) === "upper" ? "lower" : "upper"); }

function showCtxBar(key) {
  const names = {battery:"🔋 Baterai",mcu:"🧠 MCU",driver:"🔌 Driver 1",driver2:"🔌 Driver 2",reg:"⚡ Regulator"};
  $("ctxCompLabel").textContent = names[key] || key;
  syncDeckControlsUI();
  $("ctxCompBar").classList.add("visible");
  const cb = $("cursorBadge");
  if (cb) cb.style.display = "none";
  if (window.innerWidth < 768 && !mobileSheetCollapsed) setMobileSheetCollapsed(true);
}

function getLfCasterMetrics(lfM) {
  const {headBackY,headDepth,neckHalfW,barHalfW,isCurved,evalArcOffsetY} = lfM,
  pattern = state.lfCasterPattern || "rect_4",
  offsetY = Math.max(2, state.lfCasterOffsetY !== undefined ? state.lfCasterOffsetY : 11),
  pitchX = Math.max(2, state.lfCasterPitchX !== undefined ? state.lfCasterPitchX : 15),
  pitchY = Math.max(2, state.lfCasterPitchY !== undefined ? state.lfCasterPitchY : 15),
  boltDia = Math.max(1.2, state.lfCasterBoltDia !== undefined ? state.lfCasterBoltDia : 3),
  centerDia = Math.max(0, state.lfCasterCenterDia !== undefined ? state.lfCasterCenterDia : 8),
  effectiveHeadBackCenterY = headBackY + (isCurved ? evalArcOffsetY(0) : 0),
  centerY = +(effectiveHeadBackCenterY - offsetY).toFixed(3),
  hx = pitchX / 2, hy = pitchY / 2, boltPoints = [];

  if (pattern === "side_2") boltPoints.push({x:-hx,y:centerY},{x:hx,y:centerY});
  else if (pattern === "front_2") boltPoints.push({x:0,y:centerY+hy},{x:0,y:centerY-hy});
  else if (pattern === "tri_3") boltPoints.push({x:0,y:centerY+hy},{x:-hx,y:centerY-hy},{x:hx,y:centerY-hy});
  else boltPoints.push({x:-hx,y:centerY+hy},{x:hx,y:centerY+hy},{x:hx,y:centerY-hy},{x:-hx,y:centerY-hy});

  let minY = centerY - centerDia / 2, maxY = centerY + centerDia / 2, maxAbsX = centerDia / 2;
  boltPoints.forEach(pt => {
    minY = Math.min(minY, pt.y - boltDia / 2);
    maxY = Math.max(maxY, pt.y + boltDia / 2);
    maxAbsX = Math.max(maxAbsX, Math.abs(pt.x) + boltDia / 2);
  });
  const availHalfW = minY >= effectiveHeadBackCenterY ? barHalfW : neckHalfW;
  return {
    pattern, offsetY, pitchX, pitchY, boltDia, centerDia, centerY, boltPoints, minY, maxY, maxAbsX,
    isOverflowFront: maxY > effectiveHeadBackCenterY + headDepth - 2,
    isOverflowSide: maxAbsX > availHalfW - 1.5,
    safeNeckClearanceY: minY - 3.5
  };
}

function getLfMetrics() {
  const L = state.L || 148, W = state.W || 108, hl = L / 2, hw = W / 2,
  headDepth = Math.max(12, Math.min(36, state.lfHeadDepth || 18)),
  neckLength = Math.max(20, Math.min(140, state.sensorOverhang || 62)),
  deckLength = Math.max(36, Math.min(Math.max(36, L - headDepth - 12), state.lfDeckLength || 68)),
  deckBottomY = -hl, deckTopY = deckBottomY + deckLength,
  headFrontY = deckTopY + neckLength + headDepth, headBackY = headFrontY - headDepth,
  totalLength = +(deckLength + neckLength + headDepth).toFixed(1),
  neckHalfW = Math.max(9, Math.min(hw - 8, (state.lfNeckWidth || 30) / 2)),
  sensorBarW = Math.max((neckHalfW + 10) * 2, state.sensorBarWidth || 96), barHalfW = sensorBarW / 2,
  isCurved = state.sensorShape === "curved",
  cDir = state.sensorCurveDir === "backward" ? -1 : 1,
  curveDeg = isCurved ? Math.max(5, Math.min(180, state.sensorCurveDeg || 90)) : 0;

  let curveSag = 0, arcRadius = 0, halfTheta = 0;
  if (isCurved && curveDeg > 0) {
    halfTheta = (curveDeg * Math.PI) / 360;
    arcRadius = barHalfW / Math.sin(halfTheta);
    curveSag = arcRadius * (1 - Math.cos(halfTheta)) * cDir;
  }

  const frontApexOffset = isCurved && curveDeg > 0 ? Math.max(0, curveSag) : 0,
  evalArcOffsetY = xPos => {
    if (!isCurved || curveDeg <= 0) return 0;
    const cx = Math.max(-barHalfW, Math.min(barHalfW, xPos));
    return (Math.sqrt(Math.max(0, arcRadius * arcRadius - cx * cx)) - arcRadius * Math.cos(halfTheta)) * cDir - frontApexOffset;
  },
  baseLf = {
    deckBottomY, deckTopY, headBackY, headFrontY, deckLength, neckLength, headDepth, totalLength,
    neckHalfW, sensorBarW, barHalfW, isCurved, cDir, curveDeg, curveSag, arcRadius, halfTheta,
    evalArcOffsetY, tipFrontY: headFrontY + Math.max(0, -curveSag)
  };
  baseLf.caster = getLfCasterMetrics(baseLf);
  return baseLf;
}

function getBatteryPackSpec() {
  const cell = BATTERY_CELL_DB[state.batteryType] || BATTERY_CELL_DB.liion_18650,
  count = cell.isPack ? 1 : (parseInt(state.batteryCount) || 2),
  layout = cell.isPack ? "single_pack" : (state.batteryLayout || "side_by_side"),
  padW = cell.isPack ? 0 : 4.2, padL = cell.isPack ? 0 : 5;
  let w = cell.cellW, l = cell.cellL;
  if (!cell.isPack) {
    if (layout === "side_by_side") { w = cell.cellW * count + padW; l = cell.cellL + padL; }
    else if (layout === "end_to_end") { w = cell.cellW + padW; l = cell.cellL * count + padL; }
    else { w = cell.cellW * Math.ceil(count / 2) + padW; l = cell.cellL * (count > 1 ? 2 : 1) + padL; }
  }
  return {
    w, l, totalVolt: +(cell.volt * count).toFixed(1),
    weight: Math.round(cell.weight * count + (cell.isPack ? 0 : 8 * count)),
    label: cell.isPack ? cell.name : `${count}× ${cell.name}`, count, layout, cell
  };
}

const COMP_KEYS = ["battery", "mcu", "driver", "driver2", "reg"];
function normalizeCompTransform(raw, fallback = {}) {
  const src = raw && typeof raw === "object" ? raw : {};
  const num = (v, d, limit = 5000) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(-limit, Math.min(limit, n)) : d;
  };
  const rotRaw = num(src.rot, num(fallback.rot, 0), 36000);
  const rot = ((Math.round(rotRaw / 90) * 90) % 360 + 360) % 360;
  const deck = src.deck === "upper" || src.deck === "lower" ? src.deck : (fallback.deck === "upper" ? "upper" : "lower");
  return { x: +num(src.x, num(fallback.x, 0)).toFixed(3), y: +num(src.y, num(fallback.y, 0)).toFixed(3), rot, deck };
}
function normalizeAllCompTransforms(raw = compTransform) {
  COMP_KEYS.forEach(key => { compTransform[key] = normalizeCompTransform(raw && raw[key], compTransform[key] || { x: 0, y: 0, rot: 0, deck: key === "battery" ? "lower" : "upper" }); });
  return compTransform;
}
function rectsOverlap(a, b, gap = 0) {
  if (!a || !b || ![a.xMin,a.xMax,a.yMin,a.yMax,b.xMin,b.xMax,b.yMin,b.yMax].every(Number.isFinite)) return false;
  const g = Math.max(0, Number.isFinite(Number(gap)) ? Number(gap) : 0);
  return a.xMin < b.xMax + g && a.xMax > b.xMin - g && a.yMin < b.yMax + g && a.yMax > b.yMin - g;
}
function findMotorBoxCollisions(boxes) {
  const list = Array.isArray(boxes) ? boxes : [], hits = [];
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      if (!a || !b || a.id === b.id) continue;
      if (rectsOverlap(a, b, 0)) hits.push({ a: a.id || `motor-${i + 1}`, b: b.id || `motor-${j + 1}`, overlapX: Math.max(0, Math.min(a.xMax, b.xMax) - Math.max(a.xMin, b.xMin)), overlapY: Math.max(0, Math.min(a.yMax, b.yMax) - Math.max(a.yMin, b.yMin)) });
    }
  }
  return hits;
}
function calcRobotOuterWidth(chassisWidth, wheelCenters, wheelWidth) {
  const w = Number(chassisWidth), ww = Number(wheelWidth);
  if (!Number.isFinite(w) || !Number.isFinite(ww) || w < 0 || ww < 0) return 0;
  const centers = Array.isArray(wheelCenters) ? wheelCenters.filter(Number.isFinite) : [];
  return Math.max(w, ...centers.map(x => 2 * (Math.abs(x) + ww / 2)));
}
function getCompDimensions(key) {
  if (!COMP_KEYS.includes(key)) throw new Error(`Komponen tidak dikenal: ${key}`);
  const tf = compTransform[key] || (compTransform[key] = normalizeCompTransform({}, { x: 0, y: 0, rot: 0, deck: "lower" }));
  const rot = normalizeCompTransform(tf).rot % 180 !== 0;
  let baseW = 20, baseL = 20, label = "", color = "#38bdf8", weight = 5;
  if (key === "battery") { const b = getBatteryPackSpec(); baseW = b.w; baseL = b.l; label = b.label; color = "#a855f7"; weight = b.weight; }
  else if (key === "mcu") { const m = MCU_DB[state.mcuPreset]; baseW = m.w; baseL = m.l; label = m.name; color = m.color; weight = m.weight; }
  else if (key === "driver" || key === "driver2") {
    const d = DRIVER_DB[state.driverPreset], isDual = (state.driverCount || 1) >= 2;
    baseW = d.w; baseL = d.l; label = isDual ? `${d.name} #${key === "driver2" ? 2 : 1}` : d.name; color = d.color; weight = d.weight;
  } else if (key === "reg") { const r = REG_DB[state.regPreset]; baseW = r.w; baseL = r.l; label = r.name; color = r.color; weight = r.weight; }
  return { w: rot ? baseL : baseW, l: rot ? baseW : baseL, label, color, weight };
}

const INPUT_IDS = [
  "robotRole","chassisShape","chassisLength","chassisWidth","chassisThickness","cornerRadius","frontTaperRatio","customApplyRadius","gcMode","gcTarget","gcManual","padMargin","padThick","padSpacerN","padSupport",
  "stackedChassis","spacerHeight","spacerHoleDia","spacerPosMode","spacerInsetX","spacerInsetY",
  "sp1X","sp1Y","sp2X","sp2Y","sp3X","sp3Y","sp4X","sp4Y","engraveFrontMark","assyMarks","weightPattern","weightRows",
  "weightCols","zipTieSlots","wallAlign","wallThickness","wallClearance","wallHeight","wallJointType","wallCornerJoint","wallMaterial","wallColor","driveType","axleOffsetPct","wheelbase4wd","independentWheelPos","frontAxleY","rearAxleY","frontWheelOffsetX","rearWheelOffsetX","wheelMountPos","endmillDia","wheelClearance",
  "motorPreset","motorFlipY","ttVertBase","ttNotchClear","ttOpenTireSide","wallFollowMotor","motorWallRot","axleHoleClear","custMotorL","custMotorW","custMotorShaft","motorRpm","motorRatedV","extGearRatio",
  "tirePreset","tireType","wheelDia","wheelWidth","genMotorMounts","pocketShape","ballDia","pocketDepth","pocketWidth",
  "sensorShape","sensorChannels","lfHeadDepth","lfDeckLength","sensorOverhang","lfNeckWidth","sensorCurveDeg",
  "sensorCurveDir","lfNeckHoleOffsetY","lfNeckHoleCount","lfNeckHoleLen","lfNeckHoleWidth","lfNeckHoleGap",
  "lfBallCaster","lfCasterPattern","lfCasterOffsetY","lfCasterPitchX","lfCasterPitchY","lfCasterBoltDia",
  "lfCasterCenterDia","lfCasterBallDia","wcBallDia","wcEnable","wcEnd","wcOffset","wcPattern","wcBoltDia","wcPitchX","wcPitchY","wcCenterDia","sensorBarWidth","scoopLength","sumoSensors","sumoSideAngle","batteryType","batteryCount",
  "batteryLayout","mcuPreset","driverPreset","driverCount","regPreset","stallOverrideA","batteryMahOverride","kerfMm","kerfHoles","kerfPreset","realCogMode"
];

/* ============================================================================
   GEOMETRI DINDING + SAMBUNGAN VERTIKAL T-SLOT SUDUT 45° / 90° TERTUTUP RAPAT
   ============================================================================ */
function intersectLines2D(pA, dA, pB, dB) {
  const det = dA.x * dB.y - dA.y * dB.x;
  if (Math.abs(det) < 1e-5) return null;
  const dx = pB.x - pA.x, dy = pB.y - pA.y;
  const t = (dx * dB.y - dy * dB.x) / det;
  return { x: pA.x + dA.x * t, y: pA.y + dA.y * t };
}

/* Fitur panel dinding yang benar-benar ada setelah trim sudut. Dipakai bersama oleh bentangan dinding (DXF)
   dan lubang mortise di plat deck, supaya tab dinding dan mortise deck selalu cocok. Koordinat relatif terhadap xStart panel. */
/* Plat yang benar-benar ada untuk tab dinding: kontur deck bawah (sudah termasuk coakan ban + coakan gearbox TT yang menyatu),
   coakan gearbox TT Vertikal yang berdiri sendiri, dan (untuk dinding yang menumpu Deck 2) kontur Deck 2. Di-cache per geometri. */
let wallTabPlateCache = { ver: -1, key: "" };
function getWallTabPlates() {
  const key = geomVersion + "|" + (state ? state.endmillDia + "|" + state.stackedChassis + "|" + state.shape : "") + "|" + padSupportWall();   // geomVersion naik tiap computeGeometry (termasuk perubahan sasis gambar)
  if (wallTabPlateCache.ver === geomVersion && wallTabPlateCache.key === key) return wallTabPlateCache;
  const c = { ver: geomVersion, key, lower: null, upper: null, pockets: [], pads: [] };
  try {
    c.lower = getChassisPolygon(false);
    c.pockets = getTtVertikalPocketPlan().filter(pk => !pk.merge).map(pk => ({ x0: Math.min(pk.near, pk.xFar), x1: Math.max(pk.near, pk.xFar), y0: pk.y0, y1: pk.y1 }));
    if (state.stackedChassis) c.upper = state.shape === "lf_tbone" ? getLfUpperDeckPolygon() : c.lower;
    if (state.motor && state.motor.onPad && padSupportWall()) c.pads = getMezzPadsBase().map(pd => ({ poly: pd.poly, spacerLen: pd.spacerLen, thick: pd.thick }));
  } catch (e) { c.lower = null; }
  wallTabPlateCache = c;
  return c;
}
/* Tab dinding hanya berguna di atas plat. Potong (atau buang) bagian tab yang jatuh di coakan ban / coakan dinamo (TT Vertikal)
   pada deck bawah, dan pada Deck 2 bila dinding menumpu Deck 2 (info.upper). Margin 1 mm sepanjang dinding. */
function wallTabsOnPlate(info, tabs, xStart) {
  const pl = getWallTabPlates();
  if (!pl.lower || !pl.lower.length || !info || !(info.len > 0)) return tabs;
  const { ux, uy, nx, ny, c0, thick } = info, vOff = [0, Math.max(0, thick / 2 - 0.6), -Math.max(0, thick / 2 - 0.6)];
  const inPocket = (x, y) => pl.pockets.some(r => x > r.x0 && x < r.x1 && y > r.y0 && y < r.y1);
  const ok = u => vOff.every(v => {
    const x = c0.x + ux * u + nx * v, y = c0.y + uy * u + ny * v;
    if (!lfPtInPoly({ x, y }, pl.lower) || inPocket(x, y)) return false;
    if (info.pad && pl.pads && pl.pads.length && !pl.pads.some(pp => lfPtInPoly({ x, y }, pp.poly))) return false;   // tab atas hanya di bawah pad
    return !(info.upper && pl.upper && pl.upper.length && !lfPtInPoly({ x, y }, pl.upper));
  });
  const okM = u => ok(u - 1) && ok(u) && ok(u + 1);
  const out = [];
  tabs.forEach(t => {
    const a = t.s + xStart, b = t.e + xStart, st = 0.5, n = Math.max(1, Math.ceil((b - a) / st));
    let best = null, cur = null;
    for (let k = 0; k <= n; k++) {
      const u = Math.min(b, a + k * st);
      if (okM(u)) { if (!cur) cur = { a: u, b: u }; else cur.b = u; }
      else { if (cur && (!best || cur.b - cur.a > best.b - best.a)) best = cur; cur = null; }
    }
    if (cur && (!best || cur.b - cur.a > best.b - best.a)) best = cur;
    if (best && best.b - best.a >= 2.5) out.push({ s: best.a - xStart, e: best.b - xStart });
  });
  return out;
}
function wallSegmentEffectiveFeatures(info, xStart, xEnd) {
  const L = xEnd - xStart;
  const slotsX = info.tSlots
    .map(ts => ({ ts, x0: ts.mid - ts.nutW / 2 - xStart, x1: ts.mid + ts.nutW / 2 - xStart }))
    .filter(o => o.x0 >= 3 && o.x1 <= L - 3);
  const tabs = [];
  info.tabs.forEach(t => {
    let s = t.s - xStart, e = t.e - xStart;
    if (s < 1 || e > L - 1) return;
    // geser tab agar tidak bertumpuk dengan saluran T-Slot (potong sisi yang bertabrakan)
    const hit = slotsX.find(o => s < o.x1 + 0.5 && e > o.x0 - 0.5);
    if (hit) { const left = { s, e: hit.x0 - 0.5 }, right = { s: hit.x1 + 0.5, e }; const big = (left.e - left.s) >= (right.e - right.s) ? left : right; s = big.s; e = big.e; }
    if (e - s >= 2.5) tabs.push({ s, e });
  });
  return { L, slotsX, tabs: wallTabsOnPlate(info, tabs, xStart) };
}
/* Mortise & lubang baut pada deck untuk satu segmen dinding, hanya untuk fitur yang benar-benar ada di panel. */
function wallSegmentDeckCutouts(info, xStart, xEnd) {
  const { slotsX, tabs } = wallSegmentEffectiveFeatures(info, xStart, xEnd);
  const { ux, uy, nx, ny, c0, len, thick, clear } = info, out = [], hwm = (thick + clear * 2) / 2;
  const rect = (a, b, hh) => [
    { x: c0.x + ux * a - nx * hh, y: c0.y + uy * a - ny * hh }, { x: c0.x + ux * b - nx * hh, y: c0.y + uy * b - ny * hh },
    { x: c0.x + ux * b + nx * hh, y: c0.y + uy * b + ny * hh }, { x: c0.x + ux * a + nx * hh, y: c0.y + uy * a + ny * hh }
  ];
  tabs.forEach(t => out.push(rect(Math.max(0, t.s + xStart - clear), Math.min(len, t.e + xStart + clear), hwm)));
  const bh = (3.0 + clear * 2) / 2;
  slotsX.forEach(o => out.push(rect(o.ts.mid - bh, o.ts.mid + bh, bh)));
  return out;
}
/* ===== Posisi dinding (Kiri/Tengah/Kanan) INDEPENDEN per segmen: w.segAlign[i] menimpa w.align ===== */
function wallSegAlign(w, i) {
  const a = w && Array.isArray(w.segAlign) ? w.segAlign[i] : null;
  return (a === "left" || a === "right" || a === "center") ? a : ((w && (w.align === "left" || w.align === "right")) ? w.align : "center");
}
function wallAlignShift(align, thick) { return align === "left" ? thick / 2 : (align === "right" ? -thick / 2 : 0); }
function normalizeWallAlign(w) {
  if (!w) return w;
  const n = Math.max(0, (Array.isArray(w.points) ? w.points.length : 0) - 1);
  if (!Array.isArray(w.segAlign)) { delete w.segAlign; if (!["left", "center", "right"].includes(w.align)) w.align = "center"; return w; }
  const arr = [];
  for (let i = 0; i < n; i++) arr.push(wallSegAlign(w, i));
  if (!arr.length || arr.every(a => a === arr[0])) { w.align = arr[0] || "center"; delete w.segAlign; }
  else { w.segAlign = arr; if (!["left", "center", "right"].includes(w.align)) w.align = arr[0]; }
  return w;
}
function wallAlignLabel(w) {
  const n = Math.max(0, (w.points || []).length - 1);
  const set = new Set(); for (let i = 0; i < n; i++) set.add(wallSegAlign(w, i));
  if (set.size > 1) return "Campuran";
  const a = set.size ? [...set][0] : (w.align || "center");
  return a === "left" ? "Kiri" : (a === "right" ? "Kanan" : "Tengah");
}
function buildWallJointGeometry(p0, p1, thick, clear, deckThick, wallH, jointType = "tslot", align = "center") {
  const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy);
  if (len < 2) return null;
  const ux = dx / len, uy = dy / len;
  const nx = -uy, ny = ux;
  const alignShift = align === "left" ? (thick / 2) : (align === "right" ? -(thick / 2) : 0);
  const c0 = { x: p0.x + nx * alignShift, y: p0.y + ny * alignShift };

  const usable = len - 6;
  const tabs = [], tSlots = [], deckCutouts = [];
  const boltD = 3.0, nutW = 5.6, nutH = 2.5, boltLen = 10.5;

  if (usable >= 8) {
    const cnt = usable >= 65 ? 3 : (usable >= 34 ? 2 : 1);
    const tLen = Math.max(6, Math.min(18, usable / (cnt * 2.2)));
    for (let k = 0; k < cnt; k++) {
      const mid = cnt === 1 ? len / 2 : len * (0.2 + (0.6 * k) / (cnt - 1));
      const s = Math.max(3, mid - tLen / 2), e = Math.min(len - 3, mid + tLen / 2);
      if (e > s + 2) tabs.push({ s, e, mid: (s + e) / 2 });
    }
  }

  tabs.forEach(tb => {
    const s0 = Math.max(0, tb.s - clear), s1 = Math.min(len, tb.e + clear), hw = (thick + clear * 2) / 2;
    deckCutouts.push([
      { x: c0.x + ux * s0 - nx * hw, y: c0.y + uy * s0 - ny * hw },
      { x: c0.x + ux * s1 - nx * hw, y: c0.y + uy * s1 - ny * hw },
      { x: c0.x + ux * s1 + nx * hw, y: c0.y + uy * s1 + ny * hw },
      { x: c0.x + ux * s0 + nx * hw, y: c0.y + uy * s0 + ny * hw }
    ]);
  });

  if (jointType === "tslot" && len >= 14 && wallH >= 12) {
    const tCount = len >= 60 ? 2 : 1;
    for (let k = 0; k < tCount; k++) {
      const mid = tCount === 1 ? len / 2 : len * (0.3 + 0.4 * k);
      const tSlotPoly = [
        { x: mid - boltD / 2, y: 0 },
        { x: mid - boltD / 2, y: 3.4 },
        { x: mid - nutW / 2, y: 3.4 },
        { x: mid - nutW / 2, y: 3.4 + nutH },
        { x: mid - boltD / 2, y: 3.4 + nutH },
        { x: mid - boltD / 2, y: Math.min(wallH - 3, boltLen) },
        { x: mid + boltD / 2, y: Math.min(wallH - 3, boltLen) },
        { x: mid + boltD / 2, y: 3.4 + nutH },
        { x: mid + nutW / 2, y: 3.4 + nutH },
        { x: mid + nutW / 2, y: 3.4 },
        { x: mid + boltD / 2, y: 3.4 },
        { x: mid + boltD / 2, y: 0 }
      ];
      tSlots.push({ mid, boltD, nutW, nutH, boltLen: Math.min(wallH - 3, boltLen), poly: tSlotPoly });
      const bh = (boltD + clear * 2) / 2;
      deckCutouts.push([
        { x: c0.x + ux * (mid - bh) - nx * bh, y: c0.y + uy * (mid - bh) - ny * bh },
        { x: c0.x + ux * (mid + bh) - nx * bh, y: c0.y + uy * (mid + bh) - ny * bh },
        { x: c0.x + ux * (mid + bh) + nx * bh, y: c0.y + uy * (mid + bh) + ny * bh },
        { x: c0.x + ux * (mid - bh) + nx * bh, y: c0.y + uy * (mid - bh) + ny * bh }
      ]);
    }
  }

  return { len, ux, uy, nx, ny, c0, align, thick, clear, deckThick, wallH, jointType, tabs, tSlots, deckCutouts };
}

/* Deteksi pertemuan poligon dinding (sudut 45°, 90°, dll) & hitung miter/trim agar sudut tertutup rapat tanpa celah */
function computeWallCornerJoints(walls, defaultCornerJoint = "tslot_corner") {
  const segs = [];
  (walls || []).forEach((w, wIdx) => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || 3;
    const clear = parseFloat(w.clearance) || 0.2;
    const wallH = parseFloat(w.height) || 25;
    const cType = w.cornerJoint || defaultCornerJoint;
    for (let i = 0; i < w.points.length - 1; i++) {
      const align = wallSegAlign(w, i);
      const p0 = w.points[i], p1 = w.points[i + 1];
      const dx = p1.x - p0.x, dy = p1.y - p0.y, len = Math.hypot(dx, dy);
      if (len < 4) continue;
      const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
      const alignShift = align === "left" ? (thick / 2) : (align === "right" ? -(thick / 2) : 0);
      segs.push({
        wallId: w.id, segIdx: i, wIdx,
        p0, p1,
        c0: { x: p0.x + nx * alignShift, y: p0.y + ny * alignShift },
        c1: { x: p1.x + nx * alignShift, y: p1.y + ny * alignShift },
        ux, uy, nx, ny, len, thick, clear, wallH, align, cType
      });
    }
  });

  const endRoles = new Map();
  const cornerMarkers = [];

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

        // Sudut antar-dinding: 0.90 mencakup sudut 30° hingga 150° (termasuk 45° & 90°)
        const dot = pr.dirA.x * pr.dirB.x + pr.dirA.y * pr.dirB.y;
        const sinTheta = Math.abs(pr.dirA.x * pr.dirB.y - pr.dirA.y * pr.dirB.x);
        if (Math.abs(dot) > 0.90 || sinTheta < 0.42) return;

        const jMode = A.cType || B.cType || defaultCornerJoint;
        if (jMode === "butt_joint") return;

        const keyA = `${A.wallId}:${A.segIdx}:${pr.endA}`;
        const keyB = `${B.wallId}:${B.segIdx}:${pr.endB}`;
        if (endRoles.has(keyA) || endRoles.has(keyB)) return;

        // Hitung perpotongan sumbu centerline (cPtA + dirA * tA = cPtB + dirB * tB)
        const inter = intersectLines2D(pr.cPtA, pr.dirA, pr.cPtB, pr.dirB) || {
          x: (pr.cPtA.x + pr.cPtB.x) / 2,
          y: (pr.cPtA.y + pr.cPtB.y) / 2
        };

        // tA > 0 artinya ujung A perlu dipangkas masuk; tA < 0 artinya ujung A dipanjangkan ke titik temu
        const tA = (inter.x - pr.cPtA.x) * pr.dirA.x + (inter.y - pr.cPtA.y) * pr.dirA.y;
        const tB = (inter.x - pr.cPtB.x) * pr.dirB.x + (inter.y - pr.cPtB.y) * pr.dirB.y;

        // Penyesuaian agar sudut luar & dalam 45°/90° tertutup rapat tanpa celah
        const halfMiterA = (B.thick * 0.5) / sinTheta;
        const halfMiterB = (A.thick * 0.5) / sinTheta;
        const cotTermA = (A.thick * 0.5) * Math.abs(dot) / sinTheta;
        const cotTermB = (B.thick * 0.5) * Math.abs(dot) / sinTheta;

        // Dinding A = TAB (bahu berhenti tepat di dinding dalam B), Dinding B = SLOT (menutup sudut luar penuh)
        const trimTabA = tA + halfMiterA - cotTermA;
        const trimSlotB = tB - halfMiterB - cotTermB;
        const projThickA = Math.max(B.thick, B.thick / sinTheta - cotTermA);

        const pairIdx = cornerMarkers.length;   // nomor pasangan sudut (untuk label rakitan #1, #2, ...)
        endRoles.set(keyA, {
          pairIdx,
          role: "tab",
          trimOffset: trimTabA,
          mateThick: projThickA,
          rawMateThick: B.thick,
          mateClear: B.clear,
          sinTheta,
          mode: jMode
        });
        endRoles.set(keyB, {
          pairIdx,
          role: "slot",
          trimOffset: trimSlotB,
          mateThick: Math.max(A.thick, (A.thick + cotTermB * 2) / sinTheta),
          rawMateThick: A.thick,
          mateClear: A.clear,
          sinTheta,
          mode: jMode
        });

        cornerMarkers.push({
          x: inter.x,
          y: inter.y,
          uxA: pr.dirA.x, uyA: pr.dirA.y,
          uxB: pr.dirB.x, uyB: pr.dirB.y,
          thickA: A.thick, thickB: B.thick,
          angleDeg: Math.round(Math.acos(Math.max(-1, Math.min(1, dot))) * 180 / Math.PI),
          mode: jMode
        });
      });
    }
  }
  return { endRoles, cornerMarkers };
}

function serializeDesign(name) {
  const inputs = {};
  INPUT_IDS.forEach(id => { const el = $(id); if (el) inputs[id] = el.type === "checkbox" ? el.checked : el.value; });
  let cadPolygons = null;
  try {
    if (state && state.L && geom && Array.isArray(geom.axlesY)) {
      const deckData = getStackedUpperDeckData();
      const innerPolys = [...getWeightReductionPolygons(), ...getZipTiePolygons()];
      const drillHoles = getAllDrillHoles().filter(h => !h.isUpper);
      const tireElev = getTireElevationMetrics();
      const batSpec = getBatteryPackSpec();
      const wallHeight = Math.max(6, parseFloat($("wallHeight")?.value) || state.spacerHeight || 25);
      const wallJointType = $("wallJointType")?.value || "tslot";
      const wallCornerJoint = $("wallCornerJoint")?.value || "tslot_corner";
      const motorWallBySeg = getMotorWallBracketHoles().bySeg;
      const motorHolesOf = wid => {
        const out = [];
        motorWallBySeg.forEach((list, key) => {
          const c = key.lastIndexOf(":");
          if (key.slice(0, c) !== String(wid)) return;
          const seg = parseInt(key.slice(c + 1), 10);
          list.forEach(h => out.push({ seg, kind: h.kind, s: h.s, h: h.h, d: h.d, side: h.side }));
        });
        return out;
      };
      const wallCornerPay = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
      const segTabsOf = w => {
        if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return null;
        const th = parseFloat(w.thickness) || state.wallThickness || 3, cl = parseFloat(w.clearance) || state.wallClearance || 0.2, H = parseFloat(w.height) || state.wallHeight || 25;
        const out = [];
        for (let i = 0; i < w.points.length - 1; i++) {
          const info = buildWallJointGeometry(w.points[i], w.points[i + 1], th, cl, state.thickness, H, w.jointType || state.wallJointType || "tslot", wallSegAlign(w, i));
          if (!info) { out.push([]); continue; }
          info.upper = wallSpansToUpperDeck(w); info.pad = wallSpansToPad(w);
          const sc = wallCornerPay.endRoles.get(`${w.id}:${i}:start`), ec = wallCornerPay.endRoles.get(`${w.id}:${i}:end`);
          const xs = sc ? sc.trimOffset : 0, xe = Math.max(xs + 2, info.len - (ec ? ec.trimOffset : 0));
          out.push(wallSegmentEffectiveFeatures(info, xs, xe).tabs.map(t => ({ s: +t.s.toFixed(3), e: +t.e.toFixed(3) })));
        }
        return out;
      };
      const wallsPayload = verticalWalls.map(w => ({
        ...w,
        segTabs: segTabsOf(w),
        motorHoles: motorHolesOf(w.id),
        align: w.align || $("wallAlign")?.value || "center",
        color: w.color || $("wallColor")?.value || "#10b981",
        height: w.height || wallHeight,
        upperJoin: wallSpansToUpperDeck(w) || wallSpansToPad(w),
        topTabT: wallSpansToUpperDeck(w) ? state.thickness : (wallSpansToPad(w) ? (((getWallTabPlates().pads || [])[0] || {}).thick || state.thickness) : 0),
        jointType: w.jointType || wallJointType,
        cornerJoint: w.cornerJoint || wallCornerJoint,
        zBottom: tireElev.groundClearance + (state.thickness || 3),
        zTop: tireElev.groundClearance + (state.thickness || 3) + (w.height || wallHeight),
        points: w.points.map(p => ({ x: p.x, y: p.y }))
      }));
      cadPolygons = {
        outer: getChassisPolygon(),
        inner: innerPolys,
        holes: drillHoles,
        verticalWalls: wallsPayload,
        upper: deckData ? {
          outer: deckData.upperPoly.map(p => ({ x: p.x - deckData.upperOffsetX, y: p.y })),
          cutouts: deckData.cutouts.map(poly => poly.map(p => ({ x: p.x - deckData.upperOffsetX, y: p.y }))),
          holes: deckData.upperHoles.map(h => ({ ...h, x: h.x - deckData.upperOffsetX }))
        } : null,
        exactLayout: {
          wheelCenterX: geom.wheelCenterX,
          wheelCenterXByAxle: [...geom.wheelCenterXByAxle],
          axlesY: [...geom.axlesY],
          independentWheelPos: Boolean(state.independentWheelPos),
          frontAxleY: state.frontAxleY, rearAxleY: state.rearAxleY,
          wellWidth: geom.wellWidth,
          wellLength: geom.wellLength,
          tireElev,
          casters: getCasterBalls(),
          sim: (() => { try { const S = buildRobotSpecData(); return { speedMs: S.vMs, accel: S.accel, massG: Math.round(S.mass * 1000), mu: S.tire.mu, yawK: (() => { try { return getInertiaMetrics().kMm; } catch (e) { return 0; } })(), drivenLoad: S.drivenLoad, thrustN: S.Feff, lf: (state.shape === "lf_tbone" ? { y: getLfMetrics().headFrontY - 3, n: parseInt(state.sensorChannels) || 5, w: parseFloat(state.sensorBarWidth) || 60 } : null), trackMm: 2 * ((geom.wheelCenterXByAxle && geom.wheelCenterXByAxle[0]) || geom.wheelCenterX || 0), is4wd: S.is4wd }; } catch (e) { return null; } })(),
          verticalWalls: wallsPayload,
          motorBoxes: geom.motorBoxes.map(mb => ({
            id: mb.id, side: mb.side, ay: mb.ay, flipDir: mb.flipDir || 1, wallShift: mb.wallShift || 0,
            xMin: mb.xMin, xMax: mb.xMax, yMin: mb.yMin, yMax: mb.yMax
          })),
          mezzPads: getMezzPads().map(pd => ({ id: pd.id, label: pd.label, side: pd.side, poly: pd.poly, thick: pd.thick, spacers: pd.spacers, holes: pd.holes, spacerHoleD: pd.spacerHoleD, spacerLen: pd.spacerLen, elev: pd.elev, cutouts: pd.cutouts || [] })),
          motorSpec: {
            l: state.motor.l, w: state.motor.w, h: state.motor.h,
            gbLen: state.motor.gbLen, shaftD: state.motor.shaftD, form: state.motor.form,
            shaftOffsetZ: state.motor.shaftOffsetZ,
            shaftOffsetNatural: state.motor.shaftOffsetNatural,
            axleElev: state.motor.axleElev || 0
          },
          batterySpec: {
            w: batSpec.w, l: batSpec.l, h: batSpec.cell.h || batSpec.cell.cellW,
            count: batSpec.count, layout: batSpec.layout, isPack: batSpec.cell.isPack,
            cellW: batSpec.cell.cellW, cellL: batSpec.cell.cellL
          },
          elecBoxes: geom.elecBoxes.map(eb => ({
            key: eb.key, cx: eb.cx, cy: eb.cy, w: eb.w, l: eb.l, deckLevel: eb.deckLevel
          }))
        }
      };
    }
  } catch (e) {}
  return {
    app:"RoboCAD_Design",
    version:"4.2",
    name:name || currentProjectName,
    savedAt:new Date().toISOString(),
    inputs,
    compTransform:JSON.parse(JSON.stringify(compTransform)),
    verticalWalls:JSON.parse(JSON.stringify(verticalWalls)),
    cadPolygons,
    importedChassisPolygon: importedChassisPolygon ? importedChassisPolygon.map(p => ({x:p.x,y:p.y})) : null,
    customChassisPoly: customChassisPoly ? customChassisPoly.map(p => ({x:p.x,y:p.y})) : null,
    customChassisConstraints: Array.isArray(customChassisConstraints) ? customChassisConstraints.map(c => ({...c})) : [],
    assemblyConstraints: Array.isArray(assemblyConstraints) ? assemblyConstraints.map(c => ({...c})) : [],
    assemblyAxleConstraint: assemblyAxleConstraintMode,
    customPads: cpClone(),
    dxfFreshStart: Boolean(dxfFreshStart)
  };
}

function autoSaveLastState() {
  try { localStorage.setItem(STORAGE_LAST_KEY, JSON.stringify(serializeDesign(currentProjectName))); }
  catch (e) {}
}

function loadDesignPayload(payload, toastMessage = null, recordUndo = true) {
  if (!payload || !payload.inputs) return false;
  if (recordUndo) pushUndoSnapshot();
  if ($("wcEnable")) $("wcEnable").checked = false;   // desain lama tanpa data caster 2WD → nonaktif
  if ($("wcBallDia")) $("wcBallDia").value = "0"; if ($("lfCasterBallDia")) $("lfCasterBallDia").value = "0";
  Object.keys(payload.inputs).forEach(id => {
    const el = $(id);
    if (!el) return;
    if (el.type === "checkbox") el.checked = Boolean(payload.inputs[id]);
    else el.value = payload.inputs[id];
  });
  if (payload.compTransform) normalizeAllCompTransforms(payload.compTransform);
  else normalizeAllCompTransforms(compTransform);
  importedChassisPolygon = Array.isArray(payload.importedChassisPolygon) && payload.importedChassisPolygon.length >= 3
    ? payload.importedChassisPolygon.map(p => ({x:Number(p.x),y:Number(p.y)})).filter(p => Number.isFinite(p.x) && Number.isFinite(p.y))
    : null;
  customChassisPoly = Array.isArray(payload.customChassisPoly) && payload.customChassisPoly.length >= 3
    ? payload.customChassisPoly.map(p => ({x:Number(p.x),y:Number(p.y)})).filter(p => Number.isFinite(p.x) && Number.isFinite(p.y))
    : null;
  if (customChassisPoly && customChassisPoly.length < 3) customChassisPoly = null;
  customChassisConstraints = Array.isArray(payload.customChassisConstraints) ? payload.customChassisConstraints.filter(c => c && typeof c.type === "string" && Number.isInteger(c.a) && Number.isInteger(c.c)).map(c => ({ type:c.type, a:c.a, c:c.c, value:Number.isFinite(Number(c.value)) ? Number(c.value) : null })) : [];
  assemblyConstraints = asmNormalizeConstraints(payload.assemblyConstraints);
  assemblyAxleConstraintMode = ["none","symmetric","wheelbase"].includes(payload.assemblyAxleConstraint) ? payload.assemblyAxleConstraint : "none";
  if ($("assemblyAxleConstraint")) $("assemblyAxleConstraint").value = assemblyAxleConstraintMode;
  if (!customChassisPoly || customChassisConstraints.some(c => c.a < 0 || c.c < 0 || c.a >= customChassisPoly.length || c.c >= customChassisPoly.length)) customChassisConstraints = [];
  customPads = Array.isArray(payload.customPads) && payload.customPads.length ? payload.customPads.filter(c => c && chPolyValid(c.poly)).map(c => ({ poly: c.poly.map(q => ({ x: Number(q.x), y: Number(q.y) })), spacers: Array.isArray(c.spacers) ? c.spacers.map(q => ({ x: Number(q.x), y: Number(q.y) })) : null, name: c.name || "", locked: !!c.locked })) : null;
  if (customPads && !customPads.length) customPads = null;
  cpSel = customPads ? 0 : -1; cpSpSel = -1; cpPtSel = -1; cpMode = "none"; cpDraft = []; cpDrag = null;
  chDrawActive = false; chSelPt = -1; chSel = new Set();
  chBlank = !!(payload.inputs && payload.inputs.chassisShape === "custom") && !customChassisPoly;
  verticalWalls = Array.isArray(payload.verticalWalls) ? payload.verticalWalls.filter(w => w && Array.isArray(w.points) && w.points.length >= 2).map(w => ({...w, align: w.align || "center", color: w.color || "#10b981", points:w.points.map(pt=>({x:Number(pt.x),y:Number(pt.y)})).filter(pt=>Number.isFinite(pt.x)&&Number.isFinite(pt.y)), visible:w.visible !== false})).map(normalizeWallAlign) : [];
  selectedWallId = verticalWalls.length ? verticalWalls[0].id : null;
  wallDrawActive = false; wallJoyPanMode = false; wallDraftPoints = [];
  canvas.classList.remove("wall-tap-mode");
  refreshWallSelect(); syncWallControlsFromSelected(); updateWallStatus();
  dxfFreshStart = Boolean(payload.dxfFreshStart);
  currentProjectName = payload.name || "Desain_Tersimpan";
  $("projectNameBadge").textContent = currentProjectName;
  $("presetSelect").value = "custom";
  onMotorSelect(false);
  readInputs();
  if (!state.L || state.L < 40 || !state.W || state.W < 40 || !MOTOR_DB[state.motorKey]) return false;
  computeGeometry(); selectComp(selectedCompKey, false); chRefreshPointUI(); fitView(true); autoSaveLastState();
  if (toastMessage) showToast(toastMessage);
  return true;
}

/* ============================================================================
   CUTTING LIST CHASIS, VERTICAL WALL & SAMBUNGAN (DECK & SUDUT 45°/90° T-SLOT)
   ============================================================================ */
function computeCuttingListData() {
  if (!state || !state.L) readInputs();
  if (!geom || !Array.isArray(geom.axlesY)) computeGeometry();
  const rows = [];
  const cornerJointMap = {
    tslot_corner: "T-Slot Vertikal 45°/90° (M3)",
    finger_joint: "Finger Joint (Box)",
    butt_joint: "Butt Joint (Lem/Akrilik)"
  };
  const cornerLabel = cornerJointMap[state.wallCornerJoint] || "T-Slot Vertikal 45°/90° (M3)";

  const outerPoly = getChassisPolygon();
  let outerPerim = 0;
  for (let i = 0; i < outerPoly.length; i++) {
    const a = outerPoly[i], b = outerPoly[(i + 1) % outerPoly.length];
    outerPerim += Math.hypot(b.x - a.x, b.y - a.y);
  }
  const slotCountTotal = verticalWalls.reduce((acc, w) => {
    if (w.visible === false || w.points.length < 2) return acc;
    let s = 0;
    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], parseFloat(w.thickness) || 3, parseFloat(w.clearance) || 0.2, state.thickness, parseFloat(w.height) || 25, w.jointType || state.wallJointType, wallSegAlign(w, i));
      if (info) s += info.tabs.length + info.tSlots.length;
    }
    return acc + s;
  }, 0);

  rows.push({
    code: "CH-01",
    name: "Plat Sasis Utama (Deck 1)",
    dim: `${state.W} × ${state.L} × ${state.thickness} mm (Keliling ${Math.round(outerPerim)} mm)`,
    mat: `Plat ${state.thickness} mm`,
    joint: slotCountTotal > 0 ? `${slotCountTotal}× Lubang Mortise/T-Slot Dinding` : "Plat Dasar Polos"
  });

  if (state.stackedChassis) {
    rows.push({
      code: "CH-02",
      name: "Plat Sasis Atas (Deck 2)",
      dim: `${state.W} × ${state.L} × ${state.thickness} mm`,
      mat: `Plat ${state.thickness} mm`,
      joint: `4× Spacer M3 (Tinggi ${state.spacerHeight} mm)`
    });
  }

  const cornerData = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
  const segments = [];
  verticalWalls.forEach((w, wIdx) => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || state.wallThickness || 3;
    const clear = parseFloat(w.clearance) || state.wallClearance || 0.2;
    const wallH = parseFloat(w.height) || state.wallHeight || 25;
    const jType = w.jointType || state.wallJointType || "tslot";
    const cType = w.cornerJoint || state.wallCornerJoint || "tslot_corner";
    const align = w.align || "center";

    for (let i = 0; i < w.points.length - 1; i++) {
      const p0 = w.points[i], p1 = w.points[i + 1];
      const info = buildWallJointGeometry(p0, p1, thick, clear, state.thickness, wallH, jType, wallSegAlign(w, i));
      if (!info) continue;
      const sc = cornerData.endRoles.get(`${w.id}:${i}:start`);
      const ec = cornerData.endRoles.get(`${w.id}:${i}:end`);
      const adjLen = Math.max(2, info.len - (sc ? sc.trimOffset : 0) - (ec ? ec.trimOffset : 0));
      segments.push({
        code: `WL-${String(wIdx + 1).padStart(2, "0")}${w.points.length > 2 ? String.fromCharCode(65 + i) : ""}`,
        wallName: w.name || `Dinding #${wIdx + 1}`,
        p0, p1, len: adjLen, thick, wallH,
        mat: (w.material || state.wallMaterial || "acrylic").toUpperCase(),
        align, jType, cType, info, sc, ec
      });
    }
  });

  segments.forEach((seg, idx) => {
    const connectedCodes = [];
    segments.forEach((other, oIdx) => {
      if (idx === oIdx) return;
      const d00 = Math.hypot(seg.p0.x - other.p0.x, seg.p0.y - other.p0.y);
      const d01 = Math.hypot(seg.p0.x - other.p1.x, seg.p0.y - other.p1.y);
      const d10 = Math.hypot(seg.p1.x - other.p0.x, seg.p1.y - other.p0.y);
      const d11 = Math.hypot(seg.p1.x - other.p1.x, seg.p1.y - other.p1.y);
      if (Math.min(d00, d01, d10, d11) <= Math.max(2.2, (seg.thick + other.thick) * 0.85)) {
        connectedCodes.push(other.code);
      }
    });

    const alignText = seg.align === "left" ? "Rata Kiri" : (seg.align === "right" ? "Rata Kanan" : "Tengah");
    const deckConn = `Deck: ${seg.info.tabs.length} Tab` + (seg.info.tSlots.length ? ` + ${seg.info.tSlots.length} T-Slot M3` : "");
    const wallConn = connectedCodes.length
      ? `Sudut Rapat (${[...new Set(connectedCodes)].join(", ")}): ${cornerJointMap[seg.cType] || cornerLabel}`
      : "Ujung Bebas (Tanpa Pertemuan Sudut)";

    rows.push({
      code: seg.code,
      name: `${seg.wallName} (${alignText})`,
      dim: `${seg.len.toFixed(1)} × ${seg.wallH} × ${seg.thick} mm`,
      mat: seg.mat,
      deckConn,
      wallConn,
      hasCorner: connectedCodes.length > 0
    });
  });

  return rows;
}

function openCuttingListModal() {
  const rows = computeCuttingListData();
  const wallRows = rows.filter(r => r.code.startsWith("WL-"));
  const totalWallLen = wallRows.reduce((s, r) => s + parseFloat(r.dim), 0);

  $("cuttingSummaryBox").innerHTML =
    `<b>Proyek:</b> ${currentProjectName} • <b>Total Part Laser:</b> ${rows.length} keping (${wallRows.length} segmen dinding, total panjang ${totalWallLen.toFixed(1)} mm)<br>` +
    `<b>Standar Sambungan:</b> Deck = <u>${state.wallJointType === "tslot" ? "T-Slot M3 + Mortise" : "Tab & Slot"}</u> • Sudut Dinding 45°/90° = <u>${state.wallCornerJoint === "finger_joint" ? "Finger Joint" : (state.wallCornerJoint === "butt_joint" ? "Butt Joint" : "T-Slot Vertikal M3")}</u>`;

  $("cuttingListBody").innerHTML = rows.map(r => {
    if (!r.code.startsWith("WL-")) {
      return `<tr>
        <td><b>${r.code}</b><br><span style="color:var(--text-muted);font-size:9.5px;">${r.name}</span></td>
        <td>${r.dim}</td>
        <td>${r.mat}</td>
        <td><span class="joint-pill">${r.joint}</span></td>
      </tr>`;
    }
    return `<tr>
      <td><b>${r.code}</b><br><span style="color:var(--text-muted);font-size:9.5px;">${r.name}</span></td>
      <td><b>${r.dim}</b></td>
      <td>${r.mat}</td>
      <td>
        <span class="joint-pill">${r.deckConn}</span><br>
        <span class="joint-pill ${r.hasCorner ? "corner" : ""}" style="margin-top:3px;">${r.wallConn}</span>
      </td>
    </tr>`;
  }).join("");

  $("cuttingListModal").classList.add("show");
}

function copyCuttingListText() {
  const rows = computeCuttingListData();
  const txt = `CUTTING LIST ROBOCAD — ${currentProjectName}\n` +
    rows.map(r => `${r.code} | ${r.name} | ${r.dim} | ${r.mat} | ${r.joint || `${r.deckConn} & ${r.wallConn}`}`).join("\n");
  navigator.clipboard?.writeText(txt);
  showToast("📋 Cutting list berhasil disalin ke clipboard!");
}

function exportCuttingListCSV() {
  const rows = computeCuttingListData();
  const csvLines = ["Kode,Nama Part,Dimensi (mm),Material,Sambungan Deck,Sambungan Antar Dinding"];
  rows.forEach(r => {
    const dConn = r.deckConn || r.joint || "-";
    const wConn = r.wallConn || "-";
    csvLines.push(`"${r.code}","${r.name}","${r.dim}","${r.mat}","${dConn}","${wConn}"`);
  });
  triggerDownload(new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_CuttingList.csv`);
  showToast("📥 Cutting List (.CSV) berhasil diunduh!");
}

/* ============================================================================
   PRESETS, INPUT READING & GEOMETRY ENGINE
   ============================================================================ */
const PRESETS = {
  sumo_10x10:{name:"Mini_Sumo_10x10cm",v:{robotRole:"sumo",chassisShape:"chamfer",chassisLength:100,chassisWidth:100,chassisThickness:"3.0",cornerRadius:5,weightPattern:"none",driveType:"2wd_rear",axleOffsetPct:-16,wheelMountPos:"inboard",wheelClearance:2.5,endmillDia:"2.0",motorPreset:"n20",motorFlipY:"normal",motorRpm:1000,motorRatedV:"6",extGearRatio:1,tirePreset:"mini_silicone",tireType:"silicone",wheelDia:32,wheelWidth:15,scoopLength:16,sumoSensors:"5",batteryType:"lipo_2s_500",batteryCount:"1",mcuPreset:"arduino_nano",driverPreset:"drv8833",driverCount:"1",regPreset:"none"},c:{stackedChassis:false}},
  soccer_4wd:{name:"Soccer_Bot_4WD",v:{robotRole:"soccer",chassisShape:"chamfer",chassisLength:175,chassisWidth:165,chassisThickness:"3.0",cornerRadius:12,weightPattern:"hexagon",weightRows:3,weightCols:2,driveType:"4wd",axleOffsetPct:0,wheelbase4wd:90,wheelMountPos:"inboard",wheelClearance:3,endmillDia:"2.0",motorPreset:"jga25_370",motorFlipY:"normal",motorRpm:800,motorRatedV:"12",extGearRatio:1,tirePreset:"omni_48",tireType:"omni",wheelDia:48,wheelWidth:19,pocketShape:"semicircle",ballDia:"42.7",pocketDepth:18,pocketWidth:50,batteryType:"liion_18650",batteryCount:"2",batteryLayout:"side_by_side",mcuPreset:"esp32_devkit",driverPreset:"tb6612",driverCount:"2",regPreset:"mt3608"},c:{stackedChassis:false}},
  soccer_2wd:{name:"Soccer_Bot_2WD",v:{robotRole:"soccer",chassisShape:"rounded",chassisLength:150,chassisWidth:140,chassisThickness:"3.0",cornerRadius:14,weightPattern:"rounded_slot",weightRows:2,weightCols:2,driveType:"2wd_rear",axleOffsetPct:-20,wheelMountPos:"inboard",wheelClearance:3,endmillDia:"2.0",motorPreset:"jga25_370",motorFlipY:"normal",motorRpm:600,motorRatedV:"12",extGearRatio:1,tirePreset:"custom_tire",tireType:"silicone",wheelDia:44,wheelWidth:18,pocketShape:"semicircle",ballDia:"42.7",pocketDepth:16,pocketWidth:48,batteryType:"lipo_3s_850",batteryCount:"1",mcuPreset:"esp32_devkit",driverPreset:"tb6612",driverCount:"1",regPreset:"none"},c:{stackedChassis:false}},
  lf_pid:{name:"Line_Follower_PID",v:{robotRole:"line_follower",chassisShape:"lf_tbone",chassisLength:148,chassisWidth:108,chassisThickness:"2.0",cornerRadius:8,weightPattern:"hexagon",weightRows:2,weightCols:2,driveType:"2wd_rear",axleOffsetPct:-22,wheelMountPos:"inboard",wheelClearance:2.5,endmillDia:"1.5",motorPreset:"n20",motorFlipY:"normal",motorRpm:1500,motorRatedV:"6",extGearRatio:1,tirePreset:"lf_foam",tireType:"foam",wheelDia:34,wheelWidth:22,sensorShape:"straight",sensorChannels:"8",lfHeadDepth:18,lfDeckLength:68,sensorOverhang:62,lfNeckWidth:30,sensorBarWidth:96,sensorCurveDeg:90,sensorCurveDir:"forward",lfNeckHoleOffsetY:5,lfNeckHoleCount:2,lfNeckHoleLen:14,lfNeckHoleWidth:18,lfNeckHoleGap:4,lfCasterPattern:"rect_4",lfCasterOffsetY:11,lfCasterPitchX:15,lfCasterPitchY:15,lfCasterBoltDia:3,lfCasterCenterDia:8,batteryType:"lipo_2s_500",batteryCount:"1",mcuPreset:"esp32_c3",driverPreset:"drv8833",driverCount:"1",regPreset:"none"},c:{stackedChassis:false,lfBallCaster:true}}
};

/* Preset dari menu File (pengganti pilihan preset di header pada layar sempit) */
function applyPresetFromMenu(key) {
  if (!PRESETS[key]) return;
  const sel = $("presetSelect"); if (sel) sel.value = key;
  applyPreset(key);
}
function applyPreset(key) {
  const p = PRESETS[key];
  if (!p) return;
  chBlank = false;
  if ($("gcMode")) $("gcMode").value = "auto";   // preset baru = GC otomatis
  dxfFreshStart = false; importedChassisPolygon = null; customChassisPoly = null; customChassisConstraints = []; assemblyConstraints = []; assemblyAxleConstraintMode = "none"; if ($("assemblyAxleConstraint")) $("assemblyAxleConstraint").value = "none"; customPads = null; cpSel = -1; cpMode = "none"; chDrawActive = false; currentProjectName = p.name;
  if ($("wcEnable")) $("wcEnable").checked = false;   // preset tidak memakai wheel caster 2WD
  if ($("wcBallDia")) $("wcBallDia").value = "0"; if ($("lfCasterBallDia")) $("lfCasterBallDia").value = "0";
  Object.keys(p.v).forEach(id => { const el = $(id); if (el) el.value = p.v[id]; });
  Object.keys(p.c).forEach(id => { const el = $(id); if (el) el.checked = p.c[id]; });
  $("projectNameBadge").textContent = currentProjectName;
  onMotorSelect(false); readInputs(); computeGeometry(); autoArrangeElectronics(false); fitView(true); autoSaveLastState();
}

function onRoleSelect() {
  dxfFreshStart = false;
  const role = $("robotRole").value;
  if (role === "line_follower") {
    const lfDef = {chassisShape:"lf_tbone",chassisLength:148,chassisWidth:108,lfDeckLength:68,sensorOverhang:62,lfHeadDepth:18,lfNeckWidth:30,sensorBarWidth:96,driveType:"2wd_rear",axleOffsetPct:-22,tirePreset:"lf_foam",wheelDia:34,wheelWidth:22,tireType:"foam",motorPreset:"n20"};
    Object.keys(lfDef).forEach(k => $(k).value = lfDef[k]);
  } else if ($("chassisShape").value === "lf_tbone") $("chassisShape").value = "chamfer";
  onParamChange(); autoArrangeElectronics(false); fitView(true);
}

function onShapeSelect() {
  dxfFreshStart = false;
  if ($("chassisShape").value !== "custom") { chBlank = false; if (chDrawActive) cancelWallDraw(); }
  if ($("chassisShape").value === "custom") {
    if (!chPolyValid(customChassisPoly)) {
      // salin bentuk sebelumnya (state lama) menjadi titik yang bisa diedit
      try { const cur = state && state.shape !== "custom" ? getChassisPolygon(false) : null; if (cur && cur.length >= 3) { pushUndoSnapshot(); customChassisPoly = chCleanPoly(cur); showToast("✏️ Bentuk sebelumnya disalin jadi titik yang bisa diedit. Seret titik, atau tekan Gambar Sasis untuk menggambar ulang."); } } catch (e) {}
    }
    if (chPolyValid(customChassisPoly)) { chSyncSizeInputs(); const bb = chPolyBBox(customChassisPoly), cx = (bb.x0 + bb.x1) / 2, cy = (bb.y0 + bb.y1) / 2; if (Math.abs(cx) > 0.01 || Math.abs(cy) > 0.01) chRecenter(); }
    onParamChange(); fitView(true);
    if (!chPolyValid(customChassisPoly)) startChassisDraw();
    return;
  }
  if ($("chassisShape").value === "lf_tbone") {
    const d = {robotRole:"line_follower",chassisLength:148,chassisWidth:108,lfDeckLength:68,sensorOverhang:62,lfHeadDepth:18};
    Object.keys(d).forEach(k => $(k).value = d[k]);
  }
  onParamChange(); autoArrangeElectronics(false); fitView(true);
}

function onMotorSelect(trigger = true) {
  const mKey = $("motorPreset").value, isTtVert = mKey === "tt_motor_vertikal";
  $("customMotorBox").style.display = mKey === "custom_motor" ? "grid" : "none";
  if ($("motorFlipRow")) $("motorFlipRow").style.display = isTtVert ? "none" : "flex";
  if ($("ttVertBaseRow")) $("ttVertBaseRow").style.display = isTtVert ? "flex" : "none";
  if ($("ttNotchClearRow")) $("ttNotchClearRow").style.display = isTtVert ? "flex" : "none";
  if ($("ttOpenTireSideRow")) $("ttOpenTireSideRow").style.display = isTtVert ? "flex" : "none";
  if ($("wallFollowMotorRow")) $("wallFollowMotorRow").style.display = (MOTOR_DB[mKey] && MOTOR_DB[mKey].wallBracket) ? "flex" : "none";
  if ($("axleHoleClearRow")) $("axleHoleClearRow").style.display = (MOTOR_DB[mKey] && MOTOR_DB[mKey].wallBracket) ? "flex" : "none";
  if ($("motorWallRotRow")) $("motorWallRotRow").style.display = ["jga25_370", "jgb37_520", "custom_motor"].includes(mKey) ? "flex" : "none";
  if (trigger) onParamChange();
  if (typeof asmRefreshUI === "function") asmRefreshUI();
}

function onTirePresetSelect(trigger = true) {
  const p = TIRE_PRESET_DB[$("tirePreset").value];
  if (p) { $("wheelDia").value = p.dia; $("wheelWidth").value = p.width; $("tireType").value = p.type; }
  if (trigger) onParamChange();
}
function onTireManualChange() { $("tirePreset").value = "custom_tire"; onParamChange(); }
function applyRecommendedTire() {
  if (!geom.recTireDia) return;
  pushUndoSnapshot(); $("tirePreset").value = "custom_tire"; $("wheelDia").value = geom.recTireDia; $("wheelWidth").value = geom.recTireWidth;
  onParamChange(); showToast(`✨ Ukuran ban diatur ke Ø${geom.recTireDia} × ${geom.recTireWidth} mm!`);
}
function onElecSpecChange() { dxfFreshStart = false; readInputs(); computeGeometry(); autoArrangeElectronics(false); renderCAD(); autoSaveLastState(); }
function onParamChange() { dxfFreshStart = false; chScaleIfSizeEdited(); if (asmSkipNextParamUndo) asmSkipNextParamUndo = false; else pushUndoSnapshot(); $("presetSelect").value = "custom"; readInputs(); computeGeometry(); renderCAD(); autoSaveLastState(); }

function selectComp(key, updateUI = true) {
  if (!COMP_KEYS.includes(key) || !compTransform[key]) return;
  if ((key === "reg" && state.regPreset === "none") || (key === "driver2" && (state.driverCount || 1) < 2)) return;
  compTransform[key] = normalizeCompTransform(compTransform[key]);
  selectedCompKey = key;
  ["battery","mcu","driver","driver2","reg"].forEach(k => { const b = $("tabComp_" + k); if (b) b.classList.toggle("active", k === key); });
  if (updateUI) { $("compPosX").value = Math.round(compTransform[key].x); $("compPosY").value = Math.round(compTransform[key].y); $("compRotLabel").textContent = `${compTransform[key].rot}°`; }
  syncDeckControlsUI();
  if (typeof asmRefreshUI === "function") asmRefreshUI();
  if (geom && Array.isArray(geom.axlesY)) renderCAD();
}

function numOrDef(id, def) { const el = $(id), v = el ? parseFloat(el.value) : NaN; return Number.isFinite(v) ? v : def; }
function readInputs() {
  const mKey = $("motorPreset").value;
  let mSpec = { ...MOTOR_DB[mKey] };
  if (mKey === "tt_motor_vertikal") mSpec.shaftOffsetZ = ($("ttVertBase") && $("ttVertBase").value === "tab") ? 16.5 : 11.5;   // tinggi as dari dasar gearbox di deck
  if (mKey === "custom_motor") {
    mSpec.l = Math.max(15, parseFloat($("custMotorL").value) || 48);
    mSpec.w = Math.max(8, parseFloat($("custMotorW").value) || 24);
    mSpec.h = mSpec.w;
    mSpec.gbLen = Math.round(mSpec.l * 0.38);
    mSpec.shaftOffsetZ = mSpec.h / 2;
    mSpec.shaftD = Math.max(1.5, parseFloat($("custMotorShaft").value) || 4);
  }
  /* GC & elevasi poros: poros roda selalu di Z = R. Dinamo dengan braket dinding (JGA25, JGB37, TT, custom) tergantung pada dinding vertikal,
     jadi poros bisa dinaikkan sebesar "elevasi" relatif terhadap permukaan plat → plat turun → GC mengecil. Dinamo yang bertumpu di plat (N20/GA12) tidak bisa
     (butuh pad mezanine). shaftOffsetZ dibuat = alami + elevasi, sehingga seluruh perhitungan lain (lubang braket dinding, tampak samping, viewer 3D) ikut. */
  {
    const gcMode = ($("gcMode") && $("gcMode").value) || "auto";
    const R0 = Math.max(18, parseFloat($("wheelDia").value) || 48) / 2, t0 = parseFloat($("chassisThickness").value) || 3;
    const s0 = mSpec.shaftOffsetZ || (mSpec.h || mSpec.w || 25) / 2, gcNatural = +(R0 - s0 - t0).toFixed(2);
    const gcTargetV = numOrDef("gcTarget", 5), manualV = Math.max(0, numOrDef("gcManual", 0));
    let wanted = 0;
    if (gcMode === "target") wanted = Math.max(0, gcNatural - gcTargetV);
    else if (gcMode === "manual") wanted = manualV;
    wanted = +Math.min(wanted, 80).toFixed(2);
    const sideMount = !!mSpec.wallBracket, padMotor = !sideMount && (Number(mSpec.mountSpan) || 0) > 0, el = (sideMount || padMotor) ? wanted : 0;
    mSpec.shaftOffsetNatural = s0; mSpec.onPad = padMotor && el > 0; mSpec.axleElev = el; mSpec.axleElevWanted = wanted; mSpec.gcNatural = gcNatural; mSpec.gcMode = gcMode; mSpec.gcTargetV = gcTargetV;
    mSpec.shaftOffsetZ = +(s0 + el).toFixed(2);
  }
  state = {
    role: $("robotRole").value,
    shape: $("chassisShape").value,
    L: Math.max(60, parseFloat($("chassisLength").value) || 175),
    W: Math.max(60, parseFloat($("chassisWidth").value) || 165),
    thickness: parseFloat($("chassisThickness").value) || 3,
    cornerRadius: Math.max(0, numOrDef("cornerRadius", 12)),
    frontTaperRatio: (parseFloat($("frontTaperRatio").value) || 50) / 100,
    stackedChassis: $("stackedChassis").checked,
    spacerHeight: Math.max(10, parseFloat($("spacerHeight").value) || 25),
    spacerHoleDia: parseFloat($("spacerHoleDia").value) || 3.2,
    spacerPosMode: $("spacerPosMode").value,
    spacerInsetX: parseFloat($("spacerInsetX").value) || 28,
    spacerInsetY: parseFloat($("spacerInsetY").value) || 10,
    spCoords: [
      { x: parseFloat($("sp1X").value) || -54, y: parseFloat($("sp1Y").value) || -76 },
      { x: parseFloat($("sp2X").value) || 54, y: parseFloat($("sp2Y").value) || -76 },
      { x: parseFloat($("sp3X").value) || 54, y: parseFloat($("sp3Y").value) || 76 },
      { x: parseFloat($("sp4X").value) || -54, y: parseFloat($("sp4Y").value) || 76 }
    ],
    engraveFrontMark: $("engraveFrontMark").checked,
    assyMarks: $("assyMarks") ? $("assyMarks").checked : true,
    weightPattern: $("weightPattern").value,
    weightRows: Math.max(1, parseInt($("weightRows").value) || 3),
    weightCols: Math.max(1, parseInt($("weightCols").value) || 2),
    zipTieSlots: $("zipTieSlots").checked,
    wallAlign: $("wallAlign").value || "center",
    wallThickness: Math.max(1, parseFloat($("wallThickness").value) || 3),
    wallClearance: Math.max(0, parseFloat($("wallClearance").value) || 0.2),
    wallHeight: Math.max(6, parseFloat($("wallHeight").value) || 25),
    wallJointType: $("wallJointType").value || "tslot",
    wallCornerJoint: $("wallCornerJoint").value || "tslot_corner",
    wallMaterial: $("wallMaterial").value || "acrylic",
    wallColor: $("wallColor").value || "#10b981",
    driveType: $("driveType").value,
    axleOffsetPct: (parseFloat($("axleOffsetPct").value) || 0) / 100,
    wheelbase4wd: Math.max(36, parseFloat($("wheelbase4wd").value) || 90),
    independentWheelPos: $("independentWheelPos").checked,
    frontAxleY: parseFloat($("frontAxleY").value) || 45,
    rearAxleY: parseFloat($("rearAxleY").value) || -45,
    frontWheelOffsetX: parseFloat($("frontWheelOffsetX").value) || 0,
    rearWheelOffsetX: parseFloat($("rearWheelOffsetX").value) || 0,
    wheelMountPos: $("wheelMountPos").value,
    endmillDia: parseFloat($("endmillDia").value) || 0,
    wheelClearance: parseFloat($("wheelClearance").value) || 3,
    motorKey: mKey,
    motor: mSpec,
    motorFlipY: $("motorFlipY").value,
    ttVertBase: $("ttVertBase") ? $("ttVertBase").value : "body",
    motorWallRot: $("motorWallRot") ? $("motorWallRot").value : "0",
    ttNotchClear: (() => { const v = $("ttNotchClear") ? parseFloat($("ttNotchClear").value) : NaN; return Number.isFinite(v) ? Math.min(3, Math.max(0, v)) : 0.4; })(),
    axleHoleClear: (() => { const v = $("axleHoleClear") ? parseFloat($("axleHoleClear").value) : NaN; return Number.isFinite(v) ? Math.min(6, Math.max(0, v)) : 2; })(),
    motorRpm: Math.max(50, parseFloat($("motorRpm").value) || 800),
    motorRatedV: parseFloat($("motorRatedV").value) || 12,
    extGearRatio: Math.max(0.1, parseFloat($("extGearRatio").value) || 1),
    tireType: $("tireType").value,
    wheelDia: Math.max(18, parseFloat($("wheelDia").value) || 48),
    wheelWidth: Math.max(6, parseFloat($("wheelWidth").value) || 19),
    genMotorMounts: $("genMotorMounts").checked,
    pocketShape: $("pocketShape").value,
    ballDia: parseFloat($("ballDia").value) || 42.7,
    pocketDepth: parseFloat($("pocketDepth").value) || 18,
    pocketWidth: parseFloat($("pocketWidth").value) || 50,
    sensorShape: $("sensorShape").value,
    sensorChannels: parseInt($("sensorChannels").value) || 8,
    lfHeadDepth: parseFloat($("lfHeadDepth").value) || 18,
    lfDeckLength: parseFloat($("lfDeckLength").value) || 68,
    sensorOverhang: parseFloat($("sensorOverhang").value) || 62,
    lfNeckWidth: parseFloat($("lfNeckWidth").value) || 30,
    sensorCurveDeg: parseFloat($("sensorCurveDeg").value) || 65,
    sensorCurveDir: $("sensorCurveDir").value,
    lfNeckHoleOffsetY: numOrDef("lfNeckHoleOffsetY", 5),
    lfNeckHoleCount: parseInt($("lfNeckHoleCount").value) || 0,
    lfNeckHoleLen: parseFloat($("lfNeckHoleLen").value) || 14,
    lfNeckHoleWidth: parseFloat($("lfNeckHoleWidth").value) || 18,
    lfNeckHoleGap: parseFloat($("lfNeckHoleGap").value) || 4,
    wcEnable: $("wcEnable") ? $("wcEnable").checked : false,
    wcEnd: $("wcEnd") ? $("wcEnd").value : "auto",
    wcOffset: numOrDef("wcOffset", 22),
    wcPattern: $("wcPattern") ? $("wcPattern").value : "rect_4",
    wcBoltDia: numOrDef("wcBoltDia", 3),
    wcPitchX: numOrDef("wcPitchX", 15),
    wcPitchY: numOrDef("wcPitchY", 15),
    wcCenterDia: numOrDef("wcCenterDia", 8),
    wcBallDia: numOrDef("wcBallDia", 0),
    lfCasterBallDia: numOrDef("lfCasterBallDia", 0),
    lfBallCaster: $("lfBallCaster").checked,
    lfCasterPattern: $("lfCasterPattern").value,
    lfCasterOffsetY: parseFloat($("lfCasterOffsetY").value) || 11,
    lfCasterPitchX: parseFloat($("lfCasterPitchX").value) || 15,
    lfCasterPitchY: parseFloat($("lfCasterPitchY").value) || 15,
    lfCasterBoltDia: parseFloat($("lfCasterBoltDia").value) || 3,
    lfCasterCenterDia: numOrDef("lfCasterCenterDia", 8),
    sensorBarWidth: parseFloat($("sensorBarWidth").value) || 96,
    scoopLength: parseFloat($("scoopLength").value) || 16,
    sumoSensors: parseInt($("sumoSensors").value) || 5,
    sumoSideAngle: parseFloat($("sumoSideAngle").value) || 35,
    batteryType: $("batteryType").value,
    batteryCount: parseInt($("batteryCount").value) || 2,
    batteryLayout: $("batteryLayout").value,
    mcuPreset: $("mcuPreset").value,
    driverPreset: $("driverPreset").value,
    driverCount: parseInt($("driverCount").value) || 1,
    regPreset: $("regPreset").value,
    stallOverrideA: (() => { const v = $("stallOverrideA") ? parseFloat($("stallOverrideA").value) : NaN; return Number.isFinite(v) && v > 0 ? v : 0; })(),
    batteryMahOverride: (() => { const v = $("batteryMahOverride") ? parseFloat($("batteryMahOverride").value) : NaN; return Number.isFinite(v) && v > 0 ? v : 0; })(),
    kerfMm: (() => { const v = $("kerfMm") ? parseFloat($("kerfMm").value) : NaN; return Number.isFinite(v) ? Math.min(3, Math.max(0, v)) : 0; })(),
    kerfHoles: $("kerfHoles") ? $("kerfHoles").value === "1" : false,
    realCogMode: $("realCogMode").checked
  };
  syncConditionalUI();
}

function syncConditionalUI() {
  const { role, shape, driveType, wheelMountPos, stackedChassis, spacerPosMode, independentWheelPos, sensorShape, driverCount } = state;
  $("roleSoccerBox").style.display = role === "soccer" ? "flex" : "none";
  $("roleLfBox").style.display = role === "line_follower" ? "flex" : "none";
  if ($("wcBox2wd")) {
    $("wcBox2wd").style.display = (role !== "line_follower" && shape !== "lf_tbone" && driveType !== "4wd") ? "flex" : "none";
    $("wcCustomBox").style.display = state.wcEnable ? "flex" : "none";
    $("wcPitchYField").style.display = (state.wcPattern === "side_2") ? "none" : "";
  }
  $("roleSumoBox").style.display = role === "sumo" ? "flex" : "none";
  $("taperRow").style.display = shape === "tapered" ? "flex" : "none";
  if ($("customShapeBox")) { $("customShapeBox").style.display = shape === "custom" ? "flex" : "none"; chRefreshPointUI(); }
  try { updateGcInfo(); } catch (e) {}
  $("taperVal").textContent = Math.round(state.frontTaperRatio * 100) + "%";
  $("clearanceRow").style.display = wheelMountPos === "inboard" ? "flex" : "none";
  $("clearanceVal").textContent = state.wheelClearance.toFixed(1) + " mm";
  $("axlePctVal").textContent = Math.round(state.axleOffsetPct * 100) + "%";
  $("wheelbaseRow").style.display = driveType === "4wd" && !independentWheelPos ? "flex" : "none";
  $("wheelbaseVal").textContent = state.wheelbase4wd + " mm";
  $("independentWheelPosBox").style.display = independentWheelPos ? "grid" : "none";
  if ($("axleConstraintRow")) $("axleConstraintRow").style.display = driveType === "4wd" && independentWheelPos ? "block" : "none";
  $("stackedOptsBox").style.display = stackedChassis ? "flex" : "none";
  $("spacerManualInsetBox").style.display = stackedChassis && spacerPosMode === "manual_inset" ? "grid" : "none";
  $("spacerManualCoordsBox").style.display = stackedChassis && spacerPosMode === "manual_coords" ? "flex" : "none";
  $("lfCurveRow").style.display = sensorShape === "curved" ? "grid" : "none";
  $("sensorCurveDegVal").textContent = state.sensorCurveDeg + "°";
  if ($("tabComp_driver2")) $("tabComp_driver2").style.display = driverCount >= 2 ? "block" : "none";

  const bat = getBatteryPackSpec();
  $("batteryDimBox").textContent = `Paket Baterai: ${bat.w.toFixed(1)}×${bat.l.toFixed(1)} mm | Total: ${bat.totalVolt}V | Berat: ~${bat.weight}g`;
  $("motorSpecBox").textContent = `Fisik: ${state.motor.l}×${state.motor.w}×${state.motor.h} mm | Shaft: Ø${state.motor.shaftD}mm`;

  const reg = REG_DB[state.regPreset];
  const adv = $("voltageAdvisor");
  if (reg.mode === "none" && bat.totalVolt < state.motorRatedV * 0.75) {
    adv.className = "volt-alert volt-warn";
    adv.textContent = `⚠️ Baterai ${bat.totalVolt}V di bawah rating dinamo ${state.motorRatedV}V. Disarankan Step-Up MT3608.`;
  } else {
    adv.className = "volt-alert volt-ok";
    adv.textContent = `✓ Tegangan baterai ${bat.totalVolt}V (${reg.name}) siap menyuplai dinamo ${state.motorRatedV}V.`;
  }
}

function getTireElevationMetrics() {
  const wheelR = state.wheelDia / 2;
  const shaftOffsetAboveDeck = state.motor.shaftOffsetZ || (state.motor.h / 2);
  // as gearbox = as roda: permukaan atas plat berada shaftOffset di bawah as, jadi sisi bawah plat = wheelR − shaftOffset − tebal plat (ground clearance sebenarnya)
  const groundClearance = +(wheelR - shaftOffsetAboveDeck - (state.thickness || 3)).toFixed(2);
  const m = state.motor || {}, axleElev = Number(m.axleElev) || 0;
  return { axleCenterZ: wheelR, shaftOffsetAboveDeck, groundClearance, axleElev, shaftNatural: m.shaftOffsetNatural || shaftOffsetAboveDeck, gcNatural: m.gcNatural, wanted: Number(m.axleElevWanted) || 0, mode: m.gcMode || "auto", target: m.gcTargetV };
}
function updateGcInfo() {
  const box = $("gcInfo"); if (!box || !state || !state.motor) return;
  const mode = $("gcMode") ? $("gcMode").value : "auto";
  if ($("gcTargetRow")) $("gcTargetRow").style.display = mode === "target" ? "" : "none";
  if ($("gcManualRow")) $("gcManualRow").style.display = mode === "manual" ? "" : "none";
  if ($("padRow")) $("padRow").style.display = (state.motor && state.motor.onPad) ? "" : "none";
  if (!(state.motor && state.motor.onPad) && customPads) { customPads = null; cpSel = -1; cpMode = "none"; }
  try { cpRefresh(false); } catch (e) {}
  const te = getTireElevationMetrics(), sm = !!state.motor.wallBracket, parts = [];
  parts.push(`GC aktual <b>${te.groundClearance.toFixed(1)} mm</b> (alami ${Number(te.gcNatural).toFixed(1)} mm)`);
  parts.push(`tinggi as dari permukaan plat <b>${te.shaftOffsetAboveDeck.toFixed(1)} mm</b>${te.axleElev > 0 ? ` (alami ${te.shaftNatural} + elevasi ${te.axleElev.toFixed(1)})` : ""}`);
  let note = "";
  if (mode !== "auto" && te.wanted > 0 && !sm && !state.motor.onPad) note = "⚠️ Dinamo ini tidak punya dudukan dinding maupun lubang braket plat, sehingga elevasi tidak dipakai.";
  else if (state.motor.onPad) { const pl = getMezzPads(), p0 = pl[0]; note = p0 && p0.solid ? `✓ Dinamo bertumpu di pad mezanine: ${pl.length} pad${customPads ? " bebas" : ""} menempel langsung di deck (tebal pad ${p0.thick} mm = elevasi), tanpa spacer/dinding.` : p0 ? `✓ Dinamo bertumpu di pad mezanine: ${pl.length} pad${customPads ? " bebas" : ""}, ${padSupportWall() ? "ditopang dinding vertikal setinggi " + p0.spacerLen.toFixed(1) + " mm" : "spacer " + p0.spacerLen.toFixed(1) + " mm (" + p0.spacers.length + " titik" + (customPads ? " pada pad pertama" : " per pad") + ")"}, tebal pad ${p0.thick} mm.` : ""; }
  else if (mode === "target" && te.wanted <= 0 && te.gcNatural < te.target) note = `GC alami ${Number(te.gcNatural).toFixed(1)} mm sudah lebih kecil dari target ${te.target} mm. Elevasi hanya bisa menurunkan GC.`;
  else if (mode !== "auto" && te.axleElev > 0) note = `✓ Lubang as dan lubang baut braket pada dinding naik ${te.axleElev.toFixed(1)} mm. Tinggi dinding minimal dicek di Check Design.`;
  box.innerHTML = parts.join(" · ") + (note ? "<br>" + note : "");
}

const LF_WELL_EDGE_MIN_MM = 3;
let wellEdgeNoticeSig = "";
function notifyWellEdgeClamp(we) {
  const sig = !we.fits ? "nofit:" + we.minDeck.toFixed(1) : (we.clamped.length ? "clamp:" + we.clamped.map(c => c.to.toFixed(1)).join(",") : "") + (we.rearOpen.length ? "|open:" + we.rearOpen.map(o => o.idx).join(",") : "");
  if (sig === wellEdgeNoticeSig) return;
  wellEdgeNoticeSig = sig;
  if (!sig || typeof showToast !== "function") return;
  if (!we.fits) showToast(`⚠️ Coakan ban tidak muat di body belakang. Butuh panjang body ≥ ${Math.ceil(we.minDeck)} mm.`);
  else if (we.clamped.length) showToast(`📐 Sumbu terlalu dekat bahu depan: digeser ke Y ${we.clamped[0].to.toFixed(1)} mm (sisa tepi coakan min. ${we.margin} mm).`);
  else if (we.rearOpen.length) showToast("📐 Sumbu dekat tepi belakang: coakan ban dibuat penuh sampai tepi, tanpa sisa chasis.");
}

let geomVersion = 0;
function computeGeometry() {
  geomVersion++;
  if (!state || !state.L) readInputs();
  const { L, W, thickness, driveType, wheelDia, wheelWidth, wheelMountPos, wheelClearance, motor, motorFlipY, shape } = state;
  const hw = W / 2, hl = L / 2;
  const inboard = wheelMountPos === "inboard";
  const wellWidth = inboard ? (wheelWidth + wheelClearance * 2) : 0;
  const wellLength = wheelDia + wheelClearance * 2;
  const wheelCenterX = inboard ? (hw - wellWidth + wheelClearance + wheelWidth / 2) : (hw + wheelWidth / 2 + 2.5);

  if ($("wcPosNote")) {
    const wcp = getWheelCaster2wdPlan();
    $("wcPosNote").textContent = wcp.length ? wcp.map(c => `Caster ${c.end === "front" ? "depan" : "belakang"}: Y ${c.centerY >= 0 ? "+" : ""}${c.centerY.toFixed(1)} mm`).join(" · ") + ` · Tinggi dasar plat → lantai: ${getTireElevationMetrics().groundClearance.toFixed(1)} mm` : "Caster nonaktif";
  }
  const lfM = shape === "lf_tbone" ? getLfMetrics() : null;
  if (lfM && $("lfTotalLengthReadout")) {
    $("lfTotalLengthReadout").value = `${lfM.totalLength} mm`;
    if ($("lfCasterPosNote")) $("lfCasterPosNote").textContent = `Posisi Caster Y: ${lfM.caster.centerY >= 0 ? "+" : ""}${lfM.caster.centerY.toFixed(1)} mm`;
  }

  const baseCenterY = lfM ? (lfM.deckBottomY + lfM.deckLength / 2) : 0;
  const spanL = lfM ? lfM.deckLength : L;
  const baseAy = baseCenterY + state.axleOffsetPct * spanL;

  let axlesY = [];
  if (driveType === "4wd") {
    axlesY = state.independentWheelPos ? [state.frontAxleY, state.rearAxleY] : [baseAy + state.wheelbase4wd / 2, baseAy - state.wheelbase4wd / 2];
  } else if (driveType === "2wd_mid") {
    axlesY = [baseCenterY];
  } else {
    axlesY = [state.independentWheelPos ? state.rearAxleY : baseAy];
  }

  /* ATURAN TEPI COAKAN BAN (T-Bone, coakan di dalam sasis):
     - TEPI BELAKANG: jika sisa plat antara coakan dan tepi belakang < margin (3 mm / tebal plat), coakan dibuat PENUH
       sampai tepi belakang tanpa sisa chasis (lihat applyWheelWellsToPolygon). Posisi sumbu tidak diubah.
     - BAHU DEPAN (peralihan ke leher): coakan tidak boleh menembus bahu, sumbu digeser ke batas aman. */
  let wellEdge = { applies: false, margin: 0, fits: true, clamped: [], rearOpen: [], minDeck: 0, hi: 0 };
  if (lfM && inboard && wellWidth > 0) {
    const edgeMargin = Math.max(LF_WELL_EDGE_MIN_MM, state.thickness || 0), halfWell = wellLength / 2;
    const safeHi = lfM.deckTopY - edgeMargin - halfWell;
    wellEdge = { applies: true, margin: edgeMargin, fits: safeHi >= lfM.deckBottomY, clamped: [], rearOpen: [], minDeck: halfWell + edgeMargin, hi: safeHi };
    axlesY = axlesY.map((ay, idx) => {
      const to = wellEdge.fits ? Math.min(safeHi, ay) : (lfM.deckBottomY + lfM.deckTopY) / 2;
      if (Math.abs(to - ay) > 0.01) wellEdge.clamped.push({ idx, from: ay, to });
      if (to - halfWell - lfM.deckBottomY < edgeMargin) wellEdge.rearOpen.push({ idx, axle: to });
      return to;
    });
    notifyWellEdgeClamp(wellEdge);
  }

  const wheelCenterXByAxle = axlesY.map((_, idx) => {
    const offX = state.independentWheelPos
      ? (driveType === "4wd" ? (idx === 0 ? state.frontWheelOffsetX : state.rearWheelOffsetX) : state.rearWheelOffsetX)
      : 0;
    return wheelCenterX + offX;
  });

  const motorBoxes = [];
  let minMotorGap = 999;
  followMotorWalls(axlesY, hw - wellWidth, motor);
  axlesY.forEach((ay, idx) => {
    const mountEdgeX = hw - wellWidth;
    const flipDir = motorFlipY === "flip_all" ? -1 : (motorFlipY === "back_to_back" ? (idx === 0 ? 1 : -1) : 1);
    const mLenX = motor.l;
    const mWidY = motor.w;
    const yShift = (motor.form === "tt_lurus" || motor.form === "tt_siku") ? flipDir * (mWidY / 2 - (motor.form === "tt_siku" ? 11.15 : 11.5)) : 0;   // as roda 11.5 mm (lurus) / 11.15 mm (siku) dari ujung gearbox (gambar dimensi TT)

    const shL = motorWallInboardShift(-1, ay, mountEdgeX), shR = motorWallInboardShift(1, ay, mountEdgeX);
    const lBox = { id: `M_L_${idx}`, side: "L", ay, flipDir, wallShift: shL, xMin: -mountEdgeX + shL, xMax: -mountEdgeX + shL + mLenX, yMin: ay - mWidY / 2 - yShift, yMax: ay + mWidY / 2 - yShift };
    const rBox = { id: `M_R_${idx}`, side: "R", ay, flipDir, wallShift: shR, xMin: mountEdgeX - shR - mLenX, xMax: mountEdgeX - shR, yMin: ay - mWidY / 2 - yShift, yMax: ay + mWidY / 2 - yShift };
    motorBoxes.push(lBox, rBox);
    minMotorGap = Math.min(minMotorGap, rBox.xMin - lBox.xMax);
  });

  const motorBoxCollisions = findMotorBoxCollisions(motorBoxes);

  const activeKeys = ["battery", "mcu", "driver"];
  if ((state.driverCount || 1) >= 2) activeKeys.push("driver2");
  if (state.regPreset !== "none") activeKeys.push("reg");

  const elecBoxes = activeKeys.map(key => {
    const d = getCompDimensions(key);
    const tf = compTransform[key];
    return {
      key, cx: tf.x, cy: tf.y, w: d.w, l: d.l, label: d.label, color: d.color, weight: d.weight,
      deckLevel: getEffectiveCompDeck(key),
      xMin: tf.x - d.w / 2, xMax: tf.x + d.w / 2, yMin: tf.y - d.l / 2, yMax: tf.y + d.l / 2
    };
  });

  let elecCollision = false, elecOutOfBounds = false;
  elecBoxes.forEach((a, i) => {
    if (Math.abs(a.xMin) > hw - 1 || Math.abs(a.xMax) > hw - 1 || a.yMin < -hl - 1 || a.yMax > (lfM ? lfM.headFrontY : hl) + 1) elecOutOfBounds = true;
    for (let j = i + 1; j < elecBoxes.length; j++) {
      const b = elecBoxes[j];
      if (a.deckLevel === b.deckLevel && rectsOverlap(a, b, 1)) elecCollision = true;
    }
    // Dinamo berada di deck bawah; jangan membiarkan modul elektronik menimpa badan motor.
    if (a.deckLevel !== "upper" && motorBoxes.some(m => rectsOverlap(a, m, 1))) elecCollision = true;
  });

  let plateArea = W * L, plateCy = 0, plateMult = state.stackedChassis ? 1.85 : 1;
  if (lfM) {   // T-Bone: luas & pusat massa dari bentuk sebenarnya; sasis tumpuk hanya menambah body belakang (0,85 × luas body)
    const ac = lfPolyAreaCentroid(lfBasePolygon(lfM, hw));
    plateArea = ac.area; plateCy = ac.cy; plateMult = 1;
    if (state.stackedChassis) {
      const extra = 0.85 * W * lfM.deckLength, deckCy = lfM.deckBottomY + lfM.deckLength / 2;
      plateCy = (ac.area * ac.cy + extra * deckCy) / (ac.area + extra); plateArea = ac.area + extra;
    }
  }
  const plateWeight = Math.round((plateArea * thickness * 0.00118) * plateMult);
  const motorsWeight = motor.weight * (driveType === "4wd" ? 4 : 2);
  const wheelsWeight = Math.round((Math.PI * Math.pow(wheelDia / 2, 2) * wheelWidth * (TIRE_DB[state.tireType]?.density || 0.0011)) * (driveType === "4wd" ? 4 : 2));
  let sumM = plateWeight + motorsWeight + wheelsWeight;
  let sumMX = 0, sumMY = axlesY.reduce((acc, y) => acc + y * (motorsWeight + wheelsWeight) / axlesY.length, 0) + plateCy * plateWeight;

  elecBoxes.forEach(eb => {
    sumM += eb.weight;
    sumMX += eb.cx * eb.weight;
    sumMY += eb.cy * eb.weight;
  });

  const cogX = sumMX / Math.max(1, sumM);
  const cogY = sumMY / Math.max(1, sumM);
  const targetCogY = driveType === "4wd" ? (axlesY[0] + axlesY[1]) / 2 : axlesY[0] + 6;
  const cogDeltaX = cogX, cogDeltaY = cogY - targetCogY;
  const cogDeltaDist = Math.hypot(cogDeltaX, cogDeltaY);

  const effRpm = state.motorRpm / Math.max(0.1, state.extGearRatio);
  const speedMs = (Math.PI * (wheelDia / 1000) * effRpm) / 60;
  const relTorque = motor.torqueBase * state.extGearRatio * (driveType === "4wd" ? 4 : 2);
  const totalOuterWidth = calcRobotOuterWidth(W, wheelCenterXByAxle, wheelWidth);
  const recTireDia = Math.max(24, Math.min(85, Math.round(((2.0 * 60) / (Math.PI * Math.max(100, effRpm))) * 1000 / 2) * 2));
  const recTireWidth = Math.max(12, Math.round(recTireDia * 0.42));

  const rearLoadPct = Math.max(20, Math.min(85, Math.round(55 - (cogY - targetCogY) * 0.45)));
  const frontLoadPct = 100 - rearLoadPct;

  geom = {
    hw, hl, inboard, wellWidth, wellLength, wheelCenterX, wheelCenterXByAxle, axlesY,
    motorBoxes, motorBoxCollisions, elecBoxes, minMotorGap, motorCollision: minMotorGap < 0 || motorBoxCollisions.length > 0,
    elecCollision, elecOutOfBounds, totalWeight: Math.round(sumM),
    cogX, cogY, targetCogY, cogDeltaX, cogDeltaY, cogDeltaDist,
    rearLoadPct, frontLoadPct, speedMs, relTorque, totalOuterWidth,
    recTireDia, recTireWidth, lfMetrics: lfM, wellEdge, plateWeight, plateArea, plateCy
  };
  updateTelemetryBar();
}

function updateTelemetryBar() {
  if (!geom || !geom.speedMs) return;
  $("teleSpeed").textContent = `${geom.speedMs.toFixed(2)} m/s`;
  $("teleCogY").textContent = `${geom.cogDeltaDist.toFixed(1)} mm`;
  $("teleCutLen").textContent = `${Math.round(getRealCutLength())} mm`;
  { const rb = $("realCogBox"); if (rb) rb.style.display = state.realCogMode === false ? "none" : ""; }
  $("teleWeight").textContent = `${geom.totalWeight} g`;
  $("realCogBox").innerHTML = `🟡 Current CoG: X = ${geom.cogX.toFixed(1)} mm, Y = ${geom.cogY >= 0 ? "+" : ""}${geom.cogY.toFixed(1)} mm<br>🟢 Target CoG: X = 0.0 mm, Y = ${geom.targetCogY >= 0 ? "+" : ""}${geom.targetCogY.toFixed(1)} mm (Selisih: ${geom.cogDeltaDist.toFixed(1)} mm)`;
  $("tireRecText").innerHTML = `🧮 <b>Rekomendasi Formula:</b> Ø${geom.recTireDia} × ${geom.recTireWidth} mm (Target v = 2.0 m/s @ ${Math.round(state.motorRpm / state.extGearRatio)} RPM)`;

  const st = $("teleStatus");
  if (geom.motorCollision) { st.className = "status-pill st-err"; st.textContent = "✕ Tabrakan Dinamo!"; }
  else if (geom.elecOutOfBounds || geom.elecCollision) { st.className = "status-pill st-warn"; st.textContent = "⚠️ Cek Posisi Modul"; }
  else { st.className = "status-pill st-ok"; st.textContent = "✓ Semua Komponen Muat"; }
}

/* ============================================================================
   POLIGON CHASSIS & COAKAN BAN LURUS PRESISI
   ============================================================================ */
/* Poligon dasar T-Bone (tanpa coakan ban) */
function lfBasePolygon(m, hw) {
  const pts = [
    { x: -hw, y: m.deckBottomY },
    { x: hw, y: m.deckBottomY },
    { x: hw, y: m.deckTopY },
    { x: m.neckHalfW, y: m.deckTopY },
    { x: m.neckHalfW, y: m.headBackY + (m.isCurved ? m.evalArcOffsetY(m.neckHalfW) : 0) }   // leher berhenti tepat di lengkung belakang kepala
  ];
  if (m.isCurved) {
    for (let i = 1; i <= 14; i++) {
      const x = m.neckHalfW + ((m.barHalfW - m.neckHalfW) * i) / 14;
      pts.push({ x, y: m.headBackY + m.evalArcOffsetY(x) });
    }
    for (let i = 14; i >= 0; i--) {
      const x = -m.barHalfW + ((m.barHalfW * 2) * i) / 14;
      pts.push({ x, y: m.headFrontY + m.evalArcOffsetY(x) });
    }
    for (let i = 0; i < 14; i++) {
      const x = -m.barHalfW + ((-m.neckHalfW + m.barHalfW) * i) / 14;
      pts.push({ x, y: m.headBackY + m.evalArcOffsetY(x) });
    }
  } else {
    pts.push(
      { x: m.barHalfW, y: m.headBackY },
      { x: m.barHalfW, y: m.headFrontY },
      { x: -m.barHalfW, y: m.headFrontY },
      { x: -m.barHalfW, y: m.headBackY }
    );
  }
  pts.push({ x: -m.neckHalfW, y: m.headBackY + (m.isCurved ? m.evalArcOffsetY(-m.neckHalfW) : 0) }, { x: -m.neckHalfW, y: m.deckTopY }, { x: -hw, y: m.deckTopY });
  return pts;
}

function lfPolyAreaCentroid(poly) {
  let a = 0, cy = 0;
  for (let i = 0; i < poly.length; i++) {
    const p0 = poly[i], p1 = poly[(i + 1) % poly.length], cr = p0.x * p1.y - p1.x * p0.y;
    a += cr; cy += (p0.y + p1.y) * cr;
  }
  a /= 2;
  return { area: Math.abs(a), cy: Math.abs(a) > 1e-6 ? cy / (6 * a) : 0 };
}

function getChassisPolygon(ignoreDogbone = false) {
  const { W, L, shape, cornerRadius, frontTaperRatio, role, pocketShape, pocketWidth, pocketDepth } = state;
  const hw = W / 2, hl = L / 2;

  if (shape === "lf_tbone") {
    const pts = lfBasePolygon(getLfMetrics(), hw);
    return lfRoundCorners(applyWheelWellsToPolygon(pts, ignoreDogbone), lfCornerPoints(pts), cornerRadius);   // Radius Sudut: semua sudut luar T-Bone
  }

  if (shape === "custom" && chPolyValid(customChassisPoly)) {
    let cp = customChassisPoly.map(p => ({ x: p.x, y: p.y }));
    const rr = $("customApplyRadius") && $("customApplyRadius").checked ? cornerRadius : 0;
    if (rr > 0.5) cp = chFilletPoly(cp, rr);
    return applyWheelWellsToPolygon(cp, ignoreDogbone);
  }

  if (shape === "oval") {
    const ovalPts = [];
    for (let i = 0; i < 48; i++) {
      const a = (Math.PI * 2 * i) / 48 - Math.PI / 2;
      ovalPts.push({ x: Math.cos(a) * hw, y: Math.sin(a) * hl });
    }
    return applyWheelWellsToPolygon(ovalPts, ignoreDogbone);
  }

  const r = Math.min(cornerRadius, hw * 0.42, hl * 0.42);
  let poly = [];
  if (shape === "rounded" && r > 0.5) {
    const corners = [
      { cx: -hw + r, cy: -hl + r, a0: Math.PI, a1: Math.PI * 1.5 },
      { cx: hw - r, cy: -hl + r, a0: Math.PI * 1.5, a1: Math.PI * 2 },
      { cx: hw - r, cy: hl - r, a0: 0, a1: Math.PI * 0.5 },
      { cx: -hw + r, cy: hl - r, a0: Math.PI * 0.5, a1: Math.PI }
    ];
    corners.forEach(c => {
      for (let s = 0; s <= 5; s++) {
        const a = c.a0 + ((c.a1 - c.a0) * s) / 5;
        poly.push({ x: c.cx + Math.cos(a) * r, y: c.cy + Math.sin(a) * r });
      }
    });
  } else if (shape === "chamfer" && r > 0.5) {
    poly = [
      { x: -hw + r, y: -hl }, { x: hw - r, y: -hl }, { x: hw, y: -hl + r },
      { x: hw, y: hl - r }, { x: hw - r, y: hl }, { x: -hw + r, y: hl },
      { x: -hw, y: hl - r }, { x: -hw, y: -hl + r }
    ];
  } else if (shape === "tapered") {
    const topHw = hw * frontTaperRatio;
    poly = [{ x: -hw, y: -hl }, { x: hw, y: -hl }, { x: topHw, y: hl }, { x: -topHw, y: hl }];
  } else {
    poly = [{ x: -hw, y: -hl }, { x: hw, y: -hl }, { x: hw, y: hl }, { x: -hw, y: hl }];
  }

  if ((shape === "rounded" || shape === "chamfer") && r > 0.5 && wellsReachCornerZone(r, hl)) {
    // Coakan ban masuk ke zona sudut: gambar tepi sasis (siku) dulu, potong coakan, lalu fillet/chamfer
    // hanya diterapkan pada sudut yang masih tersisa dan radiusnya menyesuaikan sisa tepi chasis.
    const sharp = [{ x: -hw, y: -hl }, { x: hw, y: -hl }, { x: hw, y: hl }, { x: -hw, y: hl }];
    poly = roundCornersAdaptive(applyWheelWellsToPolygon(sharp, ignoreDogbone), sharp, r, shape);
  } else {
    poly = applyWheelWellsToPolygon(poly, ignoreDogbone);
  }

  if (role === "soccer" && pocketDepth > 0 && pocketWidth > 10) {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      out.push(a);
      if (Math.abs(a.y - hl) < 0.25 && Math.abs(b.y - hl) < 0.25 && a.x > 0 && b.x < 0) {
        const maxPocketHalf = Math.min(a.x - 4, -b.x - 4, pocketWidth / 2);
        if (maxPocketHalf > 6) {
          if (pocketShape === "semicircle") {
            for (let s = 0; s <= 12; s++) {
              const ang = (Math.PI * s) / 12;
              out.push({ x: Math.cos(ang) * maxPocketHalf, y: hl - Math.sin(ang) * pocketDepth });
            }
          } else {
            out.push({ x: maxPocketHalf, y: hl }, { x: maxPocketHalf, y: hl - pocketDepth }, { x: -maxPocketHalf, y: hl - pocketDepth }, { x: -maxPocketHalf, y: hl });
          }
        }
      }
    }
    poly = out;
  }
  return poly;
}

function getChassisSnapPolygon() {
  return getChassisPolygon(true);
}

/* Apakah ada coakan ban yang masuk ke zona sudut (fillet/chamfer) di tepi belakang/depan? */
function wellsReachCornerZone(r, hl) {
  if (!geom || !geom.inboard || !(geom.wellWidth > 0)) return false;
  const half = geom.wellLength / 2, zone = Math.max(r, LF_WELL_EDGE_MIN_MM, state.thickness || 0) + 0.3;
  return geom.axlesY.some(ay => Math.max(-hl, ay - half) < -hl + zone || Math.min(hl, ay + half) > hl - zone);
}
/* Fillet / chamfer pada sudut-sudut asli (cornerPts) yang masih tersisa setelah coakan dibuat.
   Radius dibatasi sisa tepi: bila tetangga adalah sudut yang juga dibulatkan -> maksimal setengah sisi,
   bila tetangga adalah ujung coakan -> maksimal seluruh sisa tepi. Sudut yang sudah habis dimakan coakan dilewati. */
function roundCornersAdaptive(poly, cornerPts, radius, mode) {
  const n = poly.length, isCorner = q => cornerPts.some(c => Math.hypot(c.x - q.x, c.y - q.y) < 0.02);
  const out = [];
  for (let i = 0; i < n; i++) {
    const q = poly[i];
    if (!isCorner(q)) { out.push(q); continue; }
    const p = poly[(i + n - 1) % n], rr = poly[(i + 1) % n];
    const l1 = Math.hypot(q.x - p.x, q.y - p.y), l2 = Math.hypot(rr.x - q.x, rr.y - q.y);
    if (l1 < 1e-6 || l2 < 1e-6) { out.push(q); continue; }
    const d1x = (q.x - p.x) / l1, d1y = (q.y - p.y) / l1, d2x = (rr.x - q.x) / l2, d2y = (rr.y - q.y) / l2;
    const turn = Math.atan2(d1x * d2y - d1y * d2x, d1x * d2x + d1y * d2y);
    if (turn <= 0.05) { out.push(q); continue; }
    const lim1 = l1 * (isCorner(p) ? 0.5 : 1), lim2 = l2 * (isCorner(rr) ? 0.5 : 1);
    if (mode === "chamfer") {
      const t = Math.min(radius, lim1, lim2);
      if (t < 0.3) { out.push(q); continue; }
      out.push({ x: q.x - d1x * t, y: q.y - d1y * t }, { x: q.x + d2x * t, y: q.y + d2y * t });
      continue;
    }
    const tn = Math.tan(turn / 2), t = Math.min(radius * tn, lim1, lim2), rad = t / tn;
    if (rad < 0.3) { out.push(q); continue; }
    const a = { x: q.x - d1x * t, y: q.y - d1y * t }, cx = a.x - d1y * rad, cy = a.y + d1x * rad, a0 = Math.atan2(a.y - cy, a.x - cx);
    for (let k = 0; k <= 5; k++) { const ang = a0 + (turn * k) / 5; out.push({ x: cx + Math.cos(ang) * rad, y: cy + Math.sin(ang) * rad }); }
  }
  return out;
}
function applyWheelWellsToPolygon(poly, ignoreDogbone = false) {
  if (!geom || !geom.inboard || geom.wellWidth <= 0) return poly;
  const { hw, hl, wellWidth, wellLength, axlesY } = geom;
  const halfWellL = wellLength / 2;
  const sortedAxles = [...axlesY].sort((a, b) => a - b);
  const dogR = (!ignoreDogbone && (state.endmillDia || 0) > 0) ? (state.endmillDia / 2) : 0;
  const isLfBody = state.shape === "lf_tbone";
  const maxBodyY = isLfBody ? getLfMetrics().deckTopY : hl;
  const flatEdges = ["square", "rounded", "chamfer"].includes(state.shape);   // tepi belakang/depan lurus
  const rearMargin = (isLfBody || flatEdges) ? Math.max(LF_WELL_EDGE_MIN_MM, state.thickness || 0) : 0;

  const rawBands = sortedAxles.map(ay => {
    let y0 = Math.max(-hl, +(ay - halfWellL).toFixed(3));
    if ((isLfBody || flatEdges) && y0 - (-hl) < rearMargin) y0 = -hl;   // terlalu dekat tepi belakang: coakan penuh tanpa sisa chasis
    let y1 = Math.min(maxBodyY, +(ay + halfWellL).toFixed(3));
    if (flatEdges && !isLfBody && hl - y1 < rearMargin) y1 = hl;       // idem untuk tepi depan
    return { y0, y1 };
  }).filter(b => b.y1 > b.y0 + 2);

  const bands = [];
  rawBands.forEach(b => {
    const last = bands[bands.length - 1];
    if (last && b.y0 <= last.y1 + 2.5) last.y1 = Math.max(last.y1, b.y1);
    else bands.push({ ...b });
  });
  if (!bands.length) return poly;

  const ttPlan = getTtVertikalPocketPlan().filter(pk => pk.merge);
  const pocketsFor = (sideSign, band, goingUp) => ttPlan.filter(pk => pk.sign === sideSign && pk.y0 >= band.y0 + 1 && pk.y1 <= band.y1 - 1)
    .sort((a, b) => goingUp ? a.y0 - b.y0 : b.y0 - a.y0).map(pk => ({ yF: goingUp ? pk.y0 : pk.y1, yL: goingUp ? pk.y1 : pk.y0, xFar: pk.xFar }));
  const buildNotch = (outerX, innerX, yStart, yEnd, goingUp, openRear = false, openFront = false, pockets = []) => {
    const pts = [{ x: outerX, y: yStart }];
    const inwardDir = innerX < outerX ? 1 : -1;
    const dir = goingUp ? 1 : -1;
    // sudut yang menyatu dengan tepi plat (belakang/depan, atau tidak ada plat di balik sudut) bukan sudut dalam: tidak butuh dogbone
    const plateAt = (x, y) => lfPtInPoly({ x, y }, poly);
    const skipFirst = (goingUp ? openRear : openFront) || !plateAt(innerX - inwardDir * 0.3, yStart - dir * 0.3);
    const skipSecond = (goingUp ? openFront : openRear) || !plateAt(innerX - inwardDir * 0.3, yEnd + dir * 0.3);
    const pocketPts = () => {
      const o = [];
      pockets.forEach(pk => {
        o.push({ x: innerX, y: pk.yF });
        if (dogR > 0.1) o.push(...ttDogArc(pk.xFar, pk.yF, inwardDir, dir, "x", dogR), ...ttDogArc(pk.xFar, pk.yL, inwardDir, -dir, "y", dogR));
        else o.push({ x: pk.xFar, y: pk.yF }, { x: pk.xFar, y: pk.yL });
        o.push({ x: innerX, y: pk.yL });
      });
      return o;
    };

    if (dogR > 0.1) {
      const cOff = dogR * 0.7071;
      if (skipFirst) pts.push({ x: innerX, y: yStart });
      const cx1 = innerX + inwardDir * cOff;
      const cy1 = yStart + dir * cOff;
      const { a0: a1Start, sweep: sweep1 } = dogArcSweep(cx1, cy1, { x: innerX + inwardDir * (cOff * 2), y: yStart }, { x: innerX, y: yStart + dir * (cOff * 2) }, inwardDir, dir);
      for (let s = 0; !skipFirst && s <= 6; s++) {
        const ang = a1Start + (sweep1 * s) / 6;
        pts.push({
          x: +(cx1 + Math.cos(ang) * dogR).toFixed(3),
          y: +(cy1 + Math.sin(ang) * dogR).toFixed(3)
        });
      }

      pts.push(...pocketPts());
      const cx2 = innerX + inwardDir * cOff;
      const cy2 = yEnd - dir * cOff;
      const { a0: a2Start, sweep: sweep2 } = dogArcSweep(cx2, cy2, { x: innerX, y: yEnd - dir * (cOff * 2) }, { x: innerX + inwardDir * (cOff * 2), y: yEnd }, inwardDir, -dir);
      for (let s = 0; !skipSecond && s <= 6; s++) {
        const ang = a2Start + (sweep2 * s) / 6;
        pts.push({
          x: +(cx2 + Math.cos(ang) * dogR).toFixed(3),
          y: +(cy2 + Math.sin(ang) * dogR).toFixed(3)
        });
      }
      if (skipSecond) pts.push({ x: innerX, y: yEnd });
    } else {
      pts.push({ x: innerX, y: yStart }, ...pocketPts(), { x: innerX, y: yEnd });
    }

    pts.push({ x: outerX, y: yEnd });
    return pts;
  };

  const carveSideRects = (inputPoly, sideSign) => {
    const outerX = sideSign * hw;
    const innerX = sideSign * (hw - wellWidth);
    let current = [...inputPoly];

    bands.forEach(band => {
      const y0 = band.y0, y1 = band.y1, openRear = (isLfBody || flatEdges) && y0 <= -hl + 0.001, openFront = flatEdges && y1 >= hl - 0.001;
      const isInsideBox = p => {
        const inX = sideSign > 0 ? (p.x > innerX + 0.05) : (p.x < innerX - 0.05);
        return inX && p.y > y0 + 0.05 && p.y < y1 - 0.05;
      };

      const next = [];
      let notchEmitted = false;
      for (let i = 0; i < current.length; i++) {
        const a = current[i];
        const b = current[(i + 1) % current.length];
        const aIn = isInsideBox(a);
        const bIn = isInsideBox(b);

        if (!aIn) next.push(a);

        if (!notchEmitted && Math.abs(a.x - outerX) < 0.25 && Math.abs(b.x - outerX) < 0.25) {
          if (sideSign > 0 && a.y <= y0 + 0.25 && b.y >= y1 - 0.25) {
            notchEmitted = true;
            next.push(...buildNotch(outerX, innerX, y0, y1, true, openRear, openFront, pocketsFor(sideSign, band, true)));
          } else if (sideSign < 0 && a.y >= y1 - 0.25 && b.y <= y0 + 0.25) {
            notchEmitted = true;
            next.push(...buildNotch(outerX, innerX, y1, y0, false, openRear, openFront, pocketsFor(sideSign, band, false)));
          }
        } else if (!notchEmitted && !aIn && bIn) {
          notchEmitted = true;
          if (sideSign > 0) {
            const startY = Math.max(y0, Math.min(a.y, y1));
            next.push(...buildNotch(outerX, innerX, startY, y1, true, openRear && startY <= y0 + 0.001, openFront, pocketsFor(sideSign, band, true)));
          } else {
            const startY = Math.min(y1, Math.max(a.y, y0));
            next.push(...buildNotch(outerX, innerX, startY, y0, false, openRear, openFront, pocketsFor(sideSign, band, false)));
          }
        }
      }
      current = next;
    });

    const cleaned = [];
    current.forEach(pt => {
      const prev = cleaned[cleaned.length - 1];
      if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) > 0.05) cleaned.push(pt);
    });
    return cleaned;
  };

  let res = carveSideRects(poly, 1);
  res = carveSideRects(res, -1);
  if (isLfBody || (flatEdges && bands.some(b => b.y0 <= -hl + 0.001 || b.y1 >= hl - 0.001))) res = lfRemoveSpikes(res);
  return res;
}

/* ============================================================================
   LINE FOLLOWER T-BONE: LUBANG LEHER (TRUSS) + UTILITAS KONTAINMEN POLIGON
   ============================================================================ */
/* RADIUS SUDUT T-Bone: sudut luar cembung pada poligon dasar (belok kiri > 25°) dibulatkan setelah coakan ban dibentuk.
   Radius otomatis dibatasi setengah panjang sisi terpendek di sekitar sudut, sehingga tidak menabrak coakan. */
function lfCornerPoints(base) {
  const out = [], n = base.length;
  for (let i = 0; i < n; i++) {
    const p = base[(i + n - 1) % n], q = base[i], r = base[(i + 1) % n];
    const ux = q.x - p.x, uy = q.y - p.y, vx = r.x - q.x, vy = r.y - q.y;
    if (Math.hypot(ux, uy) < 1e-6 || Math.hypot(vx, vy) < 1e-6) continue;
    if (Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy) > (25 * Math.PI) / 180) out.push({ x: q.x, y: q.y });
  }
  return out;
}
function lfRoundCorners(poly, corners, radius) {
  if (!(radius > 0.5)) return poly;
  const out = [], n = poly.length;
  for (let i = 0; i < n; i++) {
    const q = poly[i];
    if (!corners.some(c => Math.hypot(c.x - q.x, c.y - q.y) < 0.02)) { out.push(q); continue; }
    const p = poly[(i + n - 1) % n], r = poly[(i + 1) % n];
    const l1 = Math.hypot(q.x - p.x, q.y - p.y), l2 = Math.hypot(r.x - q.x, r.y - q.y);
    if (l1 < 1e-6 || l2 < 1e-6) { out.push(q); continue; }
    const d1x = (q.x - p.x) / l1, d1y = (q.y - p.y) / l1, d2x = (r.x - q.x) / l2, d2y = (r.y - q.y) / l2;
    const turn = Math.atan2(d1x * d2y - d1y * d2x, d1x * d2x + d1y * d2y);
    if (turn <= 0.05) { out.push(q); continue; }
    const t = Math.min(radius * Math.tan(turn / 2), l1 * 0.5, l2 * 0.5), rr = t / Math.tan(turn / 2);
    if (rr < 0.3) { out.push(q); continue; }
    const a = { x: q.x - d1x * t, y: q.y - d1y * t }, cx = a.x - d1y * rr, cy = a.y + d1x * rr, a0 = Math.atan2(a.y - cy, a.x - cx);
    for (let k = 0; k <= 6; k++) { const ang = a0 + (turn * k) / 6; out.push({ x: +(cx + Math.cos(ang) * rr).toFixed(3), y: +(cy + Math.sin(ang) * rr).toFixed(3) }); }
  }
  return out;
}
/* Hapus titik yang membuat garis berbalik arah di jalur yang sama (sisa tepi belakang saat coakan dibuat penuh). */
function lfRemoveSpikes(poly) {
  let pts = poly.filter((q, i) => { const pv = poly[(i + poly.length - 1) % poly.length]; return Math.hypot(q.x - pv.x, q.y - pv.y) > 1e-6; }), changed = true;   // buang duplikat (termasuk titik awal = titik akhir)
  while (changed && pts.length > 3) {
    changed = false;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[(i + pts.length - 1) % pts.length], q = pts[i], r = pts[(i + 1) % pts.length];
      const ux = q.x - p.x, uy = q.y - p.y, vx = r.x - q.x, vy = r.y - q.y;
      const cr = ux * vy - uy * vx, dot = ux * vx + uy * vy, lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy);
      if (lu > 1e-6 && lv > 1e-6 && Math.abs(cr) < 1e-4 * lu * lv && dot < 0) { pts.splice(i, 1); changed = true; break; }
    }
  }
  return pts;
}
function lfPtSegDist(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}
function lfPtInPoly(pt, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > pt.y) !== (b.y > pt.y) && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
function lfOrient2D(a, b, c) {
  return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
}
function lfPointOnSegment(p, a, b, eps = 1e-8) {
  const scale = Math.max(1, Math.abs(a.x), Math.abs(a.y), Math.abs(b.x), Math.abs(b.y), Math.abs(p.x), Math.abs(p.y));
  if (Math.abs(lfOrient2D(a, b, p)) > eps * scale * scale) return false;
  return p.x >= Math.min(a.x, b.x) - eps * scale && p.x <= Math.max(a.x, b.x) + eps * scale &&
    p.y >= Math.min(a.y, b.y) - eps * scale && p.y <= Math.max(a.y, b.y) + eps * scale;
}
function lfSegmentsIntersectInclusive(a, b, c, d) {
  const scale = Math.max(1, ...[a, b, c, d].flatMap(p => [Math.abs(p.x), Math.abs(p.y)]));
  const eps = 1e-8 * scale * scale;
  const o1 = lfOrient2D(a, b, c), o2 = lfOrient2D(a, b, d), o3 = lfOrient2D(c, d, a), o4 = lfOrient2D(c, d, b);
  if (((o1 > eps && o2 < -eps) || (o1 < -eps && o2 > eps)) &&
      ((o3 > eps && o4 < -eps) || (o3 < -eps && o4 > eps))) return true;
  return (Math.abs(o1) <= eps && lfPointOnSegment(c, a, b)) ||
    (Math.abs(o2) <= eps && lfPointOnSegment(d, a, b)) ||
    (Math.abs(o3) <= eps && lfPointOnSegment(a, c, d)) ||
    (Math.abs(o4) <= eps && lfPointOnSegment(b, c, d));
}
function lfSegCross(p1, p2, p3, p4) {
  return lfSegmentsIntersectInclusive(p1, p2, p3, p4);
}
function lfPolySignedArea(poly) {
  let area = 0;
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    area += a.x * b.y - b.x * a.y;
  }
  return area / 2;
}
function lfPolySelfIntersects(poly) {
  if (!Array.isArray(poly) || poly.length < 3) return true;
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    if (!a || !b || !Number.isFinite(a.x) || !Number.isFinite(a.y) || !Number.isFinite(b.x) || !Number.isFinite(b.y)) return true;
    if (Math.hypot(b.x - a.x, b.y - a.y) < 1e-7) return true;
    const prev = poly[(i + n - 1) % n], next = poly[(i + 1) % n];
    const turn = lfOrient2D(prev, a, next), dot = (prev.x - a.x) * (next.x - a.x) + (prev.y - a.y) * (next.y - a.y);
    const scale = Math.max(1, Math.abs(prev.x), Math.abs(prev.y), Math.abs(a.x), Math.abs(a.y), Math.abs(next.x), Math.abs(next.y));
    if (Math.abs(turn) <= 1e-8 * scale * scale && dot > 1e-8 * scale * scale) return true; // dua sisi berurutan menumpuk balik
  }
  if (Math.abs(lfPolySignedArea(poly)) < 1e-7) return true;
  for (let i = 0; i < n; i++) {
    const a = poly[i], b = poly[(i + 1) % n];
    for (let j = i + 1; j < n; j++) {
      const adjacent = j === i || j === i + 1 || (i === 0 && j === n - 1);
      if (adjacent) continue;
      const c = poly[j], d = poly[(j + 1) % n];
      if (lfSegmentsIntersectInclusive(a, b, c, d)) return true;
    }
  }
  return false;
}
function lfCircleInBody(body, c, margin) {
  if (!lfPtInPoly(c, body)) return false;
  return body.every((b, i) => lfPtSegDist(c, b, body[(i + 1) % body.length]) >= c.d / 2 + margin - 0.001);
}
function lfPolyInsideBody(shape, body, margin) {
  return shape.every(q => lfPtInPoly(q, body) && body.every((b, i) => lfPtSegDist(q, b, body[(i + 1) % body.length]) >= margin - 0.001));
}
function lfRoundedRect(x0, y0, x1, y1, r) {
  const pts = [], cs = [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180], [x1 - r, y0 + r, 270]];
  cs.forEach(([cx, cy, a0]) => { for (let k = 0; k <= 4; k++) { const a = ((a0 + (90 * k) / 4) * Math.PI) / 180; pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }); } });
  return pts;
}
/* Lubang leher: slot persegi-bulat berderet ke depan dari bahu body (Offset Y), sejumlah "Jumlah Lubang",
   panjang/lebar/jarak sesuai input. Dibatasi sisa dinding leher 3 mm dan berhenti sebelum ball caster / kepala sensor. */
function getLfNeckHolePolygons() {
  if (state.shape !== "lf_tbone" || !(state.lfNeckHoleCount > 0)) return [];
  const m = getLfMetrics(), web = 3;
  const w = Math.min(state.lfNeckHoleWidth, m.neckHalfW * 2 - web * 2), len = Math.max(2, state.lfNeckHoleLen), gap = Math.max(1, state.lfNeckHoleGap);
  if (w < 4) return [];
  let minArc = 0;
  for (let i = 0; i <= 8; i++) minArc = Math.min(minArc, m.evalArcOffsetY(-m.neckHalfW + (m.neckHalfW * 2 * i) / 8));
  let limitY = m.headBackY + minArc - web;
  if (state.lfBallCaster && m.caster) limitY = Math.min(limitY, m.caster.minY - web);
  const startY = m.deckTopY + Math.max(0, state.lfNeckHoleOffsetY);
  const r = Math.min(Math.max((state.endmillDia || 0) / 2, 1.5), w / 2, len / 2), out = [];
  for (let i = 0; i < state.lfNeckHoleCount; i++) {
    const y0 = startY + i * (len + gap), y1 = y0 + len;
    if (y1 > limitY) break;
    out.push(lfRoundedRect(-w / 2, y0, w / 2, y1, r));
  }
  return out;
}

function getWeightReductionPolygons() {
  const polys = [];
  if (state.weightPattern !== "none") {
    const { hw, hl } = geom;
    const maxY = state.shape === "lf_tbone" ? getLfMetrics().deckTopY - 8 : hl - 14;
    const minY = -hl + 14;
    const spanX = Math.max(20, hw - (geom.inboard ? geom.wellWidth : 0) - 18);
    const rows = state.weightRows, cols = state.weightCols;
    const stepY = (maxY - minY) / Math.max(1, rows);
    const stepX = (spanX * 2) / Math.max(1, cols);
    const rad = Math.min(stepX, stepY) * 0.32;

    if (rad >= 4) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = -spanX + stepX * (c + 0.5);
          const cy = minY + stepY * (r + 0.5);
          if (Math.abs(cx) < 10 && Math.abs(cy) < 14) continue;
          const sides = state.weightPattern === "octagon" ? 8 : (state.weightPattern === "rounded_slot" ? 12 : 6);
          const p = [];
          for (let s = 0; s < sides; s++) {
            const a = (Math.PI * 2 * s) / sides;
            const rx = state.weightPattern === "rounded_slot" ? rad * 1.35 : rad;
            const ry = state.weightPattern === "rounded_slot" ? rad * 0.65 : rad;
            p.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
          }
          polys.push(p);
        }
      }
    }
  }

  if (state.shape === "lf_tbone") {
    // Lubang pengurang berat yang menyentuh coakan ban / tepi dibuang; lalu tambahkan lubang leher (truss).
    const bodyPoly = getChassisPolygon(true), kept = polys.filter(pl => lfPolyInsideBody(pl, bodyPoly, 2));
    polys.length = 0; polys.push(...kept, ...getLfNeckHolePolygons());
  }

  const wallH = state.wallHeight || state.spacerHeight || 25;
  const jType = state.wallJointType || "tslot";
  const wallCornerData = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
  verticalWalls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || state.wallThickness || 3;
    const clear = parseFloat(w.clearance) || state.wallClearance || 0.2;
    const wallH = parseFloat(w.height) || state.wallHeight || state.spacerHeight || 25;
    const jType = w.jointType || state.wallJointType || "tslot";
    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], thick, clear, state.thickness, wallH, jType, wallSegAlign(w, i));
      if (!info) continue;
      info.upper = wallSpansToUpperDeck(w); info.pad = wallSpansToPad(w);
      // mortise hanya untuk tab/lubang baut yang benar-benar ada di panel dinding (mengikuti trim sudut)
      const sc = wallCornerData.endRoles.get(`${w.id}:${i}:start`), ec = wallCornerData.endRoles.get(`${w.id}:${i}:end`);
      const xs = sc ? sc.trimOffset : 0, xe = Math.max(xs + 2, info.len - (ec ? ec.trimOffset : 0));
      polys.push(...wallSegmentDeckCutouts(info, xs, xe));
    }
  });

  polys.push(...getTtVertikalDeckNotches(polys));
  return polys;
}

/* TT Vertikal: deck bawah dicoak seukuran penampang melintang gearbox (l x w + kelonggaran) tepat di bawah posisi dinamo.
   Tepi coakan menyisakan web >= 1.5 mm dari coakan ban dan >= 1.0 mm dari lubang/slot tab dinding agar kontur tetap tertutup. */
/* Lengkung dogbone (lingkaran melalui sudut dalam) untuk sudut cekung plat. Arah kedatangan: "x" (menyusur y=const) atau "y" (menyusur x=const). */
/* Sapuan busur dogbone SELALU lewat sisi material (titik tengah busur di arah menjauhi rongga: -ux,-uy), bukan ditentukan noise angka.
   Busur dogbone berupa setengah lingkaran (selisih sudut tepat 180°), sehingga memilih arah dari tanda selisih sudut tidak stabil. */
function dogArcSweep(ctrX, ctrY, sP, eP, ux, uy) {
  const TP = Math.PI * 2, nrm = a => ((a % TP) + TP) % TP;
  const a0 = Math.atan2(sP.y - ctrY, sP.x - ctrX), a1 = Math.atan2(eP.y - ctrY, eP.x - ctrX), am = Math.atan2(-uy, -ux);
  const dm = nrm(am - a0), de = nrm(a1 - a0);
  return { a0, sweep: dm < de ? de : de - TP };
}
function ttDogArc(cx, cy, ux, uy, arrive, dogR) {
  const c = dogR * 0.7071, ctrX = cx + ux * c, ctrY = cy + uy * c;
  const sP = arrive === "x" ? { x: cx + ux * 2 * c, y: cy } : { x: cx, y: cy + uy * 2 * c };
  const eP = arrive === "x" ? { x: cx, y: cy + uy * 2 * c } : { x: cx + ux * 2 * c, y: cy };
  const { a0, sweep: sw } = dogArcSweep(ctrX, ctrY, sP, eP, ux, uy), pts = [];
  for (let k = 0; k <= 6; k++) { const an = a0 + sw * k / 6; pts.push({ x: +(ctrX + Math.cos(an) * dogR).toFixed(3), y: +(ctrY + Math.sin(an) * dogR).toFixed(3) }); }
  return pts;
}
/* Coakan deck untuk badan gearbox TT Vertikal (penampang 22.4 x 18.5 mm + clearance). Rencana per sisi/as:
   - sisa plat antara coakan ban dan coakan gearbox < 3 mm (atau tebal plat): MENYATU dengan coakan ban (tanpa sisa, seperti coakan ban);
   - selain itu: coakan tertutup berukuran penuh dengan dogbone di keempat sudutnya. */
function getTtVertikalPocketPlan() {
  if (!state.motor || state.motor.form !== "tt_vertikal" || !geom || !geom.motorBoxes) return [];
  const clr = Math.min(3, Math.max(0, Number.isFinite(Number(state.ttNotchClear)) ? Number(state.ttNotchClear) : 0.4));
  const innerAbs = geom.hw - geom.wellWidth, minWeb = Math.max(LF_WELL_EDGE_MIN_MM, state.thickness || 0);
  return geom.motorBoxes.map(mb => {
    const sign = mb.side === "L" ? -1 : 1;
    const near = sign > 0 ? mb.xMax + clr : mb.xMin - clr, xFar = sign > 0 ? mb.xMin - clr : mb.xMax + clr;
    const web = sign > 0 ? innerAbs - near : near + innerAbs;
    return { side: mb.side, sign, ay: mb.ay, near, xFar, y0: mb.yMin - clr, y1: mb.yMax + clr, web, merge: !!geom.inboard && geom.wellWidth > 0 && web < minWeb, clr };
  }).filter(pk => Math.abs(pk.xFar) > 1 && Math.abs(pk.near - pk.xFar) > 4);
}
function getTtVertikalDeckNotches(existing) {
  const dogR = (state.endmillDia || 0) > 0 ? state.endmillDia / 2 : 0, out = [];
  getTtVertikalPocketPlan().forEach(pk => {
    if (pk.merge) return;   // sudah menyatu dengan coakan ban (lihat applyWheelWellsToPolygon)
    const x0 = Math.min(pk.near, pk.xFar), x1 = Math.max(pk.near, pk.xFar), y0 = pk.y0, y1 = pk.y1;
    if (dogR > 0.1) {
      out.push([].concat(
        ttDogArc(x0, y0, 1, 1, "y", dogR), ttDogArc(x1, y0, -1, 1, "x", dogR),
        ttDogArc(x1, y1, -1, -1, "y", dogR), ttDogArc(x0, y1, 1, -1, "x", dogR)));
    } else out.push([{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }]);
  });
  return out;
}

function getZipTiePolygons() {
  if (!state.zipTieSlots) return [];
  const { hw, hl } = geom;
  const xOff = Math.max(12, hw - (geom.inboard ? geom.wellWidth : 0) - 8);
  const isLfBody = state.shape === "lf_tbone";
  const xOffLf = isLfBody ? Math.max(6, Math.min(xOff, hw - (geom.inboard ? geom.wellWidth : 0) - 4)) : xOff;
  const yOff = isLfBody ? getLfMetrics().deckTopY - 10 : Math.max(15, hl - 16);
  const yRows = (isLfBody && yOff - (-hl + 12) < 14) ? [-hl + 12] : [-hl + 12, yOff];   // body LF pendek: cukup satu baris
  const pts = yRows.flatMap(y => [{ x: -xOffLf, y }, { x: xOffLf, y }]);
  return pts.map(c => [{ x: c.x - 1.5, y: c.y - 4 }, { x: c.x + 1.5, y: c.y - 4 }, { x: c.x + 1.5, y: c.y + 4 }, { x: c.x - 1.5, y: c.y + 4 }]);
}

function getSpacerPoints() {
  const { hw, hl } = geom;
  const topY = state.shape === "lf_tbone" ? getLfMetrics().deckTopY - 6 : hl - state.spacerInsetY;
  const botY = -hl + state.spacerInsetY;
  if (state.spacerPosMode === "manual_coords") return state.spCoords;
  const xPos = state.spacerPosMode === "manual_inset"
    ? Math.max(10, hw - state.spacerInsetX)
    : Math.max(12, hw - (geom.inboard ? geom.wellWidth : 0) - 7);
  return [{ x: -xPos, y: botY }, { x: xPos, y: botY }, { x: xPos, y: topY }, { x: -xPos, y: topY }];
}

/* ===== WHEEL CASTER 2WD (Soccer/Sumo): lubang braket + diameter coakan bola, seperti caster Line Follower ===== */
function isWheelCaster2wdActive() { return !!state.wcEnable && state.shape !== "lf_tbone" && state.role !== "line_follower" && state.driveType !== "4wd" && !!geom; }
function getWheelCaster2wdPlan() {
  if (!isWheelCaster2wdActive()) return [];
  const hl = geom.hl, off = Math.max(2, state.wcOffset), px = Math.max(2, state.wcPitchX), py = Math.max(2, state.wcPitchY);
  const bd = Math.max(1.2, state.wcBoltDia), cd = Math.max(0, state.wcCenterDia), hx = px / 2, hy = py / 2;
  let ends = state.wcEnd;
  if (ends === "auto") ends = (geom.axlesY[0] <= 0) ? "front" : "rear";   // as penggerak di belakang → caster di depan (dan sebaliknya)
  const list = ends === "both" ? ["front", "rear"] : [ends];
  return list.map(end => {
    const cy = end === "front" ? hl - off : -hl + off;
    let bp;
    if (state.wcPattern === "side_2") bp = [{ x: -hx, y: cy }, { x: hx, y: cy }];
    else if (state.wcPattern === "front_2") bp = [{ x: 0, y: cy + hy }, { x: 0, y: cy - hy }];
    else if (state.wcPattern === "tri_3") bp = end === "front" ? [{ x: 0, y: cy + hy }, { x: -hx, y: cy - hy }, { x: hx, y: cy - hy }] : [{ x: 0, y: cy - hy }, { x: -hx, y: cy + hy }, { x: hx, y: cy + hy }];
    else bp = [{ x: -hx, y: cy + hy }, { x: hx, y: cy + hy }, { x: hx, y: cy - hy }, { x: -hx, y: cy - hy }];
    return { end, centerY: +cy.toFixed(3), boltPoints: bp, boltDia: bd, centerDia: cd };
  });
}
/* Bola caster (2WD wheel caster + LF ball caster): bola menyentuh lantai (z=0), dudukan sampai dasar plat (z = ground clearance). */
function getCasterBalls() {
  const out = [];
  if (!geom) return out;
  const te = getTireElevationMetrics(), gc = te.groundClearance, th = state.thickness || 3;
  const mk = (kind, end, cy, centerDia, ballIn) => {
    const auto = !(ballIn > 0);
    const bd = auto ? Math.max(4, Math.min(40, gc)) : ballIn;
    const pdep = bd - gc;                                                      // bola menembus dasar plat sedalam ini (>0)
    const chord = pdep > 0 && gc > 0 ? 2 * Math.sqrt(Math.max(0, gc * (bd - gc))) : 0;   // lebar bola di bidang dasar plat
    return { kind, end, x: 0, y: +cy.toFixed(3), ballDia: +bd.toFixed(2), auto, centerDia, gc: +gc.toFixed(2), thickness: th, pdep: +pdep.toFixed(2), chord: +chord.toFixed(2),
      housingDia: +(Math.max(bd + 4, centerDia > 0 ? centerDia + 2 : 0)).toFixed(2) };
  };
  getWheelCaster2wdPlan().forEach(c => out.push(mk("wc", c.end, c.centerY, c.centerDia, state.wcBallDia)));
  if (state.shape === "lf_tbone" && state.lfBallCaster) {
    const m = getLfMetrics();
    if (m && m.caster) out.push(mk("lf", "front", m.caster.centerY, m.caster.centerDia !== undefined ? m.caster.centerDia : (state.lfCasterCenterDia || 0), state.lfCasterBallDia));
  }
  return out;
}
function getAllDrillHoles() {
  const holes = [];
  getWheelCaster2wdPlan().forEach(c => {
    c.boltPoints.forEach(b => holes.push({ x: b.x, y: b.y, d: c.boltDia, isCaster: true }));
    if (c.centerDia > 0) holes.push({ x: 0, y: c.centerY, d: c.centerDia, isCaster: true });
  });
  if (state.genMotorMounts && geom.motorBoxes) {
    geom.motorBoxes.forEach(mb => {
      if (state.motor.mountSpan === 0) return;   // TT Kuning: baut ke dinding vertikal (bracket), bukan ke deck
      if (state.motor.onPad) return;             // dinamo di pad mezanine: baut dinamo ada di pad, deck hanya berlubang untuk spacer pad
      const sign = mb.side === "L" ? -1 : 1;
      const mx = sign * (geom.hw - geom.wellWidth - 4 - (mb.wallShift || 0));
      const halfSpan = (Number(state.motor.mountSpan) > 0 ? Number(state.motor.mountSpan) : 12) / 2;   // jarak lubang per tipe motor (default 12 mm)
      holes.push({ x: mx, y: mb.ay - halfSpan, d: state.motor.holeD, isMotor: true }, { x: mx, y: mb.ay + halfSpan, d: state.motor.holeD, isMotor: true });
    });
  }
  if (state.genMotorMounts && state.motor && state.motor.onPad) getMezzPads().forEach(pd => pd.spacers.forEach(sp => holes.push({ x: sp.x, y: sp.y, d: pd.spacerHoleD, isSpacer: true, isMezz: true })));
  if (state.stackedChassis) {
    getSpacerPoints().forEach(sp => holes.push({ x: sp.x, y: sp.y, d: state.spacerHoleDia, isSpacer: true }));
  }
  if (state.shape === "lf_tbone" && state.lfBallCaster) {
    const cm = getLfMetrics().caster;
    cm.boltPoints.forEach(bp => holes.push({ x: bp.x, y: bp.y, d: cm.boltDia }));
    if (cm.centerDia > 0) holes.push({ x: 0, y: cm.centerY, d: cm.centerDia });
  }
  return holes;
}

function getLfUpperDeckPolygon() {
  const m = getLfMetrics(), hw = geom.hw;
  const rect = [{ x: -hw, y: m.deckBottomY }, { x: hw, y: m.deckBottomY }, { x: hw, y: m.deckTopY }, { x: -hw, y: m.deckTopY }];
  return lfRoundCorners(applyWheelWellsToPolygon(rect, false), rect, state.cornerRadius);
}

/* Dinding yang tingginya = tinggi spacer menumpu Deck 2: tab di tepi atas dinding + slot (coakan) di Deck 2 */
function wallSpansToUpperDeck(w) {
  if (!state || !state.stackedChassis || !w) return false;
  const H = parseFloat(w.height) || state.wallHeight || state.spacerHeight || 25;
  return Math.abs(H - (state.spacerHeight || 0)) <= 0.5;
}
/* Dinding yang lebih tinggi dari posisi Deck 2 (tinggi > spacer + 0,5 mm), mis. bracket dinamo: dinding menembus Deck 2,
   jadi Deck 2 dicoak tembus seukuran penampang dinding sepanjang segmennya (tebal + 2 × clearance). */
function wallPassesThroughUpperDeck(w) {
  if (!state || !state.stackedChassis || !w) return false;
  const H = parseFloat(w.height) || state.wallHeight || state.spacerHeight || 25;
  return H > (state.spacerHeight || 0) + 0.5;
}
function wallSegmentThroughCutout(info, xStart, xEnd) {
  const { ux, uy, nx, ny, c0, len, thick, clear } = info, hh = (thick + clear * 2) / 2;
  const a = Math.max(0, xStart - clear), b = Math.min(len, xEnd + clear);
  return [
    { x: c0.x + ux * a - nx * hh, y: c0.y + uy * a - ny * hh }, { x: c0.x + ux * b - nx * hh, y: c0.y + uy * b - ny * hh },
    { x: c0.x + ux * b + nx * hh, y: c0.y + uy * b + ny * hh }, { x: c0.x + ux * a + nx * hh, y: c0.y + uy * a + ny * hh }
  ];
}
function wallSegmentTabCutouts(info, xStart, xEnd) {
  const { tabs } = wallSegmentEffectiveFeatures(info, xStart, xEnd);
  const { ux, uy, nx, ny, c0, len, thick, clear } = info, hh = (thick + clear * 2) / 2;
  return tabs.map(t => {
    const a = Math.max(0, t.s + xStart - clear), b = Math.min(len, t.e + xStart + clear);
    return [
      { x: c0.x + ux * a - nx * hh, y: c0.y + uy * a - ny * hh }, { x: c0.x + ux * b - nx * hh, y: c0.y + uy * b - ny * hh },
      { x: c0.x + ux * b + nx * hh, y: c0.y + uy * b + ny * hh }, { x: c0.x + ux * a + nx * hh, y: c0.y + uy * a + ny * hh }
    ];
  });
}
/* Slot Deck 2 untuk tab atas dinding (koordinat sasis, belum digeser). issues: slot keluar tepi Deck 2 / menabrak lubang spacer */
function getUpperDeckWallSlots(basePoly) {
  const polys = [], issues = [];
  if (!state || !state.stackedChassis) return { polys, issues };
  const cornerData = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner"), spacers = getSpacerPoints();
  (verticalWalls || []).forEach(w => {
    const through = wallPassesThroughUpperDeck(w);
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2 || !(wallSpansToUpperDeck(w) || through)) return;
    const thick = parseFloat(w.thickness) || state.wallThickness || 3, clear = parseFloat(w.clearance) || state.wallClearance || 0.2;
    const H = parseFloat(w.height) || state.wallHeight || state.spacerHeight || 25, jType = w.jointType || state.wallJointType || "tslot";
    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], thick, clear, state.thickness, H, jType, wallSegAlign(w, i));
      if (!info) continue;
      info.upper = true;   // dinding ini menumpu Deck 2 (lihat wallSpansToUpperDeck)
      const sc = cornerData.endRoles.get(`${w.id}:${i}:start`), ec = cornerData.endRoles.get(`${w.id}:${i}:end`);
      const xs = sc ? sc.trimOffset : 0, xe = Math.max(xs + 2, info.len - (ec ? ec.trimOffset : 0));
      const slotPolys = through ? [wallSegmentThroughCutout(info, xs, xe)] : wallSegmentTabCutouts(info, xs, xe);
      slotPolys.forEach(pl => {
        const outside = basePoly && basePoly.length > 2 ? pl.filter(q => !auditPointInPoly(q, basePoly)).length : 0;
        // strip tembus yang keempat sudutnya di luar plat tetapi garis tengahnya melintasi plat (dinding di tepi Deck 2) tetap harus dicoak
        const crosses = through && outside === pl.length && basePoly && basePoly.length > 2 && [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].some(f => {
          const ex0 = { x: (pl[0].x + pl[3].x) / 2, y: (pl[0].y + pl[3].y) / 2 }, ex1 = { x: (pl[1].x + pl[2].x) / 2, y: (pl[1].y + pl[2].y) / 2 };
          return auditPointInPoly({ x: ex0.x + (ex1.x - ex0.x) * f, y: ex0.y + (ex1.y - ex0.y) * f }, basePoly); });
        if (outside === pl.length && !crosses) { if (!through) issues.push({ wallId: w.id, seg: i, why: "slot berada di luar plat Deck 2" }); return; }   // dinding tembus di luar plat Deck 2: tidak menabrak, tidak perlu slot
        if (outside && !through) issues.push({ wallId: w.id, seg: i, why: "slot menembus tepi Deck 2" });   // dinding tembus yang menyentuh tepi hanya melebarkan coakan tepi: wajar
        if (through && basePoly && basePoly.length > 2) {
          // coakan tembus yang kedua ujungnya di luar plat tetapi tengahnya di dalam = memutus Deck 2 menjadi dua bagian
          const e0 = { x: (pl[0].x + pl[3].x) / 2, y: (pl[0].y + pl[3].y) / 2 }, e1 = { x: (pl[1].x + pl[2].x) / 2, y: (pl[1].y + pl[2].y) / 2 }, mid = { x: (e0.x + e1.x) / 2, y: (e0.y + e1.y) / 2 };
          if (!auditPointInPoly(e0, basePoly) && !auditPointInPoly(e1, basePoly) && auditPointInPoly(mid, basePoly)) issues.push({ wallId: w.id, seg: i, why: "coakan dinding tembus memutus Deck 2 menjadi dua bagian" });
        }
        const near = spacers.some(sp => { const xs2 = pl.map(q => q.x), ys2 = pl.map(q => q.y), r = (state.spacerHoleDia || 3.2) / 2 + 1.5;
          const cx = Math.max(Math.min(...xs2), Math.min(Math.max(...xs2), sp.x)), cy = Math.max(Math.min(...ys2), Math.min(Math.max(...ys2), sp.y)); return Math.hypot(sp.x - cx, sp.y - cy) < r; });
        if (near) issues.push({ wallId: w.id, seg: i, why: "slot terlalu dekat lubang spacer" });
        polys.push(pl);
      });
    }
  });
  return { polys, issues };
}
/* ===== PAD MEZANINE: dinamo yang bertumpu di plat (N20/GA12) dinaikkan di atas spacer agar plat utama bisa turun (GC kecil) =====
   Satu pad per dinamo. Pola baut dinamo pindah dari deck ke pad; deck hanya berlubang untuk spacer. Pad tidak masuk ke coakan ban. */
function padSupportWall() { const el = $("padSupport"); return !!(el && el.value === "wall"); }
function getMezzPadsBase() {   // pad mentah + penanda 'solid' (pad menempel di deck, tanpa penyangga)
  return getMezzPadsRaw().map(pd => { if (Math.abs(pd.spacerLen) < 0.05) { pd.spacerLen = 0; pd.spacers = []; pd.solid = true; } return pd; });
}
function getMezzPadsRaw() {
  if (!state || !state.motor || !state.motor.onPad || !geom || !Array.isArray(geom.motorBoxes) || !state.genMotorMounts) return [];
  const el = Number(state.motor.axleElev) || 0, th = Math.max(1, numOrDef("padThick", state.thickness || 3)), margin = Math.max(1, numOrDef("padMargin", 4));
  const nSp = numOrDef("padSpacerN", 2) >= 4 ? 4 : 2, sd = state.spacerHoleDia || 3.2, hd = state.motor.holeD || 1.8;
  const halfSpan = (Number(state.motor.mountSpan) > 0 ? Number(state.motor.mountSpan) : 12) / 2, ins = sd / 2 + 2;   // jarak pusat spacer dari tepi pad
  if (customPads && customPads.length) return getCustomMezzPads(th, el, sd, hd, halfSpan, nSp);
  return geom.motorBoxes.map((mb, i) => {
    const sign = mb.side === "L" ? -1 : 1, outerX = sign < 0 ? mb.xMin : mb.xMax, innerX = sign < 0 ? mb.xMax : mb.xMin;
    const mx = sign * (geom.hw - geom.wellWidth - 4 - (mb.wallShift || 0));
    const xin = Math.max(margin, ins + 3.3);   // sisi dalam: kepala baut spacer (r ≈ 2,75) tidak boleh menyentuh badan dinamo
    const x0 = Math.min(outerX, innerX - sign * xin), x1 = Math.max(outerX, innerX - sign * xin);   // pad: dari tepi luar dinamo sampai xin melewati ujung dalam dinamo
    let halfY = Math.max((mb.yMax - mb.yMin) / 2 + margin, halfSpan + hd / 2 + 2.5);
    if (nSp === 4) halfY = Math.max(halfY, halfSpan + ins + (sd + hd) / 2 + 1.5);
    const yc = (mb.yMin + mb.yMax) / 2, y0 = yc - halfY, y1 = yc + halfY;
    const xi = innerX - sign * (xin - ins), xo = outerX - sign * ins;
    const spacers = [{ x: xi, y: y0 + ins }, { x: xi, y: y1 - ins }];
    if (nSp === 4) spacers.push({ x: xo, y: y0 + ins }, { x: xo, y: y1 - ins });
    if (padSupportWall()) spacers.length = 0;   // penyangga = dinding vertikal (tab-slot), tanpa spacer
    const holes = [{ x: mx, y: mb.ay - halfSpan, d: hd }, { x: mx, y: mb.ay + halfSpan, d: hd }];
    const r = 2, poly = [];
    [[x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180], [x1 - r, y0 + r, 270]].forEach(([cx, cy, a0]) => {
      for (let k = 0; k <= 4; k++) { const an = (a0 + k * 22.5) * Math.PI / 180; poly.push({ x: +(cx + Math.cos(an) * r).toFixed(3), y: +(cy + Math.sin(an) * r).toFixed(3) }); }
    });
    return { id: `MZ${i + 1}`, label: `M${i + 1}`, motors: [i], side: mb.side, ay: mb.ay, x0, x1, y0, y1, poly, thick: th, spacers, holes, spacerHoleD: sd, spacerLen: +(el - th).toFixed(2), elev: el };
  });
}
/* ===== Pad ditopang DINDING VERTIKAL (tab-slot) tanpa spacer =====
   Dinding yang tingginya = elevasi − tebal pad (±0,5 mm) dan berada di bawah pad mendapat tab di tepi atas; pad mendapat slot (coakan) pada posisi tab.
   Tab bawah ke deck memakai mekanisme dinding yang sudah ada. */
function wallSpansToPad(w) {
  if (!state || !state.motor || !state.motor.onPad || !w || !padSupportWall()) return false;
  const pads = getWallTabPlates().pads || []; if (!pads.length) return false;
  const H = parseFloat(w.height) || state.wallHeight || 25;
  if (Math.abs(H - pads[0].spacerLen) > 0.5) return false;
  const pts = w.points || [];
  return pts.some((p, i) => i < pts.length - 1 && pads.some(pp => lfPtInPoly({ x: (p.x + pts[i + 1].x) / 2, y: (p.y + pts[i + 1].y) / 2 }, pp.poly)));
}
let padCutCache = { key: "", cut: [] };
function getMezzPads() {
  const base = getMezzPadsBase(); if (!base.length || !padSupportWall()) return base;
  const key = geomVersion + "|" + base.map(pd => pd.poly.length + ":" + pd.x0 + ":" + pd.y0 + ":" + pd.x1 + ":" + pd.y1 + ":" + pd.spacerLen).join(",") + "|" + JSON.stringify((verticalWalls || []).map(w => [w.id, w.points, w.height, w.thickness, w.clearance, w.visible, w.align, w.segAlign, w.jointType, w.cornerJoint])) + "|" + (state.wallThickness) + (state.wallClearance) + (state.wallJointType) + (state.wallCornerJoint);
  if (padCutCache.key !== key) {
    const cut = base.map(() => []);
    try {
      const cornerData = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
      (verticalWalls || []).forEach(w => {
        if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2 || !wallSpansToPad(w)) return;
        const thick = parseFloat(w.thickness) || state.wallThickness || 3, clear = parseFloat(w.clearance) || state.wallClearance || 0.2, H = parseFloat(w.height) || 25, jType = w.jointType || state.wallJointType || "tslot";
        for (let i = 0; i < w.points.length - 1; i++) {
          const info = buildWallJointGeometry(w.points[i], w.points[i + 1], thick, clear, state.thickness, H, jType, wallSegAlign(w, i)); if (!info) continue;
          info.pad = true;
          const sc = cornerData.endRoles.get(`${w.id}:${i}:start`), ec = cornerData.endRoles.get(`${w.id}:${i}:end`), xs = sc ? sc.trimOffset : 0, xe = Math.max(xs + 2, info.len - (ec ? ec.trimOffset : 0));
          wallSegmentTabCutouts(info, xs, xe).forEach(pl => { const c = cpCentroid(pl), k = base.findIndex(pd => lfPtInPoly(c, pd.poly)); if (k >= 0) cut[k].push(pl); });
        }
      });
    } catch (e) {}
    padCutCache = { key, cut };
  }
  base.forEach((pd, k) => { pd.cutouts = padCutCache.cut[k] || []; });
  return base;
}
function padWallsUnder(pd) { return (verticalWalls || []).filter(w => w.visible !== false && (w.points || []).some((p, i, a) => i < a.length - 1 && lfPtInPoly({ x: (p.x + a[i + 1].x) / 2, y: (p.y + a[i + 1].y) / 2 }, pd.poly))); }
function padAddLayer() {   // celah penyangga terlalu pendek → tambah lapisan pad setebal celah (pad menempel di deck)
  const b = getMezzPadsBase(); if (!b.length) return false;
  const gap = +Math.max(0, b[0].spacerLen).toFixed(2); if (gap <= 0.05) return false;
  pushUndoSnapshot();
  const t = +(b[0].thick + gap).toFixed(2), el = $("padThick"); if (el) { if (parseFloat(el.max) < t) el.max = Math.ceil(t); el.value = t; }
  verticalWalls = (verticalWalls || []).filter(w => !w.padSupport);
  try { refreshWallSelect(); updateWallStatus(); } catch (e) {}
  onParamChange();
  showToast(`➕ Lapisan pad ${gap} mm ditambahkan: tebal pad total ${t} mm (pad ${(t - gap).toFixed(1)} + lapisan ${gap}). Potong 2 lapis lalu rekatkan, atau pakai satu plat ${t} mm.`);
  return true;
}
function cpMakeSupportWalls() {   // satu kali: buat dinding penyangga di bawah tiap pad (selanjutnya dinding biasa, bebas diedit)
  const base = getMezzPadsBase(); if (!base.length) return showToast("Belum ada pad.");
  const H = base[0].spacerLen;
  if (base[0].solid) return showToast("Pad sudah menempel langsung di deck (tanpa celah), dinding penyangga tidak diperlukan.");
  if (H < 3) {
    if (H > 0 && confirm(`Celah penyangga hanya ${H.toFixed(1)} mm: terlalu pendek untuk dinding.\n\nLebih logis menambah lapisan pad setebal ${H.toFixed(1)} mm (tebal pad total ${(base[0].thick + H).toFixed(1)} mm) sehingga pad menempel di deck tanpa penyangga.\n\nTambahkan lapisan pad sekarang?`)) padAddLayer();
    else if (H <= 0) showToast("Elevasi lebih kecil dari tebal pad. Naikkan elevasi atau kurangi tebal pad.");
    return;
  }
  if (!padSupportWall()) { $("padSupport").value = "wall"; readInputs(); computeGeometry(); }
  pushUndoSnapshot();
  verticalWalls = verticalWalls.filter(w => !w.padSupport);
  const thick = parseFloat($("wallThickness").value) || 3, clear = parseFloat($("wallClearance").value) || 0.2;
  const ins = 2.5 + (thick + clear * 2) / 2 + 0.5; let made = 0;
  base.forEach((pd, k) => {
    const bb = chPolyBBox(pd.poly), alongY = (bb.y1 - bb.y0) >= (bb.x1 - bb.x0), lines = [];
    const span = (c) => {   // rentang polygon sepanjang garis tegak lurus sumbu
      const hits = []; const P = pd.poly;
      for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; const A = alongY ? a.x : a.y, B = alongY ? b.x : b.y; if ((A - c) * (B - c) < 0) { const t = (c - A) / (B - A); hits.push(alongY ? a.y + (b.y - a.y) * t : a.x + (b.x - a.x) * t); } }
      return hits.length >= 2 ? [Math.min(...hits), Math.max(...hits)] : null;
    };
    const c0 = alongY ? bb.x0 + ins : bb.y0 + ins, c1 = alongY ? bb.x1 - ins : bb.y1 - ins;
    [c0, c1].forEach(c => { const r = span(c); if (!r) return; const a = r[0] + ins, b = r[1] - ins; if (b - a < 8) return; lines.push(alongY ? [{ x: c, y: a }, { x: c, y: b }] : [{ x: a, y: c }, { x: b, y: c }]); });
    lines.forEach((pts, j) => {
      verticalWalls.push(normalizeWallAlign({ id: `wall_pad${k + 1}_${j + 1}_${Date.now()}`, name: `Penyangga ${pd.label}-${j + 1}`, padSupport: true, align: "center", segAlign: [], thickness: thick, clearance: clear, height: H, jointType: "tab", cornerJoint: $("wallCornerJoint").value || "tslot_corner", material: $("wallMaterial").value || "acrylic", color: "#f472b6", points: pts.map(q => ({ x: +q.x.toFixed(2), y: +q.y.toFixed(2) })), visible: true }));
      made++;
    });
  });
  try { refreshWallSelect(); updateWallStatus(); } catch (e) {}
  readInputs(); computeGeometry(); cpRefresh(false); renderCAD(); autoSaveLastState();
  showToast(made ? `🧱 ${made} dinding penyangga dibuat (tinggi ${H.toFixed(1)} mm). Bisa diedit seperti dinding biasa.` : "Pad terlalu kecil untuk dinding penyangga.");
}
function syncPadSupportWalls() {   // tinggi dinding penyangga pad otomatis = elevasi − tebal pad; sambungan dek hanya tab (tanpa T-Slot)
  try {
    if (!state || !state.motor || !state.motor.onPad || !padSupportWall() || !geom) return false;
    const b = getMezzPadsBase(); if (!b.length) return false;
    const L = +b[0].spacerLen.toFixed(2); let ch = false;
    (verticalWalls || []).forEach(w => { if (w.padSupport && L >= 1 && Math.abs((parseFloat(w.height) || 0) - L) > 0.001) { w.height = L; ch = true; } });
    (verticalWalls || []).forEach(w => { if (wallSpansToPad(w) && w.jointType !== "tab") { w.jointType = "tab"; ch = true; } });
    return ch;
  } catch (e) { return false; }
}
function padLiftForBox(i) {   // tinggi angkat dinamo (mm) bila kotak dinamo ke-i bertumpu di pad
  try { if (!state.motor || !state.motor.onPad) return 0; const el = Number(state.motor.axleElev) || 0; return getMezzPads().some(pd => (pd.motors || []).includes(i)) ? el : 0; } catch (e) { return 0; }
}
function padLiftMax() { try { return (state.motor && state.motor.onPad && getMezzPads().length) ? (Number(state.motor.axleElev) || 0) : 0; } catch (e) { return 0; } }
function drawMezzPadsElev(mode, baseY, deckTopZ, mapY) {   // mode "front": sumbu X; "side": sumbu Y lewat mapY
  const pads = getMezzPads(); if (!pads.length) return;
  ctx.save(); ctx.setLineDash([]);
  pads.forEach(pd => {
    const a = mode === "front" ? pd.x0 : mapY(pd.y0), b = mode === "front" ? pd.x1 : mapY(pd.y1), xa = Math.min(a, b), w = Math.abs(b - a);
    ctx.fillStyle = "rgba(244,114,182,0.45)"; ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 1.1 / view.zoom;
    ctx.fillRect(xa, baseY + deckTopZ + pd.spacerLen, w, pd.thick); ctx.strokeRect(xa, baseY + deckTopZ + pd.spacerLen, w, pd.thick);
    ctx.fillStyle = "rgba(250,204,21,0.55)"; ctx.strokeStyle = "#facc15";
    pd.spacers.forEach(sp => { const cx = mode === "front" ? sp.x : mapY(sp.y), sw = Math.min(5.2, w * 0.5); ctx.fillRect(cx - sw / 2, baseY + deckTopZ, sw, pd.spacerLen); ctx.strokeRect(cx - sw / 2, baseY + deckTopZ, sw, pd.spacerLen); });
  });
  ctx.restore();
}
function drawMezzPads2D() {
  const pads = getMezzPads(); if (!pads.length) return;
  ctx.save();
  pads.forEach(pd => {
    ctx.beginPath(); pd.poly.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath();
    ctx.fillStyle = "rgba(244,114,182,0.10)"; ctx.fill(); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 1.2 / view.zoom; ctx.setLineDash([4 / view.zoom, 2.5 / view.zoom]); ctx.stroke(); ctx.setLineDash([]);
    pd.spacers.forEach(sp => { ctx.beginPath(); ctx.arc(sp.x, sp.y, pd.spacerHoleD / 2, 0, Math.PI * 2); ctx.strokeStyle = "#f472b6"; ctx.stroke(); });
    (pd.cutouts || []).forEach(pl => { ctx.beginPath(); pl.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath(); ctx.fillStyle = "rgba(15,23,42,0.85)"; ctx.fill(); ctx.strokeStyle = "#f9a8d4"; ctx.stroke(); });
    pd.holes.forEach(h => { ctx.beginPath(); ctx.arc(h.x, h.y, h.d / 2, 0, Math.PI * 2); ctx.fillStyle = "#facc15"; ctx.fill(); });
    drawLabel(pd.label, (pd.x0 + pd.x1) / 2, pd.y1 + 3.5, "#f9a8d4", 3.2);
  });
  ctx.restore();
}
function getMezzPadsDXFLayout() {   // pad diletakkan berjajar di kiri sasis utama pada DXF
  const pads = getMezzPads(); let cursor = -(geom.hw + 30);
  return pads.map(pd => { const w = pd.x1 - pd.x0, dx = cursor - pd.x1, dy = -((pd.y0 + pd.y1) / 2); cursor = cursor - w - 8; return { pd, dx, dy }; });
}

/* ===== PAD BEBAS (custom): pad = polygon mandiri. Dinamo yang jejaknya (titik tengah kotak dinamo) masuk polygon ikut ditopang pad itu,
   jadi satu pad boleh menopang banyak dinamo. customPads = null → pad otomatis per dinamo (perilaku lama). ===== */
function cpSegDist(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy; if (l2 < 1e-9) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2)); return Math.hypot(p.x - a.x - dx * t, p.y - a.y - dy * t);
}
function cpEdgeDist(p, poly) { let d = 1e9; for (let i = 0; i < poly.length; i++) d = Math.min(d, cpSegDist(p, poly[i], poly[(i + 1) % poly.length])); return d; }
function cpCentroid(poly) { let x = 0, y = 0; poly.forEach(q => { x += q.x; y += q.y; }); return { x: x / poly.length, y: y / poly.length }; }
function cpMotorsIn(poly) { return (geom.motorBoxes || []).map((mb, i) => ({ mb, i })).filter(o => lfPtInPoly({ x: (o.mb.xMin + o.mb.xMax) / 2, y: (o.mb.yMin + o.mb.yMax) / 2 }, poly)); }
function cpAutoSpacers(poly, motors, ins, nSp) {
  const bb = chPolyBBox(poly), c = cpCentroid(poly), out = [];
  [[bb.x0, bb.y0], [bb.x1, bb.y0], [bb.x0, bb.y1], [bb.x1, bb.y1]].forEach(([cx, cy]) => {
    let p = { x: cx, y: cy };
    for (let k = 0; k < 400; k++) {
      const ok = lfPtInPoly(p, poly) && cpEdgeDist(p, poly) >= ins && !motors.some(o => p.x > o.mb.xMin - ins - 1 && p.x < o.mb.xMax + ins + 1 && p.y > o.mb.yMin - ins - 1 && p.y < o.mb.yMax + ins + 1);
      if (ok) { out.push({ x: +p.x.toFixed(2), y: +p.y.toFixed(2) }); return; }
      const dx = c.x - p.x, dy = c.y - p.y, l = Math.hypot(dx, dy); if (l < 0.6) return;
      p = { x: p.x + dx / l * 0.5, y: p.y + dy / l * 0.5 };
    }
  });
  const uniq = []; out.forEach(p => { if (!uniq.some(q => Math.hypot(q.x - p.x, q.y - p.y) < 6)) uniq.push(p); });
  if (nSp === 4 || motors.length > 1) return uniq;
  return uniq.sort((a, b) => Math.abs(a.x) - Math.abs(b.x)).slice(0, 2);
}
function getCustomMezzPads(th, el, sd, hd, halfSpan, nSp) {
  const ins = sd / 2 + 2;
  return customPads.filter(cp => chPolyValid(cp.poly)).map((cp, k) => {
    const poly = cp.poly, mts = cpMotorsIn(poly), bb = chPolyBBox(poly);
    const holes = [];
    mts.forEach(o => { const sign = o.mb.side === "L" ? -1 : 1, mx = sign * (geom.hw - geom.wellWidth - 4 - (o.mb.wallShift || 0)); holes.push({ x: mx, y: o.mb.ay - halfSpan, d: hd }, { x: mx, y: o.mb.ay + halfSpan, d: hd }); });
    const spacers = padSupportWall() ? [] : (Array.isArray(cp.spacers) ? cp.spacers.map(s => ({ x: s.x, y: s.y })) : cpAutoSpacers(poly, mts, ins, nSp));
    const c = cpCentroid(poly);
    return { id: `MZ${k + 1}`, label: `M${k + 1}`, side: c.x < 0 ? "L" : "R", ay: mts[0] ? mts[0].mb.ay : c.y, x0: bb.x0, x1: bb.x1, y0: bb.y0, y1: bb.y1, poly: poly.map(q => ({ x: q.x, y: q.y })), thick: th, spacers, holes, spacerHoleD: sd, spacerLen: +(el - th).toFixed(2), elev: el, custom: true, motors: mts.map(o => o.i), manualSp: Array.isArray(cp.spacers) };
  });
}
function cpUncoveredMotors() {
  if (!customPads || !state || !state.motor || !state.motor.onPad) return [];
  const polys = customPads.filter(cp => chPolyValid(cp.poly)).map(cp => cp.poly);
  return (geom.motorBoxes || []).map((mb, i) => ({ mb, i })).filter(o => !polys.some(pl => lfPtInPoly({ x: (o.mb.xMin + o.mb.xMax) / 2, y: (o.mb.yMin + o.mb.yMax) / 2 }, pl)));
}
function cpPolysOverlap(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length < 3 || b.length < 3) return false;
  // Boundary contact counts as collision: touching edges/vertices are not safe clearance.
  if (a.some(p => lfPtInPoly(p, b) || Array.from({ length: b.length }, (_, j) => lfPointOnSegment(p, b[j], b[(j + 1) % b.length], 1e-8)).some(Boolean)) ||
      b.some(p => lfPtInPoly(p, a) || Array.from({ length: a.length }, (_, j) => lfPointOnSegment(p, a[j], a[(j + 1) % a.length], 1e-8)).some(Boolean))) return true;
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) {
    if (lfSegmentsIntersectInclusive(a[i], a[(i + 1) % a.length], b[j], b[(j + 1) % b.length])) return true;
  }
  return false;
}
function cpShift(dx, dy) { if (customPads) customPads.forEach(cp => { (cp.poly || []).forEach(q => { q.x = +(q.x + dx).toFixed(3); q.y = +(q.y + dy).toFixed(3); }); (cp.spacers || []).forEach(q => { q.x = +(q.x + dx).toFixed(3); q.y = +(q.y + dy).toFixed(3); }); }); }
function cpClone() { return customPads ? customPads.map(cp => ({ poly: cp.poly.map(q => ({ x: q.x, y: q.y })), spacers: Array.isArray(cp.spacers) ? cp.spacers.map(q => ({ x: q.x, y: q.y })) : null, name: cp.name || "", locked: !!cp.locked })) : null; }
function cpGrid(v) { return chGridSnap ? chGridRound(v) : Math.round(v * 2) / 2; }
function cpRefresh(recompute = true) {
  if (recompute) { readInputs(); computeGeometry(); }
  const on = !!(state && state.motor && state.motor.onPad);
  if ($("padFreeBox")) $("padFreeBox").style.display = on ? "flex" : "none";
  const ed = !!customPads;
  if ($("padEditTools")) $("padEditTools").style.display = ed ? "flex" : "none";
  if ($("padToCustomBtn")) $("padToCustomBtn").style.display = ed ? "none" : "";
  if ($("padToAutoBtn")) $("padToAutoBtn").style.display = ed ? "" : "none";
  const pl = ed ? getMezzPads() : [], sel = $("padSelect");
  if (sel) { sel.innerHTML = pl.map((p, i) => `<option value="${i}">${p.label} (${p.motors ? p.motors.length : 0} dinamo, ${p.spacers.length} spacer)</option>`).join(""); if (cpSel >= pl.length) cpSel = pl.length - 1; if (cpSel >= 0) sel.value = String(cpSel); }
  const st = $("padStatus");
  if (st) {
    const un = cpUncoveredMotors(), p = pl[cpSel];
    st.innerHTML = !ed ? "Pad otomatis: satu pad persegi per dinamo." : cpMode === "draw" ? `✏️ Gambar pad: ketuk titik sudut (${cpDraft.length} titik). Ketuk titik pertama atau tekan ✓ Selesai untuk menutup.` : cpMode === "addsp" ? "➕ Ketuk di dalam pad untuk menambah spacer." : cpMode === "ins" ? "➕ Ketuk sisi pad untuk menyisipkan titik." : `${pl.length} pad${p ? ` • dipilih ${p.label}: ${p.motors.length} dinamo` : ""}${un.length ? ` • ⚠️ ${un.length} dinamo belum tertopang pad` : ""}`;
  }
  ["padDrawBtn", "padAddSpBtn", "padInsBtn"].forEach(id => { const b = $(id); if (b) b.classList.toggle("active", (id === "padDrawBtn" && cpMode === "draw") || (id === "padAddSpBtn" && cpMode === "addsp") || (id === "padInsBtn" && cpMode === "ins")); });
}
function cpCommit(msg) { dxfFreshStart = false; readInputs(); computeGeometry(); cpRefresh(false); renderCAD(); autoSaveLastState(); if (msg) showToast(msg); }
function cpToCustom() {
  const pl = getMezzPads(); if (!pl.length) return showToast("Belum ada pad. Aktifkan lubang baut dinamo dan pilih dinamo N20/GA12.");
  pushUndoSnapshot();
  customPads = pl.map(pd => ({ poly: [{ x: pd.x0, y: pd.y0 }, { x: pd.x1, y: pd.y0 }, { x: pd.x1, y: pd.y1 }, { x: pd.x0, y: pd.y1 }].map(q => ({ x: +q.x.toFixed(3), y: +q.y.toFixed(3) })), spacers: pd.spacers.map(s => ({ x: +s.x.toFixed(2), y: +s.y.toFixed(2) })) }));
  cpSel = 0; cpMode = "none"; cpCommit("✏️ Pad sekarang bebas diedit: seret titik sudut, tambah titik, ubah spacer, atau gambar pad baru.");
}
function cpToAuto() { pushUndoSnapshot(); customPads = null; cpSel = -1; cpMode = "none"; cpDraft = []; cpCommit("↩️ Kembali ke pad otomatis per dinamo."); }
function cpSelect(v) { cpSel = parseInt(v); cpSpSel = -1; cpRefresh(false); renderCAD(); }
function cpSetMode(m) { cpMode = cpMode === m ? "none" : m; cpDraft = []; cpRefresh(false); renderCAD(); }
function cpStartDraw() { if (!customPads) return; cpMode = "draw"; cpDraft = []; cpRefresh(false); renderCAD(); showToast("✏️ Ketuk titik-titik sudut pad. Snap grid mengikuti tombol ▦ Grid sasis."); }
function cpFinishDraw() {
  if (cpDraft.length < 3) return showToast("Minimal 3 titik.");
  pushUndoSnapshot(); const poly = chCleanPoly(cpDraft);
  if (lfPolySelfIntersects(poly)) return showToast("⚠️ Garis pad bersilangan. Ulangi atau Batal.");
  customPads.push({ poly, spacers: null }); cpSel = customPads.length - 1; cpMode = "none"; cpDraft = []; cpCommit("✓ Pad baru dibuat. Spacer dibuat otomatis; dinamo di dalam pad ikut tertopang.");
}
function cpCancelDraw() { cpMode = "none"; cpDraft = []; cpRefresh(false); renderCAD(); }
function cpUndoPt() { cpDraft.pop(); cpRefresh(false); renderCAD(); }
function cpDelPad() { if (!customPads || cpSel < 0) return; pushUndoSnapshot(); customPads.splice(cpSel, 1); cpSel = customPads.length ? 0 : -1; if (!customPads.length) customPads = null; cpCommit("🗑 Pad dihapus."); }
function cpMirrorPad() {
  if (!customPads || !customPads[cpSel]) return; pushUndoSnapshot(); const cp = customPads[cpSel];
  const np = { poly: chCleanPoly(cp.poly.map(q => ({ x: -q.x, y: q.y }))), spacers: Array.isArray(cp.spacers) ? cp.spacers.map(q => ({ x: -q.x, y: q.y })) : null };
  customPads.push(np); cpSel = customPads.length - 1; cpCommit("⇄ Pad disalin ke sisi lawan (mirror kiri-kanan).");
}
function cpMatchAll() {   // bentuk pad terpilih disalin ke semua pad lain (mirror bila di sisi lawan), titik pusat disesuaikan ke pusat pad tujuan
  if (!customPads || customPads.length < 2 || !customPads[cpSel]) return showToast("Butuh minimal 2 pad.");
  pushUndoSnapshot(); const src = customPads[cpSel], sc = cpCentroid(src.poly);
  customPads.forEach((cp, i) => {
    if (i === cpSel) return; const tc = cpCentroid(cp.poly), flip = (sc.x * tc.x < 0) ? -1 : 1;
    const f = q => ({ x: +(tc.x + flip * (q.x - sc.x)).toFixed(3), y: +(tc.y + (q.y - sc.y)).toFixed(3) });
    cp.poly = chCleanPoly(src.poly.map(f)); cp.spacers = Array.isArray(src.spacers) ? src.spacers.map(f) : null;
  });
  cpCommit("✓ Bentuk pad disamakan ke semua pad.");
}
function cpSpacerAuto() { if (!customPads || !customPads[cpSel]) return; pushUndoSnapshot(); customPads[cpSel].spacers = null; cpSpSel = -1; cpCommit("↺ Spacer kembali otomatis."); }
function cpDelSpacer() {
  if (!customPads || !customPads[cpSel] || cpSpSel < 0) return showToast("Pilih spacer dulu (ketuk titik spacer).");
  pushUndoSnapshot(); const cp = customPads[cpSel]; if (!Array.isArray(cp.spacers)) cp.spacers = getMezzPads()[cpSel].spacers.map(s => ({ x: s.x, y: s.y }));
  cp.spacers.splice(cpSpSel, 1); cpSpSel = -1; cpCommit("🗑 Spacer dihapus.");
}
function cpDelVertex() {
  if (!customPads || !customPads[cpSel] || cpPtSel < 0) return showToast("Pilih titik sudut dulu.");
  const cp = customPads[cpSel]; if (cp.poly.length <= 3) return showToast("Pad minimal 3 titik.");
  pushUndoSnapshot(); cp.poly.splice(cpPtSel, 1); cpPtSel = -1; cpCommit();
}
function cpFillet(all) {
  if (!customPads || !customPads[cpSel]) return; const cp = customPads[cpSel], r = Math.max(0.5, numOrDef("padFilRad", 3));
  if (!all && cpPtSel < 0) return showToast("Pilih titik sudut dulu, atau tekan Fillet Semua.");
  pushUndoSnapshot(); cp.poly = chCleanPoly(chFilletPoly(cp.poly, r, all ? null : new Set([cpPtSel]))); cpPtSel = -1; cpCommit("◜ Fillet R" + r + " diterapkan.");
}
function cpPtInput() {
  if (!customPads || !customPads[cpSel] || cpPtSel < 0) return; const q = customPads[cpSel].poly[cpPtSel]; if (!q) return;
  pushUndoSnapshot(); q.x = numOrDef("padPtX", q.x); q.y = numOrDef("padPtY", q.y); cpCommit();
}
let cpPtSel = -1;
function cpPointerDown(wPos) {
  if (!customPads || !state || !state.motor || !state.motor.onPad || wallDrawActive || chDrawActive || layers.cleanBlueprint) return false;
  const tol = 12 / Math.max(0.3, view.zoom), gp = { x: cpGrid(wPos.x), y: cpGrid(wPos.y) }, osp = osnap(wPos); if (osp) { gp.x = +osp.x.toFixed(2); gp.y = +osp.y.toFixed(2); }
  if (cpMode === "draw") {
    if (cpDraft.length >= 3 && Math.hypot(cpDraft[0].x - wPos.x, cpDraft[0].y - wPos.y) < tol) { cpFinishDraw(); return true; }
    cpDraft.push(gp); cpRefresh(false); renderCAD(); return true;
  }
  const cp = customPads[cpSel], pads = getMezzPads(), lockedPad = !!(cp && cp.locked);
  if (cp && lockedPad && cpMode !== "none") { showToast("🔒 Pad terkunci."); return true; }
  if (cp && cpMode === "addsp") {
    if (!lfPtInPoly(wPos, cp.poly)) { showToast("Spacer harus di dalam pad."); return true; }
    pushUndoSnapshot(); if (!Array.isArray(cp.spacers)) cp.spacers = pads[cpSel].spacers.map(s => ({ x: s.x, y: s.y }));
    cp.spacers.push({ x: gp.x, y: gp.y }); cpSpSel = cp.spacers.length - 1; cpMode = "none"; cpCommit("➕ Spacer ditambah."); return true;
  }
  if (cp && cpMode === "ins") {
    const P = cp.poly; let bi = -1, bd = tol;
    for (let i = 0; i < P.length; i++) { const d = cpSegDist(wPos, P[i], P[(i + 1) % P.length]); if (d < bd) { bd = d; bi = i; } }
    if (bi >= 0) { pushUndoSnapshot(); P.splice(bi + 1, 0, { x: gp.x, y: gp.y }); cpPtSel = bi + 1; cpMode = "none"; cpCommit("➕ Titik disisipkan."); return true; }
    return true;
  }
  // spacer terpilih/manapun di pad terpilih
  if (cp && !lockedPad) {
    const sps = pads[cpSel] ? pads[cpSel].spacers : [];
    for (let i = 0; i < sps.length; i++) if (Math.hypot(sps[i].x - wPos.x, sps[i].y - wPos.y) < tol) {
      pushUndoSnapshot(); if (!Array.isArray(cp.spacers)) cp.spacers = sps.map(s => ({ x: s.x, y: s.y }));
      cpSpSel = i; cpPtSel = -1; cpDrag = { kind: "sp", i, moved: false }; cpRefresh(false); renderCAD(); return true;
    }
    for (let i = 0; i < cp.poly.length; i++) if (Math.hypot(cp.poly[i].x - wPos.x, cp.poly[i].y - wPos.y) < tol) {
      pushUndoSnapshot(); cpPtSel = i; cpSpSel = -1; cpDrag = { kind: "pt", i, moved: false }; cpPtFields(); renderCAD(); return true;
    }
  }
  // pilih pad lain / geser seluruh pad
  const hit = customPads.findIndex(c => lfPtInPoly(wPos, c.poly));
  if (hit < 0) return false;
  cpSel = hit; cpPtSel = -1; cpSpSel = -1;
  if (customPads[hit].locked) { cpRefresh(false); renderCAD(); return true; }
  pushUndoSnapshot();
  cpDrag = { kind: "pad", start: { x: wPos.x, y: wPos.y }, base: customPads[hit].poly.map(q => ({ x: q.x, y: q.y })), sbase: Array.isArray(customPads[hit].spacers) ? customPads[hit].spacers.map(q => ({ x: q.x, y: q.y })) : null, moved: false };
  cpRefresh(false); renderCAD(); return true;
}
function cpPtFields() { const q = customPads && customPads[cpSel] && customPads[cpSel].poly[cpPtSel]; if ($("padPtX")) $("padPtX").value = q ? q.x : ""; if ($("padPtY")) $("padPtY").value = q ? q.y : ""; }
function cpPointerMove(wPos, free) {
  if (!cpDrag || !customPads || !customPads[cpSel]) return; const cp = customPads[cpSel];
  let gx = free ? wPos.x : cpGrid(wPos.x), gy = free ? wPos.y : cpGrid(wPos.y);
  if (!free) { const o = osnap(wPos); if (o) { gx = o.x; gy = o.y; } }
  if (cpDrag.kind === "pt") { cp.poly[cpDrag.i] = { x: +gx.toFixed(3), y: +gy.toFixed(3) }; cpPtFields(); }
  else if (cpDrag.kind === "sp") { cp.spacers[cpDrag.i] = { x: +gx.toFixed(2), y: +gy.toFixed(2) }; }
  else { const dx = Math.round(wPos.x - cpDrag.start.x), dy = Math.round(wPos.y - cpDrag.start.y); cp.poly = cpDrag.base.map(q => ({ x: +(q.x + dx).toFixed(3), y: +(q.y + dy).toFixed(3) })); if (cpDrag.sbase) cp.spacers = cpDrag.sbase.map(q => ({ x: +(q.x + dx).toFixed(2), y: +(q.y + dy).toFixed(2) })); }
  cpDrag.moved = true; computeGeometry(); renderCAD();
}
function cpPointerUp() {
  if (!cpDrag) return; const moved = cpDrag.moved; cpDrag = null;
  if (moved && customPads[cpSel]) { customPads[cpSel].poly = customPads[cpSel].poly.length >= 3 ? customPads[cpSel].poly : customPads[cpSel].poly; if (lfPolySelfIntersects(customPads[cpSel].poly)) showToast("⚠️ Garis pad bersilangan. Geser titik atau Undo."); }
  cpCommit();
}
function drawCustomPadOverlay() {
  if (!customPads || !state || !state.motor || !state.motor.onPad || layers.cleanBlueprint) return;
  const z = Math.max(0.2, view.zoom), pads = getMezzPads(); ctx.save();
  pads.forEach((pd, i) => {
    const sel = i === cpSel;
    if (sel) { ctx.beginPath(); pd.poly.forEach((q, k) => k ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.closePath(); ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 1.8 / z; ctx.setLineDash([]); ctx.stroke(); }
    if (customPads[i]) customPads[i].poly.forEach((q, k) => { if (!sel) return; ctx.beginPath(); ctx.arc(q.x, q.y, (k === cpPtSel ? 5.5 : 4) / z, 0, Math.PI * 2); ctx.fillStyle = k === cpPtSel ? "#fbbf24" : "#f472b6"; ctx.fill(); ctx.lineWidth = 1 / z; ctx.strokeStyle = "#0f172a"; ctx.stroke(); });
    if (sel) pd.spacers.forEach((sp, k) => { ctx.beginPath(); ctx.arc(sp.x, sp.y, (pd.spacerHoleD / 2) + 1.2, 0, Math.PI * 2); ctx.strokeStyle = k === cpSpSel ? "#fbbf24" : "#38bdf8"; ctx.lineWidth = 1.4 / z; ctx.stroke(); });
  });
  if (cpMode === "draw" && cpDraft.length) {
    ctx.beginPath(); cpDraft.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2 / z; ctx.stroke();
    cpDraft.forEach((q, i) => { ctx.beginPath(); ctx.arc(q.x, q.y, (i === 0 ? 6 : 4) / z, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? "#fbbf24" : "#f472b6"; ctx.fill(); });
  }
  ctx.restore();
}

/* ============================================================================
   CAD UX: Redo, dock alat, shortcut keyboard, alat ukur, snap objek, input angka langsung, browser objek
   ============================================================================ */
const OSNAP_W = { end: 0, int: 6, origin: 6, mid: 12, cen: 18 };
const OSNAP_LBL = { end: "Endpoint", mid: "Midpoint", cen: "Center", int: "Intersection", origin: "Origin" };
let osnapCache = { ver: -1, sig: "", list: [] };
function osnapSig() { return (verticalWalls || []).map(w => w.id + ":" + (w.points || []).map(p => p.x + "," + p.y).join(";")).join("|") + "#" + (customChassisPoly ? customChassisPoly.length : 0) + "#" + (customPads ? JSON.stringify(customPads.map(c => c.poly)) : ""); }
function osnapCandidates() {
  const sig = osnapSig();
  if (osnapCache.ver === geomVersion && osnapCache.sig === sig) return osnapCache.list;
  const c = [], edges = [], add = (x, y, t) => { if (Number.isFinite(x) && Number.isFinite(y)) c.push({ x: +x, y: +y, t }); };
  add(0, 0, "origin");
  const addPoly = (P, closed, midMin) => P.forEach((q, i) => {
    add(q.x, q.y, "end");
    const n = P[(i + 1) % P.length]; if (!closed && i === P.length - 1) return;
    edges.push([q, n]); if (Math.hypot(q.x - n.x, q.y - n.y) > midMin) add((q.x + n.x) / 2, (q.y + n.y) / 2, "mid");
  });
  try { const ch = getChassisPolygon(false); if (ch && ch.length) addPoly(ch, true, 6); } catch (e) {}
  (verticalWalls || []).forEach(w => { if (w.visible !== false && (w.points || []).length >= 2) addPoly(w.points, false, 0.5); });
  try { if (state.motor && state.motor.onPad) getMezzPadsBase().forEach(pd => addPoly(pd.poly, true, 3)); } catch (e) {}
  try {
    (geom.motorBoxes || []).forEach(m => { add((m.xMin + m.xMax) / 2, (m.yMin + m.yMax) / 2, "cen"); [[m.xMin, m.yMin], [m.xMax, m.yMin], [m.xMax, m.yMax], [m.xMin, m.yMax]].forEach(q => add(q[0], q[1], "end")); });
    (geom.elecBoxes || []).forEach(m => { add(m.cx, m.cy, "cen"); [[m.xMin, m.yMin], [m.xMax, m.yMin], [m.xMax, m.yMax], [m.xMin, m.yMax]].forEach(q => add(q[0], q[1], "end")); });
    (geom.axlesY || []).forEach((ay, i) => { const wx = (geom.wheelCenterXByAxle && geom.wheelCenterXByAxle[i]) || geom.wheelCenterX; if (wx) { add(wx, ay, "cen"); add(-wx, ay, "cen"); } });
  } catch (e) {}
  if (edges.length < 400) for (let i = 0; i < edges.length; i++) for (let j = i + 1; j < edges.length; j++) {
    const [a, b] = edges[i], [p, q] = edges[j], d = (b.x - a.x) * (q.y - p.y) - (b.y - a.y) * (q.x - p.x); if (Math.abs(d) < 1e-9) continue;
    const t = ((p.x - a.x) * (q.y - p.y) - (p.y - a.y) * (q.x - p.x)) / d, u = ((p.x - a.x) * (b.y - a.y) - (p.y - a.y) * (b.x - a.x)) / d;
    if (t > 0.001 && t < 0.999 && u > 0.001 && u < 0.999) add(a.x + t * (b.x - a.x), a.y + t * (b.y - a.y), "int");
  }
  osnapCache = { ver: geomVersion, sig, list: c }; return c;
}
function osnap(pt, tolPx = 10) {
  if (!osnapOn || !pt) return null;
  const z = Math.max(0.2, view.zoom), tol = tolPx / z; let best = null, bs = 1e9;
  const list = osnapFrozen || osnapCandidates(), extra = [];
  (wallDraftPoints || []).forEach(q => extra.push({ x: q.x, y: q.y, t: "end" })); (cpDraft || []).forEach(q => extra.push({ x: q.x, y: q.y, t: "end" }));
  list.concat(extra).forEach(q => { const d = Math.hypot(q.x - pt.x, q.y - pt.y); if (d > tol) return; const sc = d * z + (OSNAP_W[q.t] || 0); if (sc < bs) { bs = sc; best = q; } });
  return best;
}
function cadModeActive() { return !!(wallDrawActive || chDrawActive || cpMode === "draw" || measureMode); }

/* ---- Redo ---- */
function redoAction() {
  if (!redoStack.length) return showToast("Tidak ada langkah untuk di-Redo.");
  try {
    undoStack.push(JSON.stringify(serializeDesign(currentProjectName))); if (undoStack.length > MAX_UNDO) undoStack.shift();
    loadDesignPayload(JSON.parse(redoStack.pop()), "↪️ Perubahan diulang (Redo)", false);
  } catch (e) {}
}

/* ---- Alat ukur ---- */
function measureStart() { measureMode = true; measurePts = []; if (wallDrawActive) cancelWallDraw(); if (cpMode === "draw") cpCancelDraw(); showToast("📏 Ukur: ketuk titik A lalu titik B. Snap objek aktif. Esc untuk keluar."); cadUxUpdate(); renderCAD(); }
function measureStop() { measureMode = false; measurePts = []; cadUxUpdate(); renderCAD(); }
function measureAddPoint(p) {
  if (measurePts.length >= 2) measurePts = [];
  measurePts.push({ x: +p.x.toFixed(2), y: +p.y.toFixed(2) });
  if (measurePts.length === 2) { const m = measureInfo(); showToast(`📏 ${m.d.toFixed(2)} mm  (ΔX ${m.dx.toFixed(2)}, ΔY ${m.dy.toFixed(2)}, ∠ ${m.a.toFixed(1)}°)`); }
  renderCAD();
}
function measureInfo() { const a = measurePts[0], b = measurePts[1]; if (!a || !b) return null; const dx = b.x - a.x, dy = b.y - a.y; return { dx, dy, d: Math.hypot(dx, dy), a: ((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 360 }; }

/* ---- Dock alat ---- */
function cadTool(t) {
  if (t !== "measure" && measureMode) measureStop();
  if (t === "select") { if (wallDrawActive) cancelWallDraw(); if (cpMode === "draw") cpCancelDraw(); measureStop(); showToast("↖ Mode pilih."); }
  else if (t === "chassis") { measureStop(); startChassisDraw(); }
  else if (t === "wall") { measureStop(); if (chDrawActive) cancelWallDraw(); if (!wallDrawActive) startWallDraw(); }
  else if (t === "pad") {
    if (!(state.motor && state.motor.onPad)) return showToast("Pad hanya untuk dinamo N20/GA12 yang dinaikkan (atur Ground Clearance).");
    if (!customPads) cpToCustom(); cpStartDraw();
  }
  else if (t === "measure") { if (measureMode) measureStop(); else measureStart(); }
  else if (t === "snap") { osnapOn = !osnapOn; showToast(osnapOn ? "🧲 Snap objek AKTIF (endpoint, midpoint, center, intersection)." : "🧲 Snap objek mati."); }
  else if (t === "objects") { const p = $("objPanel"); if (p) { p.classList.toggle("visible"); objPanelSig = ""; } }
  else if (t === "fit") fitView();
  else if (t === "help") { const h = $("cadHelp"); if (h) h.classList.toggle("visible"); }
  cadUxUpdate(); renderCAD();
}
let cadUxTimer = 0;
function cadUxSchedule() { if (cadUxTimer) return; cadUxTimer = requestAnimationFrame(() => { cadUxTimer = 0; cadUxUpdate(); }); }
function cadUxUpdate() {
  const on = (id, f) => { const b = $(id); if (b) b.classList.toggle("active", !!f); };
  on("dkCh", chDrawActive); on("dkWall", wallDrawActive && !chDrawActive); on("dkPad", cpMode === "draw"); on("dkMeas", measureMode); on("dkSnap", osnapOn);
  on("dkSel", !cadModeActive()); const op = $("objPanel"); on("dkObj", op && op.classList.contains("visible"));
  const bar = $("cadCmdBar"), tg = cadCmdTarget();
  if (bar) {
    bar.style.display = tg ? "flex" : "none";
    if (tg) {
      const cur = tg.kind === "wall" ? wallCursor : cadHoverWorld, last = tg.last; let txt = tg.kind === "measure" ? "Ukur" : (tg.kind === "pad" ? "Pad" : (chDrawActive ? "Sasis" : "Dinding"));
      if (last && cur) { const dx = cur.x - last.x, dy = cur.y - last.y; txt += `  Δ${Math.hypot(dx, dy).toFixed(1)} mm ∠${(((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 360).toFixed(1)}°`; }
      if ($("cadCmdHint")) $("cadCmdHint").textContent = txt;
    }
  }
  if (op && op.classList.contains("visible")) renderObjPanel();
}
function cadCmdTarget() {
  if (wallDrawActive) return { kind: "wall", last: wallDraftPoints[wallDraftPoints.length - 1] || null };
  if (cpMode === "draw") return { kind: "pad", last: cpDraft[cpDraft.length - 1] || null };
  if (measureMode) return { kind: "measure", last: measurePts.length === 1 ? measurePts[0] : null };
  return null;
}

/* ---- Input angka langsung: x,y | @dx,dy | panjang<sudut | panjang (arah kursor) ---- */
function cadParsePoint(txt, last, cur) {
  const t = String(txt).trim().replace(/\s+/g, " "), n = "(-?\\d*\\.?\\d+)";
  let m;
  if ((m = t.match(new RegExp("^@?\\s*" + n + "\\s*<\\s*" + n + "$")))) { const L = parseFloat(m[1]), A = parseFloat(m[2]) * Math.PI / 180, o = last || { x: 0, y: 0 }; return { x: o.x + L * Math.cos(A), y: o.y + L * Math.sin(A) }; }
  if ((m = t.match(new RegExp("^@\\s*" + n + "\\s*[, ]\\s*" + n + "$")))) { const o = last || { x: 0, y: 0 }; return { x: o.x + parseFloat(m[1]), y: o.y + parseFloat(m[2]) }; }
  if ((m = t.match(new RegExp("^" + n + "\\s*[, ]\\s*" + n + "$")))) return { x: parseFloat(m[1]), y: parseFloat(m[2]) };
  if ((m = t.match(new RegExp("^" + n + "$"))) && last && cur) { const L = parseFloat(m[1]), dx = cur.x - last.x, dy = cur.y - last.y, l = Math.hypot(dx, dy) || 1; return { x: last.x + dx / l * L, y: last.y + dy / l * L }; }
  return null;
}
function cadCmdSubmit() {
  const inp = $("cadCmdInput"), tg = cadCmdTarget(); if (!inp || !tg) return; const txt = inp.value.trim(); inp.value = "";
  if (!txt) { if (tg.kind === "wall") { if (chDrawActive) chFinishDraw(); else finishWallDraw(); } else if (tg.kind === "pad") cpFinishDraw(); return; }
  if (/^(u|undo)$/i.test(txt)) { if (tg.kind === "wall") { if (chDrawActive) chUndoPoint(); else undoWallPoint(); } else if (tg.kind === "pad") cpUndoPt(); return; }
  const cur = tg.kind === "wall" ? wallCursor : cadHoverWorld, p = cadParsePoint(txt, tg.last, cur);
  if (!p) return showToast("Format: x,y  •  @dx,dy  •  panjang<sudut  •  panjang (arah kursor)  •  Enter kosong = selesai  •  u = undo titik");
  if (tg.kind === "wall") { wallCursor = { x: +p.x.toFixed(2), y: +p.y.toFixed(2) }; confirmWallPoint(); }
  else if (tg.kind === "pad") { cpDraft.push({ x: +p.x.toFixed(2), y: +p.y.toFixed(2) }); cpRefresh(false); renderCAD(); }
  else measureAddPoint(p);
  cadUxUpdate();
}

/* ---- Overlay: marker snap, ukur, sorotan objek ---- */
function drawCadUxOverlay() {
  if (!ctx) return; const z = Math.max(0.2, view.zoom);
  ctx.save(); ctx.setLineDash([]);
  if (objFlash && Date.now() < objFlash.until) {
    ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3 / z; ctx.shadowColor = "#fbbf24"; ctx.shadowBlur = 8; ctx.fillStyle = "rgba(251,191,36,0.12)";
    ctx.beginPath(); objFlash.pts.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); if (objFlash.closed) { ctx.closePath(); ctx.fill(); } ctx.stroke(); ctx.shadowBlur = 0;
    setTimeout(renderCAD, Math.max(30, objFlash.until - Date.now() + 20));
  }
  if (measureMode || measurePts.length) {
    const a = measurePts[0], b = measurePts[1] || (measurePts.length === 1 && osnapHover ? osnapHover : (measurePts.length === 1 ? cadHoverWorld : null));
    ctx.strokeStyle = "#fbbf24"; ctx.fillStyle = "#fbbf24"; ctx.lineWidth = 1.6 / z;
    [a, measurePts[1]].forEach(q => { if (q) { ctx.beginPath(); ctx.arc(q.x, q.y, 3.5 / z, 0, Math.PI * 2); ctx.fill(); } });
    if (a && b) {
      ctx.setLineDash([5 / z, 3 / z]); ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); ctx.setLineDash([]);
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), ang = ((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 360;
      ctx.strokeStyle = "rgba(251,191,36,0.45)"; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      drawLabel(`${d.toFixed(2)} mm  ∠${ang.toFixed(1)}°`, (a.x + b.x) / 2, (a.y + b.y) / 2 + 4 / z, "#fde68a", Math.max(2.6, 11 / z));
      drawLabel(`ΔX ${dx.toFixed(2)}  ΔY ${dy.toFixed(2)}`, (a.x + b.x) / 2, (a.y + b.y) / 2 - 4 / z, "#fcd34d", Math.max(2.2, 9 / z));
    }
  }
  if (osnapHover && cadModeActive()) {
    const q = osnapHover, s = 6 / z; ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 1.8 / z;
    ctx.beginPath();
    if (q.t === "end") ctx.rect(q.x - s, q.y - s, 2 * s, 2 * s);
    else if (q.t === "mid") { ctx.moveTo(q.x - s, q.y - s); ctx.lineTo(q.x + s, q.y - s); ctx.lineTo(q.x, q.y + s); ctx.closePath(); }
    else if (q.t === "cen") { ctx.arc(q.x, q.y, s, 0, Math.PI * 2); ctx.moveTo(q.x - s, q.y); ctx.lineTo(q.x + s, q.y); ctx.moveTo(q.x, q.y - s); ctx.lineTo(q.x, q.y + s); }
    else if (q.t === "int") { ctx.moveTo(q.x - s, q.y - s); ctx.lineTo(q.x + s, q.y + s); ctx.moveTo(q.x - s, q.y + s); ctx.lineTo(q.x + s, q.y - s); }
    else { ctx.moveTo(q.x - s, q.y); ctx.lineTo(q.x + s, q.y); ctx.moveTo(q.x, q.y - s); ctx.lineTo(q.x, q.y + s); ctx.arc(q.x, q.y, s * 0.6, 0, Math.PI * 2); }
    ctx.stroke();
    drawLabel(OSNAP_LBL[q.t] || "", q.x + 8 / z, q.y + 8 / z, "#67e8f9", Math.max(2.2, 9 / z));
  }
  ctx.restore();
  cadUxSchedule();
}
function objFlashSet(pts, closed) { objFlash = { pts, closed: !!closed, until: Date.now() + 1600 }; renderCAD(); }

/* ---- Browser objek + properti kontekstual ---- */
function objToggleGroup(g) { objGroupsOpen[g] = !objGroupsOpen[g]; objPanelSig = ""; renderObjPanel(); }
function objSelect(type, id) {
  objSel = { type, id };
  try {
    if (type === "wall") { selectedWallId = id; const w = verticalWalls.find(x => x.id === id); if (w) objFlashSet(w.points.map(p => ({ x: p.x, y: p.y })), false); syncWallControlsFromSelected && syncWallControlsFromSelected(); }
    else if (type === "pad") { const pd = getMezzPads()[id]; if (pd) { if (customPads) { cpSel = id; cpPtSel = -1; cpSpSel = -1; cpRefresh(false); } objFlashSet(pd.poly, true); } }
    else if (type === "chassis") objFlashSet(getChassisPolygon(false), true);
    else if (type === "motor") { const m = geom.motorBoxes[id]; if (m) objFlashSet([{ x: m.xMin, y: m.yMin }, { x: m.xMax, y: m.yMin }, { x: m.xMax, y: m.yMax }, { x: m.xMin, y: m.yMax }], true); }
    else if (type === "comp") { const m = geom.elecBoxes.find(e => e.key === id); if (m) { objFlashSet([{ x: m.xMin, y: m.yMin }, { x: m.xMax, y: m.yMin }, { x: m.xMax, y: m.yMax }, { x: m.xMin, y: m.yMax }], true); } }
  } catch (e) {}
  objPanelSig = ""; renderObjPanel(); renderCAD();
}
function objGlow(el) { if (!el) return; try { el.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (e) {} el.classList.add("obj-glow"); setTimeout(() => el.classList.remove("obj-glow"), 1800); }
function objEdit(type, id) {
  if (type === "wall") return openWallEditPopup(id);
  if (type === "comp") { try { selectComp(id, true); } catch (e) {} return; }
  if (type === "motor") { switchMainTab("penggerak"); return objGlow($("motorPreset")); }
  if (type === "chassis") { switchMainTab("sasis"); return objGlow($("chassisShape")); }
  if (type === "pad") {
    switchMainTab("sasis"); const b = $("padFreeBox");
    if (!b || b.style.display === "none") return showToast("Panel pad tersedia untuk dinamo N20/GA12 yang dinaikkan.");
    if (customPads && id != null) { cpSel = id; cpRefresh(false); }
    objGlow(b);
  }
}
function objRename(type, id) {
  if (type === "wall") { const w = verticalWalls.find(x => x.id === id); if (!w) return; const n = window.prompt("Nama dinding:", w.name || ""); if (n && n.trim()) { pushUndoSnapshot(); w.name = n.trim().slice(0, 40); refreshWallSelect(); autoSaveLastState(); } }
  else if (type === "pad" && customPads && customPads[id]) { const n = window.prompt("Nama pad:", customPads[id].name || ""); if (n != null) { pushUndoSnapshot(); customPads[id].name = n.trim().slice(0, 30); autoSaveLastState(); } }
  objPanelSig = ""; renderObjPanel();
}
function objToggle(kind, type, id) {
  if (type === "wall") {
    const w = verticalWalls.find(x => x.id === id); if (!w) return; pushUndoSnapshot();
    if (kind === "vis") { w.visible = w.visible === false; computeGeometry(); } else w.locked = !w.locked;
    refreshWallSelect(); updateWallStatus(); autoSaveLastState();
  } else if (type === "pad" && customPads && customPads[id] && kind === "lock") { pushUndoSnapshot(); customPads[id].locked = !customPads[id].locked; autoSaveLastState(); }
  objPanelSig = ""; renderObjPanel(); renderCAD();
}
function objDelete(type, id) {
  if (type === "wall") { const w = verticalWalls.find(x => x.id === id); if (!w || w.locked) return showToast("🔒 Dinding terkunci."); selectedWallId = id; deleteSelectedWall(); }
  else if (type === "pad" && customPads && customPads[id]) { if (customPads[id].locked) return showToast("🔒 Pad terkunci."); cpSel = id; cpDelPad(); }
  objPanelSig = ""; renderObjPanel();
}
function renderObjPanel() {
  const box = $("objBody"); if (!box || !state || !geom) return;
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let pads = []; try { pads = (state.motor && state.motor.onPad) ? getMezzPads() : []; } catch (e) {}
  const sig = JSON.stringify([state.shape, state.W, state.L, (verticalWalls || []).map(w => [w.id, w.name, w.visible, w.locked, w.height, (w.points || []).length]), pads.map((p, i) => [p.label, p.motors && p.motors.length, customPads && customPads[i] ? [customPads[i].name, customPads[i].locked] : 0]), (geom.motorBoxes || []).length, (geom.elecBoxes || []).map(e => e.key), objSel, cpSel, selectedWallId, objGroupsOpen]);
  if (sig === objPanelSig) return; if (box.contains(document.activeElement) && document.activeElement.tagName === "INPUT") return; objPanelSig = sig;
  const grp = (g, title, n, inner) => { const o = objGroupsOpen[g] === true; return `<div class="ob-grp"><button type="button" class="ob-ghead" onclick="objToggleGroup('${g}')"><span class="ob-car ${o ? "open" : ""}">▸</span>${title}<em>${n}</em></button>${o ? `<div class="ob-list">${inner}</div>` : ""}</div>`; };
  const isSel = (t, i) => objSel && objSel.type === t && String(objSel.id) === String(i) ? " sel" : "";
  const act = (type, id, o) => `<span class="ob-acts">${o.vis ? `<button type="button" title="Tampil/sembunyi" onclick="event.stopPropagation();objToggle('vis','${type}','${id}')">${o.visible === false ? "🙈" : "👁"}</button>` : ""}${o.lock ? `<button type="button" title="Kunci" onclick="event.stopPropagation();objToggle('lock','${type}','${id}')">${o.locked ? "🔒" : "🔓"}</button>` : ""}${o.ren ? `<button type="button" title="Ganti nama" onclick="event.stopPropagation();objRename('${type}','${id}')">✎</button>` : ""}<button type="button" title="Edit" onclick="event.stopPropagation();objEdit('${type}','${id}')">⚙</button>${o.del ? `<button type="button" title="Hapus" onclick="event.stopPropagation();objDelete('${type}','${id}')">🗑</button>` : ""}</span>`;
  let html = "";
  const shapeLbl = $("chassisShape") ? ($("chassisShape").selectedOptions[0] || {}).textContent : state.shape;
  html += grp("chassis", "📐 Sasis", 1, `<div class="ob-row${isSel("chassis", 0)}" onclick="objSelect('chassis',0)"><span class="ob-name">${esc(shapeLbl || "Sasis")} ${state.W}×${state.L} mm</span>${act("chassis", 0, {})}</div>`);
  if (pads.length) html += grp("pad", "🟪 Pad Mezanine", pads.length, pads.map((p, i) => { const cp = customPads && customPads[i]; return `<div class="ob-row${isSel("pad", i)}" onclick="objSelect('pad',${i})"><span class="ob-name">${esc((cp && cp.name) || p.label)} <small>${p.motors ? p.motors.length : 0} dinamo${cp ? "" : " • otomatis"}</small></span>${act("pad", i, cp ? { lock: 1, ren: 1, del: 1, locked: cp.locked } : {})}</div>`; }).join(""));
  html += grp("wall", "🧱 Dinding Vertikal", (verticalWalls || []).length, (verticalWalls || []).length ? verticalWalls.map(w => `<div class="ob-row${isSel("wall", w.id)}${w.visible === false ? " dim" : ""}" onclick="objSelect('wall','${w.id}')"><span class="ob-name">${esc(w.name || w.id)} <small>${w.height} mm • ${(w.points || []).length} titik</small></span>${act("wall", w.id, { vis: 1, lock: 1, ren: 1, del: 1, visible: w.visible, locked: w.locked })}</div>`).join("") : '<div class="ob-empty">Belum ada dinding.</div>');
  html += grp("motor", "⚙️ Dinamo", (geom.motorBoxes || []).length, (geom.motorBoxes || []).map((m, i) => `<div class="ob-row${isSel("motor", i)}" onclick="objSelect('motor',${i})"><span class="ob-name">${esc(m.id || "M" + i)} <small>${m.side || ""} • Y ${Number(m.ay).toFixed(0)}</small></span>${act("motor", i, {})}</div>`).join(""));
  html += grp("comp", "🔋 Komponen", (geom.elecBoxes || []).length, (geom.elecBoxes || []).map(e => `<div class="ob-row${isSel("comp", e.key)}" onclick="objSelect('comp','${e.key}')"><span class="ob-name">${esc(e.label)} <small>${e.deckLevel === "upper" ? "Deck 2" : "Deck 1"}</small></span>${act("comp", e.key, {})}</div>`).join(""));
  // properti kontekstual
  let prop = '<div class="ob-empty">Pilih objek di daftar atau di kanvas untuk melihat propertinya.</div>';
  try {
    if (objSel) {
      if (objSel.type === "wall") { const w = verticalWalls.find(x => x.id === objSel.id); if (w) prop = `<b>${esc(w.name)}</b><br>Tinggi ${w.height} mm • tebal ${w.thickness || state.wallThickness} mm • ${(w.points || []).length} titik • sambungan ${w.jointType || "tslot"}${w.padSupport ? " • penyangga pad (tinggi otomatis)" : ""}${w.locked ? " • 🔒 terkunci" : ""}<br><button type="button" onclick="objEdit('wall','${w.id}')">Edit titik &amp; parameter</button>`; }
      else if (objSel.type === "pad") { const p = pads[objSel.id]; if (p) prop = `<b>${esc(p.label)}</b> ${customPads ? "(bebas)" : "(otomatis)"}<br>${p.motors ? p.motors.length : 0} dinamo • tebal ${p.thick} mm • ${p.spacers.length ? p.spacers.length + " spacer" : "ditopang dinding"} • tinggi penyangga ${p.spacerLen.toFixed(1)} mm<br><button type="button" onclick="objEdit('pad',${objSel.id})">Edit pad</button>`; }
      else if (objSel.type === "chassis") prop = `<b>Sasis</b> ${esc(shapeLbl || "")}<br>${state.W} × ${state.L} × ${state.thickness} mm • radius ${state.cornerRadius || 0}<br><button type="button" onclick="objEdit('chassis',0)">Edit bentuk &amp; ukuran</button>`;
      else if (objSel.type === "motor") { const m = geom.motorBoxes[objSel.id]; if (m) prop = `<b>${esc(m.id || "")}</b> ${esc(state.motor.short || state.motor.name || "")}<br>Sisi ${m.side} • as Y ${Number(m.ay).toFixed(1)} mm<br><button type="button" onclick="objEdit('motor',0)">Edit dinamo</button>`; }
      else if (objSel.type === "comp") { const e = geom.elecBoxes.find(x => x.key === objSel.id); if (e) prop = `<b>${esc(e.label)}</b><br>Posisi (${e.cx.toFixed(1)}, ${e.cy.toFixed(1)}) • ${e.w.toFixed(0)}×${e.l.toFixed(0)} mm • ${e.deckLevel === "upper" ? "Deck 2" : "Deck 1"}`; }
    }
  } catch (e) {}
  box.innerHTML = html + `<div class="ob-prop"><div class="ob-ptitle">Properti</div>${prop}</div>`;
}

/* ---- Keyboard + pointer hook ---- */
document.addEventListener("keydown", e => {
  const t = e.target, tag = t && t.tagName, typing = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || (t && t.isContentEditable);
  if (t && t.id === "cadCmdInput") { if (e.key === "Enter") { e.preventDefault(); cadCmdSubmit(); } else if (e.key === "Escape") { t.value = ""; t.blur(); cadTool("select"); } return; }
  const mod = e.ctrlKey || e.metaKey;
  if (mod && !typing && e.key.toLowerCase() === "z") { e.preventDefault(); if (e.shiftKey) redoAction(); else undoAction(); return; }
  if (mod && !typing && e.key.toLowerCase() === "y") { e.preventDefault(); redoAction(); return; }
  if (typing || mod || e.altKey) return;
  const k = e.key;
  if (cadCmdTarget() && /^[0-9@.\-<]$/.test(k)) { const i = $("cadCmdInput"); if (i) { i.focus(); return; } }
  if (k === "Escape") { if ($("cadHelp") && $("cadHelp").classList.contains("visible")) { $("cadHelp").classList.remove("visible"); return; } cadTool("select"); return; }
  if (k === "Enter") { if (chDrawActive) chFinishDraw(); else if (wallDrawActive) finishWallDraw(); else if (cpMode === "draw") cpFinishDraw(); return; }
  if (k === "Delete" || k === "Backspace") {
    e.preventDefault();
    if (chDrawActive) chUndoPoint(); else if (wallDrawActive) undoWallPoint(); else if (cpMode === "draw") cpUndoPt();
    else if (customPads && cpSel >= 0 && cpSpSel >= 0) cpDelSpacer(); else if (customPads && cpSel >= 0 && cpPtSel >= 0) cpDelVertex();
    else if (state.shape === "custom" && chSel.size) chDeleteSelected();
    return;
  }
  const lk = k.toLowerCase(), map = { v: "select", c: "chassis", w: "wall", p: "pad", m: "measure", s: "snap", o: "objects", f: "fit" };
  if (map[lk]) { e.preventDefault(); cadTool(map[lk]); return; }
  if (k === "?" || k === "/") { cadTool("help"); return; }
  if (lk === "g" && typeof chToggleGrid === "function") { chToggleGrid(); return; }
});
canvas.addEventListener("pointermove", e => {
  const r = canvas.getBoundingClientRect(), w = screenToWorld(e.clientX - r.left, e.clientY - r.top); cadHoverWorld = { x: w.x, y: w.y };
  if (!osnapOn || !cadModeActive()) { if (osnapHover) { osnapHover = null; renderCAD(); } return; }
  const h = osnap(w), ch = (h && h.x + "," + h.y + h.t) !== (osnapHover && osnapHover.x + "," + osnapHover.y + osnapHover.t);
  osnapHover = h; if (h && $("cursorBadge")) $("cursorBadge").innerHTML += ` • <b>${OSNAP_LBL[h.t]}</b>`;
  if (ch || measureMode) { if (!cadHoverRaf) cadHoverRaf = requestAnimationFrame(() => { cadHoverRaf = 0; renderCAD(); }); }
});
canvas.addEventListener("pointerdown", () => { if (view.mode === "drag_cp" || view.mode === "drag_chpt") osnapFrozen = osnapCandidates().slice(); });
canvas.addEventListener("pointerup", e => {
  osnapFrozen = null;
  if (measureMode && measureDown) {
    const r = canvas.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top;
    if (Math.hypot(sx - measureDown.x, sy - measureDown.y) < 6) { const w = screenToWorld(sx, sy), o = osnap(w); measureAddPoint(o ? { x: o.x, y: o.y } : { x: Math.round(w.x * 10) / 10, y: Math.round(w.y * 10) / 10 }); }
    measureDown = null;
  }
});

function getStackedUpperDeckData() {
  if (!state.stackedChassis) return null;
  const offsetX = state.W + 36;
  const basePoly = state.shape === "lf_tbone" ? getLfUpperDeckPolygon() : getChassisPolygon();   // LF: dek atas hanya body belakang
  const upperPoly = basePoly.map(p => ({ x: p.x + offsetX, y: p.y }));
  const upperHoles = getSpacerPoints().map(sp => ({ x: sp.x + offsetX, y: sp.y, d: state.spacerHoleDia, isSpacer: true, isUpper: true }));
  const us = getUpperDeckWallSlots(basePoly);
  return { upperOffsetX: offsetX, upperPoly, cutouts: us.polys.map(pl => pl.map(p => ({ x: p.x + offsetX, y: p.y }))), upperHoles, slotIssues: us.issues };
}

/* ============================================================================
   2D CANVAS RENDERING + TAMPAK DEPAN & TAMPAK SAMPING LENGKAP
   ============================================================================ */
function getViewportSize() {
  const c = $("canvasContainer");
  return { w: Math.max(240, c.clientWidth || 600), h: Math.max(180, c.clientHeight || 400) };
}

function resizeCanvas() {
  const { w, h } = getViewportSize();
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  renderCAD();
}

/* ===== SNAP KOMPONEN (tambahan): menempel ke komponen lain, kotak motor & garis sasis ===== */
let compSnapEnabled = true, compSnapGuides = [];
try { if (localStorage.getItem("robocad_comp_snap") === "0") compSnapEnabled = false; } catch (e) {}
const COMP_SNAP_PX = 7, COMP_SNAP_GAP = 1.5, COMP_SNAP_EDGE_INSET = 1.5;
function initCompSnapBtn() { const b = $("compSnapBtn"); if (b) { b.classList.toggle("active", compSnapEnabled); b.innerHTML = compSnapEnabled ? "🧲 Snap Komponen: ON" : "🧲 Snap Komponen: OFF"; } }
function toggleCompSnap() {
  compSnapEnabled = !compSnapEnabled;
  try { localStorage.setItem("robocad_comp_snap", compSnapEnabled ? "1" : "0"); } catch (e) {}
  compSnapGuides = [];
  const b = $("compSnapBtn");
  if (b) { b.classList.toggle("active", compSnapEnabled); b.innerHTML = compSnapEnabled ? "🧲 Snap Komponen: ON" : "🧲 Snap Komponen: OFF"; }
  showToast(compSnapEnabled ? "Snap komponen aktif (tahan Alt saat geser untuk menonaktifkan sementara)" : "Snap komponen nonaktif");
  renderCAD();
}
/* Hitung posisi snap untuk komponen `key` bila pusatnya di (cx, cy). Mengembalikan {cx, cy, guides}. */
function computeCompSnap(key, cx, cy) {
  if (!compSnapEnabled || !geom) return { cx, cy, guides: [] };
  const d = getCompDimensions(key), hw2 = d.w / 2, hl2 = d.l / 2;
  const deck = getEffectiveCompDeck(key), thr = COMP_SNAP_PX / Math.max(view.zoom, 0.01);
  const xT = [], yT = [];   // target: {v: posisi garis, kind: 'align'|'adj', a:, b: rentang tegak lurus}
  const add = (arr, v, k, lo, hi) => arr.push({ v, k, lo, hi });
  // garis tengah sasis & tepi dalam sasis
  const hwP = geom.hw, hlP = geom.hl, ins = COMP_SNAP_EDGE_INSET;
  add(xT, 0, "chassis", -hlP, hlP); add(yT, 0, "chassis", -hwP, hwP);
  // kontur plat sebenarnya (sisi lurus: tepi luar, tepi belakang/depan, sisi coakan ban, coakan gearbox) — hanya deck bawah / non-LF
  const poly = (deck !== "upper" || state.shape !== "lf_tbone") ? getChassisSnapPolygon() : null;
  if (poly && poly.length > 2) {
    let A2 = 0; poly.forEach((q, i) => { const r = poly[(i + 1) % poly.length]; A2 += q.x * r.y - r.x * q.y; });
    const ccw = A2 > 0;
    poly.forEach((a, i) => {
      const b = poly[(i + 1) % poly.length], ex = b.x - a.x, ey = b.y - a.y, len = Math.hypot(ex, ey);
      if (len < 2) return;
      const inx = ccw ? -ey / len : ey / len, iny = ccw ? ex / len : -ex / len;   // normal ke arah material plat
      if (Math.abs(ex) < 0.01) add(xT, inx > 0 ? a.x + ins : a.x - ins, inx > 0 ? "adjL" : "adjR", Math.min(a.y, b.y), Math.max(a.y, b.y));
      else if (Math.abs(ey) < 0.01) add(yT, iny > 0 ? a.y + ins : a.y - ins, iny > 0 ? "adjL" : "adjR", Math.min(a.x, b.x), Math.max(a.x, b.x));
    });
  }
  // dinding vertikal (sisi muka dinding lurus sumbu X/Y) — hanya deck bawah
  if (deck !== "upper") (verticalWalls || []).forEach(w => {
    if (w.visible === false || !Array.isArray(w.points)) return;
    const th = parseFloat(w.thickness) || state.wallThickness || 3, cl = parseFloat(w.clearance) || state.wallClearance || 0.2;
    for (let i = 0; i < w.points.length - 1; i++) {
      const inf = buildWallJointGeometry(w.points[i], w.points[i + 1], th, cl, state.thickness, parseFloat(w.height) || state.wallHeight || 25, w.jointType || state.wallJointType || "tslot", wallSegAlign(w, i));
      if (!inf) continue;
      const e0 = inf.c0, e1 = { x: inf.c0.x + inf.ux * inf.len, y: inf.c0.y + inf.uy * inf.len }, h2 = th / 2;
      if (Math.abs(inf.ux) < 0.0001) {          // dinding menyusur sumbu Y
        const lo = Math.min(e0.y, e1.y), hi = Math.max(e0.y, e1.y);
        add(xT, e0.x - h2 - COMP_SNAP_GAP, "adjR", lo, hi); add(xT, e0.x + h2 + COMP_SNAP_GAP, "adjL", lo, hi);
      } else if (Math.abs(inf.uy) < 0.0001) {   // dinding menyusur sumbu X
        const lo = Math.min(e0.x, e1.x), hi = Math.max(e0.x, e1.x);
        add(yT, e0.y - h2 - COMP_SNAP_GAP, "adjR", lo, hi); add(yT, e0.y + h2 + COMP_SNAP_GAP, "adjL", lo, hi);
      }
    }
  });
  // komponen lain di deck yang sama
  (geom.elecBoxes || []).forEach(o => {
    if (o.key === key || o.deckLevel !== deck) return;
    [o.xMin, o.cx, o.xMax].forEach(v => add(xT, v, "align", o.yMin, o.yMax));
    [o.yMin, o.cy, o.yMax].forEach(v => add(yT, v, "align", o.xMin, o.xMax));
    add(xT, o.xMax + COMP_SNAP_GAP, "adjL", o.yMin, o.yMax);   // tepi kiri kita menempel di kanan o
    add(xT, o.xMin - COMP_SNAP_GAP, "adjR", o.yMin, o.yMax);   // tepi kanan kita menempel di kiri o
    add(yT, o.yMax + COMP_SNAP_GAP, "adjL", o.xMin, o.xMax);
    add(yT, o.yMin - COMP_SNAP_GAP, "adjR", o.xMin, o.xMax);
  });
  // kotak motor (hanya deck bawah)
  if (deck !== "upper") (geom.motorBoxes || []).forEach(m => {
    [m.xMin, m.xMax].forEach(v => add(xT, v, "align", m.yMin, m.yMax));
    [m.yMin, m.yMax].forEach(v => add(yT, v, "align", m.xMin, m.xMax));
    add(xT, m.xMax + COMP_SNAP_GAP, "adjL", m.yMin, m.yMax);
    add(xT, m.xMin - COMP_SNAP_GAP, "adjR", m.yMin, m.yMax);
    add(yT, m.yMax + COMP_SNAP_GAP, "adjL", m.xMin, m.xMax);
    add(yT, m.yMin - COMP_SNAP_GAP, "adjR", m.xMin, m.xMax);
  });
  // cari offset terkecil per sumbu: fitur kita = [tepi min, pusat, tepi max]
  const best = (targets, c, half, perpLo, perpHi) => {
    let bd = thr + 1e-9, bo = null, bt = null;
    targets.forEach(t => {
      if (t.k !== "align" && t.k !== "chassis" && (perpHi < t.lo || perpLo > t.hi)) return;   // hanya snap bila tumpang tindih sepanjang tepi/dinding itu
      const feats = t.k === "adjL" ? [[c - half, -half]] : t.k === "adjR" ? [[c + half, half]] :
        t.k === "edge" ? [[c - half, -half], [c + half, half]] : [[c - half, -half], [c, 0], [c + half, half]];
      feats.forEach(([fv, off]) => {
        const dd = Math.abs(fv - t.v);
        if (dd < bd - 1e-9) { bd = dd; bo = t.v - off; bt = t; }
      });
    });
    return bo === null ? null : { c: bo, t: bt };
  };
  const sx = best(xT, cx, hw2, cy - hl2, cy + hl2), sy = best(yT, cy, hl2, cx - hw2, cx + hw2);
  const ncx = sx ? sx.c : cx, ncy = sy ? sy.c : cy, guides = [];
  if (sx) guides.push({ axis: "x", v: sx.t.v, lo: Math.min(sx.t.lo, ncy - hl2), hi: Math.max(sx.t.hi, ncy + hl2), k: sx.t.k });
  if (sy) guides.push({ axis: "y", v: sy.t.v, lo: Math.min(sy.t.lo, ncx - hw2), hi: Math.max(sy.t.hi, ncx + hw2), k: sy.t.k });
  return { cx: ncx, cy: ncy, guides };
}
function drawCompSnapGuides() {
  if (!compSnapGuides.length || view.mode !== "drag_comp") return;
  ctx.save();
  ctx.strokeStyle = "#34d399"; ctx.fillStyle = "#34d399";
  ctx.lineWidth = 1.2 / view.zoom; ctx.setLineDash([4 / view.zoom, 3 / view.zoom]);
  compSnapGuides.forEach(g => {
    ctx.beginPath();
    if (g.axis === "x") { ctx.moveTo(g.v, g.lo - 3); ctx.lineTo(g.v, g.hi + 3); }
    else { ctx.moveTo(g.lo - 3, g.v); ctx.lineTo(g.hi + 3, g.v); }
    ctx.stroke();
  });
  ctx.setLineDash([]); ctx.restore();
}

function screenToWorld(sx, sy) {
  const { w, h } = getViewportSize();
  return { x: (sx - w / 2 - view.panX) / view.zoom, y: -(sy - h / 2 - view.panY) / view.zoom };
}

function stepZoom(factor) {
  view.userAdjusted = true;
  view.zoom = Math.max(0.25, Math.min(18, view.zoom * factor));
  renderCAD();
}

function fitView(silent = false) {
  const { w, h } = getViewportSize();
  if (layers.ortho && geom && Array.isArray(geom.axlesY)) {
    const o = getOrthoLayout();
    const xMin = o.sideLeft - 14, xMax = (state.stackedChassis ? geom.hw + 36 + state.W : o.outerX) + 14;
    const yTop = geom.hl + 16, yBot = o.frontBaseY - 20;
    view.zoom = Math.max(0.35, Math.min(6, Math.min(w / (xMax - xMin + 30), h / (yTop - yBot + 24))));
    view.panX = -((xMin + xMax) / 2) * view.zoom;
    view.panY = ((yTop + yBot) / 2) * view.zoom;
    view.userAdjusted = !silent;
    renderCAD();
    return;
  }
  const spanW = (state.W || 165) * (state.stackedChassis ? 2.35 : 1.45) + 60;
  const spanH = (state.L || 175) * (layers.ortho ? 1.85 : 1.35) + 70;
  view.zoom = Math.max(0.25, Math.min(6, Math.min(w / spanW, h / spanH)));
  view.panX = state.stackedChassis ? -((state.W + 36) / 2) * view.zoom : 0;
  view.panY = layers.ortho ? -25 * view.zoom : 0;
  view.userAdjusted = !silent;
  renderCAD();
}

function toggleLayer(k) {
  layers[k] = !layers[k];
  const map = { dim: "pillDim", elec: "pillElec", cog: "pillCog", ortho: "pillOrtho", grid: "pillGrid" };
  if (map[k] && $(map[k])) $(map[k]).classList.toggle("active", layers[k]);
  renderCAD();
}

function toggleCleanBlueprint() {
  layers.cleanBlueprint = !layers.cleanBlueprint;
  $("pillBlueprint").classList.toggle("blueprint-on", layers.cleanBlueprint);
  renderCAD();
}

function renderCAD() {
  syncPadSupportWalls();
  if (!state || !state.L) return;
  if (!geom || !Array.isArray(geom.axlesY)) computeGeometry();
  if (!geom || !Array.isArray(geom.axlesY)) return;
  const { w, h } = getViewportSize();
  const dpr = window.devicePixelRatio || 1;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.scale(dpr, dpr);

  const isBp = layers.cleanBlueprint;
  ctx.fillStyle = isBp ? "#07192e" : "#0B0F19";
  ctx.fillRect(0, 0, w, h);

  if (layers.grid) drawGrid(w, h, isBp);

  ctx.save();
  ctx.translate(w / 2 + view.panX, h / 2 + view.panY);
  ctx.scale(view.zoom, -view.zoom);

  if (chBlank) { drawBlankAxes(isBp, w, h); drawCustomChassisOverlay(); drawCadUxOverlay(); ctx.restore(); return; }

  drawChassisPlate(isBp);
  drawVerticalWalls2D();
  if (!isBp) {
    drawWheels();
    drawMotors();
    if (layers.elec) drawElectronics();
    drawCompSnapGuides();
    if (layers.cog) drawCogMarkers();
    try { drawSumoFeatures(); } catch (e) {}
  }
  if (layers.dim) drawDimensions(isBp);
  if (layers.ortho) drawOrthographicViews(isBp);

  ctx.restore();
}

function drawBlankAxes(isBp, w, h) {
  const z = Math.max(0.2, view.zoom), ext = Math.max(w, h) / z + 400;
  ctx.save();
  ctx.lineWidth = 1.2 / z;
  ctx.setLineDash([6 / z, 4 / z]);
  ctx.strokeStyle = isBp ? "rgba(56,189,248,0.7)" : "rgba(52,211,153,0.65)";
  ctx.beginPath(); ctx.moveTo(-ext, 0); ctx.lineTo(ext, 0); ctx.stroke();
  ctx.strokeStyle = isBp ? "rgba(56,189,248,0.7)" : "rgba(251,191,36,0.65)";
  ctx.beginPath(); ctx.moveTo(0, -ext); ctx.lineTo(0, ext); ctx.stroke();
  ctx.setLineDash([]);
  const tick = z >= 2.2 ? 10 : 20, tl = 2 / z, lim = Math.min(ext, 300);
  ctx.strokeStyle = "rgba(148,163,184,0.7)"; ctx.beginPath();
  for (let v = -lim; v <= lim; v += tick) { if (!v) continue; ctx.moveTo(v, -tl); ctx.lineTo(v, tl); ctx.moveTo(-tl, v); ctx.lineTo(tl, v); }
  ctx.stroke();
  for (let v = -lim; v <= lim; v += tick * 2) { if (!v) continue; drawLabel(String(v), v, -14 / z, "#64748b", 10 / z); drawLabel(String(v), 8 / z, v - 3 / z, "#64748b", 10 / z, "left"); }
  drawLabel("X (kiri–kanan)", Math.min(lim, (w / 2 - 20) / z), 10 / z, "#34d399", 11 / z, "right");
  drawLabel("Y (depan ▲)", 10 / z, Math.min(lim, (h / 2 - 20) / z), "#fbbf24", 11 / z, "left");
  drawLabel("0,0 = pusat sasis", 8 / z, -16 / z, "#94a3b8", 10 / z, "left");
  ctx.restore();
  if (!chDrawActive) {
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
    const dpr = window.devicePixelRatio || 1; ctx.scale(dpr, dpr);
    ctx.fillStyle = "#94a3b8"; ctx.font = "13px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Kanvas kosong. Tekan ✏️ Gambar Sasis, atau pilih Preset / Bentuk Sasis.", w / 2, h - 28);
    ctx.restore();
  }
}

function drawGrid(w, h, isBp) {
  const step = 10 * view.zoom;
  if (step < 5) return;
  const ox = (w / 2 + view.panX) % step;
  const oy = (h / 2 + view.panY) % step;
  ctx.strokeStyle = isBp ? "rgba(56,189,248,0.12)" : "rgba(148,163,184,0.08)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = ox; x < w; x += step) { ctx.moveTo(x, 0); ctx.lineTo(x, h); }
  for (let y = oy; y < h; y += step) { ctx.moveTo(0, y); ctx.lineTo(w, y); }
  ctx.stroke();
}

function drawPolyPath(pts) {
  if (!pts || pts.length < 3) return;
  ctx.beginPath();
  pts.forEach((p, i) => i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y));
  ctx.closePath();
}

function drawLabel(text, x, y, color = "#94a3b8", size = 5.2, align = "center") {
  ctx.save();
  ctx.scale(1, -1);
  ctx.fillStyle = color;
  ctx.font = `bold ${size}px ${CANVAS_MONO}`;
  ctx.textAlign = align;
  ctx.fillText(text, x, -y);
  ctx.restore();
}

function drawChassisPlate(isBp) {
  const outer = getChassisPolygon(false);
  const inner = [...getWeightReductionPolygons(), ...getZipTiePolygons()];
  const holes = getAllDrillHoles();

  ctx.save();
  drawPolyPath(outer);
  ctx.fillStyle = isBp ? "rgba(14,165,233,0.12)" : "rgba(30,41,59,0.72)";
  ctx.fill();
  ctx.strokeStyle = isBp ? "#38bdf8" : "#ef4444";
  ctx.lineWidth = 1.6 / view.zoom;
  ctx.stroke();

  if (wallDrawActive && wallSnapChassis) {
    const snapPoly = getChassisSnapPolygon();
    drawPolyPath(snapPoly);
    ctx.strokeStyle = "rgba(52,211,153,0.42)";
    ctx.setLineDash([2, 2]);
    ctx.lineWidth = 1.1 / view.zoom;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  inner.forEach(poly => {
    drawPolyPath(poly);
    ctx.fillStyle = isBp ? "#07192e" : "#0B0F19";
    ctx.fill();
    ctx.strokeStyle = "#06b6d4";
    ctx.lineWidth = 1.1 / view.zoom;
    ctx.stroke();
  });

  holes.forEach(h => {
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.d / 2, 0, Math.PI * 2);
    ctx.fillStyle = isBp ? "#07192e" : "#0B0F19";
    ctx.fill();
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.1 / view.zoom;
    ctx.stroke();
  });

  if (state.engraveFrontMark) {
    const frontY = state.shape === "lf_tbone" ? getLfMetrics().headFrontY - 5 : geom.hl - 8;
    drawLabel("▲ FRONT", 0, frontY, "#e879f9", 5.5);
  }

  const upperData = getStackedUpperDeckData();
  if (upperData) {
    drawPolyPath(upperData.upperPoly);
    ctx.fillStyle = "rgba(56,189,248,0.1)";
    ctx.fill();
    ctx.strokeStyle = "#38bdf8";
    ctx.lineWidth = 1.4 / view.zoom;
    ctx.stroke();
    upperData.upperHoles.forEach(h => {
      ctx.beginPath();
      ctx.arc(h.x, h.y, h.d / 2, 0, Math.PI * 2);
      ctx.strokeStyle = "#facc15";
      ctx.stroke();
    });
    (upperData.cutouts || []).forEach(pl => { drawPolyPath(pl); ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 1.2 / view.zoom; ctx.stroke(); });
  }
  ctx.restore();
}

function drawVerticalWalls2D() {
  const wallH = state.wallHeight || state.spacerHeight || 25;
  const jType = state.wallJointType || "tslot";
  const cornerData = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
  ctx.save();

  verticalWalls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const isSel = w.id === selectedWallId;
    const thick = parseFloat(w.thickness) || state.wallThickness || 3;
    const clear = parseFloat(w.clearance) || state.wallClearance || 0.2;
    const wallH = parseFloat(w.height) || state.wallHeight || state.spacerHeight || 25;
    const jType = w.jointType || state.wallJointType || "tslot";
    const wallHex = w.color || state.wallColor || "#10b981";

    for (let i = 0; i < w.points.length - 1; i++) {
      const p0 = w.points[i], p1 = w.points[i + 1];
      const info = buildWallJointGeometry(p0, p1, thick, clear, state.thickness, wallH, jType, wallSegAlign(w, i));
      if (!info) continue;

      const sc = cornerData.endRoles.get(`${w.id}:${i}:start`);
      const ec = cornerData.endRoles.get(`${w.id}:${i}:end`);
      const xStart = sc ? sc.trimOffset : 0;
      const xEnd = Math.max(xStart + 2, info.len - (ec ? ec.trimOffset : 0));

      const hw = thick / 2;
      const base0 = { x: info.c0.x + info.ux * xStart, y: info.c0.y + info.uy * xStart };
      const base1 = { x: info.c0.x + info.ux * xEnd, y: info.c0.y + info.uy * xEnd };

      ctx.beginPath();
      ctx.moveTo(base0.x - info.nx * hw, base0.y - info.ny * hw);
      ctx.lineTo(base1.x - info.nx * hw, base1.y - info.ny * hw);
      ctx.lineTo(base1.x + info.nx * hw, base1.y + info.ny * hw);
      ctx.lineTo(base0.x + info.nx * hw, base0.y + info.ny * hw);
      ctx.closePath();
      ctx.fillStyle = hexToRgba(wallHex, isSel ? 0.42 : 0.28);
      ctx.fill();
      ctx.strokeStyle = wallHex;
      ctx.lineWidth = (isSel ? 2.1 : 1.3) / view.zoom;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y);
      ctx.lineTo(p1.x, p1.y);
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.setLineDash([1.5, 1.5]);
      ctx.lineWidth = 0.8 / view.zoom;
      ctx.stroke();
      ctx.setLineDash([]);

      info.tSlots.forEach(ts => {
        const tx = info.c0.x + info.ux * ts.mid;
        const ty = info.c0.y + info.uy * ts.mid;
        ctx.beginPath();
        ctx.arc(tx, ty, ts.nutW * 0.45, 0, Math.PI * 2);
        ctx.fillStyle = "#facc15";
        ctx.fill();
      });
    }

    if (isSel && $("wallEditPopup")?.classList.contains("visible")) {
      w.points.forEach((pt, pIdx) => {
        const isActivePt = pIdx === selectedWallPointIdx;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isActivePt ? 3.2 : 2.1, 0, Math.PI * 2);
        ctx.fillStyle = isActivePt ? "#facc15" : "#ffffff";
        ctx.fill();
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 0.9 / view.zoom;
        ctx.stroke();
      });
      if (wallEditSegIdx >= 0 && w.points[wallEditSegIdx + 1]) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(w.points[wallEditSegIdx].x, w.points[wallEditSegIdx].y);
        ctx.lineTo(w.points[wallEditSegIdx + 1].x, w.points[wallEditSegIdx + 1].y);
        ctx.setLineDash([3 / view.zoom, 2.5 / view.zoom]);
        ctx.strokeStyle = "#22d3ee";
        ctx.lineWidth = 1.6 / view.zoom;
        ctx.stroke();
        ctx.restore();
      }
    }
  });

  // Visual indikator sambungan vertikal T-Slot sudut 45°/90° tertutup rapat
  cornerData.cornerMarkers.forEach(cm => {
    ctx.save();
    ctx.strokeStyle = "#facc15";
    ctx.fillStyle = "rgba(250,204,21,0.35)";
    ctx.lineWidth = 1.2 / view.zoom;
    const tStem = Math.max(2.5, cm.thickB * 0.9);
    const tCross = Math.max(4.5, cm.thickA * 1.6);
    ctx.beginPath();
    ctx.moveTo(cm.x, cm.y);
    ctx.lineTo(cm.x + cm.uxA * tStem, cm.y + cm.uyA * tStem);
    ctx.moveTo(cm.x + cm.uxA * tStem - cm.uxB * (tCross / 2), cm.y + cm.uyA * tStem - cm.uyB * (tCross / 2));
    ctx.lineTo(cm.x + cm.uxA * tStem + cm.uxB * (tCross / 2), cm.y + cm.uyA * tStem + cm.uyB * (tCross / 2));
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cm.x, cm.y, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  drawCustomChassisOverlay();
  drawCustomPadOverlay();
  drawCadUxOverlay();

  if (wallDrawActive && !chDrawActive) {
    const wallHex = $("wallColor")?.value || "#10b981";
    const thick = parseFloat($("wallThickness")?.value) || 3;
    const clear = parseFloat($("wallClearance")?.value) || 0.2;
    const align = wallDrawAlign;
    const previewPts = [...wallDraftPoints, wallCursor];
    const previewAligns = Array.from({ length: Math.max(0, previewPts.length - 1) }, (_, k) => k < wallDraftAligns.length ? wallDraftAligns[k] : wallDrawAlign);

    if (wallSnappedActive && wallSnapSegment) {
      ctx.beginPath();
      ctx.moveTo(wallSnapSegment.a.x, wallSnapSegment.a.y);
      ctx.lineTo(wallSnapSegment.b.x, wallSnapSegment.b.y);
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2.6 / view.zoom;
      ctx.stroke();
    }

    if (previewPts.length >= 2) {
      const draftWalls = [{
        id: "__draft__",
        points: previewPts,
        thickness: thick,
        clearance: clear,
        height: wallH,
        align,
        segAlign: previewAligns,
        cornerJoint: state.wallCornerJoint || "tslot_corner",
        visible: true
      }];
      const draftCorners = computeWallCornerJoints(draftWalls, state.wallCornerJoint || "tslot_corner");
      for (let i = 0; i < previewPts.length - 1; i++) {
        const info = buildWallJointGeometry(previewPts[i], previewPts[i + 1], thick, clear, state.thickness, wallH, jType, previewAligns[i] || align);
        if (!info) continue;
        const sc = draftCorners.endRoles.get(`__draft__:${i}:start`);
        const ec = draftCorners.endRoles.get(`__draft__:${i}:end`);
        const xStart = sc ? sc.trimOffset : 0;
        const xEnd = Math.max(xStart + 2, info.len - (ec ? ec.trimOffset : 0));
        const hw = thick / 2;
        const b0 = { x: info.c0.x + info.ux * xStart, y: info.c0.y + info.uy * xStart };
        const b1 = { x: info.c0.x + info.ux * xEnd, y: info.c0.y + info.uy * xEnd };
        ctx.beginPath();
        ctx.moveTo(b0.x - info.nx * hw, b0.y - info.ny * hw);
        ctx.lineTo(b1.x - info.nx * hw, b1.y - info.ny * hw);
        ctx.lineTo(b1.x + info.nx * hw, b1.y + info.ny * hw);
        ctx.lineTo(b0.x + info.nx * hw, b0.y + info.ny * hw);
        ctx.closePath();
        ctx.fillStyle = hexToRgba(wallHex, 0.24);
        ctx.fill();
        ctx.strokeStyle = wallHex;
        ctx.setLineDash([2.5, 2]);
        ctx.lineWidth = 1.4 / view.zoom;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    wallDraftPoints.forEach(pt => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = wallHex;
      ctx.fill();
    });

    ctx.beginPath();
    ctx.arc(wallCursor.x, wallCursor.y, wallSnappedActive ? 3.5 : 2.8, 0, Math.PI * 2);
    ctx.fillStyle = wallSnappedActive ? "#34d399" : "#facc15";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 1.2 / view.zoom;
    ctx.stroke();
  }
  ctx.restore();
}

function drawWheels() {
  const { wheelDia, wheelWidth, tireType } = state;
  const col = TIRE_DB[tireType]?.color || "#10b981";
  ctx.save();
  geom.axlesY.forEach((ay, idx) => {
    const wx = geom.wheelCenterXByAxle[idx] ?? geom.wheelCenterX;
    [-1, 1].forEach(sign => {
      const cx = sign * wx;
      ctx.fillStyle = "rgba(15,23,42,0.78)";
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.5 / view.zoom;
      ctx.beginPath();
      ctx.roundRect(cx - wheelWidth / 2, ay - wheelDia / 2, wheelWidth, wheelDia, 2.2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 0.8 / view.zoom;
      ctx.beginPath();
      ctx.moveTo(cx - wheelWidth / 2, ay);
      ctx.lineTo(cx + wheelWidth / 2, ay);
      ctx.stroke();
    });
  });
  ctx.restore();
}

/* TT Siku tampak atas berbentuk L: rumah gearbox (13,8 mm, menempel di dinding) + dinamo menonjol ke dalam (lebar 17,4 mm) di ujung sisi tab. */
function getTtSikuLShape(mb) {
  const m = state.motor, HOUS = Math.min(13.8, m.l - 1), mw = 17.4, fd = mb.flipDir || 1, out = mb.side === "R";
  const xh = out ? mb.xMax - HOUS : mb.xMin + HOUS;                 // batas rumah | dinamo
  const yT = fd > 0 ? [mb.yMin, mb.yMin + mw] : [mb.yMax - mw, mb.yMax];   // rentang Y dinamo (sisi tab, jauh dari as)
  const xo = out ? mb.xMin : mb.xMax;                                // ujung dinamo (paling dalam)
  const xw = out ? mb.xMax : mb.xMin;                                // sisi dinding
  const pts = fd > 0
    ? [[xw, mb.yMax], [xw, mb.yMin], [xo, mb.yMin], [xo, yT[1]], [xh, yT[1]], [xh, mb.yMax]]
    : [[xw, mb.yMin], [xw, mb.yMax], [xo, mb.yMax], [xo, yT[0]], [xh, yT[0]], [xh, mb.yMin]];
  return { pts, housCx: (xw + xh) / 2, housCy: (mb.yMin + mb.yMax) / 2 };
}
function drawMotors() {
  drawMezzPads2D();
  ctx.save();
  geom.motorBoxes.forEach(mb => {
    if (state.motor.form === "tt_siku") {
      const L = getTtSikuLShape(mb);
      ctx.fillStyle = "rgba(250,204,21,0.14)"; ctx.strokeStyle = "#facc15"; ctx.lineWidth = 1.2 / view.zoom;
      ctx.beginPath(); L.pts.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.closePath(); ctx.fill(); ctx.stroke();
      drawLabel(state.motor.short, L.housCx, L.housCy - 1.5, "#fef08a", 3.4);
      return;
    }
    ctx.fillStyle = "rgba(250,204,21,0.14)";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.2 / view.zoom;
    ctx.fillRect(mb.xMin, mb.yMin, mb.xMax - mb.xMin, mb.yMax - mb.yMin);
    ctx.strokeRect(mb.xMin, mb.yMin, mb.xMax - mb.xMin, mb.yMax - mb.yMin);
    drawLabel(state.motor.short, (mb.xMin + mb.xMax) / 2, (mb.yMin + mb.yMax) / 2 - 1.5, "#fef08a", 4.2);
  });
  ctx.restore();
}

function drawElectronics() {
  ctx.save();
  geom.elecBoxes.forEach(eb => {
    const isSel = eb.key === selectedCompKey;
    ctx.fillStyle = hexToRgba(eb.color, isSel ? 0.34 : 0.2);
    ctx.strokeStyle = isSel ? "#ffffff" : eb.color;
    ctx.lineWidth = (isSel ? 1.8 : 1.2) / view.zoom;
    ctx.fillRect(eb.xMin, eb.yMin, eb.w, eb.l);
    ctx.strokeRect(eb.xMin, eb.yMin, eb.w, eb.l);
    drawLabel(eb.label, eb.cx, eb.cy - 1.5, "#f8fafc", 4.1);
  });
  ctx.restore();
}

function drawCogMarkers() {
  if (state.realCogMode === false) return;
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, geom.targetCogY, 4.2, 0, Math.PI * 2);
  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 1.3 / view.zoom;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(geom.cogX, geom.cogY, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = "#facc15";
  ctx.fill();
  ctx.restore();
}

function drawDimensions(isBp) {
  const { hw, hl } = geom;
  const col = isBp ? "#38bdf8" : "#94a3b8";
  ctx.save();
  ctx.strokeStyle = col;
  ctx.lineWidth = 0.9 / view.zoom;

  const yDim = -hl - 11;
  ctx.beginPath();
  ctx.moveTo(-hw, yDim); ctx.lineTo(hw, yDim);
  ctx.moveTo(-hw, yDim - 2.5); ctx.lineTo(-hw, yDim + 2.5);
  ctx.moveTo(hw, yDim - 2.5); ctx.lineTo(hw, yDim + 2.5);
  ctx.stroke();
  drawLabel(`${state.W} mm`, 0, yDim - 6, col, 4.8);

  const xDim = -hw - 11;
  ctx.beginPath();
  ctx.moveTo(xDim, -hl); ctx.lineTo(xDim, hl);
  ctx.moveTo(xDim - 2.5, -hl); ctx.lineTo(xDim + 2.5, -hl);
  ctx.moveTo(xDim - 2.5, hl); ctx.lineTo(xDim + 2.5, hl);
  ctx.stroke();
  drawLabel(`${state.L} mm`, xDim - 13, -1.5, col, 4.8);
  ctx.restore();
}

/* ============================================================================
   TAMPAK DEPAN & TAMPAK SAMPING LENGKAP (BAN, POROS AS, DINAMO, ELEKTRONIK, WALL)
   ============================================================================ */
/* Tata letak Tampak Depan & Samping: tinggi elevasi dihitung dari bagian tertinggi (ban, dinamo, dinding, dek atas) sehingga
   Tampak Depan tidak menabrak denah atas/label dimensi, dan Tampak Samping berada di sebelah KIRI di luar label dimensi & ban. */
function getOrthoLayout() {
  const { W, L, thickness, wheelDia, wheelWidth, motor, stackedChassis, spacerHeight } = state;
  const { hw, hl, axlesY, wheelCenterXByAxle, wheelCenterX } = geom;
  const tireElev = getTireElevationMetrics();
  const deckTopZ = tireElev.groundClearance + thickness;
  let wallTop = state.wallHeight || spacerHeight || 25;
  (verticalWalls || []).forEach(w => { if (w.visible !== false) wallTop = Math.max(wallTop, parseFloat(w.height) || 0); });
  const upperTop = stackedChassis ? deckTopZ + spacerHeight + thickness + 18.4 : 0;
  const elevTop = Math.max(wheelDia, deckTopZ + wallTop, deckTopZ + (motor.h || 0) + padLiftMax(), upperTop);
  const frontBaseY = -hl - elevTop - 48;                                   // ≥ 48 mm dari tepi sasis: bebas dari label dimensi & label GC
  const wxF = wheelCenterXByAxle[0] ?? wheelCenterX;
  const outerX = Math.max(hw, Math.abs(wxF || 0) + wheelWidth / 2);
  const lf = state.shape === "lf_tbone", lfm = lf ? getLfMetrics() : null;
  const maxBodyLen = lf ? lfm.totalLength : L, rearEdgeOffset = lf ? lfm.deckBottomY : -hl, wheelR = wheelDia / 2;
  const relLeft = Math.min(-10, Math.min(...axlesY) - rearEdgeOffset - wheelR);
  const relRight = Math.max(maxBodyLen + 10, Math.max(...axlesY) - rearEdgeOffset + wheelR);
  const sideRight = -Math.max(hw + 38, outerX + 12) - 16;                  // 16 mm di kiri label dimensi panjang / ban
  const sideBaseX = sideRight - relRight;
  return { elevTop, frontBaseY, sideBaseX, sideGroundY: -28, sideLeft: sideBaseX + relLeft, outerX, maxBodyLen, rearEdgeOffset };
}

function drawOrthographicViews(isBp) {
  if (!geom || !Array.isArray(geom.axlesY)) return;
  const { W, L, thickness, wheelDia, wheelWidth, tireType, motor, stackedChassis, spacerHeight } = state;
  const { hw, hl, axlesY, wheelCenterXByAxle, wheelCenterX, elecBoxes } = geom;
  const tireElev = getTireElevationMetrics();
  const wheelR = wheelDia / 2;
  const axleZ = tireElev.axleCenterZ;
  const deckBotZ = tireElev.groundClearance;
  const deckTopZ = deckBotZ + thickness;
  const wallH = state.wallHeight || spacerHeight || 25;
  const tireCol = TIRE_DB[tireType]?.color || "#10b981";

  ctx.save();

  // A. TAMPAK DEPAN (FRONT VIEW) — DI BAWAH SASIS
  const orthoLay = getOrthoLayout();
  const frontBaseY = orthoLay.frontBaseY;
  drawLabel("TAMPAK DEPAN (FRONT ELEVATION)", 0, frontBaseY - 8, "#38bdf8", 5.5);

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.1 / view.zoom;
  ctx.beginPath();
  ctx.moveTo(-hw - 26, frontBaseY);
  ctx.lineTo(hw + 26, frontBaseY);
  ctx.stroke();

  ctx.fillStyle = isBp ? "rgba(14,165,233,0.2)" : "#334155";
  ctx.strokeStyle = isBp ? "#38bdf8" : "#ef4444";
  ctx.lineWidth = 1.3 / view.zoom;
  ctx.fillRect(-hw, frontBaseY + deckBotZ, W, thickness);
  ctx.strokeRect(-hw, frontBaseY + deckBotZ, W, thickness);

  if (stackedChassis) {
    const upperBotZ = deckTopZ + spacerHeight;
    ctx.fillStyle = "rgba(56,189,248,0.22)";
    ctx.strokeStyle = "#38bdf8";
    ctx.fillRect(-hw, frontBaseY + upperBotZ, W, thickness);
    ctx.strokeRect(-hw, frontBaseY + upperBotZ, W, thickness);

    getSpacerPoints().forEach(sp => {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(sp.x - 2.4, frontBaseY + deckTopZ, 4.8, spacerHeight);
    });
  }

  elecBoxes.forEach(eb => {
    const isBat = eb.key === "battery";
    const hMod = isBat ? 18.4 : 7.5;
    const baseZ = (stackedChassis && eb.deckLevel === "upper") ? (deckTopZ + spacerHeight + thickness) : deckTopZ;
    ctx.fillStyle = isBat ? "rgba(168,85,247,0.38)" : "rgba(56,189,248,0.35)";
    ctx.strokeStyle = eb.color;
    ctx.lineWidth = 1.1 / view.zoom;
    ctx.fillRect(eb.xMin, frontBaseY + baseZ, eb.w, hMod);
    ctx.strokeRect(eb.xMin, frontBaseY + baseZ, eb.w, hMod);
  });

  verticalWalls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || 3;
    const wH = parseFloat(w.height) || wallH;
    const col = w.color || "#10b981";
    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], thick, 0.2, thickness, wH, w.jointType || "tslot", wallSegAlign(w, i));
      if (!info) continue;
      const b0 = info.c0, b1 = { x: b0.x + info.ux * info.len, y: b0.y + info.uy * info.len };
      const xMin = Math.min(b0.x, b1.x) - thick / 2;
      const xMax = Math.max(b0.x, b1.x) + thick / 2;
      ctx.fillStyle = hexToRgba(col, 0.32);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.1 / view.zoom;
      ctx.fillRect(xMin, frontBaseY + deckTopZ, Math.max(thick, xMax - xMin), wH);
      ctx.strokeRect(xMin, frontBaseY + deckTopZ, Math.max(thick, xMax - xMin), wH);
    }
  });

  const wxFront = wheelCenterXByAxle[0] ?? wheelCenterX;
  const mountEdgeX = hw - (geom.inboard ? geom.wellWidth : 0);
  const frontShift = { "-1": 0, "1": 0 };
  (geom.motorBoxes || []).forEach(mb => { if (mb.id === "M_L_0") frontShift["-1"] = mb.wallShift || 0; if (mb.id === "M_R_0") frontShift["1"] = mb.wallShift || 0; });
  drawMezzPadsElev("front", frontBaseY, deckTopZ, null);
  [-1, 1].forEach(sign => {
    const shW = frontShift[String(sign)] || 0;
    const lift = padLiftForBox((geom.motorBoxes || []).findIndex(m => m.id === (sign < 0 ? "M_L_0" : "M_R_0")));
    const mX0 = sign < 0 ? -mountEdgeX + shW : (mountEdgeX - shW - motor.l);
    ctx.fillStyle = "rgba(250,204,21,0.35)";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.1 / view.zoom;
    if (motor.form === "tt_siku") {
      // TT siku: rumah gearbox (tebal 13,8 mm) menempel di dinding, dinamo (tinggi ±15 mm, sejajar as) menonjol ke dalam sasis
      const HOUS = Math.min(13.8, motor.l - 1), MOTL = motor.l - HOUS, mh = Math.min(15, motor.h), mzB = frontBaseY + deckTopZ + (axleZ - deckTopZ) - mh / 2;
      const xHous = sign < 0 ? mX0 : mX0 + MOTL, xMot = sign < 0 ? mX0 + HOUS : mX0;
      ctx.fillRect(xHous, frontBaseY + deckTopZ, HOUS, motor.h); ctx.strokeRect(xHous, frontBaseY + deckTopZ, HOUS, motor.h);
      ctx.fillRect(xMot, mzB, MOTL, mh); ctx.strokeRect(xMot, mzB, MOTL, mh);
    } else {
    ctx.fillRect(mX0, frontBaseY + deckTopZ + lift, motor.l, motor.h);
    ctx.strokeRect(mX0, frontBaseY + deckTopZ + lift, motor.l, motor.h);
    }

    const mFaceX = mountEdgeX - shW;
    const s0 = Math.min(sign * mFaceX, sign * wxFront);
    const sLen = Math.abs(sign * wxFront - sign * mFaceX) + wheelWidth / 2 + 1.5;
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(sign < 0 ? (sign * wxFront - wheelWidth / 2 - 1.5) : s0, frontBaseY + axleZ - motor.shaftD / 2, sLen, motor.shaftD);

    const wLeft = sign * wxFront - wheelWidth / 2;
    ctx.fillStyle = "rgba(15,23,42,0.88)";
    ctx.strokeStyle = tireCol;
    ctx.lineWidth = 1.5 / view.zoom;
    ctx.beginPath();
    ctx.roundRect(wLeft, frontBaseY, wheelWidth, wheelDia, 2.5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(sign * wxFront, frontBaseY + axleZ, motor.shaftD / 2 + 0.8, 0, Math.PI * 2);
    ctx.fill();
  });

  getCasterBalls().forEach(cb => {
    const r = cb.ballDia / 2, hh = Math.max(0, deckBotZ - r), hd = Math.min(cb.housingDia, W - 2);
    ctx.save();
    ctx.setLineDash([]);
    if (hh > 0.05) { ctx.fillStyle = "rgba(148,163,184,0.28)"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1 / view.zoom; ctx.fillRect(-hd / 2, frontBaseY + r, hd, hh); ctx.strokeRect(-hd / 2, frontBaseY + r, hd, hh); }
    ctx.beginPath(); ctx.arc(0, frontBaseY + r, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(226,232,240,0.78)"; ctx.fill();
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.3 / view.zoom; ctx.stroke();
    ctx.restore();
  });
  drawLabel(`GC: ${deckBotZ.toFixed(1)}mm | As Roda: ${axleZ.toFixed(1)}mm`, 0, frontBaseY + orthoLay.elevTop + 6, "#cbd5e1", 4.6);

  // B. TAMPAK SAMPING (SIDE VIEW) — DI SEBELAH KIRI SASIS (di luar label dimensi & ban)
  const sideBaseX = orthoLay.sideBaseX;
  const sideGroundY = orthoLay.sideGroundY;
  const maxBodyLen = state.shape === "lf_tbone" ? getLfMetrics().totalLength : L;
  const rearEdgeOffset = state.shape === "lf_tbone" ? getLfMetrics().deckBottomY : -hl;

  drawLabel("TAMPAK SAMPING (SIDE ELEVATION)", sideBaseX + maxBodyLen / 2, sideGroundY - 8, "#38bdf8", 5.5);

  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 1.1 / view.zoom;
  ctx.beginPath();
  ctx.moveTo(sideBaseX - 10, sideGroundY);
  ctx.lineTo(sideBaseX + maxBodyLen + 10, sideGroundY);
  ctx.stroke();

  const mapYToSideX = yVal => sideBaseX + (yVal - rearEdgeOffset);
  ctx.fillStyle = isBp ? "rgba(14,165,233,0.2)" : "#334155";
  ctx.strokeStyle = isBp ? "#38bdf8" : "#ef4444";
  ctx.lineWidth = 1.3 / view.zoom;
  ctx.fillRect(mapYToSideX(-hl), sideGroundY + deckBotZ, maxBodyLen, thickness);
  ctx.strokeRect(mapYToSideX(-hl), sideGroundY + deckBotZ, maxBodyLen, thickness);

  if (stackedChassis) {
    const upperBotZ = deckTopZ + spacerHeight;
    const deckLenSide = state.shape === "lf_tbone" ? getLfMetrics().deckLength : L;
    ctx.fillStyle = "rgba(56,189,248,0.22)";
    ctx.strokeStyle = "#38bdf8";
    ctx.fillRect(mapYToSideX(-hl), sideGroundY + upperBotZ, deckLenSide, thickness);
    ctx.strokeRect(mapYToSideX(-hl), sideGroundY + upperBotZ, deckLenSide, thickness);

    getSpacerPoints().forEach(sp => {
      ctx.fillStyle = "#94a3b8";
      ctx.fillRect(mapYToSideX(sp.y) - 2.4, sideGroundY + deckTopZ, 4.8, spacerHeight);
    });
  }

  elecBoxes.forEach(eb => {
    const isBat = eb.key === "battery";
    const hMod = isBat ? 18.4 : 7.5;
    const baseZ = (stackedChassis && eb.deckLevel === "upper") ? (deckTopZ + spacerHeight + thickness) : deckTopZ;
    ctx.fillStyle = isBat ? "rgba(168,85,247,0.38)" : "rgba(56,189,248,0.35)";
    ctx.strokeStyle = eb.color;
    ctx.lineWidth = 1.1 / view.zoom;
    ctx.fillRect(mapYToSideX(eb.yMin), sideGroundY + baseZ, eb.l, hMod);
    ctx.strokeRect(mapYToSideX(eb.yMin), sideGroundY + baseZ, eb.l, hMod);
  });

  verticalWalls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || 3;
    const wH = parseFloat(w.height) || wallH;
    const col = w.color || "#10b981";
    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], thick, 0.2, thickness, wH, w.jointType || "tslot", wallSegAlign(w, i));
      if (!info) continue;
      const b0 = info.c0, b1 = { x: b0.x + info.ux * info.len, y: b0.y + info.uy * info.len };
      const yMin = Math.min(b0.y, b1.y) - thick / 2;
      const yMax = Math.max(b0.y, b1.y) + thick / 2;
      ctx.fillStyle = hexToRgba(col, 0.32);
      ctx.strokeStyle = col;
      ctx.lineWidth = 1.1 / view.zoom;
      ctx.fillRect(mapYToSideX(yMin), sideGroundY + deckTopZ, Math.max(thick, yMax - yMin), wH);
      ctx.strokeRect(mapYToSideX(yMin), sideGroundY + deckTopZ, Math.max(thick, yMax - yMin), wH);
    }
  });

  drawMezzPadsElev("side", sideGroundY, deckTopZ, mapYToSideX);
  axlesY.forEach(ay => {
    const cx = mapYToSideX(ay);
    const sLift = Math.max(0, ...(geom.motorBoxes || []).map((m, i) => m.ay === ay ? padLiftForBox(i) : 0));
    ctx.fillStyle = "rgba(250,204,21,0.32)";
    ctx.strokeStyle = "#facc15";
    ctx.lineWidth = 1.1 / view.zoom;
    const mbS = (motor.form === "tt_siku" || motor.form === "tt_lurus") ? (geom.motorBoxes || []).find(m => m.ay === ay) : null;
    if (mbS) {
      // posisi rumah gearbox sebenarnya (as roda 11,15 / 11,5 mm dari ujung gearbox), bukan terpusat di as
      const xa = mapYToSideX(mbS.yMin), xb = mapYToSideX(mbS.yMax), x0 = Math.min(xa, xb), wS = Math.abs(xb - xa), baseZ = sideGroundY + deckTopZ;
      ctx.fillRect(x0, baseZ, wS, motor.h); ctx.strokeRect(x0, baseZ, wS, motor.h);
      if (motor.form === "tt_siku") {
        const fdS = mbS.flipDir || 1, yTab = fdS > 0 ? mbS.yMin : mbS.yMax, xTab = mapYToSideX(yTab), dirOut = xTab <= x0 + wS / 2 ? -1 : 1;
        const earW = 5.45, earH = 5.5, zc = baseZ + (axleZ - deckTopZ);
        ctx.strokeRect(dirOut < 0 ? xTab - earW : xTab, zc - earH / 2, earW, earH);   // telinga/tab berlubang Ø1.8
        ctx.beginPath(); ctx.arc(xTab + dirOut * earW / 2, zc, 0.9, 0, Math.PI * 2); ctx.stroke();
        [2.5, 2.5 + 17.8].forEach(zz => { ctx.beginPath(); ctx.arc(mapYToSideX(ay + fdS * 8.65), baseZ + zz, 1.6, 0, Math.PI * 2); ctx.stroke(); });   // 2 lubang baut Ø3.2
        ctx.beginPath(); ctx.arc(cx, zc, (motor.shaftD || 5.5) / 2 + 0.8, 0, Math.PI * 2); ctx.stroke();   // boss as
      }
    } else {
    ctx.fillRect(cx - motor.w / 2, sideGroundY + deckTopZ + sLift, motor.w, motor.h);
    ctx.strokeRect(cx - motor.w / 2, sideGroundY + deckTopZ + sLift, motor.w, motor.h);
    }

    ctx.beginPath();
    ctx.arc(cx, sideGroundY + axleZ, wheelR, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(15,23,42,0.62)";
    ctx.fill();
    ctx.strokeStyle = tireCol;
    ctx.lineWidth = 1.6 / view.zoom;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, sideGroundY + axleZ, wheelR * 0.58, 0, Math.PI * 2);
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 1 / view.zoom;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, sideGroundY + axleZ, motor.shaftD / 2 + 0.6, 0, Math.PI * 2);
    ctx.fillStyle = "#facc15";
    ctx.fill();
  });

  getCasterBalls().forEach(cb => {
    const r = cb.ballDia / 2, hh = Math.max(0, deckBotZ - r), cxS = mapYToSideX(cb.y), hd = cb.housingDia;
    ctx.save();
    ctx.setLineDash([]);
    if (hh > 0.05) { ctx.fillStyle = "rgba(148,163,184,0.28)"; ctx.strokeStyle = "#94a3b8"; ctx.lineWidth = 1 / view.zoom; ctx.fillRect(cxS - hd / 2, sideGroundY + r, hd, hh); ctx.strokeRect(cxS - hd / 2, sideGroundY + r, hd, hh); }
    ctx.beginPath(); ctx.arc(cxS, sideGroundY + r, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(226,232,240,0.78)"; ctx.fill();
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.3 / view.zoom; ctx.stroke();
    ctx.restore();
  });
  drawLabel(`BLKG ◄─── Panjang ${maxBodyLen}mm ───► DPN`, sideBaseX + maxBodyLen / 2, sideGroundY + orthoLay.elevTop + 6, "#cbd5e1", 4.6);

  ctx.restore();
}

/* ============================================================================
   VERTICAL WALL JOYSTICK, ALIGNMENT, EDIT POP-UP & SHARP EDGE SNAPPING
   ============================================================================ */
function paintWallAlignButtons(mode) {
  ["left", "center", "right"].forEach(k => {
    const on = k === mode;
    ["btnWallAlign_", "joyAlign_", "editAlign_"].forEach(pref => { const btn = $(pref + k); if (btn) btn.classList.toggle("active", on); });
  });
}
function isWallEditPopupOpen() { return !!$("wallEditPopup")?.classList.contains("visible"); }
/* Mode posisi yang berlaku untuk dinding w pada segmen segIdx (-1 = semua). null bila segmen bercampur. */
function effectiveWallAlign(w, segIdx) {
  if (!w) return null;
  const n = Math.max(0, (w.points || []).length - 1);
  if (segIdx >= 0 && segIdx < n) return wallSegAlign(w, segIdx);
  const set = new Set(); for (let i = 0; i < n; i++) set.add(wallSegAlign(w, i));
  return set.size === 1 ? [...set][0] : (set.size === 0 ? (w.align || "center") : null);
}
function applyWallAlign(w, segIdx, mode) {
  const n = Math.max(0, w.points.length - 1);
  if (segIdx < 0 || segIdx >= n) { w.align = mode; delete w.segAlign; return; }
  const arr = []; for (let k = 0; k < n; k++) arr.push(wallSegAlign(w, k));
  arr[segIdx] = mode; w.segAlign = arr;
  normalizeWallAlign(w);
}
function setWallAlignment(alignMode, recordUndo = true) {
  const mode = ["left", "center", "right"].includes(alignMode) ? alignMode : "center";
  // 1) Mode gambar: hanya mengatur posisi segmen yang sedang digambar — TIDAK menyentuh dinding lain yang terpilih.
  if (wallDrawActive) {
    wallDrawAlign = mode;
    if ($("wallAlign")) $("wallAlign").value = mode;
    if (state) state.wallAlign = mode;
    paintWallAlignButtons(mode);
    renderCAD(); autoSaveLastState();
    return;
  }
  const selWall = verticalWalls.find(item => item.id === selectedWallId);
  // 2) Tidak ada dinding terpilih: hanya default untuk dinding berikutnya.
  if (!selWall) {
    if ($("wallAlign")) $("wallAlign").value = mode;
    if (state) state.wallAlign = mode;
    paintWallAlignButtons(mode);
    return;
  }
  // 3) Edit dinding terpilih: per segmen (pop-up edit, segmen dipilih) atau seluruh dinding (panel samping).
  const segIdx = isWallEditPopupOpen() ? wallEditSegIdx : -1;
  if (effectiveWallAlign(selWall, segIdx) !== mode) {
    if (recordUndo) pushUndoSnapshot();
    applyWallAlign(selWall, segIdx, mode);
  }
  paintWallAlignButtons(effectiveWallAlign(selWall, segIdx));
  refreshWallSelect();
  if (isWallEditPopupOpen()) syncWallEditPopupUI();
  computeGeometry();
  renderCAD();
  autoSaveLastState();
}

function openWallEditPopup(wallId) {
  const w = verticalWalls.find(item => item.id === wallId);
  if (!w || wallDrawActive) return;
  if (w.locked) { showToast("🔒 Dinding terkunci. Buka kunci di panel Objek."); return; }
  selectedWallId = w.id;
  selectedWallPointIdx = Math.min(selectedWallPointIdx, Math.max(0, w.points.length - 1));
  // segmen yang diklik (titik terdekat) dipilih otomatis agar Kiri/Tengah/Kanan hanya berlaku di segmen itu
  wallEditSegIdx = w.points.length > 2 ? Math.max(0, Math.min(w.points.length - 2, selectedWallPointIdx >= w.points.length - 1 ? w.points.length - 2 : selectedWallPointIdx)) : 0;
  refreshWallSelect();
  syncWallControlsFromSelected();
  syncWallEditPopupUI();
  hideCtxBar();
  $("wallEditPopup").classList.add("visible");
  renderCAD();
}

function closeWallEditPopup() {
  const pop = $("wallEditPopup");
  if (pop) pop.classList.remove("visible");
  renderCAD();
}

function syncWallEditPopupUI() {
  const w = verticalWalls.find(item => item.id === selectedWallId);
  if (!w) return closeWallEditPopup();
  selectedWallPointIdx = Math.max(0, Math.min(w.points.length - 1, selectedWallPointIdx));
  const pt = w.points[selectedWallPointIdx];
  $("wallEditTitle").textContent = `🧱 ${w.name}`;
  $("wallEditPtCoord").textContent = `X:${pt.x.toFixed(1)} Y:${pt.y.toFixed(1)}`;
  syncWallEditExtras(w, pt);
  const ptSel = $("wallEditPtSelect");
  if (ptSel) {
    ptSel.innerHTML = w.points.map((p, idx) => `<option value="${idx}" ${idx === selectedWallPointIdx ? "selected" : ""}>Titik #${idx + 1} (${p.x.toFixed(0)},${p.y.toFixed(0)})</option>`).join("");
  }
}

function selectWallEditPoint(idxVal) {
  selectedWallPointIdx = parseInt(idxVal) || 0;
  syncWallEditPopupUI();
  renderCAD();
}

function nudgeEditedWallPoint(dx, dy) {
  const w = verticalWalls.find(item => item.id === selectedWallId);
  if (!w || !w.points[selectedWallPointIdx]) return;
  pushUndoSnapshot();
  const pt = w.points[selectedWallPointIdx];
  let nx = +(pt.x + dx * wallGridStep).toFixed(2);
  let ny = +(pt.y + dy * wallGridStep).toFixed(2);
  if (wallSnapChassis) {
    const hit = findNearestChassisSnap({ x: nx, y: ny }, Math.max(3.5, wallGridStep * 0.9));
    if (hit) { nx = hit.point.x; ny = hit.point.y; }
  }
  pt.x = nx; pt.y = ny;
  syncWallEditPopupUI(); refreshWallSelect(); computeGeometry(); renderCAD(); autoSaveLastState();
}

function snapEditedWallPointToChassis() {
  const w = verticalWalls.find(item => item.id === selectedWallId);
  if (!w || !w.points[selectedWallPointIdx]) return;
  const pt = w.points[selectedWallPointIdx];
  const hit = findNearestChassisSnap(pt, 9999);
  if (!hit) return;
  pushUndoSnapshot();
  pt.x = hit.point.x; pt.y = hit.point.y;
  syncWallEditPopupUI(); refreshWallSelect(); computeGeometry(); renderCAD(); autoSaveLastState();
  showToast(`🧲 Titik #${selectedWallPointIdx + 1} menempel ke garis sasis (${pt.x}, ${pt.y})`);
}

function addPointToEditedWall() {
  const w = verticalWalls.find(item => item.id === selectedWallId);
  if (!w || w.points.length < 2) return;
  pushUndoSnapshot();
  const last = w.points[w.points.length - 1];
  const prev = w.points[w.points.length - 2];
  const dx = last.x - prev.x, dy = last.y - prev.y, len = Math.hypot(dx, dy) || 1;
  const lastSegAlign = wallSegAlign(w, w.points.length - 2);
  if (Array.isArray(w.segAlign)) w.segAlign.push(lastSegAlign);
  w.points.push({ x: +(last.x + (dx / len) * 15).toFixed(1), y: +(last.y + (dy / len) * 15).toFixed(1) });
  selectedWallPointIdx = w.points.length - 1;
  syncWallEditPopupUI(); refreshWallSelect(); computeGeometry(); renderCAD(); autoSaveLastState();
  showToast(`＋ Titik #${w.points.length} ditambahkan ke ${w.name}`);
}

function findClickedWall(wPos, hitRadius = 5.5) {
  for (let i = verticalWalls.length - 1; i >= 0; i--) {
    const w = verticalWalls[i];
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) continue;
    const thick = parseFloat(w.thickness) || 3;
    const wallH = parseFloat(w.height) || 25;
    const tol = Math.max(hitRadius, thick / 2 + 3.5);
    for (let s = 0; s < w.points.length - 1; s++) {
      const info = buildWallJointGeometry(w.points[s], w.points[s + 1], thick, 0.2, state.thickness, wallH, w.jointType || "tslot", wallSegAlign(w, s));
      if (!info) continue;
      const a = info.c0;
      const b = { x: a.x + info.ux * info.len, y: a.y + info.uy * info.len };
      const abx = b.x - a.x, aby = b.y - a.y, lenSq = abx * abx + aby * aby;
      if (lenSq < 1e-6) continue;
      const t = Math.max(0, Math.min(1, ((wPos.x - a.x) * abx + (wPos.y - a.y) * aby) / lenSq));
      const dist = Math.hypot(wPos.x - (a.x + t * abx), wPos.y - (a.y + t * aby));
      if (dist <= tol) {
        const d0 = Math.hypot(wPos.x - w.points[s].x, wPos.y - w.points[s].y);
        const d1 = Math.hypot(wPos.x - w.points[s + 1].x, wPos.y - w.points[s + 1].y);
        selectedWallPointIdx = d1 < d0 ? s + 1 : s;
        return w;
      }
    }
  }
  return null;
}

function highlightWallSwatch(hex) {
  const target = (hex || "").toLowerCase();
  document.querySelectorAll(".wall-swatch").forEach(btn => {
    btn.classList.toggle("active", (btn.style.background || "").toLowerCase() === target);
  });
}

function syncWallControlsFromSelected() {
  const w = verticalWalls.find(item => item.id === selectedWallId);
  if (!w) {
    highlightWallSwatch($("wallColor")?.value || "#10b981");
    paintWallAlignButtons(wallDrawActive ? wallDrawAlign : ($("wallAlign")?.value || "center"));
    return;
  }
  if (!wallDrawActive) paintWallAlignButtons(effectiveWallAlign(w, isWallEditPopupOpen() ? wallEditSegIdx : -1));
  if ($("wallHeight") && w.height) $("wallHeight").value = w.height;
  if ($("wallJointType") && w.jointType) $("wallJointType").value = w.jointType;
  if ($("wallColor")) $("wallColor").value = w.color || "#10b981";
  if ($("wallMaterial") && w.material) $("wallMaterial").value = w.material;
  if ($("wallCornerJoint") && w.cornerJoint) $("wallCornerJoint").value = w.cornerJoint;
  if ($("wallThickness") && w.thickness) $("wallThickness").value = w.thickness;
  if ($("wallClearance") && w.clearance !== undefined) $("wallClearance").value = w.clearance;
  highlightWallSwatch(w.color || "#10b981");
}

function applyWallColorChange(hex, swatchEl = null, recordUndo = true) {
  const cleanHex = hex || "#10b981";
  if ($("wallColor")) $("wallColor").value = cleanHex;
  highlightWallSwatch(cleanHex);
  if (swatchEl) swatchEl.classList.add("active");
  if (state) state.wallColor = cleanHex;
  const selWall = verticalWalls.find(item => item.id === selectedWallId);
  if (selWall && selWall.color !== cleanHex) {
    if (recordUndo) pushUndoSnapshot();
    selWall.color = cleanHex;
  }
  renderCAD(); autoSaveLastState();
}
function setWallColor(hex, swatchEl) { applyWallColorChange(hex, swatchEl, true); }
function onWallColorPicker(hex) { applyWallColorChange(hex, null, false); }
function onWallMaterialChange() {
  const mat = $("wallMaterial")?.value || "acrylic";
  if (state) state.wallMaterial = mat;
  const selWall = verticalWalls.find(item => item.id === selectedWallId);
  if (selWall) { pushUndoSnapshot(); selWall.material = mat; }
  renderCAD(); autoSaveLastState();
}
function updateSelectedWallAppearance() {
  const thick = Math.max(1, parseFloat($("wallThickness")?.value) || 3);
  const clear = Math.max(0, parseFloat($("wallClearance")?.value) || 0.2);
  if (state) { state.wallThickness = thick; state.wallClearance = clear; }
  const selWall = verticalWalls.find(item => item.id === selectedWallId);
  if (selWall) { selWall.thickness = thick; selWall.clearance = clear; }
  computeGeometry(); renderCAD(); autoSaveLastState();
}

/* ============================================================================
   EDIT DINDING YANG SUDAH ADA: posisi per segmen, titik, tinggi, dan parameter lain
   ============================================================================ */
let wallEditPropsOpen = false;
function selectedWallObj() { return verticalWalls.find(item => item.id === selectedWallId) || null; }
function onWallParamChange() {
  const w = wallDrawActive ? null : selectedWallObj();
  if (w) {
    pushUndoSnapshot();
    w.height = Math.min(120, Math.max(6, parseFloat($("wallHeight")?.value) || 25));
    w.jointType = $("wallJointType")?.value === "tab" ? "tab" : "tslot";
    w.cornerJoint = $("wallCornerJoint")?.value || "tslot_corner";
  }
  dxfFreshStart = false; $("presetSelect").value = "custom"; readInputs();
  refreshWallSelect(); if (isWallEditPopupOpen()) syncWallEditPopupUI();
  computeGeometry(); renderCAD(); autoSaveLastState();
}
function commitWallEdit() {
  syncWallControlsFromSelected(); refreshWallSelect(); updateWallStatus();
  if (isWallEditPopupOpen()) syncWallEditPopupUI();
  computeGeometry(); renderCAD(); autoSaveLastState();
}
function toggleWallEditProps() {
  wallEditPropsOpen = !wallEditPropsOpen;
  $("wallEditProps")?.classList.toggle("open", wallEditPropsOpen);
  const b = $("wallEditPropBtn"); if (b) b.textContent = wallEditPropsOpen ? "⚙ Properti Dinding ▴" : "⚙ Properti Dinding ▾";
}
function syncWallEditExtras(w, pt) {
  const n = w.points.length - 1;
  if (wallEditSegIdx >= n) wallEditSegIdx = n - 1;
  if (wallEditSegIdx < -1) wallEditSegIdx = -1;
  const lab = a => a === "left" ? "Kiri" : (a === "right" ? "Kanan" : "Tengah");
  const segSel = $("wallEditSegSelect");
  if (segSel) {
    let html = `<option value="-1" ${wallEditSegIdx < 0 ? "selected" : ""}>Semua segmen (${wallAlignLabel(w)})</option>`;
    for (let i = 0; i < n; i++) html += `<option value="${i}" ${i === wallEditSegIdx ? "selected" : ""}>Segmen ${i + 1} (T${i + 1}→T${i + 2}) • ${lab(wallSegAlign(w, i))}</option>`;
    segSel.innerHTML = html;
  }
  paintWallAlignButtons(effectiveWallAlign(w, wallEditSegIdx));
  const fillOpts = (id, srcId) => { const el = $(id), src = $(srcId); if (el && src && el.options.length !== src.options.length) el.innerHTML = src.innerHTML; };
  fillOpts("wePropJoint", "wallJointType"); fillOpts("wePropMat", "wallMaterial"); fillOpts("wePropCorner", "wallCornerJoint");
  const setV = (id, v) => { const el = $(id); if (el && document.activeElement !== el) el.value = v; };
  setV("wePropName", w.name || ""); setV("wePropHeight", parseFloat(w.height) || 25);
  setV("wePropThick", parseFloat(w.thickness) || 3); setV("wePropClear", parseFloat(w.clearance) || 0.2);
  setV("wePropColor", /^#[0-9a-f]{6}$/i.test(w.color || "") ? w.color : "#10b981");
  setV("wePropJoint", w.jointType || "tslot"); setV("wePropMat", w.material || "acrylic");
  setV("wePropCorner", w.cornerJoint || state.wallCornerJoint || "tslot_corner");
  setV("wePtX", +pt.x.toFixed(2)); setV("wePtY", +pt.y.toFixed(2));
  $("wallEditProps")?.classList.toggle("open", wallEditPropsOpen);
}
function selectWallEditSeg(v) {
  const k = parseInt(v); wallEditSegIdx = Number.isFinite(k) ? k : -1;
  syncWallEditPopupUI(); renderCAD();
}
function editWallProp(key, val) {
  const w = selectedWallObj(); if (!w) return;
  pushUndoSnapshot();
  if (key === "name") w.name = String(val || "").trim() || w.name;
  else if (key === "height") w.height = Math.min(120, Math.max(6, parseFloat(val) || 25));
  else if (key === "thickness") w.thickness = Math.min(10, Math.max(1, parseFloat(val) || 3));
  else if (key === "clearance") { const c = parseFloat(val); w.clearance = Math.min(1, Math.max(0.05, Number.isFinite(c) ? c : 0.2)); }
  else if (key === "jointType") w.jointType = val === "tab" ? "tab" : "tslot";
  else if (key === "cornerJoint") w.cornerJoint = String(val || "tslot_corner");
  else if (key === "material") w.material = String(val || "acrylic");
  else if (key === "color") w.color = /^#[0-9a-f]{6}$/i.test(val) ? val : (w.color || "#10b981");
  commitWallEdit();
}
function editWallPointCoord(axis, val) {
  const w = selectedWallObj(); if (!w || !w.points[selectedWallPointIdx]) return;
  const v = parseFloat(val);
  if (!Number.isFinite(v)) { syncWallEditPopupUI(); return; }
  pushUndoSnapshot();
  w.points[selectedWallPointIdx][axis === "y" ? "y" : "x"] = +v.toFixed(2);
  commitWallEdit();
}
function moveWholeWall(dx, dy) {
  const w = selectedWallObj(); if (!w) return;
  pushUndoSnapshot();
  w.points.forEach(pt => { pt.x = +(pt.x + dx * wallGridStep).toFixed(2); pt.y = +(pt.y + dy * wallGridStep).toFixed(2); });
  commitWallEdit();
}
function deleteEditedWallPoint() {
  const w = selectedWallObj(); if (!w) return;
  if (w.points.length <= 2) { showToast("⚠️ Dinding minimal punya 2 titik. Gunakan 🗑️ Hapus untuk menghapus dinding."); return; }
  pushUndoSnapshot();
  const k = selectedWallPointIdx, n = w.points.length;
  if (Array.isArray(w.segAlign)) w.segAlign.splice(k === 0 ? 0 : (k >= n - 1 ? n - 2 : k), 1);
  w.points.splice(k, 1);
  selectedWallPointIdx = Math.min(k, w.points.length - 1);
  wallEditSegIdx = -1;
  normalizeWallAlign(w);
  commitWallEdit();
  showToast(`− Titik #${k + 1} dihapus dari ${w.name}`);
}
function reverseEditedWall() {
  const w = selectedWallObj(); if (!w) return;
  pushUndoSnapshot();
  const flip = a => a === "left" ? "right" : (a === "right" ? "left" : "center");   // normal berbalik → tukar kiri/kanan agar posisi fisik tetap
  const n = w.points.length - 1, arr = [];
  for (let i = 0; i < n; i++) arr.push(flip(wallSegAlign(w, i)));
  arr.reverse();
  w.points.reverse();
  w.segAlign = arr; w.align = flip(w.align || "center");
  selectedWallPointIdx = w.points.length - 1 - selectedWallPointIdx;
  wallEditSegIdx = -1;
  normalizeWallAlign(w);
  commitWallEdit();
  showToast(`⇆ Arah ${w.name} dibalik (posisi fisik tetap)`);
}
function duplicateEditedWall() {
  const w = selectedWallObj(); if (!w) return;
  pushUndoSnapshot();
  const c = JSON.parse(JSON.stringify(w));
  c.id = "wall_" + Date.now(); c.name = `${w.name} (salin)`;
  c.points.forEach(pt => { pt.x = +(pt.x + 10).toFixed(2); pt.y = +(pt.y + 10).toFixed(2); });
  verticalWalls.push(c); selectedWallId = c.id; selectedWallPointIdx = 0; wallEditSegIdx = -1;
  commitWallEdit();
  showToast(`⧉ ${c.name} dibuat (digeser +10 mm)`);
}

function findNearestChassisSnap(pt, maxRadius) {
  const poly = getChassisSnapPolygon();
  if (!poly || poly.length < 2) return null;
  let bestDist = Infinity, bestPt = null, bestSeg = null;

  // 1. Prioritaskan ujung dinding yang sudah ada agar sambungan sudut bertemu rapat
  verticalWalls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points)) return;
    w.points.forEach(wp => {
      const d = Math.hypot(pt.x - wp.x, pt.y - wp.y);
      if (d <= maxRadius && d < bestDist) {
        bestDist = d;
        bestPt = { x: +wp.x.toFixed(2), y: +wp.y.toFixed(2) };
        bestSeg = { a: wp, b: wp };
      }
    });
  });

  // 2. Sudut sasis (45° chamfer maupun 90° siku) & titik tengah segmen
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const dVertex = Math.hypot(pt.x - a.x, pt.y - a.y);
    if (dVertex <= maxRadius && dVertex < bestDist) {
      bestDist = dVertex; bestPt = { x: +a.x.toFixed(2), y: +a.y.toFixed(2) }; bestSeg = { a, b };
    }
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const dMid = Math.hypot(pt.x - mx, pt.y - my);
    if (dMid <= maxRadius * 0.8 && dMid < bestDist) {
      bestDist = dMid; bestPt = { x: +mx.toFixed(2), y: +my.toFixed(2) }; bestSeg = { a, b };
    }
  }

  // 3. Proyeksi garis lurus tepi sasis
  if (!bestPt) {
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      const abx = b.x - a.x, aby = b.y - a.y, lenSq = abx * abx + aby * aby;
      if (lenSq < 1e-6) continue;
      const t = Math.max(0, Math.min(1, ((pt.x - a.x) * abx + (pt.y - a.y) * aby) / lenSq));
      const projX = a.x + t * abx, projY = a.y + t * aby;
      const dist = Math.hypot(pt.x - projX, pt.y - projY);
      if (dist <= maxRadius && dist < bestDist) {
        bestDist = dist; bestPt = { x: +projX.toFixed(2), y: +projY.toFixed(2) }; bestSeg = { a, b };
      }
    }
  }
  return bestPt ? { point: bestPt, segment: bestSeg } : null;
}

function setWallCursorFromTap(wPos) {
  const snapStep = Math.min(wallGridStep, 1);
  const rawX = Math.round(wPos.x / snapStep) * snapStep;
  const rawY = Math.round(wPos.y / snapStep) * snapStep;
  let nx = +rawX.toFixed(2), ny = +rawY.toFixed(2);
  wallSnappedActive = false; wallSnapSegment = null;

  if (chDrawActive) {
    if (chGridSnap) { nx = chGridRound(wPos.x); ny = chGridRound(wPos.y); } else { nx = +wPos.x.toFixed(1); ny = +wPos.y.toFixed(1); }
    if (wallSnapChassis) { const sn = chSnapDraft({ x: nx, y: ny }, Math.max(1.5, 8 / Math.max(0.6, view.zoom))); nx = sn.x; ny = sn.y; wallSnappedActive = sn.hit; }
    { const os = osnap(wPos); if (os) { nx = +os.x.toFixed(2); ny = +os.y.toFixed(2); wallSnappedActive = true; } }
    if ($("wallSnapBtn")) $("wallSnapBtn").classList.toggle("snapped", wallSnappedActive);
    if (Math.hypot(nx - wallCursor.x, ny - wallCursor.y) <= 1.2) { confirmWallPoint(); return; }
    wallCursor = { x: nx, y: ny }; updateWallJoyUI(); renderCAD();
    return;
  }

  if (wallSnapChassis) {
    const tapSnapRad = Math.max(5.5, 10 / Math.max(0.6, view.zoom));
    const hit = findNearestChassisSnap({ x: wPos.x, y: wPos.y }, tapSnapRad);
    if (hit) {
      nx = hit.point.x; ny = hit.point.y;
      wallSnappedActive = true; wallSnapSegment = hit.segment;
    }
  }
  { const os = osnap(wPos); if (os) { nx = +os.x.toFixed(2); ny = +os.y.toFixed(2); wallSnappedActive = true; wallSnapSegment = null; } }
  $("wallSnapBtn").classList.toggle("snapped", wallSnappedActive);

  const distToCurrent = Math.hypot(nx - wallCursor.x, ny - wallCursor.y);
  if (distToCurrent <= 1.2) {
    confirmWallPoint();
    return;
  }
  wallCursor = { x: nx, y: ny };
  updateWallJoyUI();
  renderCAD();
}

function startWallDraw() {
  closeWallEditPopup();
  hideCtxBar();
  if (window.innerWidth < 768 && !mobileSheetCollapsed) setMobileSheetCollapsed(true);
  wallDrawActive = true; wallJoyPanMode = false; wallDraftPoints = []; wallDraftAligns = [];
  wallDrawAlign = ["left", "center", "right"].includes($("wallAlign")?.value) ? $("wallAlign").value : "center";
  wallCursor = { x: 0, y: 0 }; wallSnappedActive = false; wallSnapSegment = null;
  canvas.classList.add("wall-tap-mode");
  $("wallPanModeBtn").classList.remove("active");
  paintWallAlignButtons(wallDrawAlign);
  $("wallJoyPad").classList.add("visible");
  $("wallFinishBtn").disabled = true; $("wallJoyBuildBtn").disabled = true;
  $("wallUndoBtn").disabled = true; $("wallCancelBtn").disabled = false;
  updateWallJoyUI(); renderCAD();
}
function syncWallJoyStep(val) {
  wallGridStep = parseFloat(val) || 5;
  if ($("wallGridStep")) $("wallGridStep").value = String(wallGridStep);
  if ($("wallJoyStepSelect")) $("wallJoyStepSelect").value = String(wallGridStep);
  if ($("wallEditStepSelect")) $("wallEditStepSelect").value = String(wallGridStep);
}
function toggleWallChassisSnap() {
  wallSnapChassis = !wallSnapChassis;
  $("wallSnapBtn").classList.toggle("active", wallSnapChassis);
  if (!wallSnapChassis) { wallSnappedActive = false; wallSnapSegment = null; $("wallSnapBtn").classList.remove("snapped"); }
  else snapWallCursorNow(true);
  updateWallJoyUI(); renderCAD();
}
function snapWallCursorNow(silent = false) {
  const hit = findNearestChassisSnap(wallCursor, 9999);
  if (!hit) return;
  wallCursor = { x: hit.point.x, y: hit.point.y };
  wallSnappedActive = true; wallSnapSegment = hit.segment;
  $("wallSnapBtn").classList.add("snapped");
  updateWallJoyUI(); renderCAD();
  if (!silent) showToast(`🧲 Menempel ke garis sasis (${hit.point.x}, ${hit.point.y})`);
}
function toggleWallJoyPanMode() {
  wallJoyPanMode = !wallJoyPanMode;
  $("wallPanModeBtn").classList.toggle("active", wallJoyPanMode);
  canvas.classList.toggle("wall-tap-mode", wallDrawActive && !wallJoyPanMode);
}
function moveWallCursor(dx, dy) {
  if (wallJoyPanMode) { view.panX -= dx * 24; view.panY += dy * 24; renderCAD(); return; }
  const rawX = +(wallCursor.x + dx * wallGridStep).toFixed(2), rawY = +(wallCursor.y + dy * wallGridStep).toFixed(2);
  let nx = rawX, ny = rawY; wallSnappedActive = false; wallSnapSegment = null;
  if (chDrawActive) {
    if (chGridSnap) { nx = chGridRound(wallCursor.x + dx * wallGridStep); ny = chGridRound(wallCursor.y + dy * wallGridStep); } else { nx = rawX; ny = rawY; }
    if (wallSnapChassis) { const sn = chSnapDraft({ x: nx, y: ny }, Math.max(1.2, wallGridStep * 0.6)); nx = sn.x; ny = sn.y; wallSnappedActive = sn.hit; }
    $("wallSnapBtn").classList.toggle("snapped", wallSnappedActive);
    wallCursor = { x: nx, y: ny }; updateWallJoyUI(); renderCAD();
    return;
  }
  if (wallSnapChassis) {
    const hit = findNearestChassisSnap({ x: rawX, y: rawY }, Math.max(3.5, wallGridStep * 0.9));
    if (hit) { nx = hit.point.x; ny = hit.point.y; wallSnappedActive = true; wallSnapSegment = hit.segment; }
  }
  $("wallSnapBtn").classList.toggle("snapped", wallSnappedActive);
  wallCursor = { x: nx, y: ny };
  updateWallJoyUI(); renderCAD();
}
function confirmWallPoint() {
  if (chDrawActive) return chConfirmPoint();
  const last = wallDraftPoints[wallDraftPoints.length - 1];
  if (last && Math.hypot(last.x - wallCursor.x, last.y - wallCursor.y) < 0.2) {
    showToast("⚠️ Titik sama dengan titik sebelumnya.");
    return;
  }
  wallDraftPoints.push({ x: wallCursor.x, y: wallCursor.y });
  if (wallDraftPoints.length >= 2) wallDraftAligns[wallDraftPoints.length - 2] = wallDrawAlign;   // posisi segmen yang baru terbentuk
  const canBuild = wallDraftPoints.length >= 2;
  $("wallFinishBtn").disabled = !canBuild; $("wallJoyBuildBtn").disabled = !canBuild;
  $("wallUndoBtn").disabled = wallDraftPoints.length === 0;
  updateWallJoyUI(); renderCAD();
  showToast(`✓ Titik #${wallDraftPoints.length} dikunci (${wallCursor.x}, ${wallCursor.y})`);
}
function undoWallPoint() {
  if (chDrawActive) return chUndoPoint();
  wallDraftPoints.pop();
  wallDraftAligns.length = Math.max(0, wallDraftPoints.length - 1);
  const canBuild = wallDraftPoints.length >= 2;
  $("wallFinishBtn").disabled = !canBuild; $("wallJoyBuildBtn").disabled = !canBuild;
  $("wallUndoBtn").disabled = wallDraftPoints.length === 0;
  updateWallJoyUI(); renderCAD();
}
function finishWallDraw() {
  if (chDrawActive) return chFinishDraw();
  if (wallDraftPoints.length < 2) return;
  pushUndoSnapshot();
  const id = "wall_" + Date.now();
  const name = `Dinding #${verticalWalls.length + 1}`;
  const segAligns = [];
  for (let k = 0; k < wallDraftPoints.length - 1; k++) segAligns.push(["left", "center", "right"].includes(wallDraftAligns[k]) ? wallDraftAligns[k] : wallDrawAlign);
  verticalWalls.push(normalizeWallAlign({
    id, name,
    align: segAligns[0] || wallDrawAlign,
    segAlign: segAligns,
    thickness: parseFloat($("wallThickness").value) || 3,
    clearance: parseFloat($("wallClearance").value) || 0.2,
    height: parseFloat($("wallHeight").value) || 25,
    jointType: $("wallJointType").value || "tslot",
    cornerJoint: $("wallCornerJoint").value || "tslot_corner",
    material: $("wallMaterial").value || "acrylic",
    color: $("wallColor").value || "#10b981",
    points: [...wallDraftPoints],
    visible: true
  }));
  selectedWallId = id;
  cancelWallDraw(); refreshWallSelect(); syncWallControlsFromSelected(); updateWallStatus(); computeGeometry(); renderCAD(); autoSaveLastState();
  showToast(`🧱 ${name} berhasil dibuat!`);
}
function cancelWallDraw() {
  if (chDrawActive) { chDrawActive = false; chSnapNote = ""; if ($("wallJoyBuildBtn")) $("wallJoyBuildBtn").textContent = "✓ Build"; if ($("chGridBtn")) $("chGridBtn").style.display = "none"; if ($("chMirrorRow")) $("chMirrorRow").style.display = "none"; const am = document.querySelector("#wallJoyPad .wall-align-mini"); if (am) am.style.display = ""; chRefreshPointUI(); }
  wallDrawActive = false; wallJoyPanMode = false; wallDraftPoints = []; wallDraftAligns = []; wallSnappedActive = false; wallSnapSegment = null;
  canvas.classList.remove("wall-tap-mode");
  $("wallJoyPad").classList.remove("visible");
  $("wallFinishBtn").disabled = true; $("wallUndoBtn").disabled = true; $("wallCancelBtn").disabled = true;
  renderCAD();
}
function updateWallJoyUI() {
  if (chDrawActive) {
    $("wallJoyTitle").textContent = `✏️ Titik sasis #${wallDraftPoints.length + 1}${wallSnappedActive ? " (SNAP)" : ""}`;
    $("wallJoyCoord").textContent = `X:${wallCursor.x.toFixed(1)} Y:${wallCursor.y.toFixed(1)}`;
    return;
  }
  $("wallJoyTitle").textContent = wallSnappedActive ? `🧲 Titik #${wallDraftPoints.length + 1} (SNAP)` : `🎯 Titik #${wallDraftPoints.length + 1}`;
  $("wallJoyCoord").textContent = `X:${wallCursor.x.toFixed(1)} Y:${wallCursor.y.toFixed(1)}`;
}
function refreshWallSelect() {
  const sel = $("wallSelect");
  if (!sel) return;
  sel.innerHTML = verticalWalls.length
    ? verticalWalls.map(w => `<option value="${w.id}" ${w.id === selectedWallId ? "selected" : ""}>${w.name} (${wallAlignLabel(w)} • ${w.points.length} titik)</option>`).join("")
    : `<option value="">Belum ada dinding</option>`;
}
function selectWall(id) { selectedWallId = id; syncWallControlsFromSelected(); renderCAD(); }
function deleteSelectedWall() {
  if (!selectedWallId) return;
  pushUndoSnapshot();
  verticalWalls = verticalWalls.filter(w => w.id !== selectedWallId);
  selectedWallId = verticalWalls.length ? verticalWalls[0].id : null;
  refreshWallSelect(); syncWallControlsFromSelected(); updateWallStatus(); computeGeometry(); renderCAD(); autoSaveLastState();
}
function toggleWallVisibility() {
  const w = verticalWalls.find(item => item.id === selectedWallId);
  if (!w) return;
  w.visible = w.visible === false;
  refreshWallSelect(); updateWallStatus(); computeGeometry(); renderCAD(); autoSaveLastState();
}
function updateWallStatus() {
  $("wallStatus").textContent = verticalWalls.length
    ? `Total ${verticalWalls.length} dinding aktif • Sambungan Deck: ${state.wallJointType === "tslot" ? "T-Slot M3" : "Tab & Slot"} • Sudut 45°/90°: T-Slot Vertikal M3.`
    : 'Mode gambar nonaktif. Klik "＋ Gambar Dinding" untuk memunculkan D-Pad presisi, atau klik dinding di kanvas untuk mengeditnya.';
}

/* ============================================================================
   ASSEMBLY PARAMETRIC CONSTRAINTS
   ============================================================================ */
const ASM_COMPONENT_KEYS = ["battery","mcu","driver","driver2","reg"];
const ASM_RELATION_LABELS = {mirrorX:"Simetri X",alignX:"Sejajar X",alignY:"Sejajar Y",fixedOffset:"Offset tetap",centerX:"Centerline X"};
function asmNormalizeConstraints(raw) {
  if (!Array.isArray(raw)) return [];
  const out=[],incoming=new Set(),adj=new Map(ASM_COMPONENT_KEYS.map(k=>[k,[]])),centerLocked=new Set();
  const connected=(a,b)=>{const stack=[a],seen=new Set();while(stack.length){const k=stack.pop();if(k===b)return true;if(seen.has(k))continue;seen.add(k);(adj.get(k)||[]).forEach(n=>stack.push(n));}return false;};
  for(const c of raw.slice(0,100)) {
    if(!c||!Object.hasOwn(ASM_RELATION_LABELS,c.type)||!ASM_COMPONENT_KEYS.includes(c.source))continue;
    const target=c.type==="centerX"?null:c.target;
    if(c.type!=="centerX"&&(!ASM_COMPONENT_KEYS.includes(target)||target===c.source||incoming.has(target)||connected(c.source,target)||centerLocked.has(c.source)||centerLocked.has(target)))continue;
    if(c.type==="centerX"&&(centerLocked.has(c.source)||adj.get(c.source)?.length))continue;
    const item={id:String(c.id||"").slice(0,48),type:c.type,source:c.source,target,dx:Number.isFinite(Number(c.dx))?Math.max(-10000,Math.min(10000,Number(c.dx))):0,dy:Number.isFinite(Number(c.dy))?Math.max(-10000,Math.min(10000,Number(c.dy))):0};
    out.push(item);
    if(target){adj.get(c.source).push(target);adj.get(target).push(c.source);incoming.add(target);}else centerLocked.add(c.source);
    if(out.length>=40)break;
  }
  return out;
}
function asmApplyConstraints(changedKey) {
  if (!ASM_COMPONENT_KEYS.includes(changedKey) || !compTransform[changedKey]) return {ok:true,changed:[]};
  const changed=new Set(), seen=new Set([changedKey]), queue=[changedKey];
  while(queue.length) {
    const key=queue.shift(), current=compTransform[key];
    for(const c of assemblyConstraints) {
      if(c.type==="centerX" && c.source===key) {
        if(Math.abs(current.x)>1e-9){current.x=0;changed.add(key);}
        continue;
      }
      if(!c.target) continue;
      let other, reverse=false;
      if(c.source===key) other=c.target;
      else if(c.target===key){other=c.source;reverse=true;}
      else continue;
      if(seen.has(other)||!compTransform[other])continue;
      const a=current,b=compTransform[other];
      if(c.type==="mirrorX"){b.x=-a.x;b.y=a.y;}
      else if(c.type==="alignX")b.x=a.x;
      else if(c.type==="alignY")b.y=a.y;
      else if(c.type==="fixedOffset"){b.x=a.x+(reverse?-c.dx:c.dx);b.y=a.y+(reverse?-c.dy:c.dy);}
      b.x=+Math.max(-5000,Math.min(5000,b.x)).toFixed(2);b.y=+Math.max(-5000,Math.min(5000,b.y)).toFixed(2);
      changed.add(other);seen.add(other);queue.push(other);
    }
  }
  return {ok:true,changed:[...changed]};
}
function asmApplyAllConstraints() {
  const targeted=new Set(assemblyConstraints.filter(c=>c.target).map(c=>c.target));
  assemblyConstraints.filter(c=>c.type==="centerX").forEach(c=>{if(compTransform[c.source])compTransform[c.source].x=0;});
  ASM_COMPONENT_KEYS.filter(k=>!targeted.has(k)).forEach(root=>asmApplyConstraints(root));
}
function asmRefreshUI() {
  const type=$("asmConstraintType"), src=$("asmConstraintSource"), tgt=$("asmConstraintTarget"), wrap=$("asmTargetWrap"), list=$("asmConstraintList");
  if(!type||!src||!tgt||!list)return;
  if(ASM_COMPONENT_KEYS.includes(selectedCompKey))src.value=selectedCompKey;
  if(wrap)wrap.style.display=type.value==="centerX"?"none":"block";
  const names={battery:"Baterai",mcu:"MCU",driver:"Driver 1",driver2:"Driver 2",reg:"Regulator"};
  list.innerHTML=assemblyConstraints.map((c,i)=>`<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid var(--border);"><span><b>${ASM_RELATION_LABELS[c.type]}</b><br>${names[c.source]}${c.target?` ↔ ${names[c.target]}`:" → X=0"}${c.type==="fixedOffset"?` (ΔX ${c.dx.toFixed(1)}, ΔY ${c.dy.toFixed(1)} mm)`:""}</span><button type="button" class="btn" style="padding:3px 7px;min-width:28px;" onclick="asmRemoveConstraint(${i})" aria-label="Hapus relasi ${i+1}">×</button></div>`).join("") || `<div style="color:var(--text-muted);padding:4px 0;">Belum ada relasi assembly.</div>`;
}
function asmWouldCreateCycle(source,target) {
  const graph=new Map(ASM_COMPONENT_KEYS.map(k=>[k,[]]));
  assemblyConstraints.filter(c=>c.target).forEach(c=>{graph.get(c.source)?.push(c.target);graph.get(c.target)?.push(c.source);});
  const stack=[target],seen=new Set(); while(stack.length){const k=stack.pop();if(k===source)return true;if(seen.has(k))continue;seen.add(k);(graph.get(k)||[]).forEach(n=>stack.push(n));}return false;
}
function asmAddConstraint() {
  const type=$("asmConstraintType")?.value, source=$("asmConstraintSource")?.value, target=$("asmConstraintTarget")?.value;
  if(!Object.hasOwn(ASM_RELATION_LABELS,type)||!ASM_COMPONENT_KEYS.includes(source))return showToast("Relasi atau komponen sumber tidak valid.");
  if(type!=="centerX"&&(!ASM_COMPONENT_KEYS.includes(target)||source===target))return showToast("Pilih dua komponen yang berbeda.");
  if((source==="reg"&&state.regPreset==="none")||(source==="driver2"&&(state.driverCount||1)<2)||(target==="reg"&&state.regPreset==="none")||(target==="driver2"&&(state.driverCount||1)<2))return showToast("Komponen yang dipilih sedang tidak aktif.");
  if(assemblyConstraints.some(c=>c.type===type&&c.source===source&&c.target===(type==="centerX"?null:target)))return showToast("Relasi yang sama sudah ada.");
  if(type!=="centerX"&&asmWouldCreateCycle(source,target))return showToast("Relasi ditolak: akan membentuk siklus constraint. Hapus atau ubah relasi yang sudah ada.");
  if(type!=="centerX"&&assemblyConstraints.some(c=>c.target===target))return showToast("Komponen target sudah dikendalikan relasi lain. Hapus relasi lama terlebih dahulu.");
  if(type==="centerX"&&assemblyConstraints.some(c=>c.source===source||c.target===source))return showToast("Komponen sudah terikat relasi assembly lain.");
  if(type!=="centerX"&&assemblyConstraints.some(c=>c.type==="centerX"&&(c.source===source||c.source===target)))return showToast("Komponen sudah dikunci ke centerline.");
  if(type==="centerX"&&assemblyConstraints.some(c=>c.type==="centerX"&&c.source===source))return showToast("Komponen tersebut sudah dikunci ke centerline.");
  pushUndoSnapshot(); const a=compTransform[source],b=target?compTransform[target]:null;
  assemblyConstraints.push({id:`asm-${Date.now()}-${assemblyConstraints.length}`,type,source,target:type==="centerX"?null:target,dx:b?+(b.x-a.x).toFixed(2):0,dy:b?+(b.y-a.y).toFixed(2):0});
  asmApplyConstraints(source); computeGeometry(); renderCAD(); asmRefreshUI(); autoSaveLastState();
  showToast("Relasi assembly ditambahkan dan diterapkan.");
}
function asmRemoveConstraint(i){if(!Number.isInteger(i)||!assemblyConstraints[i])return;pushUndoSnapshot();assemblyConstraints.splice(i,1);asmRefreshUI();autoSaveLastState();}
function asmClearConstraints(){if(!assemblyConstraints.length)return;pushUndoSnapshot();assemblyConstraints=[];asmRefreshUI();autoSaveLastState();}
function asmConstrainAxles(front,rear,mode,changed,wheelbase) {
  if(String(front).trim()===""||String(rear).trim()==="")return {front,rear,ok:false};
  let f=Number(front),r=Number(rear),wb=Number(wheelbase);
  if(!Number.isFinite(f)||!Number.isFinite(r))return {front,rear,ok:false};
  wb=Number.isFinite(wb)&&wb>0?wb:90;
  if(mode==="symmetric"){if(changed==="rear")f=-r;else r=-f;}
  else if(mode==="wheelbase"){if(changed==="rear")f=r+wb;else if(changed==="wheelbase"){const mid=(f+r)/2;f=mid+wb/2;r=mid-wb/2;}else r=f-wb;}
  return {front:+f.toFixed(2),rear:+r.toFixed(2),ok:true};
}
function onAxleConstraintInput(changed) {
  pushUndoSnapshot();
  const mode=$("assemblyAxleConstraint")?.value||"none",f=$("frontAxleY"),r=$("rearAxleY"),wb=$("wheelbase4wd");
  assemblyAxleConstraintMode = mode;
  if(mode!=="none"&&f&&r){const result=asmConstrainAxles(f.value,r.value,mode,changed,wb?.value);if(result.ok){f.value=String(result.front);r.value=String(result.rear);}}
  asmSkipNextParamUndo = true;
  onParamChange();
}

/* ============================================================================
   AUTO ARRANGE, POINTER GESTURES, SAVE/OPEN CLOUD & EXPORT
   ============================================================================ */
/* Auto-Arrange khusus T-Bone: modul diletakkan hanya pada area plat yang benar-benar ada (menghindari coakan ban,
   leher, dan kepala sensor), memakai orientasi 0°/90° yang muat dan paling ke depan. Return false jika tidak muat. */
function lfRectInBody(body, r, margin) {
  const x0 = r.xMin - margin, x1 = r.xMax + margin, y0 = r.yMin - margin, y1 = r.yMax + margin, pts = [];
  if (!lfPtInPoly({ x: x0, y: y0 }, body) || !lfPtInPoly({ x: x1, y: y0 }, body) || !lfPtInPoly({ x: x1, y: y1 }, body) || !lfPtInPoly({ x: x0, y: y1 }, body)) return false;
  for (let k = 0; k <= 5; k++) {
    const tx = x0 + ((x1 - x0) * k) / 5, ty = y0 + ((y1 - y0) * k) / 5;
    pts.push({ x: tx, y: y0 }, { x: tx, y: y1 }, { x: x0, y: ty }, { x: x1, y: ty });
  }
  pts.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 });
  if (!pts.every(q => lfPtInPoly(q, body))) return false;
  return !body.some(v => v.x > x0 + 0.01 && v.x < x1 - 0.01 && v.y > y0 + 0.01 && v.y < y1 - 0.01);
}
function arrangeElectronicsTbone() {
  const m = geom.lfMetrics, body = getChassisPolygon(false), gap = 3.5, edgeM = 1.5, hw = geom.hw;
  const keys = ["battery", "mcu", "driver"];
  if ((state.driverCount || 1) >= 2) keys.push("driver2");
  if (state.regPreset !== "none") keys.push("reg");
  const yTop = m.deckTopY - 2, yBot = -geom.hl + 3, placed = [], chosen = {}, origRot = {};
  keys.forEach(k => { origRot[k] = compTransform[k].rot; });
  const rectFits = (r) => lfRectInBody(body, r, edgeM);
  const xs = [0]; for (let k = 1; k <= Math.floor(hw); k++) xs.push(-k, k);
  for (const key of keys) {
    let best = null;
    for (const rot of [origRot[key], (origRot[key] + 90) % 360]) {
      compTransform[key].rot = rot;
      const d = getCompDimensions(key), cyMin = yBot + d.l / 2, cyMax = yTop - d.l / 2;
      if (cyMax < cyMin) continue;
      // cari posisi valid terdekat ke CoG target (sekitar sumbu roda): geser Y bergantian ke depan/belakang
      const t0 = Math.max(cyMin, Math.min(cyMax, Math.round(geom.targetCogY))), span = Math.ceil(Math.max(cyMax - t0, t0 - cyMin));
      let found = null;
      for (let dy = 0; dy <= span && !found; dy++) {
        for (const sgn of (dy === 0 ? [1] : [1, -1])) {
          const cy = t0 + sgn * dy;
          if (cy > cyMax || cy < cyMin) continue;
          for (const cx of xs) {
            const r = { xMin: cx - d.w / 2, xMax: cx + d.w / 2, yMin: cy - d.l / 2, yMax: cy + d.l / 2 };
            if (placed.some(o => r.xMin < o.xMax + gap && r.xMax > o.xMin - gap && r.yMin < o.yMax + gap && r.yMax > o.yMin - gap)) continue;
            if (rectFits(r)) { found = { rot, cx, cy, r }; break; }
          }
          if (found) break;
        }
      }
      if (found && (!best || Math.abs(found.cy - geom.targetCogY) < Math.abs(best.cy - geom.targetCogY) - 0.5)) best = found;
    }
    if (!best) { keys.forEach(k => { compTransform[k].rot = origRot[k]; }); return false; }
    chosen[key] = best; placed.push(best.r);
    compTransform[key].rot = best.rot;
  }
  keys.forEach(k => { compTransform[k].rot = chosen[k].rot; compTransform[k].x = +chosen[k].cx.toFixed(1); compTransform[k].y = +chosen[k].cy.toFixed(1); });
  return true;
}

function autoArrangeElectronics(recordUndo = true) {
  if (recordUndo) pushUndoSnapshot();
  if (!geom || !Array.isArray(geom.axlesY)) computeGeometry();
  const gap = 3.5;
  const batDim = getCompDimensions("battery");
  const mcuDim = getCompDimensions("mcu");
  const drvDim = getCompDimensions("driver");
  const regDim = state.regPreset !== "none" ? getCompDimensions("reg") : { w: 0, l: 0 };
  const frontLimit = (state.shape === "lf_tbone" && geom.lfMetrics) ? (geom.lfMetrics.deckTopY - 4) : (geom.hl - (state.role === "soccer" ? state.pocketDepth + 5 : 10));
  const rearLimit = -geom.hl + 8;

  if (state.shape === "lf_tbone" && geom.lfMetrics && arrangeElectronicsTbone()) {
    asmApplyAllConstraints();
    computeGeometry(); selectComp(selectedCompKey, true); autoSaveLastState();
    return;
  }

  const batY = Math.round(frontLimit - batDim.l / 2);
  compTransform.battery.x = 0; compTransform.battery.y = batY;
  const afterBatY = batY - batDim.l / 2 - gap;
  const hasDualDrv = (state.driverCount || 1) >= 2;

  if (hasDualDrv) {
    compTransform.mcu.x = Math.round(-(drvDim.w / 2 + gap / 2));
    compTransform.mcu.y = Math.round(afterBatY - mcuDim.l / 2);
    compTransform.driver.x = Math.round(mcuDim.w / 2 + gap / 2);
    compTransform.driver.y = Math.round(afterBatY - drvDim.l / 2);
    compTransform.driver2.x = Math.round(mcuDim.w / 2 + gap / 2);
    compTransform.driver2.y = Math.round(compTransform.driver.y - drvDim.l - gap);
  } else {
    compTransform.mcu.x = 0; compTransform.mcu.y = Math.round(afterBatY - mcuDim.l / 2);
    compTransform.driver.x = 0; compTransform.driver.y = Math.round(compTransform.mcu.y - mcuDim.l / 2 - gap - drvDim.l / 2);
  }

  if (state.regPreset !== "none") {
    const lowestBottom = hasDualDrv ? Math.min(compTransform.mcu.y - mcuDim.l / 2, compTransform.driver2.y - drvDim.l / 2) : (compTransform.driver.y - drvDim.l / 2);
    compTransform.reg.x = 0;
    compTransform.reg.y = Math.round(Math.max(rearLimit + regDim.l / 2, lowestBottom - gap - regDim.l / 2));
  }
  asmApplyAllConstraints();
  computeGeometry(); selectComp(selectedCompKey, true); autoSaveLastState();
}

function onManualPosInput() {
  const tf = compTransform[selectedCompKey]; if (!tf) return;
  const x = Number($("compPosX").value), y = Number($("compPosY").value);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return; // input number boleh kosong sementara saat pengguna mengetik
  tf.x = Math.max(-5000, Math.min(5000, x)); tf.y = Math.max(-5000, Math.min(5000, y));
  asmApplyConstraints(selectedCompKey);
  computeGeometry(); selectComp(selectedCompKey, true); renderCAD(); autoSaveLastState();
}
function nudgeComp(dx, dy) { pushUndoSnapshot(); compTransform[selectedCompKey].x = +(compTransform[selectedCompKey].x + dx).toFixed(1); compTransform[selectedCompKey].y = +(compTransform[selectedCompKey].y + dy).toFixed(1); asmApplyConstraints(selectedCompKey); computeGeometry(); selectComp(selectedCompKey, true); autoSaveLastState(); }
function rotateSelectedComp() { pushUndoSnapshot(); compTransform[selectedCompKey].rot = (compTransform[selectedCompKey].rot + 90) % 360; computeGeometry(); selectComp(selectedCompKey, true); autoSaveLastState(); }
function centerSelectedCompX() { pushUndoSnapshot(); compTransform[selectedCompKey].x = 0; asmApplyConstraints(selectedCompKey); computeGeometry(); selectComp(selectedCompKey, true); autoSaveLastState(); }
function copyAutoSpacerToManualCoords() {
  const { hw, hl } = geom;
  const xPos = Math.max(12, hw - (geom.inboard ? geom.wellWidth : 0) - 7);
  const topY = state.shape === "lf_tbone" ? getLfMetrics().deckTopY - 6 : hl - 10;
  const botY = -hl + 10;
  [{ x: -xPos, y: botY }, { x: xPos, y: botY }, { x: xPos, y: topY }, { x: -xPos, y: topY }].forEach((p, i) => { $(`sp${i + 1}X`).value = p.x.toFixed(1); $(`sp${i + 1}Y`).value = p.y.toFixed(1); });
  onParamChange();
}
function onSpacerCoordInput() { onParamChange(); }

const activePointers = new Map();
let pinchMidLast = null;
function getPinchMetrics() {
  const pts = [...activePointers.values()];
  if (pts.length < 2) return null;
  return { dist: Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y), mid: { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 } };
}

canvas.addEventListener("pointerdown", e => {
  const rect = canvas.getBoundingClientRect();
  const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
  activePointers.set(e.pointerId, { x: sx, y: sy });
  try { canvas.setPointerCapture(e.pointerId); } catch (err) {}

  if (wallDrawActive) {
    if (activePointers.size >= 2) {
      view.mode = "none";
      return;
    }
    const wPos = screenToWorld(sx, sy);
    view.lastX = sx; view.lastY = sy;
    if (wallJoyPanMode) {
      view.mode = "pan";
    } else {
      view.mode = "none";
      setWallCursorFromTap(wPos);
    }
    return;
  }

  if (activePointers.size >= 2) {
    if (view.mode === "drag_comp") autoSaveLastState();
    view.mode = "pinch"; view.dragTarget = null;
    const pm = getPinchMetrics();
    view.pinchDist = pm ? pm.dist : 0; pinchMidLast = pm ? pm.mid : null;
    return;
  }
  const wPos = screenToWorld(sx, sy);
  view.lastX = sx; view.lastY = sy;

  if (measureMode) { view.mode = "pan"; view.lastX = sx; view.lastY = sy; measureDown = { x: sx, y: sy }; return; }
  if (cpPointerDown(wPos)) { view.mode = "drag_cp"; return; }
  if (chPointerDown(wPos, e.shiftKey || e.ctrlKey || e.metaKey)) { view.mode = "drag_chpt"; return; }

  if (verticalWalls.length > 0) {
    const hitWall = findClickedWall(wPos, 5.5 / Math.max(0.7, view.zoom * 0.5));
    if (hitWall) {
      openWallEditPopup(hitWall.id);
      view.mode = "none";
      return;
    }
  }

  if (layers.elec && !layers.cleanBlueprint && geom && Array.isArray(geom.elecBoxes)) {
    for (let i = geom.elecBoxes.length - 1; i >= 0; i--) {
      const eb = geom.elecBoxes[i];
      if (wPos.x >= eb.xMin && wPos.x <= eb.xMax && wPos.y >= eb.yMin && wPos.y <= eb.yMax) {
        closeWallEditPopup();
        pushUndoSnapshot(); selectComp(eb.key, true); showCtxBar(eb.key);
        view.mode = "drag_comp"; view.dragTarget = eb.key; view.dragOffsetX = wPos.x - eb.cx; view.dragOffsetY = wPos.y - eb.cy;
        return;
      }
    }
  }
  hideCtxBar(); closeWallEditPopup(); view.mode = "pan";
});

canvas.addEventListener("pointermove", e => {
  const rect = canvas.getBoundingClientRect();
  const sx = e.clientX - rect.left, sy = e.clientY - rect.top;
  if (activePointers.has(e.pointerId)) activePointers.set(e.pointerId, { x: sx, y: sy });

  if (wallDrawActive) {
    const wPos = screenToWorld(sx, sy);
    if ($("cursorBadge")) $("cursorBadge").innerHTML = `X: <b>${wPos.x.toFixed(1)}</b> Y: <b>${wPos.y.toFixed(1)}</b> mm`;
    if (wallJoyPanMode && view.mode === "pan") {
      view.userAdjusted = true;
      view.panX += sx - view.lastX; view.panY += sy - view.lastY;
      view.lastX = sx; view.lastY = sy;
      renderCAD();
    }
    return;
  }

  if (activePointers.size >= 2) {
    const pm = getPinchMetrics();
    if (pm && view.pinchDist > 5 && pm.dist > 5) {
      view.userAdjusted = true;
      const { w, h } = getViewportSize();
      const prevZoom = view.zoom;
      const nextZoom = Math.max(0.25, Math.min(18, prevZoom * (pm.dist / view.pinchDist)));
      if (pinchMidLast) { view.panX += pm.mid.x - pinchMidLast.x; view.panY += pm.mid.y - pinchMidLast.y; }
      const cx = w / 2 + view.panX, cy = h / 2 + view.panY, scaleRatio = nextZoom / prevZoom;
      view.panX += (pm.mid.x - cx) * (1 - scaleRatio); view.panY += (pm.mid.y - cy) * (1 - scaleRatio);
      view.zoom = nextZoom; view.pinchDist = pm.dist; pinchMidLast = pm.mid;
      renderCAD();
    }
    return;
  }
  const wPos = screenToWorld(sx, sy);
  if ($("cursorBadge")) $("cursorBadge").innerHTML = `X: <b>${wPos.x.toFixed(1)}</b> Y: <b>${wPos.y.toFixed(1)}</b> mm`;
  if (view.mode === "drag_cp") { cpPointerMove(wPos, e.altKey); return; }
  if (view.mode === "drag_chpt") { chPointerMove(wPos, e.altKey); return; }
  if (view.mode === "drag_comp" && view.dragTarget) {
    let nx = Math.round(wPos.x - view.dragOffsetX), ny = Math.round(wPos.y - view.dragOffsetY);
    compSnapGuides = [];
    if (compSnapEnabled && !e.altKey) {
      const sn = computeCompSnap(view.dragTarget, wPos.x - view.dragOffsetX, wPos.y - view.dragOffsetY);
      if (sn.guides.length) {
        compSnapGuides = sn.guides;
        if (sn.guides.some(g => g.axis === "x")) nx = +sn.cx.toFixed(1);
        if (sn.guides.some(g => g.axis === "y")) ny = +sn.cy.toFixed(1);
      }
    }
    compTransform[view.dragTarget].x = nx;
    compTransform[view.dragTarget].y = ny;
    asmApplyConstraints(view.dragTarget);
    computeGeometry(); selectComp(view.dragTarget, true);
  } else if (view.mode === "pan") {
    view.userAdjusted = true;
    view.panX += sx - view.lastX; view.panY += sy - view.lastY;
    view.lastX = sx; view.lastY = sy;
    renderCAD();
  }
});

function handlePointerEnd(e) {
  activePointers.delete(e.pointerId);
  if (wallDrawActive) {
    view.mode = "none";
    return;
  }
  if (activePointers.size === 1) {
    const rem = [...activePointers.values()][0];
    view.mode = "pan"; view.lastX = rem.x; view.lastY = rem.y; view.pinchDist = 0; pinchMidLast = null;
    return;
  }
  if (view.mode === "drag_cp") { cpPointerUp(); view.mode = "none"; return; }
  if (view.mode === "drag_chpt") { chPointerUp(); view.mode = "none"; return; }
  if (view.mode === "drag_comp") { compSnapGuides = []; autoSaveLastState(); }
  view.mode = "none"; view.dragTarget = null; view.pinchDist = 0; pinchMidLast = null;
}
canvas.addEventListener("pointerup", handlePointerEnd);
canvas.addEventListener("pointercancel", handlePointerEnd);
canvas.addEventListener("wheel", e => { e.preventDefault(); if (!wallDrawActive) stepZoom(e.deltaY > 0 ? 0.9 : 1.11); }, { passive: false });

/* ============================================================================
   GAMBAR SASIS BEBAS (CUSTOM OUTLINE)
   Kontur sasis digambar sendiri titik demi titik (D-Pad / ketuk kanvas, sama seperti Gambar Dinding),
   lalu titiknya bisa diseret, disisipi, dihapus, atau diketik koordinatnya. Bentuk standar tidak berubah.
   customChassisPoly = titik kontur (mm), selalu berpusat di bounding box = (0,0), urutan CCW.
   ============================================================================ */
function chPolyValid(p) { return Array.isArray(p) && p.length >= 3 && p.every(q => q && Number.isFinite(q.x) && Number.isFinite(q.y)); }
function chPolyBBox(p) {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  p.forEach(q => { x0 = Math.min(x0, q.x); x1 = Math.max(x1, q.x); y0 = Math.min(y0, q.y); y1 = Math.max(y1, q.y); });
  return { x0, y0, x1, y1 };
}
function chPolyArea(p) { let a = 0; for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length]; a += u.x * v.y - v.x * u.y; } return a / 2; }
function chCleanPoly(src) {
  const out = [];
  src.forEach(q => { const pt = { x: +(+q.x).toFixed(3), y: +(+q.y).toFixed(3) }, last = out[out.length - 1]; if (!last || Math.hypot(pt.x - last.x, pt.y - last.y) > 0.05) out.push(pt); });
  while (out.length > 1 && Math.hypot(out[0].x - out[out.length - 1].x, out[0].y - out[out.length - 1].y) <= 0.05) out.pop();
  if (chPolyArea(out) < 0) out.reverse();   // CCW: dibutuhkan pembuat coakan ban
  return out;
}
/* Fillet generik: bulatkan setiap titik dengan radius r (dibatasi 45% panjang sisi terpendek di sekitarnya) */
function chFilletPoly(pts, r, only = null, chamfer = false) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    if (only && !only.has(i)) { out.push(p1); continue; }
    let v1x = p0.x - p1.x, v1y = p0.y - p1.y, v2x = p2.x - p1.x, v2y = p2.y - p1.y;
    const l1 = Math.hypot(v1x, v1y), l2 = Math.hypot(v2x, v2y);
    if (l1 < 1e-6 || l2 < 1e-6) { out.push(p1); continue; }
    v1x /= l1; v1y /= l1; v2x /= l2; v2y /= l2;
    const ang = Math.acos(Math.max(-1, Math.min(1, v1x * v2x + v1y * v2y)));
    if (ang > Math.PI - 0.06 || ang < 0.06) { out.push(p1); continue; }
    if (chamfer) { const t = Math.min(r, 0.45 * Math.min(l1, l2)); out.push({ x: +(p1.x + v1x * t).toFixed(3), y: +(p1.y + v1y * t).toFixed(3) }, { x: +(p1.x + v2x * t).toFixed(3), y: +(p1.y + v2y * t).toFixed(3) }); continue; }
    const tanH = Math.tan(ang / 2), t = Math.min(r / tanH, 0.45 * Math.min(l1, l2)), rr = t * tanH;
    const a = { x: p1.x + v1x * t, y: p1.y + v1y * t }, b = { x: p1.x + v2x * t, y: p1.y + v2y * t };
    let bx = v1x + v2x, by = v1y + v2y; const bl = Math.hypot(bx, by); bx /= bl; by /= bl;
    const cd = rr / Math.sin(ang / 2), c = { x: p1.x + bx * cd, y: p1.y + by * cd };
    const a0 = Math.atan2(a.y - c.y, a.x - c.x), a1 = Math.atan2(b.y - c.y, b.x - c.x);
    let d = a1 - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const steps = Math.max(2, Math.ceil(Math.abs(d) / 0.26));
    for (let s = 0; s <= steps; s++) { const an = a0 + d * s / steps; out.push({ x: +(c.x + Math.cos(an) * rr).toFixed(3), y: +(c.y + Math.sin(an) * rr).toFixed(3) }); }
  }
  return out;
}
function chSyncSizeInputs() {
  if (!chPolyValid(customChassisPoly)) return;
  const bb = chPolyBBox(customChassisPoly);
  $("chassisWidth").value = +(bb.x1 - bb.x0).toFixed(2);
  $("chassisLength").value = +(bb.y1 - bb.y0).toFixed(2);
}
/* Pusatkan kontur ke (0,0). Dinding vertikal dan komponen elektronik ikut digeser sebesar yang sama supaya posisi relatifnya tetap. */
function chRecenter() {
  if (!chPolyValid(customChassisPoly)) return { dx: 0, dy: 0 };
  const bb = chPolyBBox(customChassisPoly), cx = +((bb.x0 + bb.x1) / 2).toFixed(3), cy = +((bb.y0 + bb.y1) / 2).toFixed(3);
  if (Math.abs(cx) < 0.005 && Math.abs(cy) < 0.005) return { dx: 0, dy: 0 };
  customChassisPoly.forEach(q => { q.x = +(q.x - cx).toFixed(3); q.y = +(q.y - cy).toFixed(3); });
  verticalWalls.forEach(w => (w.points || []).forEach(q => { q.x = +(q.x - cx).toFixed(3); q.y = +(q.y - cy).toFixed(3); }));
  cpShift(-cx, -cy);
  ["battery", "mcu", "driver", "driver2", "reg"].forEach(k => { const t = compTransform[k]; if (t) { t.x = +(t.x - cx).toFixed(2); t.y = +(t.y - cy).toFixed(2); } });
  return { dx: -cx, dy: -cy };
}
/* Mengubah Panjang/Lebar di kolom input pada bentuk Gambar Bebas = menskalakan kontur */
function chScaleIfSizeEdited() {
  if (!$("chassisShape") || $("chassisShape").value !== "custom" || !chPolyValid(customChassisPoly)) return;
  const bb = chPolyBBox(customChassisPoly), bw = bb.x1 - bb.x0, bl = bb.y1 - bb.y0;
  const W = parseFloat($("chassisWidth").value), L = parseFloat($("chassisLength").value);
  let sx = 1, sy = 1;
  if (Number.isFinite(W) && W >= 60 && W <= 400 && Math.abs(W - bw) > 0.06 && bw > 1) sx = W / bw;
  if (Number.isFinite(L) && L >= 60 && L <= 400 && Math.abs(L - bl) > 0.06 && bl > 1) sy = L / bl;
  if (sx === 1 && sy === 1) return;
  const cx = (bb.x0 + bb.x1) / 2, cy = (bb.y0 + bb.y1) / 2;
  customChassisPoly.forEach(q => { q.x = +(cx + (q.x - cx) * sx).toFixed(3); q.y = +(cy + (q.y - cy) * sy).toFixed(3); });
}
function chCommit(recenter = true) {
  if (customChassisConstraints.length && chPolyValid(customChassisPoly)) {
    const solved = gcSolveConstraints(customChassisPoly, customChassisConstraints);
    if (solved.ok && chPolyValid(solved.points) && !lfPolySelfIntersects(solved.points)) customChassisPoly = solved.points.map(q => ({ x:+q.x.toFixed(3), y:+q.y.toFixed(3) }));
    else showToast("⚠️ Edit belum memenuhi geometric constraint. Gunakan Terapkan atau koreksi constraint.");
  }
  if (recenter) chRecenter();
  chSyncSizeInputs();
  dxfFreshStart = false;
  readInputs(); computeGeometry(); chRefreshPointUI(); renderCAD(); autoSaveLastState();
}

/* ---- Mode gambar (memakai D-Pad yang sama dengan Gambar Dinding) ---- */
function chToggleGrid() {
  chGridSnap = !chGridSnap;
  const b = $("chGridBtn"); if (b) b.classList.toggle("active", chGridSnap);
  if (chGridSnap) { const g = wallGridStep || 5; wallCursor = { x: Math.round(wallCursor.x / g) * g, y: Math.round(wallCursor.y / g) * g }; }
  showToast(chGridSnap ? `▦ Snap Grid aktif (${wallGridStep} mm). Ubah ukuran di pilihan step.` : "Snap Grid mati: titik bebas (0,1 mm).");
  updateWallJoyUI(); renderCAD();
}
function chGridRound(v) { const g = wallGridStep || 5; return +(Math.round(v / g) * g).toFixed(3); }
function chMirrorMode() { const el = $("chMirrorMode"); return el ? el.value : "none"; }
function chMinPts() { return chMirrorMode() === "none" ? 3 : 2; }
/* Garis simetri = garis tengah sasis: sumbu Y (x = 0) untuk "vertical", sumbu X (y = 0) untuk "horizontal". Rantai terbuka digandakan lalu disambung menjadi kontur utuh. */
function chMirrorOutline(chain, mode) {
  const mx = q => ({ x: -q.x, y: q.y }), my = q => ({ x: q.x, y: -q.y });
  const copy = chain.map(q => ({ x: q.x, y: q.y }));
  if (mode === "vertical") return copy.concat(chain.map(mx).reverse());
  if (mode === "horizontal") return copy.concat(chain.map(my).reverse());
  if (mode === "both") { const half = copy.concat(chain.map(mx).reverse()); return half.concat(half.map(my).reverse()); }
  return copy;
}
function chMirrorChanged() {
  if (!chDrawActive) return;
  const ok = wallDraftPoints.length >= chMinPts();
  $("wallJoyBuildBtn").disabled = !ok;
  $("wallJoyBuildBtn").textContent = chMirrorMode() === "none" ? "✓ Tutup & Bangun" : "✓ Mirror & Bangun";
  const hint = { none: "", vertical: "Gambar satu sisi (kiri atau kanan). Sisi lainnya dibuat otomatis (mirror terhadap sumbu Y).", horizontal: "Gambar separuh atas atau bawah. Separuh lainnya dibuat otomatis (mirror terhadap sumbu X).", both: "Gambar satu kuadran. Tiga kuadran lainnya dibuat otomatis (mirror sumbu X dan Y)." }[chMirrorMode()];
  if (hint) showToast("🪞 " + hint);
  updateWallJoyUI(); renderCAD();
}
function chSnapDraft(pt, tol) {
  const pts = wallDraftPoints, mm = chMirrorMode();
  if (mm !== "none") {   // titik di sumbu simetri menempel ke sumbu supaya kontur menyatu rapat
    const o = { x: pt.x, y: pt.y, hit: false };
    if ((mm === "vertical" || mm === "both") && Math.abs(pt.x) <= tol) { o.x = 0; o.hit = true; }
    if ((mm === "horizontal" || mm === "both") && Math.abs(pt.y) <= tol) { o.y = 0; o.hit = true; }
    if (o.hit) return o;
  }
  if (mm === "none") { /* penutupan ke titik awal hanya untuk mode tanpa mirror */ }
  if (mm === "none" && pts.length >= 3 && Math.hypot(pt.x - pts[0].x, pt.y - pts[0].y) <= tol * 1.6) return { x: pts[0].x, y: pts[0].y, hit: true };
  let x = pt.x, y = pt.y, hit = false, bx = tol, by = tol;
  pts.forEach(q => {
    if (Math.abs(q.x - pt.x) < bx) { bx = Math.abs(q.x - pt.x); x = q.x; hit = true; }
    if (Math.abs(q.y - pt.y) < by) { by = Math.abs(q.y - pt.y); y = q.y; hit = true; }
  });
  return { x, y, hit };
}
function startChassisDraw() {
  closeWallEditPopup(); hideCtxBar();
  if (window.innerWidth < 768 && !mobileSheetCollapsed) setMobileSheetCollapsed(true);
  chDrawActive = true; wallDrawActive = true; wallJoyPanMode = false; wallDraftPoints = []; wallDraftAligns = [];
  wallCursor = { x: 0, y: 0 }; wallSnappedActive = false; wallSnapSegment = null;
  canvas.classList.add("wall-tap-mode");
  $("wallPanModeBtn").classList.remove("active");
  $("wallJoyPad").classList.add("visible");
  $("wallJoyBuildBtn").disabled = true; $("wallJoyBuildBtn").textContent = chMirrorMode() === "none" ? "✓ Tutup & Bangun" : "✓ Mirror & Bangun";
  if ($("chGridBtn")) { $("chGridBtn").style.display = ""; $("chGridBtn").classList.toggle("active", chGridSnap); } if ($("chMirrorRow")) $("chMirrorRow").style.display = "flex"; const am = document.querySelector("#wallJoyPad .wall-align-mini"); if (am) am.style.display = "none";
  $("wallUndoBtn").disabled = true; $("wallCancelBtn").disabled = false;
  updateWallJoyUI(); renderCAD();
  showToast("✏️ Gambar sasis: ketuk titik di kanvas, tekan OK untuk mengunci. Ketuk titik pertama (atau Tutup & Bangun) untuk menutup kontur.");
}
function chConfirmPoint() {
  const pts = wallDraftPoints, last = pts[pts.length - 1];
  if (chMirrorMode() === "none" && pts.length >= 3 && Math.hypot(pts[0].x - wallCursor.x, pts[0].y - wallCursor.y) < 1.5) { chFinishDraw(); return; }
  if (last && Math.hypot(last.x - wallCursor.x, last.y - wallCursor.y) < 0.2) { showToast("⚠️ Titik sama dengan titik sebelumnya."); return; }
  pts.push({ x: wallCursor.x, y: wallCursor.y });
  $("wallJoyBuildBtn").disabled = pts.length < chMinPts(); $("wallUndoBtn").disabled = false;
  updateWallJoyUI(); renderCAD();
  showToast(`✓ Titik sasis #${pts.length} dikunci (${wallCursor.x}, ${wallCursor.y})`);
}
function chUndoPoint() {
  wallDraftPoints.pop();
  $("wallJoyBuildBtn").disabled = wallDraftPoints.length < chMinPts(); $("wallUndoBtn").disabled = wallDraftPoints.length === 0;
  updateWallJoyUI(); renderCAD();
}
function chFinishDraw() {
  const mm = chMirrorMode();
  if (wallDraftPoints.length < chMinPts()) { showToast(mm === "none" ? "⚠️ Minimal 3 titik untuk membentuk sasis." : "⚠️ Minimal 2 titik untuk di-mirror."); return; }
  const dp = wallDraftPoints, side = (k, v) => dp.every(q => q[k] >= -0.05) || dp.every(q => q[k] <= 0.05);
  if (((mm === "vertical" || mm === "both") && !side("x", 0)) || ((mm === "horizontal" || mm === "both") && !side("y", 0))) {
    showToast("⚠️ Semua titik harus berada di satu sisi garis simetri (boleh tepat di sumbu). Undo titik yang melewati sumbu."); return;
  }
  const poly = chCleanPoly(chMirrorOutline(wallDraftPoints, mm));
  if (poly.length < 3 || Math.abs(chPolyArea(poly)) < 100) { showToast("⚠️ Luas kontur terlalu kecil."); return; }
  if (lfPolySelfIntersects(poly)) { showToast(mm === "none" ? "⚠️ Garis kontur saling bersilangan. Hapus titik terakhir (Undo) lalu perbaiki." : "⚠️ Hasil mirror bersilangan: titik tidak boleh melewati sumbu simetri. Hapus titik terakhir (Undo) lalu perbaiki."); return; }
  pushUndoSnapshot();
  customChassisPoly = poly; customChassisConstraints = []; chSelPt = 0; chBlank = false;
  $("chassisShape").value = "custom";
  cancelWallDraw();
  chCommit(true); fitView(true);
  showToast(`✏️ Sasis gambar bebas dibuat: ${poly.length} titik. Seret titik untuk mengedit.`);
}
function chResetToStandard() {
  pushUndoSnapshot();
  customChassisPoly = null; customChassisConstraints = []; chSelPt = -1; chSel = new Set();
  $("chassisShape").value = "chamfer";
  onShapeSelect();
}

/* ---- 2D geometric constraints for custom chassis polyline ---- */
const GC_TYPES = {
  coincidence: "Coincident (titik sama)", horizontal: "Horizontal", vertical: "Vertical",
  parallel: "Parallel", perpendicular: "Perpendicular", equal: "Equal length",
  tangent: "Tangent (garis lurus)", dimension: "Driving dimension (panjang sisi)"
};
function gcWrapAngle(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }
function gcSeg(P, i) { const a=P[i], b=P[(i+1)%P.length], dx=b.x-a.x, dy=b.y-a.y; return {a,b,dx,dy,len:Math.hypot(dx,dy),angle:Math.atan2(dy,dx)}; }
function gcSetSegAngle(seg, angle) { const h=seg.len/2, mx=(seg.a.x+seg.b.x)/2, my=(seg.a.y+seg.b.y)/2, dx=Math.cos(angle)*h, dy=Math.sin(angle)*h; seg.a.x=mx-dx; seg.a.y=my-dy; seg.b.x=mx+dx; seg.b.y=my+dy; }
function gcResidual(P, c) {
  const s1=gcSeg(P,c.a), s2=gcSeg(P,c.c);
  if (c.type === "coincidence") return Math.hypot(P[c.a].x-P[c.c].x,P[c.a].y-P[c.c].y);
  if (c.type === "horizontal") return Math.abs(s1.dy);
  if (c.type === "vertical") return Math.abs(s1.dx);
  if (c.type === "dimension") return Math.abs(s1.len-Number(c.value));
  if (c.type === "equal") return Math.abs(s1.len-s2.len);
  if (c.type === "parallel" || c.type === "tangent") return Math.abs(Math.sin(gcWrapAngle(s2.angle-s1.angle)))*Math.max(s1.len,s2.len,1);
  if (c.type === "perpendicular") return Math.abs(Math.cos(s2.angle-s1.angle))*Math.max(s1.len,s2.len,1);
  return Infinity;
}
function gcProject(P,c) {
  const s1=gcSeg(P,c.a), s2=gcSeg(P,c.c);
  if (c.type === "coincidence") { const x=(P[c.a].x+P[c.c].x)/2, y=(P[c.a].y+P[c.c].y)/2; P[c.a].x=P[c.c].x=x; P[c.a].y=P[c.c].y=y; return; }
  if (c.type === "horizontal") { const y=(s1.a.y+s1.b.y)/2; s1.a.y=s1.b.y=y; return; }
  if (c.type === "vertical") { const x=(s1.a.x+s1.b.x)/2; s1.a.x=s1.b.x=x; return; }
  if (c.type === "dimension") { const target=Number(c.value), angle=s1.len>1e-9?s1.angle:0, h=target/2, mx=(s1.a.x+s1.b.x)/2, my=(s1.a.y+s1.b.y)/2, dx=Math.cos(angle)*h, dy=Math.sin(angle)*h; s1.a.x=mx-dx; s1.a.y=my-dy; s1.b.x=mx+dx; s1.b.y=my+dy; return; }
  if (c.type === "equal") { const target=(s1.len+s2.len)/2; [s1,s2].forEach(s=>{ if(s.len>1e-9){const mx=(s.a.x+s.b.x)/2,my=(s.a.y+s.b.y)/2,h=target/2,ux=s.dx/s.len,uy=s.dy/s.len;s.a.x=mx-ux*h;s.a.y=my-uy*h;s.b.x=mx+ux*h;s.b.y=my+uy*h;} }); return; }
  if (c.type === "parallel") { let d=gcWrapAngle(s2.angle-s1.angle); if(Math.abs(d)>Math.PI/2) d=gcWrapAngle(d-Math.PI); const mid=s1.angle+d/2; gcSetSegAngle(s1,mid); gcSetSegAngle(s2,mid); return; }
  if (c.type === "tangent") {
    const n=P.length, delta=gcWrapAngle(s2.angle-s1.angle), mid=s1.angle+delta/2, u=Math.cos(mid), v=Math.sin(mid);
    if ((c.a+1)%n===c.c) { const x=P[c.c].x,y=P[c.c].y; s1.a.x=x-u*s1.len;s1.a.y=y-v*s1.len;s2.b.x=x+u*s2.len;s2.b.y=y+v*s2.len; }
    else if ((c.c+1)%n===c.a) { const x=P[c.a].x,y=P[c.a].y; s2.a.x=x-u*s2.len;s2.a.y=y-v*s2.len;s1.b.x=x+u*s1.len;s1.b.y=y+v*s1.len; }
    return;
  }
  if (c.type === "perpendicular") { let e=gcWrapAngle(s2.angle-s1.angle-Math.PI/2); const a1=s1.angle+e/2, a2=s2.angle-e/2; gcSetSegAngle(s1,a1); gcSetSegAngle(s2,a2); }
}
function gcSolveConstraints(points,constraints,maxIter=160,tol=0.01) {
  const P=points.map(q=>({x:Number(q.x),y:Number(q.y)}));
  if(P.length<3 || P.some(q=>!Number.isFinite(q.x)||!Number.isFinite(q.y))) return {ok:false,reason:"Geometri tidak valid."};
  for(const c of constraints){ if(!c || !Object.hasOwn(GC_TYPES,c.type) || !Number.isInteger(c.a)||!Number.isInteger(c.c)||c.a<0||c.c<0||c.a>=P.length||c.c>=P.length) return {ok:false,reason:"Referensi constraint tidak valid."}; if(["parallel","perpendicular","equal","tangent"].includes(c.type) && c.a===c.c) return {ok:false,reason:"Constraint membutuhkan dua sisi berbeda."}; if(c.type==="tangent" && ( (c.a+1)%P.length!==c.c && (c.c+1)%P.length!==c.a )) return {ok:false,reason:"Tangent polyline hanya didukung untuk dua sisi yang bertemu pada satu vertex."}; if(c.type==="coincidence"&&c.a===c.c) return {ok:false,reason:"Pilih dua titik berbeda."}; if(c.type==="dimension"&&(!(Number(c.value)>0)||!Number.isFinite(Number(c.value)))) return {ok:false,reason:"Dimensi harus lebih besar dari nol."}; }
  let residual=Infinity,iter=0;
  for(;iter<maxIter;iter++){ for(const c of constraints) gcProject(P,c); residual=constraints.reduce((m,c)=>Math.max(m,gcResidual(P,c)),0); if(residual<=tol) break; }
  return {ok:residual<=tol,points:P,residual,iterations:iter+1,reason:residual<=tol?"":`Constraint tidak konvergen (sisa ${residual.toFixed(3)} mm).`};
}
function gcRefreshUI() {
  const a=$("gcPointA"), c=$("gcPointC"), list=$("gcConstraintList"), type=$("gcType"), val=$("gcValue");
  if(!a||!c||!list) return;
  const n=customChassisPoly&&customChassisPoly.length||0, opts=Array.from({length:n},(_,i)=>`<option value="${i}">P${i+1}</option>`).join(""), oldA=a.value,oldC=c.value;
  a.innerHTML=opts;c.innerHTML=opts;if(n){a.value=String(Math.min(Number(oldA)||0,n-1));c.value=String(Math.min(Number(oldC)||Math.min(1,n-1),n-1));}
  const t=type?type.value:"coincidence", one=["horizontal","vertical","dimension"].includes(t), coinc=t==="coincidence";
  if(c)c.disabled=one;
  const lab=$("gcPointCLabel");if(lab)lab.textContent=coinc?"Titik kedua":"Sisi kedua (mulai titik)";
  const vr=$("gcValueRow");if(vr)vr.style.display=t==="dimension"?"block":"none";
  list.innerHTML=(customChassisConstraints||[]).map((q,i)=>{const name=GC_TYPES[q.type]||q.type, detail=q.type==="coincidence"?`P${q.a+1} = P${q.c+1}`:["horizontal","vertical","dimension"].includes(q.type)?`P${q.a+1} → P${(q.a+1)%n+1}${q.type==="dimension"?` = ${q.value} mm`:""}`:`Sisi P${q.a+1}–P${(q.a+1)%n+1} ↔ P${q.c+1}–P${(q.c+1)%n+1}`;return `<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;padding:5px 0;border-bottom:1px solid var(--border);font-size:11px;"><span><b>${name}</b><br><span style="color:var(--text-muted)">${detail}</span></span><button type="button" class="btn" style="padding:3px 7px;min-width:28px;" onclick="gcRemoveConstraint(${i})" aria-label="Hapus constraint ${i+1}">×</button></div>`;}).join("")||`<div style="font-size:11px;color:var(--text-muted)">Belum ada constraint.</div>`;
}
function gcTypeChanged(){gcRefreshUI();}
function gcAddConstraint(){
  if(!chPolyValid(customChassisPoly))return showToast("⚠️ Buat kontur sasis bebas terlebih dahulu.");
  const type=$("gcType").value,a=Number($("gcPointA").value),c=Number($("gcPointC").value),value=type==="dimension"?Number($("gcValue").value):null;
  const one=["horizontal","vertical","dimension"].includes(type);
  if(!Number.isInteger(a)||a<0||a>=customChassisPoly.length||(!one&&(!Number.isInteger(c)||c<0||c>=customChassisPoly.length)))return showToast("⚠️ Pilihan titik/sisi tidak valid.");
  if(!one&&a===c)return showToast("⚠️ Pilih referensi yang berbeda.");
  if(type==="tangent" && ( (a+1)%customChassisPoly.length!==c && (c+1)%customChassisPoly.length!==a ))return showToast("⚠️ Tangent polyline harus memakai dua sisi yang bertemu pada satu titik.");
  if(type==="dimension"&&(!(value>0)||!Number.isFinite(value)||value>2000))return showToast("⚠️ Dimensi harus 0–2000 mm.");
  const item={type,a,c:one?a:c,value};
  if(["parallel","perpendicular","equal","tangent"].includes(type)&&Math.hypot(customChassisPoly[(a+1)%customChassisPoly.length].x-customChassisPoly[a].x,customChassisPoly[(a+1)%customChassisPoly.length].y-customChassisPoly[a].y)<0.01)return showToast("⚠️ Sisi pertama terlalu pendek.");
  pushUndoSnapshot();customChassisConstraints.push(item);gcRefreshUI();showToast("Constraint ditambahkan. Tekan Terapkan untuk menyelesaikan geometri.");autoSaveLastState();
}
function gcRemoveConstraint(i){if(!Number.isInteger(i)||!customChassisConstraints[i])return;pushUndoSnapshot();customChassisConstraints.splice(i,1);gcRefreshUI();autoSaveLastState();}
function gcClearConstraints(){if(!customChassisConstraints.length)return;pushUndoSnapshot();customChassisConstraints=[];gcRefreshUI();autoSaveLastState();showToast("Semua geometric constraint dihapus.");}
function gcApplyConstraints(){
  if(!chPolyValid(customChassisPoly))return showToast("⚠️ Kontur sasis belum tersedia.");
  if(!customChassisConstraints.length)return showToast("Belum ada constraint untuk diterapkan.");
  const result=gcSolveConstraints(customChassisPoly,customChassisConstraints);
  if(!result.ok)return showToast("⚠️ "+result.reason+" Periksa constraint yang saling bertentangan.");
  if(!chPolyValid(result.points)||lfPolySelfIntersects(result.points)||Math.abs(chPolyArea(result.points))<100)return showToast("⚠️ Solusi membuat kontur invalid/bersilangan. Geometri tidak diubah.");
  pushUndoSnapshot();customChassisPoly=result.points.map(q=>({x:+q.x.toFixed(3),y:+q.y.toFixed(3)}));chCommit(true);gcRefreshUI();showToast(`✓ ${customChassisConstraints.length} constraint diterapkan (${result.iterations} iterasi, residual ${result.residual.toFixed(3)} mm).`);
}
function gcClearForTopologyChange(){if(customChassisConstraints.length){customChassisConstraints=[];showToast("Constraint dihapus karena jumlah/urutan titik kontur berubah.");}}

/* ---- Edit titik ---- */
function chRefreshPointUI() {
  const sel = $("chPtSelect"), st = $("chStatus");
  if (!sel || !st) return;
  const ok = chPolyValid(customChassisPoly);
  if (!ok) { sel.innerHTML = ""; st.textContent = chDrawActive ? "Mode gambar aktif…" : "Belum ada kontur. Tekan ✏️ Gambar Sasis."; gcRefreshUI(); return; }
  if (chSelPt < 0 || chSelPt >= customChassisPoly.length) chSelPt = Math.max(0, Math.min(chSelPt, customChassisPoly.length - 1));
  sel.innerHTML = customChassisPoly.map((q, i) => `<option value="${i}" ${i === chSelPt ? "selected" : ""}>P${i + 1}  (${q.x.toFixed(1)}, ${q.y.toFixed(1)})</option>`).join("");
  const q = customChassisPoly[chSelPt];
  if (q && document.activeElement !== $("chPtX")) $("chPtX").value = q.x;
  if (q && document.activeElement !== $("chPtY")) $("chPtY").value = q.y;
  const bb = chPolyBBox(customChassisPoly), bad = lfPolySelfIntersects(customChassisPoly);
  st.textContent = `${customChassisPoly.length} titik${chSel.size ? " (" + chSel.size + " dipilih)" : ""} • ${(bb.x1 - bb.x0).toFixed(1)} × ${(bb.y1 - bb.y0).toFixed(1)} mm • luas ${(Math.abs(chPolyArea(customChassisPoly)) / 100).toFixed(1)} cm²`
    + (bad ? " • ⚠️ garis kontur bersilangan, perbaiki posisi titik." : " • Coakan ban otomatis dibuat di tepi kontur yang sejajar sumbu roda (X = ±lebar/2)."), gcRefreshUI();
}
function chSelectPoint(v) { chSelPt = parseInt(v) || 0; chSel = new Set([chSelPt]); chRefreshPointUI(); renderCAD(); }
function chPtInput() {
  if (!chPolyValid(customChassisPoly)) return;
  const x = parseFloat($("chPtX").value), y = parseFloat($("chPtY").value);
  if (!Number.isFinite(x) || !Number.isFinite(y)) return;
  pushUndoSnapshot();
  customChassisPoly[chSelPt] = { x: +x.toFixed(3), y: +y.toFixed(3) };
  chCommit(true);
}
function chInsertPoint() {
  if (!chPolyValid(customChassisPoly)) return;
  pushUndoSnapshot();
  const a = customChassisPoly[chSelPt], b = customChassisPoly[(chSelPt + 1) % customChassisPoly.length];
  gcClearForTopologyChange();
  customChassisPoly.splice(chSelPt + 1, 0, { x: +((a.x + b.x) / 2).toFixed(3), y: +((a.y + b.y) / 2).toFixed(3) });
  chSelPt += 1; chSel = new Set([chSelPt]); chCommit(false);
  showToast("＋ Titik disisipkan di tengah sisi. Seret ke posisi yang diinginkan.");
}
function chDeletePoint() { chDeleteSelected(); }

/* ---- Alat edit polyline: pilih, hapus, putar, mirror, trim, fillet, chamfer ---- */
function chToggleMulti() { chMulti = !chMulti; const b = $("chMultiBtn"); if (b) b.classList.toggle("active", chMulti); showToast(chMulti ? "☑ Multi-Pilih aktif: ketuk titik/garis untuk menambah atau mengurangi pilihan." : "Multi-Pilih mati."); }
function chSelectAll() { if (!chPolyValid(customChassisPoly)) return; chSel = new Set(customChassisPoly.map((_, i) => i)); chRefreshPointUI(); renderCAD(); }
function chClearSel() { chSel = new Set(chSelPt >= 0 ? [] : []); chRefreshPointUI(); renderCAD(); }
function chSelIdx() { return [...chSel].filter(i => chPolyValid(customChassisPoly) && i < customChassisPoly.length).sort((a, b) => a - b); }
/* Terapkan hasil edit: bersihkan, validasi bersilang, simpan, hitung ulang */
function chApplyEdit(newPts, msg) {
  const poly = chCleanPoly(newPts);
  if (poly.length < 3 || Math.abs(chPolyArea(poly)) < 100) { showToast("⚠️ Hasil edit terlalu kecil / kurang dari 3 titik. Dibatalkan."); return false; }
  pushUndoSnapshot();
  if (poly.length !== customChassisPoly.length) gcClearForTopologyChange();
  customChassisPoly = poly; chSel = new Set(); chSelPt = Math.min(Math.max(chSelPt, 0), poly.length - 1);
  chCommit(true);
  showToast(lfPolySelfIntersects(poly) ? "⚠️ Hasil edit membuat garis kontur bersilangan. Perbaiki atau Undo." : msg);
  return true;
}
function chDeleteSelected() {
  if (!chPolyValid(customChassisPoly)) return;
  const sel = chSelIdx(); if (!sel.length) sel.push(chSelPt);
  if (customChassisPoly.length - sel.length < 3) { showToast("⚠️ Sasis minimal punya 3 titik."); return; }
  const keep = customChassisPoly.filter((_, i) => !sel.includes(i));
  chSelPt = Math.max(0, Math.min(sel[0] - 1, keep.length - 1));
  chApplyEdit(keep, `🗑 ${sel.length} titik dihapus.`);
}
function chRotate(sign) {
  if (!chPolyValid(customChassisPoly)) return;
  const deg = parseFloat($("chRotAng").value); if (!Number.isFinite(deg) || !deg) { showToast("⚠️ Isi sudut putar (derajat)."); return; }
  const sel = chSelIdx(), all = !sel.length, set = new Set(all ? customChassisPoly.map((_, i) => i) : sel);
  let cx = 0, cy = 0;
  if (!all) { set.forEach(i => { cx += customChassisPoly[i].x; cy += customChassisPoly[i].y; }); cx /= set.size; cy /= set.size; }   // pivot: pusat titik terpilih (seluruh kontur: pusat 0,0)
  const a = sign * deg * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a);
  const out = customChassisPoly.map((q, i) => set.has(i) ? { x: cx + (q.x - cx) * c - (q.y - cy) * sn, y: cy + (q.x - cx) * sn + (q.y - cy) * c } : { x: q.x, y: q.y });
  chApplyEdit(out, `⟳ ${all ? "Seluruh kontur" : set.size + " titik"} diputar ${sign * deg}°.`);
}
function chMirror(axis) {   // axis "x": kiri↔kanan (x → −x), "y": atas↔bawah (y → −y). Sumbu = garis tengah sasis.
  if (!chPolyValid(customChassisPoly)) return;
  const sel = chSelIdx(), all = !sel.length, set = new Set(all ? customChassisPoly.map((_, i) => i) : sel);
  const out = customChassisPoly.map((q, i) => set.has(i) ? { x: axis === "x" ? -q.x : q.x, y: axis === "y" ? -q.y : q.y } : { x: q.x, y: q.y });
  chApplyEdit(out, `⇋ ${all ? "Seluruh kontur" : set.size + " titik"} di-mirror terhadap sumbu ${axis === "x" ? "Y (kiri↔kanan)" : "X (atas↔bawah)"}.`);
}
function chFilletSel(chamfer) {
  if (!chPolyValid(customChassisPoly)) return;
  const r = parseFloat($("chFilRad").value); if (!Number.isFinite(r) || r <= 0) { showToast("⚠️ Isi radius/jarak > 0 mm."); return; }
  const sel = chSelIdx(), only = sel.length ? new Set(sel) : null;
  chApplyEdit(chFilletPoly(customChassisPoly, r, only, chamfer), `${chamfer ? "◣ Chamfer" : "⌒ Fillet"} ${r} mm diterapkan pada ${only ? only.size + " titik" : "semua titik"}.`);
}
function chTrimSeg() {
  if (!chPolyValid(customChassisPoly)) return;
  const P = customChassisPoly, n = P.length, sel = chSelIdx();
  let i = -1;
  for (const k of sel) if (sel.includes((k + 1) % n)) { i = k; break; }
  if (i < 0) { showToast("⚠️ Pilih satu garis (ketuk garis di kanvas) untuk di-trim."); return; }
  const p0 = P[(i - 1 + n) % n], p1 = P[i], p2 = P[(i + 1) % n], p3 = P[(i + 2) % n];
  // trim sisi: hapus garis terpilih, lalu perpanjang/potong dua garis tetangga sampai bertemu
  const d1x = p1.x - p0.x, d1y = p1.y - p0.y, d2x = p3.x - p2.x, d2y = p3.y - p2.y, den = d1x * d2y - d1y * d2x;
  let out;
  if (Math.abs(den) > 1e-6 && n >= 4) {
    const t = ((p2.x - p0.x) * d2y - (p2.y - p0.y) * d2x) / den, X = { x: p0.x + d1x * t, y: p0.y + d1y * t };
    out = []; P.forEach((q, k) => { if (k === i) out.push(X); else if (k !== (i + 1) % n) out.push({ x: q.x, y: q.y }); });
  } else if (n >= 5) { out = P.filter((_, k) => k !== i && k !== (i + 1) % n).map(q => ({ x: q.x, y: q.y })); }
  else { showToast("⚠️ Trim tidak mungkin: sisa titik kurang dari 3."); return; }
  chApplyEdit(out, "✂ Garis di-trim: dua garis tetangga disambung di titik potongnya.");
}

let chDragState = null;
function chPointerDown(wPos, multiKey) {
  if (!state || state.shape !== "custom" || !chPolyValid(customChassisPoly) || wallDrawActive || layers.cleanBlueprint) return false;
  const tol = 13 / Math.max(0.3, view.zoom), P = customChassisPoly, n = P.length, multi = multiKey || chMulti;
  let best = -1, bd = tol;
  P.forEach((q, i) => { const d = Math.hypot(q.x - wPos.x, q.y - wPos.y); if (d < bd) { bd = d; best = i; } });
  let hitSeg = -1;
  if (best < 0) {
    let mi = -1; bd = tol * 0.8;
    for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], d = Math.hypot((a.x + b.x) / 2 - wPos.x, (a.y + b.y) / 2 - wPos.y); if (d < bd && Math.hypot(a.x - b.x, a.y - b.y) > 4) { bd = d; mi = i; } }
    if (mi >= 0 && !multi) {   // titik tengah sisi = sisip titik baru
      pushUndoSnapshot();
      const a = P[mi], b = P[(mi + 1) % n];
      gcClearForTopologyChange();
      P.splice(mi + 1, 0, { x: +((a.x + b.x) / 2).toFixed(3), y: +((a.y + b.y) / 2).toFixed(3) });
      best = mi + 1; chSel = new Set([best]);
    } else {
      // ketuk garis = pilih garis (kedua ujungnya)
      bd = tol * 0.7;
      for (let i = 0; i < n; i++) {
        const a = P[i], b = P[(i + 1) % n], dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy; if (l2 < 1e-6) continue;
        const t = Math.max(0, Math.min(1, ((wPos.x - a.x) * dx + (wPos.y - a.y) * dy) / l2)), d = Math.hypot(a.x + dx * t - wPos.x, a.y + dy * t - wPos.y);
        if (d < bd) { bd = d; hitSeg = i; }
      }
      if (hitSeg < 0) return false;
    }
  }
  closeWallEditPopup(); hideCtxBar();
  if (hitSeg >= 0) {
    const j = (hitSeg + 1) % n, both = chSel.has(hitSeg) && chSel.has(j);
    if (multi) { if (both) { chSel.delete(hitSeg); chSel.delete(j); } else { chSel.add(hitSeg); chSel.add(j); } }
    else if (!both) chSel = new Set([hitSeg, j]);
    chSelPt = hitSeg; best = hitSeg;
  } else if (best >= 0 && chSel.has(best) === false || (best >= 0 && multi)) {
    if (multi) { if (chSel.has(best) && chSel.size) chSel.delete(best); else chSel.add(best); }
    else chSel = new Set([best]);
    chSelPt = best;
  } else if (best >= 0) { chSelPt = best; }
  if (!multi || chSel.has(best)) {   // seret titik/garis terpilih (satu atau banyak)
    pushUndoSnapshot();
    const idx = chSel.has(best) ? [...chSel] : [best];
    chDragState = { moved: false, ref: best, start: { x: P[best].x, y: P[best].y }, base: idx.map(i => ({ i, x: P[i].x, y: P[i].y })) };
  }
  chRefreshPointUI(); renderCAD();
  return true;
}
function chPointerMove(wPos, free) {
  if (!chDragState || !chPolyValid(customChassisPoly)) return;
  const P = customChassisPoly, n = P.length, ref = chDragState.ref, single = chDragState.base.length === 1;
  let x = wPos.x, y = wPos.y;
  if (!free) {
    if (chGridSnap) { x = chGridRound(x); y = chGridRound(y); } else { x = Math.round(x * 2) / 2; y = Math.round(y * 2) / 2; }
    if (single) { const o = osnap(wPos); if (o) { x = o.x; y = o.y; } }
    if (single) { const tol = 5 / Math.max(0.3, view.zoom); [P[(ref - 1 + n) % n], P[(ref + 1) % n]].forEach(q => { if (Math.abs(q.x - wPos.x) < tol) x = q.x; if (Math.abs(q.y - wPos.y) < tol) y = q.y; }); }
  }
  const dx = x - chDragState.start.x, dy = y - chDragState.start.y;
  chDragState.base.forEach(b => { P[b.i] = { x: +(b.x + dx).toFixed(3), y: +(b.y + dy).toFixed(3) }; });
  chDragState.moved = true;
  chSyncSizeInputs(); readInputs(); computeGeometry(); chRefreshPointUI(); renderCAD();
}
function chPointerUp() {
  if (!chDragState) return;
  const moved = chDragState.moved; chDragState = null;
  chCommit(true);
  if (moved && chPolyValid(customChassisPoly) && lfPolySelfIntersects(customChassisPoly)) showToast("⚠️ Garis kontur bersilangan. Geser titik ke posisi lain atau Undo.");
}

/* ---- Gambar overlay di kanvas ---- */
function drawCustomChassisOverlay() {
  if (!state || !ctx) return;
  const z = Math.max(0.2, view.zoom);
  if (chDrawActive) {
    const pts = wallDraftPoints, pv = [...pts, wallCursor], mmv = chMirrorMode();
    ctx.save();
    ctx.lineJoin = "round";
    if (mmv !== "none" && pv.length >= 2) {   // pratinjau hasil mirror
      const full = chMirrorOutline(pv, mmv);
      ctx.beginPath(); ctx.moveTo(full[0].x, full[0].y); for (let i = 1; i < full.length; i++) ctx.lineTo(full[i].x, full[i].y); ctx.closePath();
      ctx.fillStyle = "rgba(167,139,250,0.12)"; ctx.fill(); ctx.strokeStyle = "rgba(167,139,250,0.85)"; ctx.lineWidth = 1.6 / z; ctx.setLineDash([5 / z, 3 / z]); ctx.stroke(); ctx.setLineDash([]);
    }
    if (pv.length >= 2) {
      ctx.beginPath(); ctx.moveTo(pv[0].x, pv[0].y); for (let i = 1; i < pv.length; i++) ctx.lineTo(pv[i].x, pv[i].y);
      ctx.strokeStyle = "#f472b6"; ctx.lineWidth = 2 / z; ctx.setLineDash([]); ctx.stroke();
    }
    if (pts.length >= 3 && mmv === "none") {
      ctx.beginPath(); ctx.moveTo(wallCursor.x, wallCursor.y); ctx.lineTo(pts[0].x, pts[0].y);
      ctx.strokeStyle = "rgba(244,114,182,0.55)"; ctx.lineWidth = 1.2 / z; ctx.setLineDash([4 / z, 3 / z]); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y); pts.forEach(q => ctx.lineTo(q.x, q.y)); ctx.lineTo(wallCursor.x, wallCursor.y); ctx.closePath();
      ctx.fillStyle = "rgba(244,114,182,0.10)"; ctx.fill();
    }
    if (chGridSnap) {   // titik grid snap di sekitar kursor
      const g = wallGridStep || 5; ctx.fillStyle = "rgba(148,163,184,0.55)";
      for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { ctx.beginPath(); ctx.arc(Math.round(wallCursor.x / g) * g + i * g, Math.round(wallCursor.y / g) * g + j * g, 1.1 / z, 0, Math.PI * 2); ctx.fill(); }
    }
    pts.forEach((q, i) => { ctx.beginPath(); ctx.arc(q.x, q.y, (i === 0 ? 6 : 4) / z, 0, Math.PI * 2); ctx.fillStyle = i === 0 ? "#fbbf24" : "#f472b6"; ctx.fill(); ctx.lineWidth = 1 / z; ctx.strokeStyle = "#0f172a"; ctx.stroke(); });
    ctx.beginPath(); ctx.arc(wallCursor.x, wallCursor.y, 5 / z, 0, Math.PI * 2); ctx.strokeStyle = wallSnappedActive ? "#34d399" : "#f8fafc"; ctx.lineWidth = 1.6 / z; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(wallCursor.x - 9 / z, wallCursor.y); ctx.lineTo(wallCursor.x + 9 / z, wallCursor.y); ctx.moveTo(wallCursor.x, wallCursor.y - 9 / z); ctx.lineTo(wallCursor.x, wallCursor.y + 9 / z); ctx.stroke();
    ctx.restore();
    return;
  }
  if (state.shape !== "custom" || !chPolyValid(customChassisPoly) || layers.cleanBlueprint) return;
  const P = customChassisPoly, n = P.length;
  ctx.save();
  ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y); for (let i = 1; i < n; i++) ctx.lineTo(P[i].x, P[i].y); ctx.closePath();
  ctx.strokeStyle = "rgba(251,191,36,0.65)"; ctx.lineWidth = 1.1 / z; ctx.setLineDash([5 / z, 3 / z]); ctx.stroke(); ctx.setLineDash([]);
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n];
    if (Math.hypot(a.x - b.x, a.y - b.y) <= 4) continue;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    ctx.beginPath(); ctx.arc(mx, my, 3 / z, 0, Math.PI * 2); ctx.fillStyle = "rgba(251,191,36,0.35)"; ctx.fill();
  }
  for (let i = 0; i < n; i++) {   // garis terpilih (kedua ujungnya terpilih)
    const j = (i + 1) % n; if (!(chSel.has(i) && chSel.has(j))) continue;
    ctx.beginPath(); ctx.moveTo(P[i].x, P[i].y); ctx.lineTo(P[j].x, P[j].y); ctx.strokeStyle = "#22d3ee"; ctx.lineWidth = 3 / z; ctx.stroke();
  }
  P.forEach((q, i) => {
    const sel = chSel.has(i), cur = i === chSelPt;
    ctx.beginPath(); ctx.arc(q.x, q.y, (cur ? 6 : 4.5) / z, 0, Math.PI * 2);
    ctx.fillStyle = sel ? "#22d3ee" : (cur ? "#fbbf24" : "#0f172a"); ctx.fill();
    ctx.lineWidth = 1.6 / z; ctx.strokeStyle = sel ? "#0e7490" : "#fbbf24"; ctx.stroke();
  });
  ctx.restore();
}

/* ============================================================================
   MODALS, CLOUD SAVE/OPEN & EXPORT DXF/SVG/BOM/3D
   ============================================================================ */
function openSaveAsModal() { $("saveProjectNameInput").value = currentProjectName; $("saveAsModal").classList.add("show"); }
function closeModals() {
  ["cuttingListModal","saveAsModal","openDesignModal","cloudModal","bomModal","fastenerModal","kerfModal","nestModal","helpModal","designCheckModal","productionGateModal","productionConfirmModal"].forEach(id => { const el = $(id); if (el) el.classList.remove("show"); });
  if (auditTimer) { clearInterval(auditTimer); auditTimer = null; }
}
function getSavedLibrary() { try { const raw = localStorage.getItem(STORAGE_LIBRARY_KEY); return raw ? JSON.parse(raw) : []; } catch (e) { return []; } }
function executeSaveLocal() {
  const safeName = ($("saveProjectNameInput").value || "").trim() || `RoboCAD_${state.role}_${state.L}x${state.W}`;
  currentProjectName = safeName; $("projectNameBadge").textContent = currentProjectName;
  const payload = serializeDesign(safeName), lib = getSavedLibrary().filter(item => item.name !== safeName);
  lib.unshift(payload);
  try { localStorage.setItem(STORAGE_LIBRARY_KEY, JSON.stringify(lib.slice(0, 20))); localStorage.setItem(STORAGE_LAST_KEY, JSON.stringify(payload)); } catch (e) {}
  closeModals(); showToast(`💾 Desain "${safeName}" berhasil disimpan!`);
}
function executeSaveDownloadJSON() {
  const safeName = ($("saveProjectNameInput").value || "").trim() || currentProjectName;
  currentProjectName = safeName; $("projectNameBadge").textContent = currentProjectName;
  const payload = serializeDesign(safeName); autoSaveLastState();
  triggerDownload(new Blob([JSON.stringify(payload, null, 2)], {type:"application/json"}), `${safeName.replace(/[^a-zA-Z0-9_-]/g, "_")}.robocad.json`);
  closeModals(); showToast(`📥 File "${safeName}.robocad.json" diunduh!`);
}
function openProjectModal() {
  const listEl = $("savedDesignsList"), lib = getSavedLibrary();
  listEl.innerHTML = !lib.length
    ? `<div class="spec-box" style="text-align:center;">Belum ada desain tersimpan di browser.</div>`
    : lib.map((item, idx) => `<div class="saved-item"><div class="saved-item-info" onclick="loadFromLibrary(${idx})"><span class="saved-item-title">📐 ${item.name}</span><span class="saved-item-meta">${item.inputs ? `${item.inputs.chassisLength}×${item.inputs.chassisWidth}mm` : ""}</span></div><button type="button" class="btn" style="height:28px;padding:0 8px;color:#f87171;" onclick="deleteFromLibrary(${idx})">🗑️</button></div>`).join("");
  $("openDesignModal").classList.add("show");
}
function loadFromLibrary(idx) { const lib = getSavedLibrary(); if (lib[idx]) { loadDesignPayload(lib[idx], `📂 Desain "${lib[idx].name}" dimuat!`); closeModals(); } }
function deleteFromLibrary(idx) { const lib = getSavedLibrary(); lib.splice(idx, 1); try { localStorage.setItem(STORAGE_LIBRARY_KEY, JSON.stringify(lib)); } catch (e) {} openProjectModal(); }
function handleFileImport(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    try { if (loadDesignPayload(JSON.parse(e.target.result), `📂 File "${file.name}" dibuka!`)) closeModals(); } catch (err) { showToast("⚠️ Gagal membaca file JSON."); }
    event.target.value = "";
  };
  reader.readAsText(file);
}

function loadCloudSettings() {
  let cfg = { owner: "", repo: "", branch: "main", token: "" };
  try { cfg = { ...cfg, ...JSON.parse(localStorage.getItem(STORAGE_CLOUD_CFG_KEY) || "{}") }; } catch (e) {}
  if (!cfg.owner && window.location.hostname.endsWith(".github.io")) {
    cfg.owner = window.location.hostname.split(".")[0];
    const seg = window.location.pathname.split("/").filter(Boolean);
    if (seg.length && !cfg.repo) cfg.repo = seg[0];
  }
  return cfg;
}
function saveCloudSettings() {
  const cfg = { owner: ($("ghOwnerInput").value || "").trim(), repo: ($("ghRepoInput").value || "").trim(), branch: ($("ghBranchInput").value || "main").trim() || "main", token: ($("ghTokenInput").value || "").trim() };
  try { localStorage.setItem(STORAGE_CLOUD_CFG_KEY, JSON.stringify(cfg)); } catch (e) {}
  return cfg;
}
function openCloudModal(mode = "save") {
  const cfg = loadCloudSettings();
  $("ghOwnerInput").value = cfg.owner; $("ghRepoInput").value = cfg.repo; $("ghBranchInput").value = cfg.branch || "main"; $("ghTokenInput").value = cfg.token;
  $("cloudFileNameInput").value = currentProjectName;
  $("cloudModalTitle").textContent = mode === "save" ? "☁️ Save to Cloud (Folder Save/)" : "☁️ Open from Cloud (Folder Save/)";
  $("cloudSaveSection").style.display = mode === "save" ? "flex" : "none";
  $("cloudOpenSection").style.display = mode === "open" ? "flex" : "none";
  $("cloudModal").classList.add("show");
  if (mode === "open" && cfg.owner && cfg.repo) fetchCloudDesigns();
}
async function executeSaveToCloud() {
  const cfg = saveCloudSettings(), statusEl = $("cloudStatusBox");
  if (!cfg.owner || !cfg.repo || !cfg.token) { statusEl.textContent = "⚠️ Lengkapi Owner, Repository, dan Token GitHub."; return; }
  const rawName = ($("cloudFileNameInput").value || "").trim() || currentProjectName;
  const safeSlug = rawName.replace(/[^a-zA-Z0-9_-]/g, "_"), filePath = `Save/${safeSlug}.robocad.json`;
  const payload = serializeDesign(rawName); autoSaveLastState();
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${filePath}`;
  const headers = { "Accept": "application/vnd.github+json", "Authorization": `Bearer ${cfg.token}`, "Content-Type": "application/json" };
  statusEl.textContent = `⏳ Mengunggah ${filePath}...`;
  try {
    let sha = null;
    const checkRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(cfg.branch)}`, { headers });
    if (checkRes.ok) { const ex = await checkRes.json(); if (ex && ex.sha) sha = ex.sha; }
    const bytes = new TextEncoder().encode(JSON.stringify(payload, null, 2));
    let bin = ""; bytes.forEach(b => bin += String.fromCharCode(b));
    const body = { message: `Save RoboCAD: ${safeSlug}.robocad.json`, content: btoa(bin), branch: cfg.branch };
    if (sha) body.sha = sha;
    const putRes = await fetch(apiUrl, { method: "PUT", headers, body: JSON.stringify(body) });
    if (!putRes.ok) throw new Error(`HTTP ${putRes.status}`);
    showToast(`☁️ Tersimpan ke Cloud: ${filePath}`); closeModals();
  } catch (err) { statusEl.textContent = `⚠️ Gagal: ${err.message}`; }
}
async function fetchCloudDesigns() {
  const cfg = saveCloudSettings(), listEl = $("cloudFilesList"), statusEl = $("cloudStatusBox");
  if (!cfg.owner || !cfg.repo) { statusEl.textContent = "⚠️ Isi Owner dan Repository."; return; }
  const headers = { "Accept": "application/vnd.github+json" };
  if (cfg.token) headers["Authorization"] = `Bearer ${cfg.token}`;
  statusEl.textContent = "⏳ Memuat folder Save/...";
  try {
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/Save?ref=${encodeURIComponent(cfg.branch)}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = await res.json();
    const files = (Array.isArray(items) ? items : []).filter(it => it.type === "file" && it.name.endsWith(".json"));
    listEl.innerHTML = files.length ? files.map(f => `<div class="saved-item"><div class="saved-item-info" onclick="openCloudFile('${encodeURIComponent(f.path)}')"><span class="saved-item-title">☁️ ${f.name}</span></div><button type="button" class="btn btn-primary" style="height:26px;" onclick="openCloudFile('${encodeURIComponent(f.path)}')">Buka</button></div>`).join("") : `<div class="spec-box">Folder Save/ kosong.</div>`;
    statusEl.textContent = `✓ ${files.length} desain ditemukan.`;
  } catch (err) { statusEl.textContent = `⚠️ Error: ${err.message}`; }
}
async function openCloudFile(encodedPath) {
  const cfg = saveCloudSettings(), path = decodeURIComponent(encodedPath);
  const headers = { "Accept": "application/vnd.github+json" };
  if (cfg.token) headers["Authorization"] = `Bearer ${cfg.token}`;
  try {
    const res = await fetch(`https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/${path}?ref=${encodeURIComponent(cfg.branch)}`, { headers });
    const data = await res.json();
    const bin = atob(data.content.replace(/\s+/g, ""));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    if (loadDesignPayload(JSON.parse(new TextDecoder().decode(bytes)), `☁️ Desain "${path}" dimuat!`)) closeModals();
  } catch (err) { showToast("⚠️ Gagal membuka dari Cloud."); }
}

/* ============================================================================
   BENTANGAN CUTTING DINDING 2D (WALL FLAT PATTERN) + LABEL HURUF + LAYER DXF TERPISAH
   - buildWall2DCuttingParts(): poligon potong 2D tiap segmen dinding
   - WALL_LABEL: label huruf (A, B, C, ...) di tengah panel
   - layoutWall2DCuttingParts(): penempatan di kanan sasis utama (clearance 30 mm)
   Catatan: hanya dipakai saat export DXF, tidak menggambar apa pun di kanvas.
   ============================================================================ */
const WALL_CUT_CLEARANCE_MM = 30,
WALL_PART_GAP_MM = 6,
WALL_DXF_LAYERS = { outer: "WALL_CUT_OUTER", inner: "WALL_JOINT_INNER", drill: "WALL_DRILL", label: "WALL_LABEL" };

function wallLabelFromIndex(i) {
  let s = "", n = i;
  do { s = String.fromCharCode(65 + (n % 26)) + s; n = Math.floor(n / 26) - 1; } while (n >= 0);
  return s;
}

function dedupeConsecutivePts(pts) {
  const out = [];
  pts.forEach(p => {
    const prev = out[out.length - 1];
    if (!prev || Math.hypot(p.x - prev.x, p.y - prev.y) > 0.001) out.push(p);
  });
  if (out.length > 2 && Math.hypot(out[0].x - out[out.length - 1].x, out[0].y - out[out.length - 1].y) <= 0.001) out.pop();
  return out;
}

function getWallFingerCount(wallH) {
  return Math.min(13, Math.max(3, Math.round(wallH / 16) * 2 + 1));
}

/* ============================================================================
   BRACKET MOTOR TT KUNING PADA DINDING VERTIKAL
   Angka dari gambar dimensi TT Kuning (mm): lebar rumah gearbox 22.6, jarak 2 lubang baut 17.8 (simetris => 2.4 dari tiap tepi),
   garis lubang 20 mm dari as ke arah dinamo, ujung badan gearbox 11,5 mm dan ujung tab 16,5 mm dari as (gambar dimensi TT).
   Tinggi (h) dihitung dari tepi gearbox yang berhimpitan dengan deck bawah = permukaan atas deck (dasar panel dinding).
   - TT Lurus / Siku : 2 lubang pada 1 garis vertikal (Y sama): h = 2.4 dan 20.2; as pada h = 11.3.
   - TT Vertikal     : motor berdiri (pantat dinamo di atas): 2 lubang sejajar horizontal (jarak 17.8), h = dasar + 20; as pada h = dasar.
   ============================================================================ */
const TT_WALL_BRACKET = { boltSpan: 17.8, boltFromAxle: 20, edgeToBolt: 2.4, gearWidth: 22.6, bodyEndFromAxle: 11.5, tabEndFromAxle: 16.5, axleBossD: 5.3 };
let wallBracketWarnings = [];
function isTtWallBracketMotor(m) { return !!m && (m.form === "tt_lurus" || m.form === "tt_siku" || m.form === "tt_vertikal"); }
/* Dinding bracket terkunci pada coakan gearbox: tiap dinding yang seluruh titiknya berada di sekitar satu dinamo diberi jangkar
   {id, ax, ay} = posisi acuan dinamo (x tepi coakan, y sumbu) yang TIDAK bergantung pada posisi dinding. Bila acuan itu berpindah
   (wheelbase, offset sumbu, lebar sasis, lebar coakan), seluruh titik dinding ikut digeser sebesar selisihnya. */
function followMotorWalls(axlesY, mountEdgeX, motor) {
  try {
    if (!Array.isArray(verticalWalls) || !verticalWalls.length || !motor || !motor.wallBracket) return;
    const el = $("wallFollowMotor"); if (el && !el.checked) return;
    const refs = [];
    axlesY.forEach((ay, idx) => [-1, 1].forEach(sg => refs.push({ id: `M_${sg < 0 ? "L" : "R"}_${idx}`, sg, ax: sg * mountEdgeX, ay })));
    const lenX = motor.l || 20, widY = motor.w || 20, padX = 6, padIn = 8, padY = 8, moved = [];
    verticalWalls.forEach(w => {
      if (!w || w.padSupport || !Array.isArray(w.points) || !w.points.length) return;
      const a = w.anchor, cur = a && refs.find(r => r.id === a.id);
      if (cur) {
        const dx = cur.ax - a.ax, dy = cur.ay - a.ay;
        if (Math.abs(dx) > 1e-6 || Math.abs(dy) > 1e-6) { w.points.forEach(p => { moved.push({ fx: p.x, fy: p.y, tx: p.x + dx, ty: p.y + dy }); p.x += dx; p.y += dy; }); w.anchor = { id: cur.id, ax: cur.ax, ay: cur.ay }; }
        return;
      }
      if (a) return;   // jangkar milik dinamo yang sudah tidak ada (mis. 4WD → 2WD): dinding dibiarkan
      const hit = refs.find(r => w.points.every(p => {
        const inx = r.sg < 0 ? (p.x >= r.ax - padX && p.x <= r.ax + lenX + padIn) : (p.x <= r.ax + padX && p.x >= r.ax - lenX - padIn);
        return inx && Math.abs(p.y - r.ay) <= widY / 2 + padY;
      }));
      if (hit) w.anchor = { id: hit.id, ax: hit.ax, ay: hit.ay };
    });
    // dinding lain yang bersambung (titik ujung bertemu) dengan dinding terkunci: titik sambungnya ikut berpindah agar sambungan tidak putus
    if (moved.length) verticalWalls.forEach(w => {
      if (!w || w.anchor || w.padSupport || !Array.isArray(w.points)) return;
      w.points.forEach(p => { const m = moved.find(q => Math.hypot(p.x - q.fx, p.y - q.fy) < 0.6); if (m) { p.x = m.tx; p.y = m.ty; } });
    });
  } catch (e) {}
}
function isWallBracketMotor(m) { return !!m && !!m.wallBracket; }   // N20 / GA12-N20 memakai braket U terbalik di deck, motor lain memakai dinding
/* Pola lubang pada muka gearbox (relatif terhadap as; dy = sejajar Y, dz = vertikal). Orientasi 0° = baut JGA25 horizontal (jam 9 & 3).
   JGA25-370: 2xM3 atas-bawah, jarak 17 mm, boss Ø7. JGB37-520: 6xM3 merata pada lingkaran baut Ø31, boss Ø12. */
/* Lubang as pada dinding = Ø boss gearbox + kelonggaran (input "Kelonggaran Lubang As", default 2 mm) agar as/boss tidak menyentuh dinding. */
function wallAxleClearance() { const v = Number(state && state.axleHoleClear); return Number.isFinite(v) ? Math.min(6, Math.max(0, v)) : 2; }
function getMotorWallFaceSpec(m) {
  if (m.wallBracket === "jga25") return { boltD: 3.2, axleD: 7 + wallAxleClearance(), bolts: [{ dy: 8.5, dz: 0 }, { dy: -8.5, dz: 0 }] };
  if (m.wallBracket === "jgb37") return { boltD: 3.2, axleD: 12 + wallAxleClearance(), bolts: [0, 60, 120, 180, 240, 300].map(a => ({ dy: 15.5 * Math.cos(a * Math.PI / 180), dz: 15.5 * Math.sin(a * Math.PI / 180) })) };
  return { boltD: m.holeD || 3.2, axleD: Math.max(6, (m.shaftD || 4) + 1) + wallAxleClearance(), bolts: [{ dy: -6, dz: 0 }, { dy: 6, dz: 0 }] };   // custom: 2 lubang horizontal 12 mm
}

function getMotorWallBracketPlan() {
  if (!geom || !geom.motorBoxes || !state.genMotorMounts || !isWallBracketMotor(state.motor)) return [];
  const C = TT_WALL_BRACKET, form = state.motor.form, d = state.motor.holeD || 3.2, plans = [], isTt = state.motor.wallBracket === "tt";
  geom.motorBoxes.forEach(mb => {
    const sign = mb.side === "L" ? -1 : 1, fd = mb.flipDir || 1;
    if (!isTt) {
      const sp = getMotorWallFaceSpec(state.motor), rot = (state.motorWallRot === "90" ? 90 : 0) * Math.PI / 180, hAxle = state.motor.shaftOffsetZ || (state.motor.h || 25) / 2;
      plans.push({ side: mb.side, sign, ay: mb.ay, d: sp.boltD, axleD: sp.axleD, axle: { y: mb.ay, h: hAxle },
        holes: sp.bolts.map(b => ({ y: mb.ay + b.dy * Math.cos(rot) - b.dz * Math.sin(rot), h: hAxle + b.dy * Math.sin(rot) + b.dz * Math.cos(rot) })) });
    } else if (form === "tt_vertikal") {
      const base = state.ttVertBase === "tab" ? C.tabEndFromAxle : C.bodyEndFromAxle, hb = base + C.boltFromAxle;
      plans.push({ side: mb.side, sign, ay: mb.ay, d, holes: [{ y: mb.ay - C.boltSpan / 2, h: hb }, { y: mb.ay + C.boltSpan / 2, h: hb }], axle: { y: mb.ay, h: base },
        inner: { faceAbs: Math.min(Math.abs(mb.xMin), Math.abs(mb.xMax)) } });   // dinding pasangan di muka dalam gearbox (baut diapit dua dinding)
    } else {
      if (form === "tt_siku") {   // TT siku: dua baut 8,65 mm dari as ke arah ujung gearbox (11,15 mm dari as), 2,5 mm dari tepi, rumah gearbox lebar 22,8 mm (gambar dimensi TT siku)
        const by = mb.ay + fd * 8.65, eb = 2.5;
        plans.push({ side: mb.side, sign, ay: mb.ay, d, holes: [{ y: by, h: eb }, { y: by, h: eb + 17.8 }], axle: { y: mb.ay, h: 11.4 } });
      } else {
      const by = mb.ay - fd * C.boltFromAxle;   // dinamo berada di sisi -flipDir dari as
      plans.push({ side: mb.side, sign, ay: mb.ay, d, holes: [{ y: by, h: C.edgeToBolt }, { y: by, h: C.edgeToBolt + C.boltSpan }], axle: { y: mb.ay, h: C.gearWidth / 2 } });
      }
    }
  });
  const elv = Number(state.motor.axleElev) || 0;
  if (isTt && elv > 0) plans.forEach(p => { p.holes.forEach(h => { h.h += elv; }); p.axle.h += elv; });   // elevasi poros: lubang as & baut ikut naik
  return plans;
}

/* Cocokkan tiap dinamo TT dengan dinding vertikal di tepi dalam coakan (x = ±(hw − lebar coakan)). Hasil: lubang per segmen dinding. */
/* Geser dinamo ke arah dalam setebal dinding vertikal yang berada di tepi dalam coakan (±5 mm dari tepi), supaya gearbox menempel
   di sisi dalam dinding dan tidak menabraknya. Hasil: jarak geser (mm) >= 0 untuk satu sisi dan satu sumbu. */
function motorWallInboardShift(sign, ay, innerAbs) {
  if (!Array.isArray(verticalWalls) || !verticalWalls.length) return 0;
  const wantX = sign * innerAbs; let best = null;
  verticalWalls.forEach(w => {
    if (w.visible === false || !Array.isArray(w.points)) return;
    const thick = parseFloat(w.thickness) || state.wallThickness || 3;
    for (let i = 0; i < w.points.length - 1; i++) {
      const p0 = w.points[i], p1 = w.points[i + 1], len = Math.hypot(p1.x - p0.x, p1.y - p0.y);
      if (len < 2) continue;
      const shift = wallAlignShift(wallSegAlign(w, i), thick);
      const ux = (p1.x - p0.x) / len, uy = (p1.y - p0.y) / len;
      if (Math.abs(ux) > 0.2) continue;
      const c0 = { x: p0.x - uy * shift, y: p0.y + ux * shift };
      const sa = (wantX - c0.x) * ux + (ay - c0.y) * uy;
      if (sa < 0 || sa > len) continue;
      const xc = c0.x + ux * sa, dxw = Math.abs(xc - wantX);
      if (dxw > 5) continue;
      if (!best || dxw < best.dxw) best = { dxw, xc, thick };
    }
  });
  if (!best) return 0;
  const face = Math.abs(best.xc) - best.thick / 2;         // sisi dalam dinding (jarak absolut dari tengah sasis)
  return Math.min(best.thick + 5, Math.max(0, innerAbs - face));
}

/* Lubang as untuk dinamo non-bracket (N20, GA12): bila dinding vertikal berada di jalur poros (antara ujung badan dinamo dan sisi luar sasis),
   dinding diberi lubang as setinggi poros (termasuk elevasi poros/pad). Hasil: Map "idDinding:segmen" → daftar lubang {kind:"as"}. */
function getMotorShaftThroughHoles() {
  const out = new Map();
  try {
    if (!geom || !geom.motorBoxes || !state.motor || isWallBracketMotor(state.motor) || !Array.isArray(verticalWalls) || !verticalWalls.length) return out;
    const shaftD = Number(state.motor.shaftD) || 3, d = Math.max(5, shaftD + 3), h = Number(state.motor.shaftOffsetZ) || (state.motor.h || 10) / 2;
    geom.motorBoxes.forEach(mb => {
      const sign = mb.side === "L" ? -1 : 1, xo = sign < 0 ? mb.xMin : mb.xMax, xEdge = sign * (geom.hw + 2), lo = Math.min(xo - sign * 0.5, xEdge), hi = Math.max(xo - sign * 0.5, xEdge);
      verticalWalls.forEach(w => {
        if (w.visible === false || !Array.isArray(w.points)) return;
        const thick = parseFloat(w.thickness) || state.wallThickness || 3;
        for (let i = 0; i < w.points.length - 1; i++) {
          const p0 = w.points[i], p1 = w.points[i + 1], len = Math.hypot(p1.x - p0.x, p1.y - p0.y);
          if (len < 2) continue;
          const ux = (p1.x - p0.x) / len, uy = (p1.y - p0.y) / len;
          if (Math.abs(ux) > 0.5) continue;                              // dinding hampir sejajar poros → bukan penghalang
          const shift = wallAlignShift(wallSegAlign(w, i), thick), c0 = { x: p0.x - uy * shift, y: p0.y + ux * shift };
          const sa = (mb.ay - c0.y) / uy, xc = c0.x + ux * sa;
          if (sa < 0 || sa > len || xc < lo || xc > hi) continue;
          const key = `${w.id}:${i}`, list = out.get(key) || [];
          list.push({ kind: "as", s: sa, h, d, side: mb.side }); out.set(key, list);
        }
      });
    });
  } catch (e) {}
  return out;
}
function getMotorWallBracketHoles() {
  const r = getMotorWallBracketHolesBase();
  getMotorShaftThroughHoles().forEach((list, key) => { const cur = r.bySeg.get(key) || []; list.forEach(h => { if (!cur.some(c => c.kind === "as" && Math.abs(c.s - h.s) < 2 && Math.abs(c.h - h.h) < 2)) cur.push(h); }); r.bySeg.set(key, cur); });
  return r;
}
/* Desain 3 sisi: pengguna sengaja tidak memasang dinding sisi ban (dinamo dipasang dari samping) */
function ttOpenTireSide() { const el = $("ttOpenTireSide"); return !!(el && el.checked && state && state.motor && state.motor.form === "tt_vertikal"); }
/* Dinamo berdiri di coakan yang terbuka di Deck 2 (semua kotak dinamo di luar kontur Deck 2): tinggi dinamo tidak membatasi tinggi spacer */
function motorsPassDeck2Notch() {
  try {
    if (!state.stackedChassis || !geom || !geom.motorBoxes || !geom.motorBoxes.length) return false;
    const poly = state.shape === "lf_tbone" ? getLfUpperDeckPolygon() : getChassisPolygon();
    if (!poly || poly.length < 3) return false;
    return geom.motorBoxes.every(m => [[m.xMin + 1, m.yMin + 1], [m.xMax - 1, m.yMin + 1], [m.xMax - 1, m.yMax - 1], [m.xMin + 1, m.yMax - 1]].every(([x, y]) => !auditPointInPoly({ x, y }, poly)));
  } catch (e) { return false; }
}
function getMotorWallBracketHolesBase() {
  const bySeg = new Map(), missing = [], missingInner = [], plans = getMotorWallBracketPlan();
  if (!plans.length) return { bySeg, missing, missingInner };
  const innerX = geom.hw - geom.wellWidth;
  plans.forEach(pl => {
    const wantX = pl.sign * innerX; let best = null;
    verticalWalls.forEach(w => {
      if (w.visible === false || !Array.isArray(w.points)) return;
      const thick = parseFloat(w.thickness) || state.wallThickness || 3;
      for (let i = 0; i < w.points.length - 1; i++) {
        const p0 = w.points[i], p1 = w.points[i + 1], len = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        if (len < 2) continue;
        const shift = wallAlignShift(wallSegAlign(w, i), thick);
        const ux = (p1.x - p0.x) / len, uy = (p1.y - p0.y) / len;
        if (Math.abs(ux) > 0.2) continue;                                  // dinding harus hampir sejajar sumbu Y
        const c0 = { x: p0.x - uy * shift, y: p0.y + ux * shift }, dxw = Math.abs(c0.x - wantX);
        const sOf = y => (wantX - c0.x) * ux + (y - c0.y) * uy, sa = sOf(pl.axle.y);
        if (dxw > 10 || sa < 0 || sa > len) continue;
        if (!best || dxw < best.dxw) best = { w, i, dxw, sOf };
      }
    });
    if (!best) { missing.push(pl.side); return; }
    const key = `${best.w.id}:${best.i}`, list = bySeg.get(key) || [];
    pl.holes.forEach(h => list.push({ kind: "baut", s: best.sOf(h.y), h: h.h, d: pl.d, side: pl.side }));
    list.push({ kind: "as", s: best.sOf(pl.axle.y), h: pl.axle.h, d: pl.axleD || (TT_WALL_BRACKET.axleBossD + wallAxleClearance()), side: pl.side });
    bySeg.set(key, list);
  });
  // Dinding sisi dalam (TT Vertikal): baut gearbox menembus dua dinding — sisi ban DAN muka dalam gearbox (sisi pusat sasis).
  plans.forEach(pl => {
    if (!pl.inner) return;
    let best = null;
    verticalWalls.forEach(w => {
      if (w.visible === false || !Array.isArray(w.points)) return;
      const thick = parseFloat(w.thickness) || state.wallThickness || 3;
      const wantX = pl.sign * (pl.inner.faceAbs - thick / 2);              // dinding menempel di muka dalam gearbox
      for (let i = 0; i < w.points.length - 1; i++) {
        const p0 = w.points[i], p1 = w.points[i + 1], len = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        if (len < 2) continue;
        const shift = wallAlignShift(wallSegAlign(w, i), thick);
        const ux = (p1.x - p0.x) / len, uy = (p1.y - p0.y) / len;
        if (Math.abs(ux) > 0.2) continue;
        const c0 = { x: p0.x - uy * shift, y: p0.y + ux * shift }, dxw = Math.abs(c0.x - wantX);
        const sOf = y => (wantX - c0.x) * ux + (y - c0.y) * uy, sa = sOf(pl.axle.y);
        if (dxw > 6 || sa < 0 || sa > len) continue;
        if (!best || dxw < best.dxw) best = { w, i, dxw, sOf };
      }
    });
    if (!best) { missingInner.push(pl.side); return; }
    const key = `${best.w.id}:${best.i}`, list = bySeg.get(key) || [], tagSide = pl.side + " (sisi dalam)";
    pl.holes.forEach(h => list.push({ kind: "baut", s: best.sOf(h.y), h: h.h, d: pl.d, side: tagSide }));
    list.push({ kind: "as", s: best.sOf(pl.axle.y), h: pl.axle.h, d: pl.axleD || (TT_WALL_BRACKET.axleBossD + wallAxleClearance()), side: tagSide });
    bySeg.set(key, list);
  });
  return { bySeg, missing, missingInner };
}

function getWallBoltHeights(wallH) {
  return wallH >= 30 ? [wallH * 0.28, wallH * 0.72] : [wallH / 2];
}

/* Pusat baut sudut tepat di sumbu dinding pasangan (mateThick/2 dari ujung).
   Jika sisa tepi < 0.6 mm (dinding tipis), lubang dibuat takik U terbuka ke ujung agar tetap presisi. */
function wallBoltNeedsNotch(offset, boltD) { return offset - boltD / 2 < 0.6; }

/* Profil ujung panel: u>0 menonjol keluar, u<0 takik ke dalam, y = tinggi. Semua fitur sambungan sudut
   berupa bagian dari kontur luar (jari / takik jari / saluran baut T-Slot), sehingga presisi dan bisa dipotong laser. */
function buildWallEndProfile(role, wallH, panelLen, clear) {
  const feats = [], boltD = 3.2, r = boltD / 2;
  if (role) {
    if (role.mode === "finger_joint") {
      const n = getWallFingerCount(wallH), p = wallH / n;
      if (role.role === "tab") {
        const d = Math.max(0.5, role.rawMateThick || 3);
        for (let i = 1; i < n; i += 2) feats.push([{ u: 0, y: i * p }, { u: d, y: i * p }, { u: d, y: (i + 1) * p }, { u: 0, y: (i + 1) * p }]);
      } else {
        const c = role.mateClear || clear, depth = Math.max(0.5, role.mateThick / 2 + (role.rawMateThick || 3) / 2 + c);
        for (let i = 1; i < n; i += 2) {
          const y0 = i * p - c, y1 = (i + 1) * p + c;
          feats.push([{ u: 0, y: y0 }, { u: -depth, y: y0 }, { u: -depth, y: y1 }, { u: 0, y: y1 }]);
        }
      }
    } else if (role.mode === "tslot_corner") {
      if (role.role === "tab" && panelLen >= 16) {
        getWallBoltHeights(wallH).forEach(h => feats.push([
          { u: 0, y: h - r }, { u: -4.5, y: h - r }, { u: -4.5, y: h - 2.8 }, { u: -7, y: h - 2.8 }, { u: -7, y: h - r }, { u: -10.5, y: h - r },
          { u: -10.5, y: h + r }, { u: -7, y: h + r }, { u: -7, y: h + 2.8 }, { u: -4.5, y: h + 2.8 }, { u: -4.5, y: h + r }, { u: 0, y: h + r }
        ]));
      } else if (role.role === "slot" && wallBoltNeedsNotch(role.mateThick / 2, boltD)) {
        const off = role.mateThick / 2;
        getWallBoltHeights(wallH).forEach(h => {
          const path = [{ u: 0, y: h - r }, { u: -off, y: h - r }];
          for (let t = 1; t < 8; t++) { const a = -Math.PI / 2 + (Math.PI * t) / 8; path.push({ u: -off - r * Math.cos(a), y: h + r * Math.sin(a) }); }
          path.push({ u: -off, y: h + r }, { u: 0, y: h + r });
          feats.push(path);
        });
      }
    }
  }
  const pts = [{ u: 0, y: 0 }];
  feats.forEach(f => pts.push(...f));
  pts.push({ u: 0, y: wallH });
  return pts;
}

/* ===== Label pasangan rakitan (layer DXF ASSY_MARK, ukir/gores, bukan potong) =====
   A1, A2, ... : tab ke-n pada panel dinding A  ↔  slot (mortise) dengan label yang sama di Deck 1
   A1U         : tab atas ke-n panel A  ↔  slot dengan label yang sama di Deck 2
   AT          : dinding A menembus Deck 2 → coakan tembus berlabel AT
   #1, #2, ... : sambungan sudut antar dua dinding (label sama di kedua ujung panel yang dipasangkan) */
const ASSY_H = 2.0;
function assyTextW(t, h) { return String(t).length * h * 0.62; }
function assyBox(x, y, t, h) {   // titik uji kotak teks + margin 0,5 mm (grid 5×3); titik pertama = pusat
  const w = assyTextW(t, h) / 2 + 0.5, hh = h / 2 + 0.5, pts = [{ x, y }];
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 2; j++) pts.push({ x: x - w + (2 * w * i) / 4, y: y - hh + (2 * hh * j) / 2 });
  return pts;
}
function assyFree(box, taken, t, h) { const w = assyTextW(t, h); return !taken.some(m => Math.abs(m.x - box[0].x) < (w + assyTextW(m.text, h)) / 2 + 2.0 && Math.abs(m.y - box[0].y) < h + 1.5); }
function assyPickSpot(text, cands, ok, taken) {
  for (const c of cands) { const box = assyBox(c.x, c.y, text, ASSY_H); if (box.every(ok) && assyFree(box, taken, text, ASSY_H)) return c; }
  return null;
}
/* Tempatkan label pasangan di plat (deck): di samping slot, menjauhi tepi, slot lain, lubang, dan label bagian */
function assyPlaceDeckMarks(marks, outer, cutouts, holes, avoid) {
  const out = [], h = ASSY_H;
  marks.forEach(m => {
    const cands = [];
    for (let k = 0; k < 4; k++) for (const sg of [1, -1]) { const d = m.off + h * 0.5 + 1.0 + k * 1.2; cands.push({ x: m.cx + m.nx * sg * d, y: m.cy + m.ny * sg * d }); }
    // cadangan: cincin di sekitar slot (bila sisi samping penuh oleh lubang/potongan lain)
    for (let r = m.off + 3; r <= m.off + 16; r += 1.5) for (let a = 0; a < 16; a++) { const th = a * Math.PI / 8; cands.push({ x: m.cx + Math.cos(th) * r, y: m.cy + Math.sin(th) * r }); }
    const ok = q => lfPtInPoly(q, outer) && !cutouts.some(c => lfPtInPoly(q, c)) && !holes.some(hh => Math.hypot(hh.x - q.x, hh.y - q.y) < hh.d / 2 + 0.8)
      && !(avoid || []).some(a => Math.abs(q.x - a.x) < a.w / 2 + 1 && Math.abs(q.y - a.y) < a.h / 2 + 1);
    const c = assyPickSpot(m.text, cands, ok, out);
    out.push(c ? { text: m.text, x: c.x, y: c.y, h, placed: true } : { text: m.text, x: m.cx, y: m.cy, h, placed: false });
  });
  return out;
}
function assyDxfText(lines, m, layer) {
  lines.push("0","TEXT","8",layer || "ASSY_MARK","62","3","10",m.x.toFixed(3),"20",m.y.toFixed(3),"30","0","40",m.h.toFixed(3),"1",m.text,"72","1","73","2","11",m.x.toFixed(3),"21",m.y.toFixed(3),"31","0");
}
function buildWall2DCuttingParts() {
  if (!state || !state.L) readInputs();
  if (!geom || !Array.isArray(geom.axlesY)) computeGeometry();
  const parts = [], deckT = state.thickness, boltHoleD = 3.2;
  const cornerData = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
  let labelIdx = 0;
  wallBracketWarnings = [];
  const motorBracket = getMotorWallBracketHoles();

  verticalWalls.forEach((w, wIdx) => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    const thick = parseFloat(w.thickness) || state.wallThickness || 3;
    const clear = parseFloat(w.clearance) || state.wallClearance || 0.2;
    const H = parseFloat(w.height) || state.wallHeight || 25;
    const jType = w.jointType || state.wallJointType || "tslot";
    const align = w.align || "center";

    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], thick, clear, deckT, H, jType, wallSegAlign(w, i));
      if (!info) continue;
      info.upper = wallSpansToUpperDeck(w); info.pad = wallSpansToPad(w);
      const sc = cornerData.endRoles.get(`${w.id}:${i}:start`);
      const ec = cornerData.endRoles.get(`${w.id}:${i}:end`);
      const xStart = sc ? sc.trimOffset : 0;
      const xEnd = Math.max(xStart + 2, info.len - (ec ? ec.trimOffset : 0));
      const L = xEnd - xStart;

      // 1. Tepi bawah: tab ke deck + saluran baut T-Slot (baut+mur M3) terbuka ke tepi bawah
      const { slotsX, tabs } = wallSegmentEffectiveFeatures(info, xStart, xEnd);
      const bottomFeats = [
        ...tabs.map(t => ({ x: t.s, pts: [{ x: t.s, y: 0 }, { x: t.s, y: -deckT }, { x: t.e, y: -deckT }, { x: t.e, y: 0 }] })),
        ...slotsX.map(o => ({ x: o.x0, pts: o.ts.poly.map(q => ({ x: q.x - xStart, y: q.y })) }))
      ].sort((a, b) => a.x - b.x);
      const outer = [{ x: 0, y: 0 }];
      bottomFeats.forEach(f => outer.push(...f.pts));
      outer.push({ x: L, y: 0 });

      // 2. Profil ujung kanan & kiri (T-Slot Corner / Finger Joint / Butt Joint)
      buildWallEndProfile(ec, H, L, clear).slice(1).forEach(q => outer.push({ x: L + q.u, y: q.y }));
      const topT = wallSpansToUpperDeck(w) ? deckT : (wallSpansToPad(w) ? ((getWallTabPlates().pads || [])[0] || {}).thick || deckT : 0);
      if (topT > 0) tabs.slice().sort((a, b) => b.s - a.s).forEach(t => outer.push({ x: t.e, y: H }, { x: t.e, y: H + topT }, { x: t.s, y: H + topT }, { x: t.s, y: H }));   // tab atas → slot Deck 2 / pad
      buildWallEndProfile(sc, H, L, clear).reverse().slice(0, -1).forEach(q => outer.push({ x: -q.u, y: q.y }));

      // 3. Lubang baut sudut tembus (T-Slot Corner, dinding penerima) tepat di sumbu dinding pasangan
      const inner = [], drills = [];
      [{ r: sc, isStart: true }, { r: ec, isStart: false }].forEach(({ r, isStart }) => {
        if (!r || r.mode !== "tslot_corner" || r.role !== "slot") return;
        const off = r.mateThick / 2;
        if (wallBoltNeedsNotch(off, boltHoleD) || L <= off + boltHoleD) return;
        const cx = isStart ? off : L - off;
        getWallBoltHeights(H).forEach(h => drills.push({ x: cx, y: h, d: boltHoleD }));
      });

      // 3b. Lubang bracket motor TT (2 baut gearbox + lubang as) pada dinding di sisi dinamo
      (motorBracket.bySeg.get(`${w.id}:${i}`) || []).forEach(mh => {
        const x = mh.s - xStart, rr = mh.d / 2, tag = `${mh.kind === "as" ? "lubang as" : "baut"} dinamo ${mh.side}`;
        const edgeLo = x - rr, edgeHi = L - (x + rr);
        if (edgeLo < 0.8 || edgeHi < 0.8) { wallBracketWarnings.push({ wallId: w.id, seg: i, needL: Math.ceil(Math.max(x + rr + 2, L - (x - rr) + 2)), why: `${tag} jatuh di luar panel dinding / terlalu dekat ujung (sisa ${Math.min(edgeLo, edgeHi).toFixed(1)} mm) — panjang segmen dinding perlu ≥ ${Math.ceil(x + rr + 2)} mm` }); return; }
        if (edgeLo < 2 || edgeHi < 2) wallBracketWarnings.push({ wallId: w.id, seg: i, why: `${tag} hanya ${Math.min(edgeLo, edgeHi).toFixed(1)} mm dari ujung panel dinding (tipis, rapuh) — perpanjang segmen dinding bila perlu` });
        if (mh.h + rr > H - 2) { wallBracketWarnings.push({ wallId: w.id, seg: i, needH: Math.ceil(mh.h + rr + 3), why: `${tag} butuh tinggi dinding ≥ ${Math.ceil(mh.h + rr + 3)} mm` }); return; }
        if (slotsX.some(o => x + rr > o.x0 - 1 && x - rr < o.x1 + 1 && mh.h - rr < 12) || drills.some(dd => Math.hypot(dd.x - x, dd.y - mh.h) < dd.d / 2 + rr + 1.5))
          wallBracketWarnings.push({ wallId: w.id, seg: i, why: `${tag} bertabrakan dengan saluran T-Slot / lubang baut sudut` });
        if (mh.h - rr < 1.5) wallBracketWarnings.push({ wallId: w.id, seg: i, why: `${tag} hanya ${(mh.h - rr).toFixed(1)} mm dari tepi bawah panel dinding (rapuh)` });
        drills.push({ x, y: mh.h, d: mh.d });
      });

      // 4. Label pasangan rakitan (tab ↔ slot, sudut ↔ sudut)
      const partLabel = wallLabelFromIndex(labelIdx++), marks = [], deckMarks = [], upperMarks = [], padMarks = [], cornerEnds = [];
      {
        const outerP = dedupeConsecutivePts(outer), hA = ASSY_H, hwm = (thick + clear * 2) / 2;
        const okPanel = q => q.x > 1 && q.x < L - 1 && q.y > 0.6 && q.y < H - 0.6 && lfPtInPoly(q, outerP);
        const awayDrill = (tx, c) => drills.every(d => Math.hypot(d.x - c.x, d.y - c.y) > d.d / 2 + assyTextW(tx, hA) / 2 + 0.8);
        const tabsSorted = tabs.slice().sort((a, b) => a.s - b.s);
        let idU = "";
        // cadangan posisi label di panel: geser ke kiri/kanan tab, lalu jelajah grid di dekat tepi bawah (atau atas)
        const panelFallback = (cands, mx, tx, t, top) => {
          const hw2 = (t.e - t.s) / 2 + assyTextW(tx, hA) / 2 + 0.6;
          [1, -1].forEach(sg => [0, 3.2, 6.4].forEach(dy => cands.push({ x: mx + sg * hw2, y: top ? H - hA * 0.5 - 0.9 - dy : hA * 0.5 + 0.9 + dy })));
          for (let dy = 1.9; dy <= Math.min(H - 2, 30); dy += 1.6) for (let k = 0; k <= 12; k++) { const dx = ((k + 1) >> 1) * 1.6 * (k % 2 ? 1 : -1); cands.push({ x: mx + dx, y: top ? H - dy : dy }); }
        };
        tabsSorted.forEach((t, k) => {
          const id = `${partLabel}${k + 1}`, mx = (t.s + t.e) / 2, mid = mx + xStart;
          const cands = [0, 3.2, 6.4].map(dy => ({ x: mx, y: hA * 0.5 + 0.9 + dy }));
          panelFallback(cands, mx, id, t);
          const c = assyPickSpot(id, cands, q => okPanel(q) && awayDrill(id, q), marks);
          if (c) marks.push({ text: id, x: c.x, y: c.y, h: hA });
          deckMarks.push({ text: id, cx: info.c0.x + info.ux * mid, cy: info.c0.y + info.uy * mid, nx: info.nx, ny: info.ny, off: hwm });
          const topKind = wallSpansToUpperDeck(w) ? "U" : (wallSpansToPad(w) ? "P" : "");
          if (topKind) {
            const candU = [0, 3.2, 6.4].map(dy => ({ x: mx, y: H - hA * 0.5 - 0.9 - dy }));
            panelFallback(candU, mx, idU = id + topKind, t, true);
            const cu = assyPickSpot(idU, candU, q => okPanel(q) && awayDrill(idU, q), marks);
            if (cu) marks.push({ text: idU, x: cu.x, y: cu.y, h: hA });
            (topKind === "P" ? padMarks : upperMarks).push({ text: idU, cx: info.c0.x + info.ux * mid, cy: info.c0.y + info.uy * mid, nx: info.nx, ny: info.ny, off: hwm });
          }
        });
        if (wallPassesThroughUpperDeck(w)) {
          const idT = `${partLabel}T`, mxT = L / 2, candT = [];
          for (let dy = 3; dy <= H - 2; dy += 2.4) for (let k = 0; k <= 12; k++) candT.push({ x: mxT + (((k + 1) >> 1) * 2.0 * (k % 2 ? 1 : -1)), y: H - dy });
          const cT = assyPickSpot(idT, candT, q => okPanel(q) && awayDrill(idT, q), marks);
          if (cT) marks.push({ text: idT, x: cT.x, y: cT.y, h: hA });
          const mid = (xStart + xEnd) / 2;
          upperMarks.push({ text: `${partLabel}T`, cx: info.c0.x + info.ux * mid, cy: info.c0.y + info.uy * mid, nx: info.nx, ny: info.ny, off: hwm });
        }
        [{ r: sc, isStart: true }, { r: ec, isStart: false }].forEach(({ r, isStart }) => {
          if (!r || r.pairIdx == null) return;
          const id = `#${r.pairIdx + 1}`, ex = (r.mateThick || thick) / 2;
          const cands = [];
          [4.5, 6.5, 8.5, 11 + ex].forEach(dx => [H / 2, H * 0.35, H * 0.65, H * 0.2, H * 0.8].forEach(y => cands.push({ x: isStart ? dx : L - dx, y })));
          const c = assyPickSpot(id, cands, q => okPanel(q) && awayDrill(id, q), marks);
          if (c) marks.push({ text: id, x: c.x, y: c.y, h: hA });
          cornerEnds.push({ pairIdx: r.pairIdx, role: r.role, end: isStart ? "start" : "end" });
        });
      }
      const allPts = outer;
      parts.push({
        code: `WL-${String(wIdx + 1).padStart(2, "0")}${w.points.length > 2 ? String.fromCharCode(65 + i) : ""}`,
        label: partLabel,
        marks, deckMarks, upperMarks, padMarks, cornerEnds,
        wallId: w.id, segIdx: i, length: L, height: H,
        outer: dedupeConsecutivePts(outer), inner, drills,
        labelPos: { x: L / 2, y: H / 2, h: Math.max(2.5, Math.min(8, H * 0.4, L * 0.5)) },
        minX: Math.min(...allPts.map(p => p.x)), maxX: Math.max(...allPts.map(p => p.x)),
        minY: Math.min(...allPts.map(p => p.y)), maxY: Math.max(...allPts.map(p => p.y))
      });
    }
  });
  return parts;
}

/* Susun bentangan di sebelah kanan sasis utama (jarak clearance 30 mm), kolom ke atas lalu pindah kolom */
function layoutWall2DCuttingParts(parts, startXOverride = null) {
  if (!parts || !parts.length) return [];
  const startX = Number.isFinite(startXOverride) ? startXOverride : geom.hw + WALL_CUT_CLEARANCE_MM, baseY = -geom.hl;
  const topLimit = (state.shape === "lf_tbone" && geom.lfMetrics) ? geom.lfMetrics.headFrontY : geom.hl;
  const spanY = Math.max(60, topLimit - baseY);
  let colX = startX, curY = baseY, colW = 0;
  return parts.map(pt => {
    const pw = pt.maxX - pt.minX, ph = pt.maxY - pt.minY;
    if (curY > baseY && curY + ph > baseY + spanY) { colX += colW + WALL_PART_GAP_MM; curY = baseY; colW = 0; }
    const tx = colX - pt.minX, ty = curY - pt.minY;
    const mv = p => ({ x: p.x + tx, y: p.y + ty });
    curY += ph + WALL_PART_GAP_MM; colW = Math.max(colW, pw);
    return {
      ...pt,
      outer: pt.outer.map(mv), inner: pt.inner.map(poly => poly.map(mv)),
      drills: pt.drills.map(d => ({ ...mv(d), d: d.d })),
      labelPos: { ...mv(pt.labelPos), h: pt.labelPos.h },
      marks: (pt.marks || []).map(m => ({ ...m, ...mv(m) }))
    };
  });
}

function appendWallPartsToDXF(lines, addPoly, startX = null) {
  let placed = [];
  try { placed = layoutWall2DCuttingParts(buildWall2DCuttingParts(), startX); } catch (e) { placed = []; }
  placed.forEach(pt => {
    addPoly(pt.outer, WALL_DXF_LAYERS.outer, 3);
    pt.inner.forEach(poly => addPoly(poly, WALL_DXF_LAYERS.inner, 6));
    pt.drills.forEach(h => lines.push("0","CIRCLE","8",WALL_DXF_LAYERS.drill,"62","2","10",h.x.toFixed(3),"20",h.y.toFixed(3),"30","0","40",kerfCircleR(h.d / 2).toFixed(3)));
    if (state.assyMarks !== false) (pt.marks || []).forEach(m => assyDxfText(lines, m));
    const lp = pt.labelPos;
    lines.push("0","TEXT","8",WALL_DXF_LAYERS.label,"62","5","10",lp.x.toFixed(3),"20",lp.y.toFixed(3),"30","0","40",lp.h.toFixed(3),"1",pt.label,"72","1","73","2","11",lp.x.toFixed(3),"21",lp.y.toFixed(3),"31","0");
  });
  return placed.length;
}

// ===== Nesting potongan di lembar bahan (shelf packing, bounding box) + estimasi waktu potong =====
function collectNestParts() {
  const parts = [], k = getKerfMm();
  const adj = (pts, layer) => kerfAdjustPoly(pts, layer);
  const mk = (code, outerLayer, innerLayer, drillLayer, outer, inner, holes, extra) => parts.push({ code, outerLayer, innerLayer, drillLayer, outer: adj(outer, outerLayer), inner: inner.map(q => adj(q, innerLayer)), holes: holes.map(h => ({ x: h.x, y: h.y, r: kerfCircleR(h.d / 2) })), extra: extra || [] });
  mk("CH-01", "CUT_OUTER", "CUT_INNER", "DRILL", getChassisPolygon(false), [...getWeightReductionPolygons(), ...getZipTiePolygons()], getAllDrillHoles().filter(h => !h.isUpper));
  const up = getStackedUpperDeckData();
  if (up && up.upperPoly && up.upperPoly.length >= 3) mk("CH-02", "UPPER_CUT_OUTER", "UPPER_CUT_INNER", "UPPER_DRILL", up.upperPoly, up.cutouts || [], up.upperHoles || []);
  try { if (state.motor && state.motor.onPad) getMezzPads().forEach((pd, i) => { if (!pd.poly || pd.poly.length < 3) return; const hs = (pd.holes || []).map(h => ({ x: h.x, y: h.y, d: h.d })).concat((pd.spacers || []).map(sp => ({ x: sp.x, y: sp.y, d: pd.spacerHoleD || 3.2 }))); mk("PD-" + (pd.label || (i + 1)), "MEZZ_CUT_OUTER", "MEZZ_CUT_INNER", "MEZZ_DRILL", pd.poly, (pd.cutouts || []).filter(q => q && q.length >= 3), hs); }); } catch (e) {}
  try { buildWall2DCuttingParts().forEach(pt => mk(pt.code + (pt.label ? " " + pt.label : ""), WALL_DXF_LAYERS.outer, WALL_DXF_LAYERS.inner, WALL_DXF_LAYERS.drill, pt.outer, pt.inner, pt.drills, [{ label: pt.label, lp: pt.labelPos }])); } catch (e) {}
  parts.forEach(pt => { const xs = [], ys = []; pt.outer.forEach(q => { xs.push(q.x); ys.push(q.y); }); pt.minX = Math.min(...xs); pt.maxX = Math.max(...xs); pt.minY = Math.min(...ys); pt.maxY = Math.max(...ys); pt.w = pt.maxX - pt.minX; pt.h = pt.maxY - pt.minY; });
  return parts;
}
function polyPerim(pts) { let L = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; L += Math.hypot(b.x - a.x, b.y - a.y); } return L; }
function computeNesting() {
  const W = Math.max(50, parseFloat($("nestSheetW").value) || 300), H = Math.max(50, parseFloat($("nestSheetH").value) || 200), gap = Math.max(1, parseFloat($("nestGap").value) || 5);
  const canRot = $("nestRotate").value === "1", speed = Math.max(1, parseFloat($("nestSpeed").value) || 15), pierceT = Math.max(0, parseFloat($("nestPierce").value) || 0);
  const parts = collectNestParts(), placed = [], unfit = [], sheets = [];
  const order = parts.slice().sort((a, b) => Math.max(b.w, b.h) - Math.max(a.w, a.h));
  const newSheet = () => { sheets.push({ shelves: [], usedH: gap }); return sheets.length - 1; };
  order.forEach(pt => {
    const orients = [{ rot: false, w: pt.w, h: pt.h }]; if (canRot) orients.push({ rot: true, w: pt.h, h: pt.w });
    if (!orients.some(o => o.w + 2 * gap <= W && o.h + 2 * gap <= H)) { unfit.push(pt.code); return; }
    let done = false;
    for (let si = 0; si < sheets.length + 1 && !done; si++) {
      if (si === sheets.length) newSheet();
      const sh = sheets[si];
      for (const o of orients.slice().sort((a, b) => a.h - b.h)) {   // coba orientasi pendek dulu
        const shelf = sh.shelves.find(s => s.h >= o.h && s.x + o.w + gap <= W - gap + 1e-9);
        if (shelf) { placed.push({ pt, rot: o.rot, w: o.w, h: o.h, sheet: si, x: shelf.x, y: shelf.y }); shelf.x += o.w + gap; done = true; break; }
      }
      if (done) break;
      for (const o of orients.slice().sort((a, b) => a.h - b.h)) {
        if (sh.usedH + o.h + gap <= H + 1e-9 && o.w + 2 * gap <= W) { const shelf = { y: sh.usedH, h: o.h, x: gap }; sh.shelves.push(shelf); sh.usedH += o.h + gap; placed.push({ pt, rot: o.rot, w: o.w, h: o.h, sheet: si, x: shelf.x, y: shelf.y }); shelf.x += o.w + gap; done = true; break; }
      }
      if (si > 40) break;
    }
    if (!done) unfit.push(pt.code);
  });
  let cutLen = 0, pierces = 0, partArea = 0;
  placed.forEach(pl => { const pt = pl.pt; cutLen += polyPerim(pt.outer) + pt.inner.reduce((a, q) => a + polyPerim(q), 0) + pt.holes.reduce((a, h) => a + 2 * Math.PI * h.r, 0); pierces += 1 + pt.inner.length + pt.holes.length; partArea += Math.abs(pt.outer.reduce((a, q, i) => { const r = pt.outer[(i + 1) % pt.outer.length]; return a + q.x * r.y - r.x * q.y; }, 0) / 2); });
  const nS = Math.max(1, sheets.length), util = partArea / (nS * W * H) * 100, timeSec = cutLen / speed + pierces * pierceT;
  return { W, H, gap, sheets: sheets.length, placed, unfit, cutLen, pierces, partArea, util, timeSec, speed, pierceT, kerf: getKerfMm() };
}
function nestSummaryText(r) {
  const L = [`Proyek: ${currentProjectName}`, `Lembar: ${r.W} × ${r.H} mm × ${r.sheets} lembar · jarak ${r.gap} mm` + (r.kerf ? ` · kerf ${r.kerf} mm sudah dikompensasi` : "")];
  L.push(`Part: ${r.placed.length} dari ${r.placed.length + r.unfit.length}` + (r.unfit.length ? ` · TIDAK MUAT: ${r.unfit.join(", ")}` : ""));
  L.push(`Pemakaian bahan: ${r.util.toFixed(1)}% (luas part ${Math.round(r.partArea)} mm²)`);
  L.push(`Panjang potong: ${(r.cutLen / 10).toFixed(1)} cm · ${r.pierces} tembus`);
  L.push(`Perkiraan waktu: ${Math.floor(r.timeSec / 60)} menit ${Math.round(r.timeSec % 60)} detik (${r.speed} mm/s + ${r.pierceT} s/tembus)`);
  r.placed.slice().sort((a, b) => a.sheet - b.sheet).forEach(pl => L.push(`  Lembar ${pl.sheet + 1}: ${pl.pt.code}${pl.rot ? " (putar 90°)" : ""} @ ${pl.x.toFixed(0)},${pl.y.toFixed(0)} · ${pl.w.toFixed(0)}×${pl.h.toFixed(0)}`));
  L.push("Catatan: penempatan memakai kotak pembatas tiap part (shelf), jadi bukan susunan paling rapat. Waktu hanya estimasi kasar.");
  return L.join("\n");
}
function refreshNestModal() { try { $("nestSummary").textContent = nestSummaryText(computeNesting()); } catch (e) { $("nestSummary").textContent = "Gagal menghitung: " + e.message; } }
function openNestModal() { refreshNestModal(); $("nestModal").classList.add("show"); }
function copyNestSummary() { navigator.clipboard?.writeText($("nestSummary").textContent); showToast("📋 Ringkasan nesting disalin!"); }
function nestTransformPoint(pt, placement, point) {
  const dx = point.x - pt.minX, dy = point.y - pt.minY;
  return placement.rot
    ? { x: placement.sheet * (placement.sheetW + 40) + placement.x + dy, y: placement.y + (pt.w - dx) }
    : { x: placement.sheet * (placement.sheetW + 40) + placement.x + dx, y: placement.y + dy };
}
function nestingExportReadiness(result) {
  if (!result || !Array.isArray(result.placed) || !Array.isArray(result.unfit)) return { ok: false, reason: "Hasil nesting tidak valid." };
  if (!result.placed.length) return { ok: false, reason: "Tidak ada komponen yang berhasil ditempatkan." };
  if (result.unfit.length) return { ok: false, reason: `${result.unfit.length} komponen tidak muat: ${result.unfit.join(", ")}. Ubah ukuran lembar atau pengaturan jarak sebelum ekspor.` };
  return { ok: true, reason: "" };
}
function exportNestDXF() {
  const r = computeNesting();
  const readiness = nestingExportReadiness(r);
  if (!readiness.ok) { showToast("⚠️ DXF nesting dibatalkan: " + readiness.reason); return; }
  const lines = ["0","SECTION","2","ENTITIES"];
  const seg = (a, b, layer, col) => lines.push("0","LINE","8",layer,"62",String(col),"10",a.x.toFixed(3),"20",a.y.toFixed(3),"30","0","11",b.x.toFixed(3),"21",b.y.toFixed(3),"31","0");
  const poly = (pts, layer, col) => { for (let i = 0; i < pts.length; i++) seg(pts[i], pts[(i + 1) % pts.length], layer, col); };
  const text = (x, y, h, t, layer, col) => lines.push("0","TEXT","8",layer,"62",String(col),"10",x.toFixed(3),"20",y.toFixed(3),"30","0","40",h.toFixed(3),"1",t,"72","0","73","0");
  for (let i = 0; i < r.sheets; i++) { const ox = i * (r.W + 40); poly([{ x: ox, y: 0 }, { x: ox + r.W, y: 0 }, { x: ox + r.W, y: r.H }, { x: ox, y: r.H }], "SHEET", 8); text(ox + 2, r.H + 3, 3, `Lembar ${i + 1} (${r.W}x${r.H})`, "SHEET", 8); }
  r.placed.forEach(pl => {
    const pt = pl.pt;
    const tf = q => nestTransformPoint(pt, { ...pl, sheetW: r.W }, q);
    poly(pt.outer.map(tf), pt.outerLayer, 1);
    pt.inner.forEach(q => poly(q.map(tf), pt.innerLayer, 4));
    pt.holes.forEach(h => { const c = tf(h); lines.push("0","CIRCLE","8",pt.drillLayer,"62","2","10",c.x.toFixed(3),"20",c.y.toFixed(3),"30","0","40",h.r.toFixed(3)); });
    const sheetOffsetX = pl.sheet * (r.W + 40);
    text(sheetOffsetX + pl.x, pl.y + pl.h + 1, 2.5, pt.code + (pl.rot ? " R90" : ""), "PART_LABEL", 5);
  });
  lines.push("0","ENDSEC","0","EOF");
  triggerDownload(new Blob([lines.join("\n")], { type: "application/dxf" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_nesting.dxf`);
  showToast(`🧩 DXF nesting diekspor: ${r.placed.length} part, ${r.sheets} lembar, pemakaian ${r.util.toFixed(0)}%` + (r.unfit.length ? ` · ${r.unfit.length} part tidak muat` : ""));
}

// ===== Kerf & lembar uji =====
function getKerfMm() { const v = Number(state && state.kerfMm); return Number.isFinite(v) ? Math.min(3, Math.max(0, v)) : 0; }
function onKerfPresetChange() { const v = $("kerfPreset").value; if (v !== "custom") { $("kerfMm").value = v; } onParamChange(); }
function onKerfInput() { const k = parseFloat($("kerfMm").value) || 0, sel = $("kerfPreset"); const m = [...sel.options].find(o => o.value !== "custom" && Math.abs(parseFloat(o.value) - k) < 1e-6); sel.value = m ? m.value : "custom"; onParamChange(); try { updateKerfMeasuredHint(); } catch (e) {} }
function openKerfModal() {
  try { syncKerfMeasuredFieldsFromMeta(); updateKerfMeasuredHint(); } catch (e) {}
  $("kerfModal").classList.add("show");
}

/** Baca / tulis kerf terukur ke designMeta.production */
function ensureProductionMeta() {
  if (typeof designMeta === "undefined" || !designMeta) return null;
  if (!designMeta.production) {
    designMeta.production = { couponGeneratedAt: null, couponMeasuredAt: null, lastGateLevel: null, lastGateScore: null, lastGateAt: null, material: "", machine: "", measuredKerf: null };
  }
  return designMeta.production;
}

function syncKerfMeasuredFieldsFromMeta() {
  const prod = ensureProductionMeta();
  const measuredEl = $("kerfMeasuredMm");
  const noteEl = $("kerfMaterialNote");
  if (!measuredEl) return;
  if (prod && prod.measuredKerf != null && Number.isFinite(+prod.measuredKerf)) {
    measuredEl.value = (+prod.measuredKerf).toFixed(2);
  } else {
    measuredEl.value = "";
  }
  if (noteEl) {
    const parts = [];
    if (prod && prod.material) parts.push(prod.material);
    if (prod && prod.machine) parts.push(prod.machine);
    noteEl.value = parts.join(" · ");
  }
}

function onKerfMeasuredInput() {
  const prod = ensureProductionMeta();
  if (!prod) return;
  const raw = $("kerfMeasuredMm") ? parseFloat($("kerfMeasuredMm").value) : NaN;
  if (Number.isFinite(raw) && raw >= 0) {
    prod.measuredKerf = Math.min(3, Math.max(0, raw));
    prod.couponMeasuredAt = prod.couponGeneratedAt ? new Date().toISOString() : null;
  } else {
    prod.measuredKerf = null;
    prod.couponMeasuredAt = null;
  }
  const note = ($("kerfMaterialNote") && $("kerfMaterialNote").value || "").trim();
  if (note) {
    const parts = note.split("·").map(s => s.trim()).filter(Boolean);
    prod.material = parts[0] || note;
    prod.machine = parts[1] || "";
  } else {
    prod.material = "";
    prod.machine = "";
  }
  try { autoSaveLastState(); } catch (e) {}
  try { updateKerfMeasuredHint(); } catch (e) {}
  try { updateProductionGateBadge(); } catch (e) {}
}

function applyMeasuredKerfToActive() {
  const prod = ensureProductionMeta();
  let mk = prod && prod.measuredKerf != null ? +prod.measuredKerf : NaN;
  if (!Number.isFinite(mk)) {
    mk = $("kerfMeasuredMm") ? parseFloat($("kerfMeasuredMm").value) : NaN;
  }
  if (!Number.isFinite(mk) || mk < 0) {
    showToast("Isi kerf terukur dulu (hasil ukur coupon)");
    return;
  }
  mk = Math.min(3, Math.max(0, mk));
  if ($("kerfMm")) $("kerfMm").value = mk.toFixed(2);
  if ($("kerfPreset")) $("kerfPreset").value = "custom";
  if (prod) {
    prod.measuredKerf = mk;
    prod.couponMeasuredAt = prod.couponGeneratedAt ? (prod.couponMeasuredAt || new Date().toISOString()) : null;
  }
  onParamChange();
  try { updateKerfMeasuredHint(); } catch (e) {}
  showToast(`Kerf aktif diset ke ${mk.toFixed(2)} mm (terukur)`);
}

function clearMeasuredKerf() {
  const prod = ensureProductionMeta();
  if (prod) { prod.measuredKerf = null; prod.couponMeasuredAt = null; }
  if ($("kerfMeasuredMm")) $("kerfMeasuredMm").value = "";
  try { autoSaveLastState(); } catch (e) {}
  try { updateKerfMeasuredHint(); } catch (e) {}
  try { updateProductionGateBadge(); } catch (e) {}
  showToast("Kerf terukur dihapus");
}

function updateKerfMeasuredHint() {
  const hint = $("kerfMeasuredHint");
  if (!hint) return;
  const prod = ensureProductionMeta();
  const active = getKerfMm();
  const mk = prod && prod.measuredKerf != null && Number.isFinite(+prod.measuredKerf) ? +prod.measuredKerf : null;
  const coupon = prod && prod.couponGeneratedAt;
  const parts = [];
  if (mk != null) {
    const diff = Math.abs(mk - active);
    if (diff <= 0.02) parts.push(`Terukur ${mk.toFixed(2)} mm ≈ aktif ${active.toFixed(2)} mm (selisih ${diff.toFixed(2)}) — cocok.`);
    else parts.push(`Terukur ${mk.toFixed(2)} mm, aktif ${active.toFixed(2)} mm (selisih ${diff.toFixed(2)} mm). Klik "Pakai terukur → aktif" atau sesuaikan.`);
  } else {
    parts.push("Belum ada kerf terukur. Potong Lembar Uji, ukur, lalu isi kolom di atas.");
  }
  if (coupon) {
    try {
      const d = new Date(coupon);
      parts.push(`Coupon terakhir digenerate: ${d.toLocaleString("id-ID")}.`);
    } catch (e) { parts.push("Coupon sudah pernah digenerate."); }
    if (mk != null && prod.couponMeasuredAt) {
      parts.push("Hasil ukur kerf sudah dicatat.");
    } else {
      parts.push("Coupon belum memiliki hasil ukur kerf terverifikasi.");
    }
  } else {
    parts.push("Coupon belum digenerate untuk desain ini.");
  }
  hint.textContent = parts.join(" ");
}
// offset poligon (miring-miter): d > 0 = keluar. Dipakai hanya untuk kerf kecil (≤ 1 mm)
function offsetPolygonMm(pts, d) {
  const n = pts.length; if (n < 3 || !d) return pts.slice();
  let area = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n]; area += a.x * b.y - b.x * a.y; }
  const sgn = area > 0 ? 1 : -1, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    const e1x = p1.x - p0.x, e1y = p1.y - p0.y, e2x = p2.x - p1.x, e2y = p2.y - p1.y;
    const l1 = Math.hypot(e1x, e1y), l2 = Math.hypot(e2x, e2y);
    if (l1 < 1e-9 || l2 < 1e-9) { out.push({ x: p1.x, y: p1.y }); continue; }
    const n1x = sgn * e1y / l1, n1y = -sgn * e1x / l1, n2x = sgn * e2y / l2, n2y = -sgn * e2x / l2;   // normal keluar
    let mx = n1x + n2x, my = n1y + n2y; const ml = Math.hypot(mx, my);
    if (ml < 1e-6) { out.push({ x: p1.x + n1x * d, y: p1.y + n1y * d }); continue; }
    mx /= ml; my /= ml;
    const cosHalf = Math.max(0.3, mx * n1x + my * n1y);   // batas miter ~ 3,3×
    out.push({ x: p1.x + mx * d / cosHalf, y: p1.y + my * d / cosHalf });
  }
  return out;
}
const KERF_OUTER_LAYERS = ["CUT_OUTER", "UPPER_CUT_OUTER", "WALL_CUT_OUTER", "MEZZ_CUT_OUTER"], KERF_INNER_LAYERS = ["CUT_INNER", "WALL_JOINT_INNER", "UPPER_CUT_INNER", "MEZZ_CUT_INNER"];
function kerfAdjustPoly(pts, layer) {
  const k = getKerfMm(); if (!k) return pts;
  if (KERF_OUTER_LAYERS.includes(layer)) return offsetPolygonMm(pts, k / 2);
  if (KERF_INNER_LAYERS.includes(layer)) return offsetPolygonMm(pts, -k / 2);
  return pts;
}
function auditKerfOffsetPolygon(pts, layer) {
  if (!Array.isArray(pts) || pts.length < 3) return { ok: false, reason: "poligon sumber kurang dari 3 titik" };
  if (lfPolySelfIntersects(pts)) return { ok: false, reason: "poligon sumber degeneratif atau berpotongan" };
  const adjusted = kerfAdjustPoly(pts, layer);
  if (!Array.isArray(adjusted) || adjusted.length !== pts.length || adjusted.some(p => !p || !Number.isFinite(p.x) || !Number.isFinite(p.y))) {
    return { ok: false, reason: "hasil offset menghasilkan koordinat tidak valid" };
  }
  if (lfPolySelfIntersects(adjusted)) return { ok: false, reason: "hasil offset berpotongan, menyentuh diri sendiri, atau runtuh" };
  const sourceArea = lfPolySignedArea(pts), adjustedArea = lfPolySignedArea(adjusted);
  if (sourceArea * adjustedArea <= 0 || Math.abs(adjustedArea) < 1e-6) return { ok: false, reason: "offset membalik orientasi atau menghilangkan luas poligon" };
  let minEdge = Infinity;
  for (let i = 0; i < adjusted.length; i++) minEdge = Math.min(minEdge, Math.hypot(adjusted[i].x - adjusted[(i + 1) % adjusted.length].x, adjusted[i].y - adjusted[(i + 1) % adjusted.length].y));
  if (minEdge < 0.05) return { ok: false, reason: `sisi hasil offset terlalu pendek (${minEdge.toFixed(3)} mm)` };
  return { ok: true, adjusted, minEdge, area: adjustedArea };
}
function kerfCircleR(r) { const k = getKerfMm(); return (k && state.kerfHoles) ? Math.max(0.05, r - k / 2) : r; }

function exportKerfCoupon() {
  const th = state.thickness || 3, k = getKerfMm(), lines = ["0","SECTION","2","ENTITIES"];
  const rect = (x0, y0, w, h, layer, col) => { const q = [{ x: x0, y: y0 }, { x: x0 + w, y: y0 }, { x: x0 + w, y: y0 + h }, { x: x0, y: y0 + h }]; const a = layer === "COUPON_OUTER" ? offsetPolygonMm(q, k / 2) : offsetPolygonMm(q, -k / 2); for (let i = 0; i < 4; i++) { const p = a[i], r = a[(i + 1) % 4]; lines.push("0","LINE","8",layer,"62",String(col),"10",p.x.toFixed(3),"20",p.y.toFixed(3),"30","0","11",r.x.toFixed(3),"21",r.y.toFixed(3),"31","0"); } };
  const text = (x, y, h, t) => lines.push("0","TEXT","8","COUPON_LABEL","62","5","10",x.toFixed(3),"20",y.toFixed(3),"30","0","40",h.toFixed(3),"1",t,"72","1","73","2","11",x.toFixed(3),"21",y.toFixed(3),"31","0");
  // Strip A: slot lebar = tebal + c (uji tab/mortise), Strip B: lubang baut & saluran mur M3 (uji T-Slot)
  const cs = [-0.1, 0, 0.1, 0.2, 0.3, 0.4], pitch = 14;
  rect(0, 0, pitch * cs.length + 6, 30, "COUPON_OUTER", 1);
  cs.forEach((c, i) => { const w = th + c, cx = 6 + i * pitch; rect(cx, 12, w, 10, "COUPON_INNER", 4); text(cx + w / 2, 6, 2.2, (c >= 0 ? "+" : "") + c.toFixed(1)); });
  text(3 + (pitch * cs.length) / 2, 27, 2.4, `SLOT TAB: tebal ${th} + clearance (mm)`);
  const y0 = 38;
  rect(0, y0, pitch * cs.length + 6, 34, "COUPON_OUTER", 1);
  cs.forEach((c, i) => { const d = 3.0 + (c + 0.1), cx = 9 + i * pitch, r = kerfCircleR(d / 2);
    lines.push("0","CIRCLE","8","COUPON_DRILL","62","2","10",cx.toFixed(3),"20",(y0 + 24).toFixed(3),"30","0","40",r.toFixed(3));
    rect(cx - (5.5 + c) / 2, y0 + 8, 5.5 + c, th > 0 ? 2.6 + c : 2.6, "COUPON_INNER", 4);
    text(cx, y0 + 3, 2, "Ø" + d.toFixed(1) + "/" + (5.5 + c).toFixed(1)); });
  text(3 + (pitch * cs.length) / 2, y0 + 31, 2.4, "BAUT M3 Ø / SALURAN MUR (mm)");
  lines.push("0","ENDSEC","0","EOF");
  triggerDownload(new Blob([lines.join("\n")], { type: "application/dxf" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_lembar_uji.dxf`);
  showToast(`🧪 Lembar uji diekspor (tebal ${th} mm, kerf ${k} mm). Potong, lalu pilih clearance yang pas.`);
  try { markCouponGenerated(); } catch (e) {}
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob), a = document.createElement("a");
  a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
// Label bagian pada plat sasis (layer CHASSIS_LABEL): dicari titik di dalam plat yang paling jauh dari tepi, lubang, dan potongan dalam
function findPartLabelSpot(outer, inner, holes) {
  const xs = outer.map(q => q.x), ys = outer.map(q => q.y), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const segD = (px, py, a, b) => { const dx = b.x - a.x, dy = b.y - a.y, L2 = dx * dx + dy * dy; let t = L2 ? ((px - a.x) * dx + (py - a.y) * dy) / L2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy)); };
  const polyD = (px, py, pts) => { let m = 1e9; for (let i = 0; i < pts.length; i++) m = Math.min(m, segD(px, py, pts[i], pts[(i + 1) % pts.length])); return m; };
  const step = Math.max(2, Math.min(x1 - x0, y1 - y0) / 40); let best = null;
  for (let y = y0 + step; y < y1; y += step) for (let x = x0 + step; x < x1; x += step) {
    if (!lfPtInPoly({ x, y }, outer)) continue;
    if (inner.some(q => lfPtInPoly({ x, y }, q))) continue;
    let c = polyD(x, y, outer);
    inner.forEach(q => { c = Math.min(c, polyD(x, y, q)); });
    holes.forEach(h => { c = Math.min(c, Math.hypot(x - h.x, y - h.y) - h.d / 2); });
    if (!best || c > best.c) best = { x, y, c };
  }
  return best;
}
function addPartLabelDXF(lines, text, outer, inner, holes) {
  const sp = findPartLabelSpot(outer, inner, holes); if (!sp || sp.c < 3) return;
  const h = Math.max(2, Math.min(5, sp.c * 0.6, (sp.c * 1.6) / (text.length * 0.6)));
  lines.push("0","TEXT","8","CHASSIS_LABEL","62","5","10",sp.x.toFixed(3),"20",sp.y.toFixed(3),"30","0","40",h.toFixed(3),"1",text,"72","1","73","2","11",sp.x.toFixed(3),"21",sp.y.toFixed(3),"31","0");
}
function exportDXF() {
  if (chBlank) { showToast("⚠️ Sasis belum digambar. Gambar sasis dulu atau pilih preset."); return; }
  const outer = getChassisPolygon(false), inner = [...getWeightReductionPolygons(), ...getZipTiePolygons()], holes = getAllDrillHoles().filter(h => !h.isUpper);
  const lines = ["0","SECTION","2","ENTITIES"];
  const addPoly = (pts0, layer, col) => {
    const pts = kerfAdjustPoly(pts0, layer);   // kerf = 0 → tidak berubah
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      lines.push("0","LINE","8",layer,"62",String(col),"10",a.x.toFixed(3),"20",a.y.toFixed(3),"30","0","11",b.x.toFixed(3),"21",b.y.toFixed(3),"31","0");
    }
  };
  addPoly(outer, "CUT_OUTER", 1); inner.forEach(p => addPoly(p, "CUT_INNER", 4));
  holes.forEach(h => lines.push("0","CIRCLE","8","DRILL","62","2","10",h.x.toFixed(3),"20",h.y.toFixed(3),"30","0","40",kerfCircleR(h.d / 2).toFixed(3)));
  addPartLabelDXF(lines, "CH-01", outer, inner, holes);
  try { const sf = getSumoFeatures(); if (sf) {
    if (sf.scoop.length) for (let i = 0; i < sf.scoop.length; i++) { const a = sf.scoop[i], b = sf.scoop[(i + 1) % sf.scoop.length]; lines.push("0","LINE","8","SCOOP_REF","62","30","10",a.x.toFixed(3),"20",a.y.toFixed(3),"30","0","11",b.x.toFixed(3),"21",b.y.toFixed(3),"31","0"); }
    sf.sensors.forEach(s => lines.push("0","CIRCLE","8","TOF_REF","62","3","10",s.x.toFixed(3),"20",s.y.toFixed(3),"30","0","40","2.000"));
  } } catch (e) {}
  if (state.assyMarks !== false) {
    try {
      const sp = findPartLabelSpot(outer, inner, holes), av = sp ? [{ x: sp.x, y: sp.y, w: 4 * 6 * 0.6 * 2, h: 6 }] : [];
      assyPlaceDeckMarks(buildWall2DCuttingParts().flatMap(pt => pt.deckMarks || []), outer, inner, holes, av).filter(m => m.placed).forEach(m => assyDxfText(lines, m));
    } catch (e) {}
  }
  // Deck 2 (sasis tumpuk): di kanan sasis utama (posisi sama seperti di kanvas), layer UPPER_CUT_OUTER / UPPER_DRILL
  let wallStartX = null;
  const upper = getStackedUpperDeckData();
  if (upper && upper.upperPoly.length >= 3) {
    addPoly(upper.upperPoly, "UPPER_CUT_OUTER", 1);
    (upper.cutouts || []).forEach(pl => addPoly(pl, "UPPER_CUT_INNER", 4));   // slot tab atas dinding vertikal
    addPartLabelDXF(lines, "CH-02", upper.upperPoly, upper.cutouts || [], upper.upperHoles);
    if (state.assyMarks !== false) {
      try {
        const ox = upper.upperOffsetX || 0, sp2 = findPartLabelSpot(upper.upperPoly, upper.cutouts || [], upper.upperHoles), av2 = sp2 ? [{ x: sp2.x, y: sp2.y, w: 4 * 6 * 0.6 * 2, h: 6 }] : [];
        const um = buildWall2DCuttingParts().flatMap(pt => pt.upperMarks || []).map(m => ({ ...m, cx: m.cx + ox }));
        assyPlaceDeckMarks(um, upper.upperPoly, upper.cutouts || [], upper.upperHoles, av2).filter(m => m.placed).forEach(m => assyDxfText(lines, m));
      } catch (e) {}
    }
    upper.upperHoles.forEach(h => lines.push("0","CIRCLE","8","UPPER_DRILL","62","2","10",h.x.toFixed(3),"20",h.y.toFixed(3),"30","0","40",kerfCircleR(h.d / 2).toFixed(3)));
    wallStartX = Math.max(...upper.upperPoly.map(q => q.x)) + WALL_CUT_CLEARANCE_MM;   // bentangan dinding bergeser agar tidak menimpa Deck 2
  }
  // Pad mezanine dinamo (layer MEZZ_CUT_OUTER / MEZZ_DRILL), berjajar di kiri sasis utama
  let mezzCount = 0;
  try {
    getMezzPadsDXFLayout().forEach(({ pd, dx, dy }) => {
      const mv = q => ({ x: q.x + dx, y: q.y + dy }), poly = pd.poly.map(mv), hs = [...pd.holes.map(mv).map((q, i) => ({ ...q, d: pd.holes[i].d })), ...pd.spacers.map(mv).map(q => ({ ...q, d: pd.spacerHoleD }))];
      addPoly(poly, "MEZZ_CUT_OUTER", 1); mezzCount++;
      (pd.cutouts || []).forEach(pl => addPoly(pl.map(mv), "MEZZ_CUT_INNER", 4));   // slot tab atas dinding penyangga
      if (state.assyMarks !== false) buildWall2DCuttingParts().flatMap(pt => pt.padMarks || []).forEach(m => { if (lfPtInPoly({ x: m.cx, y: m.cy }, pd.poly)) assyDxfText(lines, { x: m.cx + dx + m.nx * (m.off + 1.5), y: m.cy + dy + m.ny * (m.off + 1.5), h: ASSY_H, text: m.text }); });
      hs.forEach(h => lines.push("0","CIRCLE","8","MEZZ_DRILL","62","2","10",h.x.toFixed(3),"20",h.y.toFixed(3),"30","0","40",kerfCircleR(h.d / 2).toFixed(3)));
      addPartLabelDXF(lines, pd.label, poly, [], hs);
      if (state.assyMarks !== false) pd.spacers.forEach((sp, k) => { const t = `${pd.label}${String.fromCharCode(97 + k)}`; assyDxfText(lines, { x: sp.x + dx, y: sp.y + dy + pd.spacerHoleD / 2 + 1.6, h: ASSY_H, text: t }); assyDxfText(lines, { x: sp.x, y: sp.y + pd.spacerHoleD / 2 + 1.6, h: ASSY_H, text: t }); });
    });
  } catch (e) {}
  // Layer ENGRAVE: tanda depan (segitiga + teks FRONT), hanya jika opsi "Ukiran Tanda Depan" aktif
  if (state.engraveFrontMark) {
    let fy = state.shape === "lf_tbone" ? getLfMetrics().headFrontY - 5 : geom.hl - 8;
    if (state.role === "soccer" && state.pocketDepth > 0 && state.pocketWidth > 10) fy = Math.min(fy, geom.hl - state.pocketDepth - 8);   // di bawah cekungan bola
    addPoly([{ x: -3, y: fy - 1 }, { x: 3, y: fy - 1 }, { x: 0, y: fy + 4 }], "ENGRAVE", 5);
    lines.push("0","TEXT","8","ENGRAVE","62","5","10","0.000","20",(fy - 6.5).toFixed(3),"30","0","40","3.500","1","FRONT","72","1","73","2","11","0.000","21",(fy - 6.5).toFixed(3),"31","0");
  }
  const wallPartCount = appendWallPartsToDXF(lines, addPoly, wallStartX);
  lines.push("0","ENDSEC","0","EOF");
  triggerDownload(new Blob([lines.join("\n")], { type: "application/dxf" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}.dxf`);
  showToast(wallPartCount > 0 ? `📐 File DXF R12 berhasil diekspor! (+${wallPartCount} panel dinding${upper ? ", +Deck 2" : ""}${mezzCount ? ", +" + mezzCount + " pad mezanine" : ""})` : `📐 File DXF R12 berhasil diekspor!${upper ? " (+Deck 2)" : ""}`);
}
function exportSVG1to1() {
  const outer = getChassisPolygon(false), inner = [...getWeightReductionPolygons(), ...getZipTiePolygons()], holes = getAllDrillHoles().filter(h => !h.isUpper);
  // viewBox dari batas geometri sebenarnya (gabungan dengan kotak nominal sasis) agar bagian yang menjulur, mis. kepala sensor T-Bone, tidak terpotong
  const upperDeck = getStackedUpperDeckData();   // Deck 2 (sasis tumpuk) ikut diekspor, posisi sama seperti di kanvas
  const upperHoles = upperDeck ? upperDeck.upperHoles : [];
  const allX = [-geom.hw, geom.hw, ...outer.map(q => q.x), ...inner.flat().map(q => q.x), ...holes.flatMap(h => [h.x - h.d / 2, h.x + h.d / 2]), ...(upperDeck ? upperDeck.upperPoly.map(q => q.x) : [])];
  const allY = [-geom.hl, geom.hl, ...outer.map(q => q.y), ...inner.flat().map(q => q.y), ...holes.flatMap(h => [h.y - h.d / 2, h.y + h.d / 2]), ...(upperDeck ? upperDeck.upperPoly.map(q => q.y) : [])];
  const bx0 = Math.min(...allX), bx1 = Math.max(...allX), by0 = Math.min(...allY), by1 = Math.max(...allY);
  const pad = 15, minX = bx0 - pad, minY = -by1 - pad, vw = (bx1 - bx0) + pad * 2, vh = (by1 - by0) + pad * 2;
  const toPath = pts => pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(2)},${(-p.y).toFixed(2)}`).join(" ") + " Z";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${vw}mm" height="${vh}mm" viewBox="${minX} ${minY} ${vw} ${vh}"><path d="${toPath(outer)}" fill="none" stroke="#ef4444" stroke-width="0.25"/>${inner.map(p => `<path d="${toPath(p)}" fill="none" stroke="#06b6d4" stroke-width="0.2"/>`).join("")}${holes.map(h => `<circle cx="${h.x.toFixed(2)}" cy="${(-h.y).toFixed(2)}" r="${(h.d / 2).toFixed(2)}" fill="none" stroke="#eab308" stroke-width="0.2"/>`).join("")}${upperDeck ? `<path d="${toPath(upperDeck.upperPoly)}" fill="none" stroke="#ef4444" stroke-width="0.25"/>` + (upperDeck.cutouts || []).map(p => `<path d="${toPath(p)}" fill="none" stroke="#06b6d4" stroke-width="0.2"/>`).join("") + upperHoles.map(h => `<circle cx="${h.x.toFixed(2)}" cy="${(-h.y).toFixed(2)}" r="${(h.d / 2).toFixed(2)}" fill="none" stroke="#eab308" stroke-width="0.2"/>`).join("") : ""}</svg>`;
  triggerDownload(new Blob([svg], { type: "image/svg+xml" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_1to1.svg`);
  showToast("🖨️ File SVG Skala 1:1 berhasil diekspor!");
}

/* ---- Production Gate wrappers (dipakai dari menu & modal) ---- */
function doExportDXF() { guardedExport(() => exportDXF()); }
function doExportNestDXF() { guardedExport(() => exportNestDXF()); }
function doExportSVG1to1() { guardedExport(() => exportSVG1to1()); }
function doExportDrawingSheet() { guardedExport(() => exportDrawingSheet()); }
function doExportKerfCoupon() {
  // Lembar uji selalu diizinkan (bahkan level 0) agar user bisa test kerf
  try { exportKerfCoupon(); } catch (e) { console.error(e); showToast("Export lembar uji gagal"); }
}

// ===== Daftar baut & checklist rakit (dihitung dari desain; ukuran baut adalah usulan) =====
function boltSizeForHole(d) { return d <= 2.2 ? "M2" : d <= 3.6 ? "M3" : d <= 4.6 ? "M4" : "M5"; }
function computeFastenerList() {
  if (!state || !state.L) readInputs();
  if (!geom || !Array.isArray(geom.axlesY)) computeGeometry();
  const items = [], th = state.thickness || 3;
  const add = (cat, name, qty, spec, note) => { if (qty > 0) items.push({ cat, name, qty, spec, note: note || "" }); };
  // 1. T-Slot deck dari dinding
  let tSlots = 0, tabs = 0;
  (verticalWalls || []).forEach(w => {
    if (w.visible === false || !Array.isArray(w.points) || w.points.length < 2) return;
    for (let i = 0; i < w.points.length - 1; i++) {
      const info = buildWallJointGeometry(w.points[i], w.points[i + 1], parseFloat(w.thickness) || 3, parseFloat(w.clearance) || 0.2, state.thickness, parseFloat(w.height) || 25, w.jointType || state.wallJointType, wallSegAlign(w, i));
      if (info) { tSlots += info.tSlots.length; tabs += info.tabs.length; }
    }
  });
  add("Dinding", "Baut M3 (sambungan T-Slot ke deck)", tSlots, `M3 × ${Math.round(th + 8)} mm`, "panjang usulan = tebal plat + 8 mm");
  add("Dinding", "Mur M3 (T-Slot deck)", tSlots, "M3 (masuk saluran mur)");
  // 2. Lubang baut M3 pada dinding (sudut dan braket motor)
  let wallBolts = 0, wallAxle = 0;
  try { buildWall2DCuttingParts().forEach(pp => pp.drills.forEach(d => { if (d.d >= 2.4 && d.d <= 3.6) wallBolts++; else if (d.d > 3.6) wallAxle++; })); } catch (e) {}
  add("Dinding", "Baut M3 (lubang di dinding: sudut dan braket motor)", wallBolts, "M3 × 8–10 mm", "pilih panjang sesuai tebal dinding + gearbox");
  add("Dinding", "Mur M3 (lubang di dinding)", wallBolts, "M3");
  // 3. Sasis tumpuk
  if (state.stackedChassis) {
    let n = 4; try { const u = getStackedUpperDeckData(); if (u && u.upperHoles) n = u.upperHoles.length; } catch (e) {}
    add("Sasis tumpuk", `Spacer/standoff (tinggi ${state.spacerHeight} mm)`, n, `M3 × ${state.spacerHeight} mm`, "jantan–betina");
    add("Sasis tumpuk", "Baut M3 pengunci spacer", n * 2, "M3 × 6 mm", "atas dan bawah");
  }
  // 3b. Pad mezanine dinamo
  try {
    const pads = getMezzPads();
    if (pads.length) {
      const n = pads.reduce((a, pd) => a + pd.spacers.length, 0), L = pads[0].spacerLen;
      if (n > 0) { add("Pad mezanine", `Spacer/standoff pad dinamo (tinggi ${L.toFixed(1)} mm)`, n, `M3 × ${Math.round(L)} mm`, `bulatkan ke ukuran standar; selisih ${(L - Math.round(L)).toFixed(1)} mm pakai shim/washer`);
      add("Pad mezanine", "Baut M3 pengunci spacer pad", n * 2, "M3 × 6 mm", "atas dan bawah"); }
      add("Pad mezanine", `Pad mezanine ${pads[0].thick} mm`, pads.length, `${(pads[0].x1 - pads[0].x0).toFixed(1)} × ${(pads[0].y1 - pads[0].y0).toFixed(1)} mm`, "layer MEZZ_CUT_OUTER");
    }
  } catch (e) {}
  // 4. Lubang di dek (braket motor N20, caster)
  const g = {};
  getAllDrillHoles().forEach(h => { if (h.isSpacer || h.d > 4.6) return; const kind = (h.isCaster || !h.isMotor) ? "Caster" : "Braket motor (dek)"; const key = kind + "|" + boltSizeForHole(h.d) + "|" + h.d; g[key] = (g[key] || 0) + 1; });
  Object.keys(g).forEach(k => { const [kind, sz, d] = k.split("|"); add(kind === "Caster" ? "Caster" : "Dinamo", `Baut ${sz} (${kind}, lubang Ø${d} mm)`, g[k], `${sz} × ${Math.round(th + 6)} mm`, "panjang usulan = tebal plat + 6 mm");
    add(kind === "Caster" ? "Caster" : "Dinamo", `Mur ${sz} (${kind})`, g[k], sz); });
  getCasterBalls().forEach(b => add("Caster", `Ball caster Ø${b.ballDia} mm (${b.kind === "lf" ? "Line Follower" : "2WD " + b.end})`, 1, `Ø${b.ballDia} mm`, `lubang tengah Ø${b.centerDia || "-"} mm`));
  // 5. Mekanik penggerak
  const n = geom.axlesY.length * 2;
  add("Dinamo", `Dinamo ${state.motor.name}`, n, `${state.motorRpm} RPM @ ${state.motorRatedV} V`);
  add("Roda", `Roda/ban Ø${state.wheelDia}×${state.wheelWidth} mm`, n, (TIRE_DB[state.tireType] || {}).name || "");
  return items;
}
function getAssemblyMapText() {
  const parts = buildWall2DCuttingParts(), tabs = [], up = [], thr = [], cor = new Map();
  parts.forEach(pt => {
    (pt.deckMarks || []).forEach(m => tabs.push(m.text));
    (pt.upperMarks || []).forEach(m => (/T$/.test(m.text) ? thr : up).push(m.text));
    (pt.cornerEnds || []).forEach(c => { const a = cor.get(c.pairIdx) || {}; a[c.role] = pt.label; cor.set(c.pairIdx, a); });
  });
  const seg = [];
  if (tabs.length) seg.push(`tab ${tabs[0]}${tabs.length > 1 ? "…" + tabs[tabs.length - 1] : ""} ↔ slot berlabel sama di Deck 1`);
  if (up.length) seg.push(`tab atas ${up.join(", ")} ↔ slot berlabel sama di Deck 2`);
  if (thr.length) seg.push(`dinding menembus Deck 2: ${thr.join(", ")}`);
  if (cor.size) seg.push("sudut " + [...cor.entries()].map(([k, v]) => `#${k + 1} (panel ${v.tab || "?"} tab ↔ panel ${v.slot || "?"} slot)`).join(", "));
  return seg.join("; ") + ".";
}
function buildAssemblyChecklist() {
  const L = [], stk = state.stackedChassis, ts = state.wallJointType === "tslot", walls = (verticalWalls || []).filter(w => w.visible !== false).length;
  L.push("Potong semua part (plat sasis" + (stk ? ", deck atas" : "") + (walls ? ", " + walls + " dinding" : "") + "), lalu cek lubang dan slot dengan baut/mur sebelum merakit.");
  if (walls) { try { const mp = getAssemblyMapText(); if (mp) L.push("Cocokkan label pasangan (ukiran layer ASSY_MARK) sebelum menempel/memasang: " + mp); } catch (e) {} }
  if (walls) L.push(ts ? "Pasang dinding ke deck: masukkan mur M3 ke saluran T-Slot, lalu kencangkan baut dari bawah plat." : "Pasang dinding ke deck lewat tab dan slot, tambahkan lem bila perlu.");
  if (walls) L.push("Sambung sudut dinding (" + ({ tslot_corner: "T-Slot Vertikal M3", finger_joint: "Finger Joint", butt_joint: "Butt Joint" }[state.wallCornerJoint] || "T-Slot Vertikal M3") + ") sebelum memasang motor.");
  L.push(isWallBracketMotor(state.motor) ? "Pasang dinamo ke dinding bracket dengan baut M3: lubang as harus lurus dengan roda, lalu cek gearbox tidak menabrak dinding." : "Pasang braket U dinamo ke dek dengan baut, lalu masukkan dinamo.");
  L.push("Pasang roda/ban ke as dan pastikan tidak menyentuh sasis saat berputar (tangan).");
  if (getCasterBalls().length) L.push("Pasang ball caster dan cek bola berputar bebas serta menyentuh lantai bersama kedua roda.");
  if (stk) L.push("Pasang spacer dan deck atas, lalu rapikan kabel di antara kedua deck.");
  L.push("Pasang MCU, driver, regulator, dan sensor sesuai posisi di CAD. Cek tidak ada modul yang menyentuh baut atau dinding.");
  L.push("Atur regulator ke tegangan target sebelum menyambung ke MCU, lalu pasang baterai terakhir dan cek polaritas.");
  L.push("Uji tanpa beban (roda terangkat): arah putaran tiap dinamo, lalu uji gerak di lantai dan cek robot tidak miring atau menyeret.");
  return L;
}
function openFastenerModal() {
  const items = computeFastenerList(), chk = buildAssemblyChecklist(), cats = [...new Set(items.map(i => i.cat))];
  const esc = t => String(t).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const tbl = cats.map(c => `<div style="margin:8px 0 3px;color:var(--accent,#38bdf8);font-weight:600;">${esc(c)}</div>` + items.filter(i => i.cat === c).map(i => `<div style="display:flex;gap:8px;padding:2px 0;border-bottom:1px dashed rgba(148,163,184,.25);"><span style="min-width:34px;font-weight:700;">${i.qty}×</span><span style="flex:1;">${esc(i.name)}<br><span style="opacity:.7;">${esc(i.spec)}${i.note ? " · " + esc(i.note) : ""}</span></span></div>`).join("")).join("");
  $("fastenerBox").innerHTML = `<b>${esc(currentProjectName)}</b>` + (tbl || "<div>Belum ada baut yang dibutuhkan.</div>") + `<div style="margin:12px 0 3px;color:var(--accent,#38bdf8);font-weight:600;">Checklist Rakit</div>` + chk.map((t, i) => `<label style="display:flex;gap:6px;padding:2px 0;"><input type="checkbox"><span>${i + 1}. ${esc(t)}</span></label>`).join("") + `<div style="margin-top:8px;opacity:.7;">Ukuran dan panjang baut adalah usulan dari tebal plat. Cek dengan komponen yang Anda punya sebelum dibeli.</div>`;
  $("fastenerModal").classList.add("show");
}
function fastenerText() {
  const items = computeFastenerList(), chk = buildAssemblyChecklist();
  return `DAFTAR BAUT & CHECKLIST RAKIT - ${currentProjectName}\n` + items.map(i => `${i.qty}× ${i.name} [${i.spec}]${i.note ? " - " + i.note : ""}`).join("\n") + "\n\nCHECKLIST RAKIT\n" + chk.map((t, i) => `[ ] ${i + 1}. ${t}`).join("\n");
}
function copyFastenerList() { navigator.clipboard?.writeText(fastenerText()); showToast("📋 Daftar baut disalin!"); }
function exportFastenerCSV() {
  const q = v => `"${String(v).replace(/"/g, '""')}"`, items = computeFastenerList();
  const csv = "\uFEFF" + ["Kategori,Nama,Jumlah,Spesifikasi,Catatan"].concat(items.map(i => [i.cat, i.name, i.qty, i.spec, i.note].map(q).join(","))).join("\n");
  triggerDownload(new Blob([csv], { type: "text/csv;charset=utf-8" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_baut.csv`);
  showToast("📥 CSV daftar baut diekspor!");
}
function openBomModal() {
  const bat = getBatteryPackSpec(), numM = state.driveType === "4wd" ? 4 : 2;
  $("bomContentBox").textContent = `PROYEK: ${currentProjectName}\n----------------------------------------\n1. Plat Sasis Utama: ${state.W}×${state.L}×${state.thickness} mm (${state.stackedChassis ? "2-Deck Tumpuk" : "Single Deck"})\n2. Vertical Wall: ${verticalWalls.length} dinding (${state.wallJointType === "tslot" ? "T-Slot M3 + Mortise" : "Tab & Slot"})\n3. Dinamo Penggerak: ${numM}× ${state.motor.name} (${state.motorRpm} RPM @ ${state.motorRatedV}V)\n4. Ban & Roda: ${numM}× ${TIRE_DB[state.tireType]?.name} Ø${state.wheelDia}×${state.wheelWidth} mm\n5. Baterai: ${bat.label} (${bat.totalVolt}V)\n6. Mikrokontroler: 1× ${MCU_DB[state.mcuPreset]?.name}\n7. Driver Motor: ${state.driverCount}× ${DRIVER_DB[state.driverPreset]?.name}\n8. Regulator Daya: ${REG_DB[state.regPreset]?.name}\n----------------------------------------\nEstimasi Berat Total: ~${geom.totalWeight} gram | Top Speed: ~${geom.speedMs.toFixed(2)} m/s`;
  $("bomModal").classList.add("show");
}
function copyBomToClipboard() { navigator.clipboard?.writeText($("bomContentBox").textContent); showToast("📋 Daftar BOM disalin!"); }
function sendBomToWhatsApp() { window.open(`https://wa.me/628551291055?text=${encodeURIComponent($("bomContentBox").textContent)}`, "_blank"); }
function openHelpModal() { $("helpModal").classList.add("show"); }
function openViewer3D() { autoSaveLastState(); window.open("./viewer_3d.html", "_blank"); }
function newDesign() {
  pushUndoSnapshot(); verticalWalls = []; selectedWallId = null; refreshWallSelect(); updateWallStatus();
  applyPreset("soccer_4wd");   // reset semua parameter ke nilai awal
  // Kanvas kosong: hanya sumbu X dan Y sebagai acuan garis tengah. Pengguna menggambar sasis sendiri atau memilih layout/preset.
  customChassisPoly = null; customChassisConstraints = []; chSelPt = -1; chBlank = true;
  $("chassisShape").value = "custom"; $("presetSelect").value = "custom";
  readInputs(); computeGeometry(); view.panX = 0; view.panY = 0; view.zoom = Math.min(4, view.zoom || 2); chRefreshPointUI();
  startChassisDraw();
  showToast("＋ Kanvas kosong. Gambar sasis dengan D-Pad/ketuk kanvas, atau pilih Preset / Bentuk Sasis untuk memakai layout yang ada.");
}
/* ============================================================================
   CHECK DESIGN / ANALISA TEKNIK (modal 🩺) — pemeriksaan nyata + Auto-Fix
   ============================================================================ */
function auditPointInPoly(pt, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > pt.y) !== (b.y > pt.y) && pt.x < ((b.x - a.x) * (pt.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

/* =====================================================================
   PRODUCTION GATE — gerbang kesiapan potong sebelum export produksi
   ===================================================================== */
const CRITICAL_IDS = new Set([
  "shape", "motor", "wallholes", "elec", "wc", "ball", "mezz", "wall", "sumoLimit", "role", "kerf"
]);
const IMPORTANT_WARN_IDS = new Set([
  "gc", "cog", "tip", "cur", "volt", "stiff", "stack", "upslot", "kerf"
]);

/**
 * Evaluasi kesiapan produksi berdasarkan hasil runDesignAudit().
 * level 0 = Belum Layak (ada fail kritis), 1 = Perlu Revisi, 2 = Siap Potong
 */
function evaluateProductionGate() {
  const results = runDesignAudit();
  // Semua status FAIL adalah blocking. Jangan bergantung pada daftar ID yang mudah tertinggal.
  const blockingFails = results.filter(r => r.status === "fail");
  const criticalFails = blockingFails; // kompatibilitas dengan UI / handler versi sebelumnya
  const importantWarns = results.filter(r => IMPORTANT_WARN_IDS.has(r.id) && r.status === "warn");
  const allWarns = results.filter(r => r.status === "warn");
  const fails = blockingFails.length;
  const warns = allWarns.length;
  const score = Math.max(0, 100 - fails * 20 - warns * 7);

  let level = 2;
  if (blockingFails.length > 0) level = 0;
  else if (allWarns.length > 0 || score < 90) level = 1;

  const extras = [];
  if (state && state.thickness < 2.5) extras.push("Tebal material < 2,5 mm berisiko untuk sasis kompetisi");
  if ((verticalWalls || []).some(w => (parseFloat(w.height) || 0) < 15 && w.visible !== false)) {
    extras.push("Ada dinding < 15 mm — periksa kekakuan");
  }

  const prod = ensureProductionMeta();
  if (!prod || !prod.couponGeneratedAt) {
    extras.push("Lembar Uji Kerf belum digenerate.");
  } else if (prod.measuredKerf == null || !Number.isFinite(+prod.measuredKerf) || !prod.couponMeasuredAt) {
    extras.push("Lembar Uji Kerf sudah digenerate, tetapi hasil pengukuran kerf belum dicatat.");
  }
  if (level === 2 && extras.length) level = 1;

  const labels = ["Belum Layak", "Perlu Revisi", "Siap Potong"];
  const messages = [
    `Ekspor diblokir: ditemukan ${blockingFails.length} kegagalan geometri/produksi yang harus diperbaiki.`,
    `Desain dapat diekspor setelah konfirmasi, tetapi masih ada ${allWarns.length} peringatan dan/atau catatan kalibrasi.`,
    "Desain lulus seluruh pemeriksaan dan persyaratan kalibrasi yang tercatat. Siap untuk produksi."
  ];

  return {
    level, label: labels[level], score,
    criticalFails, blockingFails, importantWarns, allWarns,
    allResults: results,
    canExport: blockingFails.length === 0,
    requiresConfirm: level === 1,
    message: messages[level], extras
  };
}

function updateProductionGateBadge() {
  const badge = $("productionGateBadge");
  if (!badge) return;
  let gate;
  try { gate = evaluateProductionGate(); } catch (e) { return; }
  badge.className = "gate-badge gate-" + gate.level;
  const labelEl = $("gateLabel");
  const scoreEl = $("gateScore");
  if (labelEl) labelEl.textContent = gate.label;
  if (scoreEl) scoreEl.textContent = gate.score;
  badge.title = gate.message + (gate.extras.length ? "\n• " + gate.extras.join("\n• ") : "");
  if (typeof designMeta !== "undefined" && designMeta) {
    designMeta.production = designMeta.production || {};
    designMeta.production.lastGateLevel = gate.level;
    designMeta.production.lastGateScore = gate.score;
    designMeta.production.lastGateAt = new Date().toISOString();
  }
}

function guardedExport(exportFn, opts = {}) {
  let gate;
  try { gate = evaluateProductionGate(); } catch (e) {
    showToast("Gagal mengevaluasi Production Gate");
    return;
  }
  updateProductionGateBadge();

  if (gate.level === 0) {
    openProductionGateModal(gate, exportFn);
    showToast("Export diblokir: masih ada masalah kritis");
    return;
  }
  if (gate.level === 1 && !opts.force) {
    openProductionConfirmModal(gate, () => {
      try { exportFn(); } catch (err) { console.error(err); showToast("Export gagal"); }
    });
    return;
  }
  try { exportFn(); } catch (err) { console.error(err); showToast("Export gagal"); }
}

/* Kegagalan aturan DESAIN (posisi modul, CoG, dinamo, dinding) boleh diekspor tetap setelah konfirmasi eksplisit; kegagalan GEOMETRI
   (kontur/offset kerf/slot menembus tepi, dll.) tetap memblokir karena menghasilkan DXF yang salah. */
const GATE_OVERRIDABLE_IDS = new Set(["cog", "elec", "motor", "wallholes", "volt"]);
function gateCanOverride(gate) { const f = (gate && (gate.blockingFails || gate.criticalFails)) || []; return f.length > 0 && f.every(r => GATE_OVERRIDABLE_IDS.has(r.id)); }
function onGateOverrideCheck() { const c = $("prodGateOverrideCheck"), b = $("prodGateOverrideBtn"); if (b) b.disabled = !(c && c.checked); }
function runGateOverride() {
  const fn = window._gateExportFn; closeModals();
  if (typeof fn !== "function") return;
  showToast("⚠️ Ekspor tetap dijalankan dengan kegagalan desain yang diabaikan.");
  try { fn(); } catch (err) { console.error(err); showToast("Export gagal"); }
}
function openProductionGateModal(gate, exportFn) {
  closeModals();
  const body = $("prodGateBody");
  const title = $("prodGateTitle");
  const msg = $("prodGateMessage");
  const scoreEl = $("prodGateScore");
  if (!body) return;
  if (title) title.textContent = "Production Gate — " + (gate ? gate.label : "Belum Layak");
  if (msg) msg.textContent = gate ? gate.message : "";
  if (scoreEl) scoreEl.textContent = gate ? gate.score + "/100" : "—";

  const items = (gate && (gate.blockingFails || gate.criticalFails)) || [];
  body.innerHTML = items.length
    ? items.map((r, idx) => {
        const fixes = (r.fixes || []).map((f, fi) =>
          `<button type="button" class="btn-autofix" onclick="applyAuditFixFromGate(${idx},${fi})">🔧 ${f.label}</button>`
        ).join("");
        return `<div class="audit-item st-fail"><div class="audit-item-head"><span>${r.title}</span><span class="audit-badge fail">GAGAL</span></div><div class="audit-item-desc">${r.desc}</div>${fixes ? `<div class="audit-fix-row">${fixes}</div>` : ""}</div>`;
      }).join("")
    : `<div class="spec-box">Tidak ada kegagalan yang memblokir ekspor.</div>`;

  window._lastGate = gate;
  window._gateExportFn = typeof exportFn === "function" ? exportFn : null;
  const ov = $("prodGateOverride");
  if (ov) {
    const can = !!window._gateExportFn && gateCanOverride(gate);
    ov.style.display = can ? "block" : "none";
    const c = $("prodGateOverrideCheck"); if (c) c.checked = false; onGateOverrideCheck();
  }
  $("productionGateModal").classList.add("show");
}

function openProductionConfirmModal(gate, onConfirm) {
  closeModals();
  const body = $("prodConfirmBody");
  const msg = $("prodConfirmMessage");
  if (msg) msg.textContent = gate ? gate.message : "";
  const warns = (gate && (gate.allWarns || gate.importantWarns)) || [];
  const extras = (gate && gate.extras) || [];
  let html = "";
  if (warns.length) {
    html += warns.map(r => `<div class="audit-item st-warn"><div class="audit-item-head"><span>${r.title}</span><span class="audit-badge warn">PERINGATAN</span></div><div class="audit-item-desc">${r.desc}</div></div>`).join("");
  }
  if (extras.length) {
    html += `<div class="spec-box" style="margin-top:8px;"><b>Catatan tambahan:</b><ul style="margin:4px 0 0 16px;padding:0;">${extras.map(e => `<li>${e}</li>`).join("")}</ul></div>`;
  }
  if (body) body.innerHTML = html || `<div class="spec-box">Tidak ada peringatan penting.</div>`;

  const chk = $("prodConfirmCheck");
  if (chk) chk.checked = false;
  const btn = $("prodConfirmExportBtn");
  if (btn) {
    btn.disabled = true;
    btn.onclick = () => {
      closeModals();
      if (typeof onConfirm === "function") onConfirm();
    };
  }
  $("productionConfirmModal").classList.add("show");
}

function onProdConfirmCheckChange() {
  const chk = $("prodConfirmCheck");
  const btn = $("prodConfirmExportBtn");
  if (btn) btn.disabled = !(chk && chk.checked);
}

function applyAuditFixFromGate(resIdx, fixIdx) {
  const gate = window._lastGate;
  const failures = gate && (gate.blockingFails || gate.criticalFails);
  if (!failures || !failures[resIdx]) return;
  const fix = (failures[resIdx].fixes || [])[fixIdx];
  if (fix && typeof fix.fn === "function") {
    try { fix.fn(); } catch (e) { console.error(e); }
    showToast("Perbaikan diterapkan");
    setTimeout(() => {
      const g = evaluateProductionGate();
      updateProductionGateBadge();
      if (g.level === 0) openProductionGateModal(g);
      else { closeModals(); showToast("Masalah kritis teratasi — " + g.label); }
    }, 200);
  }
}

function openProductionGateFromBadge() {
  const gate = evaluateProductionGate();
  updateProductionGateBadge();
  if (gate.level === 0) openProductionGateModal(gate);
  else openProductionGateModal(gate);
}

function markCouponGenerated() {
  if (typeof designMeta === "undefined" || !designMeta) return;
  designMeta.production = designMeta.production || {};
  designMeta.production.couponGeneratedAt = new Date().toISOString();
  designMeta.production.couponMeasuredAt = null;
  designMeta.production.measuredKerf = null;
  if ($("kerfMeasuredMm")) $("kerfMeasuredMm").value = "";
  try { updateKerfMeasuredHint(); } catch (e) {}
  try { updateProductionGateBadge(); } catch (e) {}
  try { autoSaveLastState(); } catch (e) {}
}

/* Engineering screening helpers: geometric checks only, not FEA/material certification. */
function robocadPointSegmentDistance2D(p, a, b) {
  if (![p && p.x, p && p.y, a && a.x, a && a.y, b && b.x, b && b.y].every(Number.isFinite)) return Infinity;
  const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy;
  if (l2 < 1e-12) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2));
  return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy);
}
function robocadPointInPolygon2D(p, poly) {
  if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.y) || !Array.isArray(poly) || poly.length < 3) return false;
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[j], b = poly[i];
    if (robocadPointSegmentDistance2D(p, a, b) < 1e-7) return true;
    if ((a.y > p.y) !== (b.y > p.y) && p.x < (b.x - a.x) * (p.y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
function robocadHoleEdgeLigament(hole, poly) {
  if (!hole || !Number.isFinite(hole.x) || !Number.isFinite(hole.y) || !Number.isFinite(hole.d) || hole.d <= 0 || !Array.isArray(poly) || poly.length < 3) return { valid: false, outside: true, ligament: NaN };
  if (!robocadPointInPolygon2D(hole, poly)) return { valid: true, outside: true, ligament: -hole.d / 2 };
  let edge = Infinity;
  for (let i = 0; i < poly.length; i++) edge = Math.min(edge, robocadPointSegmentDistance2D(hole, poly[i], poly[(i + 1) % poly.length]));
  return { valid: Number.isFinite(edge), outside: false, ligament: edge - hole.d / 2 };
}
function robocadAuditHoleLigaments(holes, poly, minLigament = 1.5) {
  const unique = new Map(), results = [];
  (Array.isArray(holes) ? holes : []).forEach(h => {
    if (!h || h.isMezz || h.isUpper) return; // holes belonging to a separate pad/deck are not holes in the main plate
    const key = [Number(h.x).toFixed(3), Number(h.y).toFixed(3), Number(h.d).toFixed(3)].join('|');
    if (unique.has(key)) return;
    unique.set(key, true);
    const r = robocadHoleEdgeLigament(h, poly);
    if (r.valid && (r.outside || r.ligament < minLigament)) results.push({ x: h.x, y: h.y, d: h.d, outside: r.outside, ligament: r.ligament });
  });
  return results;
}
function robocadWallSlenderness(walls, defaultThickness = 3, defaultHeight = 25) {
  return (Array.isArray(walls) ? walls : []).filter(w => w && w.visible !== false).map(w => {
    const t = Number(w.thickness) > 0 ? Number(w.thickness) : defaultThickness;
    const h = Number(w.height) > 0 ? Number(w.height) : defaultHeight;
    return { id: w.id || w.name || 'dinding', thickness: t, height: h, ratio: t > 0 ? h / t : Infinity };
  }).filter(w => Number.isFinite(w.ratio));
}

/* Material reference data for screening only. Density ranges are effective bulk values;
   printed-part density depends strongly on infill, walls, and print orientation. */
function robocadMaterialProfile(material) {
  const key = String(material || 'acrylic').toLowerCase();
  const profiles = {
    acrylic: { key: 'acrylic', name: 'Akrilik/PMMA', densityMin: 1.17, densityMax: 1.20, modulusMin: 2.5, modulusMax: 3.3, notes: 'getas; sensitif terhadap takik, retak, dan panas' },
    plywood: { key: 'plywood', name: 'Plywood', densityMin: 0.45, densityMax: 0.75, modulusMin: 4.0, modulusMax: 10.0, notes: 'anisotropik; arah serat, jumlah lapisan, lem, dan kelembapan berpengaruh besar' },
    '3dprint': { key: '3dprint', name: '3D Print (termoplastik)', densityMin: 0.45, densityMax: 1.20, modulusMin: 1.5, modulusMax: 3.5, notes: 'sangat bergantung polimer, infill, orientasi layer, perimeter, suhu, dan kualitas cetak' }
  };
  return profiles[key] || profiles.acrylic;
}
function robocadEstimateWallMaterialMass(walls, defaultMaterial = 'acrylic') {
  let minGrams = 0, maxGrams = 0, wallCount = 0, unknownGeometry = 0;
  const byMaterial = {};
  (Array.isArray(walls) ? walls : []).forEach(w => {
    if (!w || w.visible === false) return;
    const pts = Array.isArray(w.points) ? w.points : [];
    const h = Number(w.height), t = Number(w.thickness);
    if (pts.length < 2 || !Number.isFinite(h) || h <= 0 || !Number.isFinite(t) || t <= 0) { unknownGeometry++; return; }
    let length = 0;
    let validPoints = true;
    for (let i = 1; i < pts.length; i++) {
      if (![pts[i - 1] && pts[i - 1].x, pts[i - 1] && pts[i - 1].y, pts[i] && pts[i].x, pts[i] && pts[i].y].every(Number.isFinite)) { validPoints = false; break; }
      length += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    if (!validPoints || !(length > 0)) { unknownGeometry++; return; }
    const profile = robocadMaterialProfile(w.material || defaultMaterial);
    const volumeMm3 = length * h * t;
    const low = volumeMm3 * profile.densityMin / 1000;
    const high = volumeMm3 * profile.densityMax / 1000;
    minGrams += low; maxGrams += high; wallCount++;
    if (!byMaterial[profile.key]) byMaterial[profile.key] = { name: profile.name, minGrams: 0, maxGrams: 0, modulusMin: profile.modulusMin, modulusMax: profile.modulusMax, notes: profile.notes };
    byMaterial[profile.key].minGrams += low; byMaterial[profile.key].maxGrams += high;
  });
  return { minGrams, maxGrams, wallCount, unknownGeometry, byMaterial };
}

function runDesignAudit() {
  readInputs(); computeGeometry();
  const R = [], hw = geom.hw, hl = geom.hl;
  const add = (id, title, status, desc, fixes = []) => R.push({ id, title, status, desc, fixes });
  const setVal = (id, v) => { const el = $(id); if (el) el.value = v; };
  const lfM = geom.lfMetrics, topY = lfM ? lfM.headFrontY : hl;

  // 0. Sasis gambar bebas: kontur tidak boleh berpotongan sendiri, tidak terlalu sempit
  if (state.shape === "custom") {
    if (!chPolyValid(customChassisPoly)) add("shape", "Sasis Gambar Bebas", "fail", "Bentuk Gambar Bebas dipilih tetapi belum ada kontur. Tekan ✏️ Gambar Sasis atau pilih bentuk lain.");
    else {
      const cpoly = getChassisPolygon(false), bb = chPolyBBox(customChassisPoly);
      const issues = [];
      if (lfPolySelfIntersects(customChassisPoly)) issues.push("kontur berpotongan sendiri (garis saling silang)");
      if (lfPolySelfIntersects(cpoly) && !issues.length) issues.push("kontur setelah coakan ban berpotongan sendiri");
      let minEdge = Infinity; customChassisPoly.forEach((a, i) => { const b = customChassisPoly[(i + 1) % customChassisPoly.length]; minEdge = Math.min(minEdge, Math.hypot(a.x - b.x, a.y - b.y)); });
      if (minEdge < 1) issues.push(`ada sisi sangat pendek (${minEdge.toFixed(2)} mm), sulit dipotong`);
      if (bb.x1 - bb.x0 < 60 || bb.y1 - bb.y0 < 60) issues.push("ukuran kurang dari 60 mm sehingga dibulatkan ke 60 mm oleh editor");
      if (issues.length) add("shape", "Sasis Gambar Bebas", issues[0].includes("berpotongan") ? "fail" : "warn", issues.join(" • ") + ".");
      else add("shape", "Sasis Gambar Bebas", "pass", `${customChassisPoly.length} titik, ${(bb.x1 - bb.x0).toFixed(1)} × ${(bb.y1 - bb.y0).toFixed(1)} mm, kontur tidak berpotongan.`);
    }
  }

  // 1. Dinamo
  const gap = geom.minMotorGap;
  if (geom.motorBoxCollisions && geom.motorBoxCollisions.length) {
    const names = geom.motorBoxCollisions.map(c => `${c.a} ↔ ${c.b} (tumpang tindih ${c.overlapX.toFixed(1)} × ${c.overlapY.toFixed(1)} mm)`).join(", ");
    add("motor", "Jarak & Tabrakan Dinamo", "fail", `Badan dinamo saling bertabrakan: ${names}. Atur jarak sumbu roda (wheelbase), orientasi motor, atau pilih ukuran dinamo yang sesuai.`);
  } else if (gap < 0) {
    const newW = Math.min(400, Math.ceil(state.W - gap + 2));
    add("motor", "Jarak Dinamo Kiri–Kanan", "fail", `Dinamo kiri & kanan bertabrakan ${(-gap).toFixed(1)} mm. Lebarkan sasis atau perkecil coakan/dinamo.`,
      [{ label: `Lebarkan sasis → ${newW} mm`, fn: () => { setVal("chassisWidth", newW); onParamChange(); } }]);
  } else if (gap < 3) {
    add("motor", "Jarak Dinamo Kiri–Kanan", "warn", `Celah antar dinamo hanya ${gap.toFixed(1)} mm (disarankan ≥ 3 mm untuk kabel/gearbox).`,
      [{ label: `Lebarkan sasis → ${Math.ceil(state.W + 4 - gap)} mm`, fn: () => { setVal("chassisWidth", Math.min(400, Math.ceil(state.W + 4 - gap))); onParamChange(); } }]);
  } else {
    // lubang baut bracket motor harus berada di dalam plat (jarak lubang berbeda per tipe motor)
    const bodyForMotor = getChassisPolygon(false), mOut = getAllDrillHoles().filter(h => h.isMotor && !auditPointInPoly(h, bodyForMotor)).length;
    if (mOut > 0) add("motor", "Jarak Dinamo Kiri–Kanan", "warn", `Celah antar dinamo ${gap.toFixed(1)} mm — aman, tetapi ${mOut} lubang baut bracket motor (jarak ${state.motor.mountSpan || 12} mm) berada di luar plat. Geser sumbu roda ke tengah atau perbesar sasis.`,
      [{ label: "Offset sumbu → 0%", fn: () => { setVal("axleOffsetPct", 0); onParamChange(); } }]);
    else add("motor", "Jarak Dinamo Kiri–Kanan", "pass", `Celah antar dinamo ${gap.toFixed(1)} mm — aman.`);
  }

  // 1b. Dinamo selain N20: lubang baut bracket ada di dinding vertikal (lihat getMotorWallBracketHoles)
  if (isWallBracketMotor(state.motor) && state.genMotorMounts) {
    const mi = R.find(r => r.id === "motor"), msgs = [], fixes = [];
    try {
      const info = getMotorWallBracketHoles();
      buildWall2DCuttingParts();   // mengisi wallBracketWarnings
      if (info.missing.length && !ttOpenTireSide()) msgs.push(`Dinamo sisi ${[...new Set(info.missing)].join("/")} belum punya dinding vertikal bracket di tepi dalam coakan (sejajar sumbu Y, dekat as).`);
      if (info.missingInner && info.missingInner.length) msgs.push(`Gearbox TT Vertikal sisi ${[...new Set(info.missingInner)].join("/")} belum punya dinding pasangan di muka dalam gearbox (sejajar sumbu Y, menempel gearbox, toleransi ±6 mm) — baut belum diapit dua dinding.`);
      const need = Math.max(0, ...wallBracketWarnings.map(w => w.needH || 0));
      if (need > 0) {
        msgs.push(`Dinding terlalu rendah untuk lubang bracket motor (butuh ≥ ${need} mm).`);
        fixes.push({ label: `Tinggi dinding → ${need} mm`, fn: () => { const ids = new Set(wallBracketWarnings.filter(w => w.needH).map(w => w.wallId)); verticalWalls.forEach(w => { if (ids.has(w.id)) w.height = Math.max(parseFloat(w.height) || 0, need); }); setVal("wallHeight", Math.max(state.wallHeight || 0, need)); onParamChange(); } });
      }
      [...new Set(wallBracketWarnings.filter(w => !w.needH).map(w => w.why))].slice(0, 3).forEach(t => msgs.push(t.charAt(0).toUpperCase() + t.slice(1) + "."));
    } catch (e) {}
    if (msgs.length && mi) { if (mi.status === "pass") mi.status = "warn"; mi.desc += " " + msgs.join(" "); mi.fixes.push(...fixes); }
  }

  // 1c. Lubang as & baut dinamo pada dinding vertikal (semua jenis dinamo)
  try {
    const info = getMotorWallBracketHoles(); buildWall2DCuttingParts();
    let nAs = 0, nBolt = 0, nWall = new Set(); info.bySeg.forEach((list, key) => { nWall.add(key.slice(0, key.lastIndexOf(":"))); list.forEach(h => { if (h.kind === "as") nAs++; else nBolt++; }); });
    const msgs = [], fixes = []; let st = "pass";
    const bracket = isWallBracketMotor(state.motor);
    if (bracket && state.genMotorMounts) {
      if (info.missing.length && ttOpenTireSide()) msgs.push(`Sisi ban sengaja tanpa dinding (desain 3 sisi): lubang as/baut hanya dibuat di dinding sisi dalam gearbox.`);
      else if (info.missing.length) { msgs.push(`Dinamo sisi ${[...new Set(info.missing)].join("/")}: tidak ada dinding vertikal bracket di tepi dalam coakan, sehingga lubang as dan baut belum dibuat.`); st = "fail"; }
      if (info.missingInner && info.missingInner.length) { msgs.push(`TT Vertikal sisi ${[...new Set(info.missingInner)].join("/")}: dinding pasangan di muka dalam gearbox belum ada (lubang as dan baut sisi dalam belum dibuat).`); if (st !== "fail") st = "warn"; }
    } else if (!bracket && !nAs && verticalWalls.length) {
      msgs.push("Tidak ada dinding vertikal yang dilewati poros dinamo (tidak perlu lubang as).");
    }
    const dropped = wallBracketWarnings.filter(w => w.needH || /luar panel|bertabrakan|tepi bawah|ujung panel/.test(w.why));
    const need = Math.max(0, ...dropped.map(w => w.needH || 0));
    if (need > 0) { msgs.push(`Dinding terlalu rendah: ada lubang as/baut yang tidak bisa dibuat (butuh tinggi ≥ ${need} mm).`); st = "fail"; fixes.push({ label: `Tinggi dinding → ${need} mm`, fn: () => { const ids = new Set(wallBracketWarnings.filter(w => w.needH).map(w => w.wallId)); verticalWalls.forEach(w => { if (ids.has(w.id)) w.height = Math.max(parseFloat(w.height) || 0, need); }); onParamChange(); } }); }
    [...new Set(dropped.filter(w => !w.needH).map(w => w.why))].slice(0, 3).forEach(t => { msgs.push(t.charAt(0).toUpperCase() + t.slice(1) + "."); if (st === "pass") st = "warn"; });
    if (nAs + nBolt > 0 || msgs.length) add("wallholes", "Lubang As & Baut Dinamo pada Dinding", st, `${nAs} lubang as dan ${nBolt} lubang baut dinamo pada ${nWall.size} dinding.` + (msgs.length ? " " + msgs.join(" ") : ""), fixes);
  } catch (e) {}

  // 2. Elektronik
  const oob = [], overlap = [], wellOver = [], lfBody = lfM ? getChassisPolygon(false) : null, lfUpper = (lfM && state.stackedChassis) ? getLfUpperDeckPolygon() : null;
  geom.elecBoxes.forEach((a, i) => {
    if (lfBody && a.deckLevel === "lower" && !lfRectInBody(lfBody, a, 0.5) && !oob.includes(a.label)) oob.push(a.label);
    if (lfUpper && a.deckLevel === "upper" && !lfRectInBody(lfUpper, a, 0.5) && !oob.includes(a.label)) oob.push(a.label);   // dek atas LF hanya body belakang
    if ((Math.abs(a.xMin) > hw - 1 || Math.abs(a.xMax) > hw - 1 || a.yMin < -hl - 1 || a.yMax > topY + 1) && !oob.includes(a.label)) oob.push(a.label);
    for (let j = i + 1; j < geom.elecBoxes.length; j++) {
      const b = geom.elecBoxes[j];
      if (a.deckLevel === b.deckLevel && a.xMin < b.xMax + 1 && a.xMax > b.xMin - 1 && a.yMin < b.yMax + 1 && a.yMax > b.yMin - 1) overlap.push(`${a.label}↔${b.label}`);
    }
    if (geom.inboard && a.deckLevel === "lower") {
      const edge = hw - geom.wellWidth - 0.5, maxAbsX = Math.max(Math.abs(a.xMin), Math.abs(a.xMax));
      if (maxAbsX > edge && geom.axlesY.some(ay => a.yMax > ay - geom.wellLength / 2 && a.yMin < ay + geom.wellLength / 2)) wellOver.push(a.label);
    }
  });
  if (oob.length || overlap.length || wellOver.length) {
    const msg = [];
    if (overlap.length) msg.push(`Bertabrakan: ${overlap.join(", ")}`);
    if (oob.length) msg.push(`Keluar sasis: ${oob.join(", ")}`);
    if (wellOver.length) msg.push(`Menimpa coakan ban: ${wellOver.join(", ")}`);
    add("elec", "Posisi Modul Elektronik", "fail", msg.join(" • ") + ".", [
      { label: "Auto-Arrange modul", fn: () => autoArrangeElectronics(true) },
      ...(oob.length ? [{ label: `Panjang sasis → ${Math.min(400, Math.ceil(state.L + 40))} mm`, fn: () => { setVal("chassisLength", Math.min(400, Math.ceil(state.L + 40))); onParamChange(); autoArrangeElectronics(true); } }] : [])
    ]);
  } else add("elec", "Posisi Modul Elektronik", "pass", `${geom.elecBoxes.length} modul berada di dalam sasis tanpa tabrakan.`);

  // 3. CoG
  const cd = geom.cogDeltaDist;
  const cogHint = `CoG X ${geom.cogX.toFixed(1)} / Y ${geom.cogY.toFixed(1)} mm vs target Y ${geom.targetCogY.toFixed(1)} mm (selisih ${cd.toFixed(1)} mm).`;
  if (cd <= 6) add("cog", "Titik Berat (CoG)", "pass", cogHint);
  else add("cog", "Titik Berat (CoG)", cd <= 14 ? "warn" : "fail", cogHint + ` Geser baterai (komponen terberat) ke arah ${geom.cogY > geom.targetCogY ? "belakang (Y−)" : "depan (Y+)"} / ${geom.cogX > 0 ? "kiri" : "kanan"}.`);
  try { const sf = getSumoFeatures(); if (sf) {
    const ww = sf.bb.x1 - sf.bb.x0, mini = ww <= 100.5;
    if (mini) add("sumoLimit", "Dimensi Sumo (scoop)", sf.totalLen <= 100.5 && ww <= 100.5 ? "pass" : "warn", `Lebar ${ww.toFixed(1)} mm, panjang sasis+scoop ${sf.totalLen.toFixed(1)} mm (batas Mini Sumo 100×100 mm saat start; abaikan jika scoop dilipat/dilepas).`, sf.totalLen > 100.5 ? ["Kurangi Scoop atau panjang sasis"] : []);
    else add("sumoLimit", "Dimensi Sumo (scoop)", "pass", `Lebar ${ww.toFixed(1)} mm, panjang sasis+scoop ${sf.totalLen.toFixed(1)} mm.`);
  } } catch (e) {}

  // 4. Kecepatan & ban
  const recGap = Math.abs(state.wheelDia - geom.recTireDia);
  if (geom.speedMs < 0.5 || geom.speedMs > 3.5 || recGap > 14) {
    add("speed", "Kecepatan & Ukuran Ban", "warn", `Kecepatan ${geom.speedMs.toFixed(2)} m/s (ideal 0.5–3.5), ban Ø${state.wheelDia} mm vs rekomendasi Ø${geom.recTireDia} mm.`,
      [{ label: `Terapkan ban Ø${geom.recTireDia}×${geom.recTireWidth}`, fn: () => applyRecommendedTire() }]);
  } else add("speed", "Kecepatan & Ukuran Ban", "pass", `Kecepatan ${geom.speedMs.toFixed(2)} m/s, ban Ø${state.wheelDia} mm sesuai rekomendasi.`);
  if (isWheelCaster2wdActive()) {   // Wheel caster 2WD: lubang braket & coakan bola harus di dalam plat dan tidak menimpa dinamo/komponen
    const body = getChassisPolygon(), whs = getAllDrillHoles().filter(h => h.isCaster), msgs = [], fx = [];
    const outN = whs.filter(h => !lfCircleInBody(body, h, 1.0)).length;
    if (outN) {
      msgs.push(`${outN} lubang caster keluar atau menyentuh tepi plat (sisa < 1 mm)`);
      const orig = state.wcOffset;
      for (let o = Math.ceil(orig) + 1; o <= geom.hl; o++) {
        const sv = state.wcOffset; state.wcOffset = o; const ok = getAllDrillHoles().filter(h => h.isCaster).every(h => lfCircleInBody(body, h, 1.0)); state.wcOffset = sv;
        if (ok) { fx.push({ label: `Jarak dari tepi → ${o} mm`, fn: () => { setVal("wcOffset", o); onParamChange(); } }); break; }
      }
    }
    const circRect = (h, b) => { const dx = Math.max(b.xMin - h.x, 0, h.x - b.xMax), dy = Math.max(b.yMin - h.y, 0, h.y - b.yMax); return Math.hypot(dx, dy) < h.d / 2 + 0.5; };
    const eN = whs.filter(h => (geom.elecBoxes || []).some(b => b.deckLevel !== "upper" && circRect(h, b))).length;
    const mN = whs.filter(h => (geom.motorBoxes || []).some(b => circRect(h, b))).length;
    if (eN) { msgs.push(`${eN} lubang caster menimpa komponen elektronik`); fx.push({ label: "Auto-Arrange komponen", fn: () => { autoArrangeElectronics(); } }); }
    if (mN) msgs.push(`${mN} lubang caster menimpa dinamo/gearbox`);
    add("wc", "Wheel Caster 2WD", outN || mN ? "fail" : (eN ? "warn" : "pass"), msgs.length ? msgs.join(" • ") + "." : `${whs.length} lubang caster di dalam plat, tinggi dasar plat → lantai ${getTireElevationMetrics().groundClearance.toFixed(1)} mm (tinggi braket + bola yang dibutuhkan).`, fx);
  }
  { // bola caster: bola harus muat di bawah plat (atau lubang bola cukup lebar jika menembus dasar plat)
    const cbs = getCasterBalls();
    if (cbs.length) {
      const msgs = []; let st = "pass"; const fx = [];
      cbs.forEach(cb => {
        const tag = cb.kind === "lf" ? "Caster LF" : `Caster ${cb.end === "front" ? "depan" : "belakang"}`;
        if (cb.gc <= 0) { st = "fail"; msgs.push(`${tag}: ground clearance ${cb.gc.toFixed(1)} mm, tidak ada ruang untuk bola`); }
        else if (cb.pdep > cb.thickness) { st = "fail"; msgs.push(`${tag}: bola Ø${cb.ballDia} menembus plat (${cb.pdep.toFixed(1)} mm &gt; tebal ${cb.thickness} mm). Gunakan bola ≤ Ø${(cb.gc + cb.thickness).toFixed(1)} mm`); }
        else if (cb.pdep > 0 && cb.chord + 1 > cb.centerDia) { if (st !== "fail") st = "warn"; msgs.push(`${tag}: bola Ø${cb.ballDia} masuk ${cb.pdep.toFixed(1)} mm ke plat, lubang tengah harus ≥ ${(cb.chord + 1).toFixed(1)} mm (sekarang ${cb.centerDia} mm)`); }
      });
      add("ball", "Bola Caster", st, msgs.length ? msgs.join(" • ") + "." : `Bola caster ${cbs.map(c => "Ø" + c.ballDia + (c.auto ? " (otomatis)" : "")).join(", ")} muat di bawah plat (ground clearance ${cbs[0].gc.toFixed(1)} mm).`, fx);
    }
  }
  if (state.motor && state.motor.onPad) {   // pad mezanine dinamo
    const pads = getMezzPads(), msgs = [], poly = getChassisPolygon(false), mezzFixes = []; let st = "pass";
    if (!state.genMotorMounts) { msgs.push("Opsi 'lubang baut dinamo' mati sehingga pad dan lubang spacer tidak dibuat."); st = "warn"; }
    pads.forEach(pd => {
      const minGap = padSupportWall() ? 3 : 1;
      if (pd.spacerLen < 0) { msgs.push(`${pd.label}: elevasi ${pd.elev.toFixed(1)} mm lebih kecil dari tebal pad ${pd.thick} mm. Kurangi tebal pad atau naikkan elevasi.`); st = "fail"; }
      else if (pd.solid) { /* pad menempel di deck: valid */ }
      else if (pd.spacerLen < minGap) { msgs.push(`${pd.label}: celah penyangga hanya ${pd.spacerLen.toFixed(1)} mm, terlalu pendek untuk ${padSupportWall() ? "dinding" : "spacer"}. Tambahkan lapisan pad setebal ${pd.spacerLen.toFixed(1)} mm (pad menempel di deck).`); if (st !== "fail") st = "warn"; if (!mezzFixes.some(f => f.pad)) mezzFixes.push({ pad: true, label: `Tambah lapisan pad ${pd.spacerLen.toFixed(1)} mm`, fn: () => { padAddLayer(); } }); }
      else if (pd.spacerLen > 25 && st !== "fail") { msgs.push(`${pd.label}: spacer ${pd.spacerLen.toFixed(1)} mm cukup panjang (goyang). Pertimbangkan dinding penyangga.`); st = "warn"; }
      const pc = { x: (pd.x0 + pd.x1) / 2, y: (pd.y0 + pd.y1) / 2 }, inP = q => lfPtInPoly({ x: q.x + (pc.x - q.x) * 0.01, y: q.y + (pc.y - q.y) * 0.01 }, poly);   // titik tepat di tepi coakan: geser sedikit ke dalam
      const edgePts = []; pd.poly.forEach((q, k) => { const q2 = pd.poly[(k + 1) % pd.poly.length]; [0.25, 0.5, 0.75].forEach(t => edgePts.push({ x: q.x + (q2.x - q.x) * t, y: q.y + (q2.y - q.y) * t })); });
      if (!pd.poly.every(inP) || !edgePts.every(inP) || [...pd.spacers, ...pd.holes].some(q => !inP(q))) { msgs.push(`${pd.label}: pad/spacer keluar dari plat sasis.`); st = "fail"; }
      geom.elecBoxes.forEach(eb => { if (eb.deckLevel !== "upper" && pd.spacers.some(sp => sp.x > eb.xMin - 1 && sp.x < eb.xMax + 1 && sp.y > eb.yMin - 1 && sp.y < eb.yMax + 1)) { msgs.push(`${pd.label}: spacer menimpa ${eb.label}.`); if (st !== "fail") st = "warn"; } });
    });
    if (padSupportWall()) {   // penyangga dinding vertikal
      const L = pads[0] ? pads[0].spacerLen : 0;
      pads.forEach(pd => {
        if (pd.solid || pd.spacerLen < 3) return;
        const nCut = (pd.cutouts || []).length;
        if (nCut === 0) { msgs.push(`${pd.label}: belum ada dinding penyangga (tinggi dinding harus ${pd.spacerLen.toFixed(1)} mm dan berada di bawah pad). Tekan "Buat Dinding Penyangga".`); st = "fail"; }
        else if (padWallsUnder(pd).filter(w => wallSpansToPad(w)).length < 2) { msgs.push(`${pd.label}: hanya 1 dinding penyangga; tambahkan dinding kedua agar pad kokoh.`); if (st !== "fail") st = "warn"; }
        const under = padWallsUnder(pd).filter(w => !wallSpansToPad(w));
        if (under.length) { msgs.push(`${pd.label}: ${under.length} dinding di bawah pad bertinggi ≠ ${pd.spacerLen.toFixed(1)} mm sehingga tidak ikut menopang (tab/slot tidak dibuat).`); if (st !== "fail") st = "warn"; mezzFixes.push({ label: `Tinggi dinding → ${pd.spacerLen.toFixed(1)} mm`, fn: () => { padWallsUnder(pd).forEach(w => { w.height = +pd.spacerLen.toFixed(2); }); onParamChange(); } }); }
        (pd.cutouts || []).forEach(pl => pd.holes.forEach(h => { const xs2 = pl.map(q => q.x), ys2 = pl.map(q => q.y), cx = Math.max(Math.min(...xs2), Math.min(Math.max(...xs2), h.x)), cy = Math.max(Math.min(...ys2), Math.min(Math.max(...ys2), h.y)); if (Math.hypot(h.x - cx, h.y - cy) < h.d / 2 + 1) { msgs.push(`${pd.label}: slot dinding menabrak lubang baut dinamo.`); st = "fail"; } }));
        (pd.cutouts || []).forEach(pl => { if (pl.some(q => cpEdgeDist(q, pd.poly) < 1.5 || !lfPtInPoly(q, pd.poly))) { msgs.push(`${pd.label}: slot dinding terlalu dekat tepi pad.`); if (st !== "fail") st = "warn"; } });
      });
    }
    for (let i = 0; i < pads.length; i++) for (let j = i + 1; j < pads.length; j++) { const a = pads[i], b = pads[j]; if (a.x0 < b.x1 && a.x1 > b.x0 && a.y0 < b.y1 && a.y1 > b.y0 && cpPolysOverlap(a.poly, b.poly)) { msgs.push(`${a.label} dan ${b.label} saling menimpa.`); st = "fail"; } }
    if (customPads) {   // pad bebas: tiap dinamo harus tertopang, pad tanpa dinamo, spacer, komponen di bawah pad, lubang baut tertutup pad
      const un = cpUncoveredMotors(); if (un.length) { msgs.push(`${un.length} dinamo belum tertopang pad (titik tengah dinamo harus berada di dalam pad).`); st = "fail"; }
      pads.forEach(pd => {
        if (!pd.motors.length) { msgs.push(`${pd.label}: tidak menopang dinamo mana pun.`); if (st !== "fail") st = "warn"; }
        if (!padSupportWall() && pd.spacers.length < 2) { msgs.push(`${pd.label}: butuh minimal 2 spacer (sekarang ${pd.spacers.length}).`); st = "fail"; }
        pd.holes.forEach(h => { const e = cpEdgeDist(h, pd.poly); if (e - h.d / 2 < 2.45) { msgs.push(`${pd.label}: lubang baut dinamo terlalu dekat tepi pad (sisa ${(e - h.d / 2).toFixed(1)} mm, minimal 2,5 mm).`); if (st !== "fail") st = "warn"; } });
        pd.spacers.forEach(sp => { const e = cpEdgeDist(sp, pd.poly); if (!lfPtInPoly(sp, pd.poly) || e - pd.spacerHoleD / 2 < 1.95) { msgs.push(`${pd.label}: spacer terlalu dekat tepi pad atau di luar pad.`); if (st !== "fail") st = "warn"; } });
        pd.spacers.forEach(sp => (geom.motorBoxes || []).forEach(mb => { if (pd.motors.includes(geom.motorBoxes.indexOf(mb)) && sp.x > mb.xMin - 2.5 && sp.x < mb.xMax + 2.5 && sp.y > mb.yMin - 2.5 && sp.y < mb.yMax + 2.5) { msgs.push(`${pd.label}: spacer menimpa badan dinamo.`); st = "fail"; } }));
        geom.elecBoxes.forEach(eb => { if (eb.deckLevel !== "upper" && lfPtInPoly({ x: eb.cx, y: eb.cy }, pd.poly)) { msgs.push(`${pd.label}: ${eb.label} berada di bawah pad, tingginya harus kurang dari spacer ${pd.spacerLen.toFixed(1)} mm.`); if (st !== "fail") st = "warn"; } });
      });
    }
    add("mezz", "Pad Mezanine Dinamo", st, msgs.length ? msgs.join(" • ") : (pads.length && pads.every(pd => pd.solid) ? `${pads.length} pad menempel langsung di deck (tebal pad total ${pads[0].thick} mm), tanpa spacer/dinding, semuanya di dalam plat.` : padSupportWall() ? `${pads.length} pad ditopang dinding vertikal (tinggi ${pads[0] ? pads[0].spacerLen.toFixed(1) : 0} mm, ${pads.reduce((a, pd) => a + (pd.cutouts || []).length, 0)} slot tab), tebal pad ${pads[0] ? pads[0].thick : 0} mm, semuanya di dalam plat.` : `${pads.length} pad, spacer ${pads[0] ? pads[0].spacerLen.toFixed(1) : 0} mm × ${pads[0] ? pads[0].spacers.length : 0} per pad, tebal pad ${pads[0] ? pads[0].thick : 0} mm, semuanya di dalam plat.`), mezzFixes);
  }
  { // ground clearance = Ø ban/2 − tinggi as dari permukaan plat − tebal plat
    const gcv = getTireElevationMetrics().groundClearance;
    const tg = getTireElevationMetrics();
    if (tg.mode !== "auto" && gcv >= 2) {
      const unmet = tg.wanted > 0 && !state.motor.wallBracket && !state.motor.onPad, miss = tg.mode === "target" && Number.isFinite(tg.target) && Math.abs(gcv - tg.target) > 0.6;
      add("gc", "Ground Clearance", unmet ? "warn" : (miss ? "warn" : "pass"),
        unmet ? `Elevasi poros ${tg.wanted.toFixed(1)} mm diminta, tetapi dinamo ${state.motor.short || state.motor.name} tidak punya dudukan yang bisa dinaikkan. GC aktual ${gcv.toFixed(1)} mm.`
        : miss ? `GC aktual ${gcv.toFixed(1)} mm, target ${tg.target} mm (elevasi hanya bisa menurunkan GC dari nilai alami ${Number(tg.gcNatural).toFixed(1)} mm).`
        : `GC aktual ${gcv.toFixed(1)} mm${tg.mode === "target" ? ` sesuai target ${tg.target} mm` : ""} dengan elevasi poros +${tg.axleElev.toFixed(1)} mm (alami ${Number(tg.gcNatural).toFixed(1)} mm).`);
    }
    if (gcv < 2) add("gc", "Ground Clearance", gcv < 0 ? "fail" : "warn", `Ground clearance ${gcv.toFixed(1)} mm (= Ø${state.wheelDia}/2 − ${getTireElevationMetrics().shaftOffsetAboveDeck} − ${state.thickness} mm plat). ${gcv < 0 ? "Plat berada di bawah permukaan lantai — perbesar ban atau pilih dinamo dengan as lebih rendah." : "Terlalu rendah, plat mudah menggesek lantai."}`);
  }

  { // Stabilitas guling (estimasi)
    const st = getStabilityMetrics(), why = [];
    if (st.rBrake < 1.5) why.push(`rem mendadak (rasio ${st.rBrake.toFixed(2)})`);
    if (st.rAccel < 1.5) why.push(`akselerasi (rasio ${st.rAccel.toFixed(2)})`);
    if (st.rSide < 1.5) why.push(`belok tajam (rasio ${st.rSide.toFixed(2)})`);
    const base = `Tinggi CoG ≈ ${st.hCog.toFixed(1)} mm, lebar track ${st.track.toFixed(0)} mm. Sudut guling statis: depan ${st.angF.toFixed(0)}°, belakang ${st.angR.toFixed(0)}°, samping ${st.angS.toFixed(0)}°.` + (st.skid ? " Tanpa caster, sasis diasumsikan bertumpu pada ujung depan/belakang." : "");
    if (st.status === "pass") add("tip", "Stabilitas Guling", "pass", base + ` Rasio guling terkecil ${st.rMin.toFixed(2)} (≥ 1,5 aman).`);
    else add("tip", "Stabilitas Guling", st.status, base + ` Berisiko guling saat ${why.join(", ")}. Turunkan CoG (baterai ke dek bawah), perlebar track, atau kurangi μ ban/percepatan.`);
  }
  { // Arus dinamo vs driver & umur baterai (estimasi)
    const pw = getPowerMetrics(), msg = [];
    msg.push(`Arus stall ${pw.iStall.toFixed(2)} A/dinamo (${pw.vm.toFixed(1)} V${pw.custom ? ", nilai Anda" : ", estimasi"}) vs ${DRIVER_DB[state.driverPreset].name} ${pw.drv.cont} A kontinu / ${pw.drv.peak} A puncak per kanal.`);
    if (pw.vm > pw.drv.vmax) msg.push(`Tegangan ${pw.vm.toFixed(1)} V melebihi batas driver ${pw.drv.vmax} V.`);
    if (pw.chShort) msg.push(`${pw.n} dinamo butuh ${pw.n} kanal, tersedia ${pw.ch} (tambah jumlah driver).`);
    msg.push(`Perkiraan pemakaian ${pw.runMin.toFixed(0)} menit (butuh ≥ ${pw.needMin} menit), arus baterai berjalan ${pw.iBattRun.toFixed(2)} A, stall ${pw.iBattStall.toFixed(2)} A.`);
    add("cur", "Arus Dinamo & Baterai", pw.status, msg.join(" "));
  }

  // 5. Tegangan
  const bat = getBatteryPackSpec(), reg = REG_DB[state.regPreset], rated = state.motorRatedV;
  if (reg.mode === "none" && bat.totalVolt < rated * 0.75) {
    add("volt", "Tegangan Baterai vs Dinamo", "fail", `Baterai ${bat.totalVolt}V terlalu rendah untuk dinamo ${rated}V tanpa regulator.`,
      [{ label: "Pakai MT3608 Step-Up", fn: () => { setVal("regPreset", "mt3608"); onElecSpecChange(); } }]);
  } else if (reg.mode === "none" && bat.totalVolt > rated * 1.3) {
    add("volt", "Tegangan Baterai vs Dinamo", "warn", `Baterai ${bat.totalVolt}V melebihi rating dinamo ${rated}V (>130%) tanpa regulator.`,
      [{ label: "Pakai LM2596 Step-Down", fn: () => { setVal("regPreset", "lm2596"); onElecSpecChange(); } }]);
  } else if (reg.mode === "down" && bat.totalVolt < rated) {
    add("volt", "Tegangan Baterai vs Dinamo", "fail", `Regulator step-down (${reg.name}) tidak bisa menaikkan ${bat.totalVolt}V ke ${rated}V.`,
      [{ label: "Pakai MT3608 Step-Up", fn: () => { setVal("regPreset", "mt3608"); onElecSpecChange(); } }]);
  } else if (reg.mode === "up" && bat.totalVolt > rated * 1.05) {
    add("volt", "Tegangan Baterai vs Dinamo", "warn", `Baterai ${bat.totalVolt}V sudah di atas ${rated}V; step-up (${reg.name}) tidak diperlukan.`,
      [{ label: "Pakai LM2596 Step-Down", fn: () => { setVal("regPreset", "lm2596"); onElecSpecChange(); } }]);
  } else add("volt", "Tegangan Baterai vs Dinamo", "pass", `${bat.totalVolt}V (${reg.name}) cocok untuk dinamo ${rated}V.`);

  // 6. Coakan ban
  const bodyTop = lfM ? lfM.deckTopY : hl, wellBad = geom.inboard && geom.axlesY.some(ay => ay - geom.wellLength / 2 < -hl - 0.1 || ay + geom.wellLength / 2 > bodyTop + 0.1);
  const we = geom.wellEdge;
  if (we && we.applies && !we.fits) {
    add("well", "Coakan Ban di Dalam Sasis", "fail", `Coakan ban (panjang ${geom.wellLength.toFixed(1)} mm) tidak muat di body belakang ${lfM.deckLength.toFixed(0)} mm dengan sisa tepi min. ${we.margin} mm. Butuh panjang body ≥ ${Math.ceil(we.minDeck)} mm atau ban lebih kecil.`,
      [{ label: `Panjang body → ${Math.min(140, Math.ceil(we.minDeck) + 4)} mm`, fn: () => { setVal("lfDeckLength", Math.min(140, Math.ceil(we.minDeck) + 4)); setVal("axleOffsetPct", 0); onParamChange(); } },
       { label: `Perkecil ban → Ø${Math.max(20, Math.floor(lfM.deckLength - we.margin * 2 - state.wheelClearance * 2))} mm`, fn: () => { setVal("wheelDia", Math.max(20, Math.floor(lfM.deckLength - we.margin * 2 - state.wheelClearance * 2))); onParamChange(); } }]);
  } else if (we && we.applies && we.clamped.length) {
    const c0 = we.clamped[0], center = lfM.deckBottomY + lfM.deckLength / 2;
    add("well", "Coakan Ban di Dalam Sasis", "warn", `Sumbu terlalu dekat bahu depan body: coakan akan menembus bahu/leher (sisa tepi min. ${we.margin} mm). Sumbu efektif digeser otomatis ${c0.from.toFixed(1)} → ${c0.to.toFixed(1)} mm (batas depan Y ≤ ${we.hi.toFixed(1)} mm).`,
      [{ label: "Sinkronkan input sumbu ke posisi aman", fn: () => {
        const toPct = y => Math.floor(((y - center) / lfM.deckLength) * 100);   // dibulatkan ke belakang agar pasti di zona aman
        if (state.independentWheelPos) { we.clamped.forEach(c => { const id = (geom.axlesY.length === 2 && c.idx === 0) ? "frontAxleY" : "rearAxleY"; setVal(id, c.to.toFixed(1)); }); }
        else if (geom.axlesY.length === 2) setVal("axleOffsetPct", toPct(we.hi - state.wheelbase4wd / 2));
        else setVal("axleOffsetPct", toPct(c0.to));
        onParamChange();
      } }]);
  } else if (we && we.applies && we.rearOpen.length) {
    add("well", "Coakan Ban di Dalam Sasis", "pass", `Sumbu dekat tepi belakang (sisa plat < ${we.margin} mm): coakan ban dibuat penuh sampai tepi belakang tanpa sisa chasis.`);
  } else if (wellBad) {
    add("well", "Coakan Ban di Dalam Sasis", "fail", `Coakan ban (panjang ${geom.wellLength.toFixed(1)} mm) melewati ujung sasis. Kurangi wheelbase/offset sumbu atau perpanjang sasis.`,
      [{ label: "Reset posisi sumbu & wheelbase", fn: () => { $("independentWheelPos").checked = false; setVal("axleOffsetPct", 0); setVal("wheelbase4wd", Math.max(36, Math.min(state.wheelbase4wd, Math.floor((lfM ? lfM.deckLength : state.L) - geom.wellLength - 6)))); onParamChange(); } }]);
  } else if (geom.inboard && geom.wellWidth > hw * 0.6) {
    add("well", "Coakan Ban di Dalam Sasis", "warn", `Coakan memakan ${(geom.wellWidth / hw * 100).toFixed(0)}% setengah lebar sasis; plat tengah menjadi sempit.`);
  } else add("well", "Coakan Ban di Dalam Sasis", "pass", geom.inboard ? `Coakan ${geom.wellWidth.toFixed(1)}×${geom.wellLength.toFixed(1)} mm muat di dalam sasis.` : "Roda outboard — tidak ada coakan.");

  // 7. Dinding vertikal
  const visWalls = verticalWalls.filter(w => w.visible !== false && Array.isArray(w.points) && w.points.length >= 2);
  if (!visWalls.length) add("wall", "Vertical Wall & Sambungan", "pass", "Belum ada dinding vertikal.");
  else {
    const issues = [];
    let fixTslot = false;
    visWalls.forEach(w => {
      const hh = parseFloat(w.height) || state.wallHeight || 25;
      if ((w.jointType || state.wallJointType) === "tslot" && hh < 12) { issues.push(`${w.name}: tinggi ${hh} mm < 12 mm, T-Slot tidak dibuat`); fixTslot = true; }
      w.points.forEach((p, idx) => { if (Math.abs(p.x) > hw + 2 || p.y < -hl - 2 || p.y > topY + 2) issues.push(`${w.name} titik #${idx + 1} di luar sasis`); });
      for (let i = 0; i < w.points.length - 1; i++) if (Math.hypot(w.points[i + 1].x - w.points[i].x, w.points[i + 1].y - w.points[i].y) < 8) issues.push(`${w.name} segmen ${i + 1} terlalu pendek (<8 mm)`);
    });
    const cd2 = computeWallCornerJoints(verticalWalls, state.wallCornerJoint || "tslot_corner");
    if (issues.length) add("wall", "Vertical Wall & Sambungan", "warn", issues.slice(0, 4).join(" • ") + (issues.length > 4 ? ` • +${issues.length - 4} lainnya` : "") + ".",
      fixTslot ? [{ label: "Naikkan dinding ke 12 mm", fn: () => { verticalWalls.forEach(w => { if ((parseFloat(w.height) || 0) < 12) w.height = 12; }); onParamChange(); } }] : []);
    else add("wall", "Vertical Wall & Sambungan", "pass", `${visWalls.length} dinding valid, ${cd2.cornerMarkers.length} pertemuan sudut terdeteksi.`);
  }

  // 8. Sasis tumpuk
  if (!state.stackedChassis) add("stack", "Sasis Tumpuk & Spacer", "pass", "Sasis tunggal — tidak ada spacer.");
  else {
    const motorPass = motorsPassDeck2Notch();
    const lowerH = Math.max(motorPass ? 0 : state.motor.h, ...geom.elecBoxes.filter(e => e.deckLevel === "lower").map(e => e.key === "battery" ? 18.4 : 7.5), ...visWalls.filter(w => !wallSpansToUpperDeck(w) && !wallPassesThroughUpperDeck(w)).map(w => parseFloat(w.height) || 0));
    const need = Math.ceil(lowerH + 3), poly = getChassisPolygon();
    const outside = getSpacerPoints().filter(sp => !auditPointInPoly(sp, poly)).length;
    if (outside) add("stack", "Sasis Tumpuk & Spacer", "fail", `${outside} titik spacer berada di luar plat sasis.`,
      state.spacerPosMode !== "auto_safe" ? [{ label: "Posisi spacer otomatis aman", fn: () => { setVal("spacerPosMode", "auto_safe"); onParamChange(); } }] : []);
    else if (state.spacerHeight < need) add("stack", "Sasis Tumpuk & Spacer", "warn", `Spacer ${state.spacerHeight} mm lebih rendah dari komponen/dinding tertinggi di Deck 1 (${lowerH.toFixed(1)} mm + 3 mm celah).`,
      [{ label: `Spacer → ${need} mm`, fn: () => { setVal("spacerHeight", Math.min(80, need)); onParamChange(); } }]);
    else add("stack", "Sasis Tumpuk & Spacer", "pass", `Spacer ${state.spacerHeight} mm cukup (butuh ≥ ${need} mm), 4 titik di dalam plat.${motorPass ? ` Dinamo (${state.motor.h} mm) berdiri di coakan terbuka Deck 2, jadi tidak membatasi spacer.` : ""}`);
    const joined = visWalls.filter(w => wallSpansToUpperDeck(w)), thru = visWalls.filter(w => wallPassesThroughUpperDeck(w));
    if (joined.length || thru.length) {
      const ud = getStackedUpperDeckData(), iss = (ud && ud.slotIssues) || [], n = ud ? (ud.cutouts || []).length : 0;
      const what = [joined.length ? `${joined.length} dinding setinggi spacer tersambung lewat tab atas` : "", thru.length ? `${thru.length} dinding lebih tinggi dari Deck 2 (>${state.spacerHeight + 0.5} mm) menembus Deck 2 lewat coakan tembus` : ""].filter(Boolean).join(" · ");
      if (iss.length) add("upslot", "Slot Dinding di Deck 2", "fail", `${what} (${n} slot), ditemukan ${iss.length} masalah geometri sambungan: ${[...new Set(iss.map(x => x.why))].join("; ")}. Perbaiki posisi dinding/spacer atau geometri Deck 2 sebelum ekspor.`);
      else add("upslot", "Slot Dinding di Deck 2", "pass", `${what}; ${n} slot sudah ada di Deck 2.`);
    }
  }

  // 9. Kekakuan plat
  if (state.W * state.L > 20000 && state.thickness < 2) add("stiff", "Kekakuan Plat Sasis", "warn", `Plat ${state.thickness} mm untuk ${state.W}×${state.L} mm cenderung lentur.`,
    [{ label: "Tebal plat → 3.0 mm", fn: () => { setVal("chassisThickness", "3.0"); onParamChange(); } }]);
  else add("stiff", "Kekakuan Plat Sasis", "pass", `Plat ${state.thickness} mm untuk ${state.W}×${state.L} mm memadai.`);

  // 10. Spesifik kategori
  if (state.role === "line_follower") {
    const pitch = state.sensorBarWidth / Math.max(1, state.sensorChannels - 1), cm = lfM && lfM.caster;
    const msgs = [], lfFixes = [];
    let lfFail = false;
    if (pitch < 8) msgs.push(`jarak sensor ${pitch.toFixed(1)} mm terlalu rapat (<8 mm)`);
    if (state.lfBallCaster && cm && (cm.isOverflowFront || cm.isOverflowSide)) msgs.push("lubang ball caster keluar dari kepala sensor");
    const needBar = Math.min(170, Math.ceil(state.sensorChannels * 10));
    if (pitch < 8) lfFixes.push({ label: `Lebar kepala sensor → ${needBar} mm`, fn: () => { setVal("sensorBarWidth", needBar); onParamChange(); } });
    if (lfM && lfBody) {
      if (lfPolySelfIntersects(lfBody)) {
        lfFail = true;
        let minArc = 0; for (let x = -hw; x <= hw; x += 2) minArc = Math.min(minArc, lfM.evalArcOffsetY(x));
        const needNeck = Math.ceil(2 - minArc);
        msgs.push("kepala sensor melengkung menimpa body (bentuk T-Bone berpotongan sendiri). Perpanjang leher atau kurangi lengkungan");
        if (needNeck <= 140) lfFixes.push({ label: `Panjang leher → ${Math.max(needNeck, 25)} mm`, fn: () => { setVal("sensorOverhang", Math.max(needNeck, 25)); onParamChange(); } });
        lfFixes.push({ label: "Bentuk sensor → Lurus", fn: () => { setVal("sensorShape", "straight"); onParamChange(); } });
      }
      const badHoles = getAllDrillHoles().filter(h => !lfCircleInBody(lfBody, h, 0.4)).length;
      if (badHoles) { lfFail = lfFail || badHoles > 2; msgs.push(`${badHoles} lubang bor (caster/dinamo) keluar atau menyentuh tepi plat`); }
    }
    if (msgs.length) add("role", "Line Follower: Sensor & Caster", lfFail ? "fail" : "warn", msgs.join(" • ") + ".", lfFixes);
    else add("role", "Line Follower: Sensor & Caster", "pass", `${state.sensorChannels} kanal, jarak ${pitch.toFixed(1)} mm, caster aman.`);
  } else if (state.role === "sumo") {
    const over = state.L > 100.5 || state.W > 100.5 || geom.totalWeight > 500;
    add("role", "Sumo: Batas Dimensi & Berat", over ? "warn" : "pass", over ? `Ukuran ${state.W}×${state.L} mm / ${geom.totalWeight} g melebihi batas Mini Sumo (100×100 mm, 500 g). Abaikan jika kelas berbeda.` : `${state.W}×${state.L} mm, ~${geom.totalWeight} g — sesuai Mini Sumo.`);
  } else {
    const ok = state.pocketDepth >= state.ballDia * 0.25 && state.pocketWidth >= state.ballDia * 0.7;
    add("role", "Soccer: Cekungan Bola", ok ? "pass" : "warn", ok ? `Cekungan ${state.pocketWidth}×${state.pocketDepth} mm untuk bola Ø${state.ballDia} mm.` : `Cekungan ${state.pocketWidth}×${state.pocketDepth} mm terlalu kecil untuk bola Ø${state.ballDia} mm (min. lebar ${(state.ballDia * 0.7).toFixed(0)}, dalam ${(state.ballDia * 0.25).toFixed(0)} mm).`,
      ok ? [] : [{ label: "Sesuaikan cekungan bola", fn: () => { setVal("pocketWidth", Math.min(90, Math.ceil(state.ballDia * 0.8))); setVal("pocketDepth", Math.min(45, Math.ceil(state.ballDia * 0.4))); onParamChange(); } }]);
  }

  // --- Kerf & toleransi fit (validasi dimensi potong) ---
  {
    const k = (typeof getKerfMm === "function") ? getKerfMm() : (Number(state.kerfMm) || 0);
    const th = state.thickness || 3;
    const wallCl = Number(state.wallClearance);
    const clearance = Number.isFinite(wallCl) ? wallCl : 0.2;
    const holesOn = !!state.kerfHoles;
    const msgs = [];
    let st = "pass";
    const fixes = [];

    // 1) Kerf belum diset / belum dikalibrasi
    if (k <= 0) {
      st = "warn";
      msgs.push("Kerf/pahat = 0 mm (tanpa kompensasi). Hasil potong luar menyusut, lubang membesar. Untuk CNC isi diameter endmill; untuk laser isi kerf terukur dari coupon.");
      fixes.push({ label: "Buka modal Kerf", fn: () => { try { openKerfModal(); } catch (e) {} } });
      fixes.push({ label: "CNC endmill 0,8 mm", fn: () => { if ($("kerfPreset")) $("kerfPreset").value = "0.8"; if ($("kerfMm")) $("kerfMm").value = "0.8"; onParamChange(); } });
      fixes.push({ label: "Laser akrilik 0,15 mm", fn: () => { if ($("kerfPreset")) $("kerfPreset").value = "0.15"; if ($("kerfMm")) $("kerfMm").value = "0.15"; onParamChange(); } });
    } else if (k >= 0.7) {
      // Mode CNC: nilai = diameter pahat
      msgs.push(`Mode CNC / diameter pahat ${k.toFixed(2)} mm → offset tool radius ±${(k / 2).toFixed(2)} mm per sisi (luar +, dalam −)${holesOn ? ", lubang dikompensasi" : " (lubang tidak dikompensasi)"}. Pastikan sama dengan endmill di mesin (mis. 3018).`);
      if (k > 2.5) {
        st = "warn";
        msgs.push("Pahat > 2,5 mm kasar untuk tab/slot detail sasis kompetisi; pertimbangkan Ø0,8–1,5 mm.");
      }
    } else if (k > 0.4 && k < 0.7) {
      st = "warn";
      msgs.push(`Nilai ${k.toFixed(2)} mm di zona tengah: terlalu besar untuk kerf laser tipikal (0,10–0,25), terlalu kecil untuk endmill umum. Pastikan ini hasil ukur atau diameter pahat yang benar.`);
    } else {
      msgs.push(`Kerf laser aktif ${k.toFixed(2)} mm → kontur luar +${(k / 2).toFixed(2)} mm, potongan dalam −${(k / 2).toFixed(2)} mm${holesOn ? ", lubang dikompensasi" : " (lubang tidak dikompensasi)"}`);
    }

    // 2) Clearance dinding vs kompensasi (laser: vs kerf; CNC: cek minimum praktis saja)
    if (k > 0 && k < 0.7) {
      if (clearance < k) {
        if (st !== "fail") st = "warn";
        msgs.push(`Clearance sambungan dinding ${clearance.toFixed(2)} mm < kerf ${k.toFixed(2)} mm. Error kecil pada kerf mudah membuat tab macet atau longgar. Naikkan clearance ke ≥ kerf (disarankan kerf+0,05–0,15 mm) atau kalibrasi kerf lebih akurat.`);
        fixes.push({ label: `Clearance dinding → ${(k + 0.1).toFixed(2)} mm`, fn: () => { if ($("wallClearance")) $("wallClearance").value = (k + 0.1).toFixed(2); onParamChange(); } });
      } else if (clearance < k + 0.05) {
        if (st === "pass") st = "warn";
        msgs.push(`Clearance dinding ${clearance.toFixed(2)} mm hampir sama dengan kerf. Sisakan margin ≥ 0,05 mm di atas kerf untuk toleransi mesin.`);
      }
    } else if (k >= 0.7) {
      // CNC: clearance adalah celah fit tab, bukan diameter pahat
      if (clearance < 0.1) {
        if (st === "pass") st = "warn";
        msgs.push(`Clearance dinding ${clearance.toFixed(2)} mm ketat untuk CNC 3018 (defleksi/pelelehan akrilik). Disarankan 0,15–0,30 mm; uji di coupon.`);
        fixes.push({ label: "Clearance dinding → 0,20 mm", fn: () => { if ($("wallClearance")) $("wallClearance").value = "0.20"; onParamChange(); } });
      }
    }

    // 3) Lubang setelah kompensasi kerf
    try {
      const allH = (typeof getAllDrillHoles === "function") ? getAllDrillHoles() : [];
      const m3 = allH.filter(h => h.d >= 2.8 && h.d <= 3.6);
      if (m3.length && k > 0) {
        if (holesOn) {
          const worst = m3.reduce((a, h) => {
            const rEff = Math.max(0.05, h.d / 2 - k / 2);
            const dEff = rEff * 2;
            return dEff < a.dEff ? { dEff, nom: h.d } : a;
          }, { dEff: 99, nom: 0 });
          if (worst.dEff < 2.7) {
            st = "fail";
            msgs.push(`Lubang M3 nominal Ø${worst.nom.toFixed(2)} setelah kompensasi kerf jadi Ø${worst.dEff.toFixed(2)} mm (< 2,7). Baut M3 sulit masuk. Matikan kompensasi lubang atau kecilkan kerf.`);
            fixes.push({ label: "Matikan kompensasi lubang", fn: () => { if ($("kerfHoles")) $("kerfHoles").value = "0"; onParamChange(); } });
          } else if (worst.dEff < 2.9) {
            if (st === "pass") st = "warn";
            msgs.push(`Lubang M3 efektif ≈ Ø${worst.dEff.toFixed(2)} mm setelah kerf — pas-pasan untuk baut. Cek dengan coupon strip B.`);
          }
        } else {
          // tanpa kompensasi lubang: fisik ≈ nominal + kerf
          const phys = m3[0].d + k;
          if (phys > 3.6) {
            if (st === "pass") st = "warn";
            msgs.push(`Lubang M3 tanpa kompensasi diperkirakan Ø${phys.toFixed(2)} mm setelah potong (nominal ${m3[0].d.toFixed(2)} + kerf). Longgar untuk baut; pertimbangkan aktifkan kompensasi lubang atau perkecil kerf.`);
          }
        }
      }
      // Fitur sangat kecil vs kerf
      const tiny = allH.filter(h => h.d > 0 && h.d < 3 * k);
      if (k > 0 && tiny.length) {
        if (st === "pass") st = "warn";
        msgs.push(`${tiny.length} lubang berdiameter < 3×kerf (Ø < ${(3 * k).toFixed(2)} mm). Akurasi bentuk lubang rentan terhadap kerf dan fokus laser.`);
      }
    } catch (e) {}

    // 4) Tebal plat vs kerf (slot tab di coupon)
    if (k > 0 && th < 2.5 * k) {
      if (st === "pass") st = "warn";
      msgs.push(`Tebal plat ${th} mm hanya ~${(th / k).toFixed(1)}× kerf. Slot tab/mortise sangat sensitif terhadap error kerf.`);
    }

    // 5) Coupon & kerf terukur
    const prod = (typeof designMeta !== "undefined" && designMeta && designMeta.production) ? designMeta.production : null;
    if (!prod || !prod.couponGeneratedAt) {
      if (st === "pass") st = "warn";
      msgs.push("Lembar Uji Kerf belum digenerate di desain ini. Generate dan potong coupon, lalu catat hasil pengukurannya.");
      fixes.push({ label: "Export Lembar Uji Kerf", fn: () => { try { doExportKerfCoupon(); } catch (e) { try { exportKerfCoupon(); } catch (e2) {} } } });
    } else if (prod.measuredKerf == null || !Number.isFinite(+prod.measuredKerf) || !prod.couponMeasuredAt) {
      if (st === "pass") st = "warn";
      msgs.push("Lembar Uji Kerf sudah digenerate, tetapi hasil pengukuran belum dicatat. Isi Kerf Terukur setelah coupon dipotong dan diukur.");
    }
    if (prod && prod.measuredKerf != null && Number.isFinite(+prod.measuredKerf) && k > 0) {
      const mk = +prod.measuredKerf;
      const diff = Math.abs(mk - k);
      if (diff > 0.05) {
        if (st === "pass") st = "warn";
        msgs.push(`Kerf aktif ${k.toFixed(2)} mm berbeda ${(diff).toFixed(2)} mm dari kerf terukur tersimpan (${mk.toFixed(2)} mm). Samakan agar DXF sesuai hasil mesin.`);
        fixes.push({ label: `Pakai kerf terukur ${mk.toFixed(2)} mm`, fn: () => { if ($("kerfMm")) $("kerfMm").value = mk.toFixed(2); if ($("kerfPreset")) $("kerfPreset").value = "custom"; onParamChange(); } });
      }
    }

    // Validasi geometri hasil kompensasi kerf. Offset miter dapat runtuh pada sudut rapat/fitur kecil.
    if (k > 0) {
      const candidates = [];
      const pushPolys = (label, polys, layer) => (polys || []).forEach((poly, index) => {
        if (Array.isArray(poly) && poly.length >= 3) candidates.push({ label: `${label} #${index + 1}`, poly, layer });
      });
      try {
        pushPolys("Kontur luar sasis", [getChassisPolygon(false)], "CUT_OUTER");
        pushPolys("Potongan dalam sasis", [...getWeightReductionPolygons(), ...getZipTiePolygons()], "CUT_INNER");
        if (state.stackedChassis) {
          const upper = getStackedUpperDeckData();
          if (upper) {
            pushPolys("Kontur luar Deck 2", [upper.upperPoly], "UPPER_CUT_OUTER");
            pushPolys("Slot Deck 2", upper.cutouts || [], "UPPER_CUT_INNER");
          }
        }
        // Semua panel dinding dan pad mezanine juga menerima offset saat DXF dibuat.
        // Validasi harus mencakup geometri yang sama dengan jalur ekspor, bukan hanya sasis.
        const wallParts = buildWall2DCuttingParts();
        wallParts.forEach((part, index) => {
          pushPolys(`Kontur luar dinding ${part.label || index + 1}`, [part.outer], WALL_DXF_LAYERS.outer);
          pushPolys(`Sambungan dalam dinding ${part.label || index + 1}`, part.inner || [], WALL_DXF_LAYERS.inner);
        });
        getMezzPadsDXFLayout().forEach(({ pd }, index) => {
          pushPolys(`Kontur pad mezanine ${pd.label || index + 1}`, [pd.poly], "MEZZ_CUT_OUTER");
          pushPolys(`Slot pad mezanine ${pd.label || index + 1}`, pd.cutouts || [], "MEZZ_CUT_INNER");
        });
      } catch (e) {
        st = "fail";
        msgs.push(`Audit offset kerf gagal dijalankan: ${e && e.message ? e.message : "kesalahan geometri"}.`);
      }
      const badOffsets = [];
      candidates.forEach(item => {
        const checked = auditKerfOffsetPolygon(item.poly, item.layer);
        if (!checked.ok) badOffsets.push(`${item.label}: ${checked.reason}`);
      });
      if (badOffsets.length) {
        st = "fail";
        msgs.push(`Kompensasi kerf menghasilkan geometri tidak aman pada ${badOffsets.length} poligon: ${badOffsets.slice(0, 4).join("; ")}${badOffsets.length > 4 ? `; +${badOffsets.length - 4} lainnya` : ""}. Kurangi kerf atau perbesar fitur/ubah kontur sebelum ekspor.`);
      } else if (candidates.length) {
        msgs.push(`${candidates.length} poligon utama lolos pemeriksaan offset kerf (finite, luas, orientasi, sisi minimum, dan persilangan).`);
      }
    }

    add("kerf", "Kerf & Toleransi Fit", st, msgs.join(" • ") + (msgs.length && !msgs[msgs.length - 1].endsWith(".") ? "." : ""), fixes);
  }

  // --- Mechanical & manufacturing screening: edge ligament + wall slenderness ---
  {
    const mechMsgs = [];
    let mechStatus = "pass";
    try {
      const deckPoly = getChassisPolygon(false);
      const holeIssues = robocadAuditHoleLigaments(getAllDrillHoles(), deckPoly, 1.5);
      const outside = holeIssues.filter(h => h.outside);
      const thin = holeIssues.filter(h => !h.outside);
      if (outside.length) {
        mechStatus = "warn";
        mechMsgs.push(`${outside.length} pusat lubang berada di luar kontur plat utama; pastikan bukan fitur pad/deck terpisah atau salah posisi.`);
      }
      if (thin.length) {
        mechStatus = "warn";
        const worst = Math.min(...thin.map(h => h.ligament));
        mechMsgs.push(`${thin.length} lubang memiliki sisa material tepi < 1,5 mm setelah radius lubang diperhitungkan (terburuk ${worst.toFixed(2)} mm). Periksa risiko retak/pecah dan gunakan washer/bracket bila diperlukan.`);
      }
      const wallRatios = robocadWallSlenderness(verticalWalls, state.wallThickness, state.wallHeight);
      const slender = wallRatios.filter(w => w.ratio > 12);
      if (slender.length) {
        mechStatus = "warn";
        const worst = slender.reduce((a, b) => a.ratio > b.ratio ? a : b);
        mechMsgs.push(`${slender.length} dinding memiliki rasio tinggi/tebal > 12:1 (tertinggi ${worst.ratio.toFixed(1)}:1, ${worst.height.toFixed(1)}/${worst.thickness.toFixed(1)} mm). Ini indikator kelangsingan, bukan prediksi beban tekuk.`);
      }
      if (!mechMsgs.length) mechMsgs.push("Tidak ditemukan lubang tepi yang kritis (<1,5 mm) atau dinding sangat ramping (>12:1) pada geometri yang diperiksa.");
      mechMsgs.push(`Plat utama ${state.thickness.toFixed(1)} mm; estimasi berat plat ${Math.round(geom.plateWeight || 0)} g. Berat/CoG tetap estimasi berbasis densitas dan bobot komponen preset; plat utama masih memakai asumsi densitas lama karena material plat belum dipilih secara terpisah.`);
      const wallMass = robocadEstimateWallMaterialMass(verticalWalls, state.wallMaterial || 'acrylic');
      if (wallMass.wallCount) {
        const massParts = Object.values(wallMass.byMaterial).map(m => `${m.name}: ${Math.round(m.minGrams)}–${Math.round(m.maxGrams)} g (E referensi ${m.modulusMin}–${m.modulusMax} GPa)`).join('; ');
        mechMsgs.push(`Estimasi massa dinding ${Math.round(wallMass.minGrams)}–${Math.round(wallMass.maxGrams)} g dari ${wallMass.wallCount} dinding: ${massParts}. Rentang densitas efektif, bukan berat hasil timbang.`);
      }
      if (wallMass.unknownGeometry) mechMsgs.push(`${wallMass.unknownGeometry} dinding tidak masuk estimasi massa karena titik, tinggi, atau tebal tidak lengkap.`);
      mechMsgs.push("Modulus elastisitas yang ditampilkan hanya rentang referensi material; tidak dihitung menjadi defleksi atau kapasitas beban. Plywood anisotropik dan 3D print sangat dipengaruhi arah serat/layer serta infill.");
      mechMsgs.push("Screening geometri/material saja: kekuatan aktual bergantung grade material, arah serat/layer, kualitas potong/cetak, baut, beban, getaran, suhu, dan tumpuan; bukan FEA atau sertifikasi struktur.");
    } catch (e) {
      mechStatus = "warn";
      mechMsgs.push(`Screening mekanis tidak lengkap: ${e && e.message ? e.message : "data geometri tidak tersedia"}.`);
    }
    add("mech", "Mechanical & Manufacturing Screening", mechStatus, mechMsgs.join(" • "));
  }

  return R;
}

function openDesignCheckModal() {
  closeModals();
  const body = $("auditChecklistBody"), bar = $("auditProgressBar");
  let results;
  try { results = runDesignAudit(); } catch (e) { showToast("⚠️ Analisa gagal: " + e.message); return; }
  lastAuditResults = results;
  body.innerHTML = ""; bar.style.width = "0%";
  $("auditScoreBanner").style.display = "none"; $("btnAutoFixAll").style.display = "none";
  $("auditStageLabel").textContent = "Memulai pemeriksaan sistem..."; $("auditPctLabel").textContent = "0%";
  $("designCheckModal").classList.add("show");
  const cls = { pass: "pass", warn: "warn", fail: "fail" }, txt = { pass: "LULUS", warn: "PERINGATAN", fail: "GAGAL" };
  let idx = 0;
  auditTimer = setInterval(() => {
    if (idx >= results.length) {
      clearInterval(auditTimer); auditTimer = null; finishAudit(results); return;
    }
    const r = results[idx];
    $("auditStageLabel").textContent = `Memeriksa: ${r.title}`;
    const pct = Math.round(((idx + 1) / results.length) * 100);
    bar.style.width = pct + "%"; $("auditPctLabel").textContent = pct + "%";
    const fixes = r.fixes.map((f, fi) => `<button type="button" class="btn-autofix ${fi ? "alt" : ""}" onclick="applyAuditFix(${idx},${fi})">🔧 ${f.label}</button>`).join("");
    body.insertAdjacentHTML("beforeend", `<div class="audit-item st-${cls[r.status]}"><div class="audit-item-head"><span>${r.title}</span><span class="audit-badge ${cls[r.status]}">${txt[r.status]}</span></div><div class="audit-item-desc">${r.desc}</div>${fixes ? `<div class="audit-fix-row">${fixes}</div>` : ""}</div>`);
    body.scrollTop = body.scrollHeight;
    idx++;
  }, 130);
}

/* ============================================================================
   EXPORT REPORT CHECK DESIGN & ANALISA (HTML mandiri, siap cetak / Simpan PDF)
   Isi: spesifikasi robot (speed, torsi, berat, CoG), rumus + substitusi + hasil,
        hasil tiap pemeriksaan, dan saran perbaikan.
   ============================================================================ */
function rptEsc(v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function rptN(v, d = 2) { return (Number.isFinite(v) ? v : 0).toFixed(d); }

function buildRobotSpecData() {
  const G = 9.80665, n = geom.axlesY.length * 2, is4wd = geom.axlesY.length === 2;
  const motor = state.motor, tire0 = TIRE_DB[state.tireType] || { name: "-", mu: 0.8, density: 0.0011 }, sf = physSurfaceFactor();
  const tire = sf === 1 ? tire0 : Object.assign({}, tire0, { mu: +((tire0.mu || 0.8) * sf).toFixed(3), muBase: tire0.mu });   // μ efektif = μ ban × faktor permukaan
  const bat = getBatteryPackSpec(), reg = REG_DB[state.regPreset] || REG_DB.none;
  const D = state.wheelDia, r_m = D / 2000, rpmEff = state.motorRpm / Math.max(0.1, state.extGearRatio);
  const circ = Math.PI * D, vMs = geom.speedMs, vKmh = vMs * 3.6;
  const Tm = motor.torqueBase * state.extGearRatio, TmNm = Tm * 0.0980665;
  const Fmotor = (n * TmNm) / r_m;
  const mass = Math.max(1, geom.totalWeight) / 1000, Wt = mass * G;
  const rearPct = geom.rearLoadPct, drivenLoad = is4wd ? 1 : rearPct / 100;
  const Ftrac = tire.mu * Wt * drivenLoad, Feff = Math.min(Fmotor, Ftrac);
  const accel = Feff / mass, tw = Feff / Wt;
  const tAccel = accel > 0 ? vMs / accel : Infinity;
  const plate = geom.plateWeight;
  const wheelW1 = Math.round(Math.PI * Math.pow(D / 2, 2) * state.wheelWidth * (tire.density || 0.0011));
  return { G, n, is4wd, motor, tire, bat, reg, D, r_m, rpmEff, circ, vMs, vKmh, Tm, TmNm, Fmotor, mass, Wt, rearPct, drivenLoad, Ftrac, Feff, accel, tw, tAccel, plate, wheelW1,
    limit: Fmotor <= Ftrac ? "torsi dinamo" : "traksi/gesekan ban" };
}

// ===== Stabilitas guling & arus/baterai (estimasi; semua asumsi tercantum di report) =====
const STALL_A_RATED = { n20: 0.55, ga12_enc: 0.6, jga25_370: 2.2, jgb37_520: 5.5, tt_motor_lurus: 1.0, tt_motor_siku: 1.0, tt_motor_vertikal: 1.0, custom_motor: 1.0 };
const DRIVER_LIMIT_DB = { drv8833: { cont: 1.5, peak: 2, vmax: 10.8 }, tb6612: { cont: 1.2, peak: 3.2, vmax: 13.5 }, mx1508: { cont: 1.5, peak: 2.5, vmax: 10 }, l298n: { cont: 2, peak: 3, vmax: 46 }, bts7960: { cont: 40, peak: 43, vmax: 27 } };
const CELL_MAH_DB = { liion_18650: 2200, liion_14500: 800, lipo_2s_500: 500, lipo_2s_1000: 1000, lipo_3s_850: 850, aa_nimh: 2000 };
const COMP_HEIGHT_ASSUMED_MM = 12, RUN_CURRENT_FRACTION = 0.3, REG_EFFICIENCY = 0.85, ELEC_BASE_A = 0.15, BATT_USABLE = 0.8;
const MATCH_MIN_BY_ROLE = { sumo: 5, soccer: 15, line_follower: 10 };

function getStabilityMetrics() {
  const G = 9.80665, S = buildRobotSpecData(), te = getTireElevationMetrics(), th = state.thickness || 3;
  const wheelR = state.wheelDia / 2, deckTop = te.groundClearance + th;
  const items = [{ m: geom.plateWeight || 0, z: te.groundClearance + th / 2, n: "plat" }, { m: S.n * S.wheelW1, z: wheelR, n: "roda" }, { m: S.n * (state.motor.weight || 0), z: wheelR, n: "dinamo" }];
  geom.elecBoxes.forEach(e => items.push({ m: e.weight || 0, z: deckTop + (e.deckLevel === "upper" ? (state.spacerHeight || 0) + th : 0) + COMP_HEIGHT_ASSUMED_MM / 2, n: e.label }));
  const sumM = items.reduce((a, b) => a + b.m, 0), rest = Math.max(0, (geom.totalWeight || 0) - sumM);
  if (rest > 0) items.push({ m: rest, z: deckTop + 10, n: "lain-lain" });
  const mTot = items.reduce((a, b) => a + b.m, 0) || 1;
  const hCog = Math.max(1, items.reduce((a, b) => a + b.m * b.z, 0) / mTot);
  const wxs = (geom.wheelCenterXByAxle && geom.wheelCenterXByAxle.length ? geom.wheelCenterXByAxle : [geom.wheelCenterX]).map(v => Math.abs(v || 0));
  const track = 2 * Math.max(1, ...wxs);
  const sup = [...geom.axlesY]; let skid = false;
  getCasterBalls().forEach(b => sup.push(b.y));
  if (sup.length < 2 || Math.max(...sup) - Math.min(...sup) < 1) { sup.push(-geom.hl, geom.hl); skid = true; }
  const yMin = Math.min(...sup), yMax = Math.max(...sup);
  const dF = Math.max(0.1, yMax - geom.cogY), dR = Math.max(0.1, geom.cogY - yMin), dS = Math.max(0.1, track / 2 - Math.abs(geom.cogX));
  const mu = S.tire.mu || 0.8, accelG = S.accel / G;
  const rBrake = dF / (mu * hCog), rAccel = dR / Math.max(0.01, accelG * hCog), rSide = dS / (mu * hCog);
  const angF = Math.atan(dF / hCog) * 180 / Math.PI, angR = Math.atan(dR / hCog) * 180 / Math.PI, angS = Math.atan(dS / hCog) * 180 / Math.PI;
  const rMin = Math.min(rBrake, rAccel, rSide);
  return { hCog, track, dF, dR, dS, mu, accel: S.accel, accelG, rBrake, rAccel, rSide, angF, angR, angS, rMin, skid, yMin, yMax,
    status: rMin >= 1.5 ? "pass" : rMin >= 1 ? "warn" : "fail", mass: mTot };
}

function getPowerMetrics() {
  const S = buildRobotSpecData(), bat = S.bat, reg = S.reg, rated = state.motorRatedV, mkey = state.motorPreset;
  const iStallRated = state.stallOverrideA > 0 ? state.stallOverrideA : (STALL_A_RATED[mkey] || 1.0);
  const vm = reg.mode === "none" ? bat.totalVolt : rated;
  const iStall = iStallRated * vm / Math.max(0.1, rated);
  const drv = DRIVER_LIMIT_DB[state.driverPreset] || DRIVER_LIMIT_DB.drv8833, drvCnt = Math.max(1, state.driverCount || 1), ch = drvCnt * 2;
  const iRun = RUN_CURRENT_FRACTION * iStall, eta = reg.mode === "none" ? 1 : REG_EFFICIENCY;
  const iBattStall = S.n * iStall * vm / (eta * Math.max(0.1, bat.totalVolt)) + ELEC_BASE_A;
  const iBattRun = S.n * iRun * vm / (eta * Math.max(0.1, bat.totalVolt)) + ELEC_BASE_A;
  const mah = state.batteryMahOverride > 0 ? state.batteryMahOverride : (CELL_MAH_DB[state.batteryType] || 2000);
  const runMin = BATT_USABLE * mah / 1000 / Math.max(0.01, iBattRun) * 60;
  const needMin = MATCH_MIN_BY_ROLE[state.role] || 10;
  let drvSt = iStall <= drv.cont ? "pass" : iStall <= drv.peak ? "warn" : "fail";
  if (vm > drv.vmax) drvSt = "fail";
  const chShort = S.n > ch;
  const rtSt = runMin >= needMin ? "pass" : runMin >= needMin * 0.5 ? "warn" : "fail";
  const rank = { pass: 0, warn: 1, fail: 2 };
  const status = [drvSt, chShort ? "warn" : "pass", rtSt].sort((a, b) => rank[b] - rank[a])[0];
  return { iStallRated, vm, iStall, drv, drvCnt, ch, chShort, n: S.n, iRun, eta, iBattStall, iBattRun, mah, runMin, needMin, drvSt, rtSt, status, vpack: bat.totalVolt, cBattStall: iBattStall / (mah / 1000), custom: state.stallOverrideA > 0 };
}

function buildRobotSuggestions(S) {
  const out = [];
  if (S.tw < 0.35) out.push(`Rasio gaya dorong/berat hanya ${rptN(S.tw)}. Robot akan terasa lambat saat akselerasi. Naikkan torsi: perbesar Gear Ratio (mengorbankan kecepatan) atau pakai dinamo bertorsi lebih besar.`);
  else if (S.tw > 1.2) out.push(`Rasio gaya dorong/berat ${rptN(S.tw)} tinggi, tetapi dibatasi ${S.limit}. Gaya dorong melebihi batas traksi ban, sehingga roda mudah selip. Gunakan ban dengan μ lebih tinggi atau atur PWM akselerasi bertahap.`);
  if (S.Fmotor > S.Ftrac) out.push(`Gaya dorong dinamo (${rptN(S.Fmotor)} N) lebih besar daripada traksi (${rptN(S.Ftrac)} N). Torsi berlebih tidak terpakai. Tambah beban di roda penggerak (geser baterai ke sumbu penggerak) atau pakai ban bergrip lebih tinggi (silicone μ 0.92).`);
  if (!S.is4wd && S.rearPct < 50) out.push(`Beban roda penggerak (belakang) hanya ${S.rearPct}%. Geser komponen berat (baterai) ke arah roda belakang agar traksi naik.`);
  if (S.vMs < 0.5) out.push(`Kecepatan puncak ${rptN(S.vMs)} m/s sangat rendah. Perkecil Gear Ratio, naikkan RPM dinamo, atau perbesar diameter ban (rekomendasi Ø${geom.recTireDia} mm).`);
  if (S.vMs > 3.5) out.push(`Kecepatan puncak ${rptN(S.vMs)} m/s tinggi dan sulit dikendalikan. Perbesar Gear Ratio atau perkecil diameter ban.`);
  if (state.role === "sumo" && geom.totalWeight > 450) out.push(`Berat ${geom.totalWeight} g mendekati batas Mini Sumo 500 g. Berat dinding vertikal, baut, dan kabel belum dihitung, jadi sisakan margin ±10%.`);
  else out.push(`Berat dinding vertikal, baut, kabel, dan solder belum masuk perhitungan. Sisakan margin ±5–10% pada hasil massa dan torsi di atas.`);
  out.push("Nilai torsi dihitung dari data basis dinamo di aplikasi (diasumsikan kgf·cm per dinamo) dan efisiensi gearbox 100%. Torsi nyata biasanya 60–80% dari nilai ini. Verifikasi dengan datasheet dinamo Anda.");
  return out;
}

function buildAuditFormulaHtml(id, res) {
  const hw = geom.hw, hl = geom.hl;
  const row = (rumus, subst) => `<div class="fx"><div class="fx-r">${rumus}</div>${subst ? `<div class="fx-s">${subst}</div>` : ""}</div>`;
  switch (id) {
    case "motor":
      return row("Celah = X<sub>min</sub>(dinamo kanan) − X<sub>max</sub>(dinamo kiri)<br>Kriteria: ≥ 3 mm Lulus · 0–3 mm Peringatan · &lt; 0 Gagal", `Celah = <b>${rptN(geom.minMotorGap, 1)} mm</b>`);
    case "elec": {
      const rows = geom.elecBoxes.map(e => `<tr><td>${rptEsc(e.label)}</td><td>${e.deckLevel}</td><td>${rptN(e.xMin, 1)} … ${rptN(e.xMax, 1)}</td><td>${rptN(e.yMin, 1)} … ${rptN(e.yMax, 1)}</td><td>${rptN(e.weight, 0)} g</td></tr>`).join("");
      return row(`Di dalam sasis jika |x| ≤ hw − 1 (${rptN(hw - 1, 1)}) dan −hl − 1 (${rptN(-hl - 1, 1)}) ≤ y ≤ y<sub>depan</sub> + 1<br>Tabrakan jika rentang X dan Y dua modul (margin 1 mm) tumpang tindih pada deck yang sama.`, "")
        + `<table class="t"><tr><th>Modul</th><th>Deck</th><th>X (mm)</th><th>Y (mm)</th><th>Berat</th></tr>${rows}</table>`;
    }
    case "cog":
      return row("Δ = √[(CoG<sub>x</sub> − 0)² + (CoG<sub>y</sub> − Target<sub>y</sub>)²]<br>Kriteria: ≤ 6 mm Lulus · ≤ 14 mm Peringatan · &gt; 14 mm Gagal", `Δ = √[(${rptN(geom.cogX, 1)})² + (${rptN(geom.cogY, 1)} − ${rptN(geom.targetCogY, 1)})²] = <b>${rptN(geom.cogDeltaDist, 1)} mm</b>`);
    case "speed": {
      const S = buildRobotSpecData();
      return row("v = π × D × RPM<sub>efektif</sub> / 60000<br>D<sub>rekomendasi</sub> = round[ (2,0 × 60 / (π × RPM<sub>efektif</sub>)) × 1000 / 2 ] × 2<br>Kriteria: v 0,5–3,5 m/s dan |D − D<sub>rek</sub>| ≤ 14 mm",
        `v = π × ${S.D} × ${rptN(S.rpmEff, 0)} / 60000 = <b>${rptN(S.vMs)} m/s</b> · D<sub>rek</sub> = <b>Ø${geom.recTireDia} mm</b> (ban sekarang Ø${S.D} mm)`);
    }
    case "volt": {
      const S = buildRobotSpecData();
      return row("V<sub>pack</sub> = V<sub>sel</sub> × jumlah sel<br>Tanpa regulator: &lt; 75% V<sub>dinamo</sub> Gagal · &gt; 130% V<sub>dinamo</sub> Peringatan<br>Step-down butuh V<sub>pack</sub> ≥ V<sub>dinamo</sub> · Step-up tidak perlu jika V<sub>pack</sub> &gt; 105% V<sub>dinamo</sub>",
        `V<sub>pack</sub> = <b>${S.bat.totalVolt} V</b> (${rptEsc(S.bat.label)}), regulator ${rptEsc(S.reg.name)}, dinamo ${state.motorRatedV} V → rasio ${rptN(S.bat.totalVolt / state.motorRatedV * 100, 0)}%`);
    }
    case "well":
      return row("Coakan muat jika Y<sub>sumbu</sub> − P<sub>coakan</sub>/2 ≥ −hl dan Y<sub>sumbu</sub> + P<sub>coakan</sub>/2 ≤ Y<sub>atas</sub>", `Coakan <b>${rptN(geom.wellWidth, 1)} × ${rptN(geom.wellLength, 1)} mm</b>, posisi sumbu Y = ${geom.axlesY.map(a => rptN(a, 1)).join(" / ")} mm`);
    case "wall":
      return row("Tinggi dinding T-Slot ≥ 12 mm · semua titik di dalam sasis (± 2 mm) · panjang segmen ≥ 8 mm", `Jumlah dinding aktif: <b>${verticalWalls.filter(w => w.visible !== false).length}</b>`);
    case "wc": {
      const wcp = getWheelCaster2wdPlan();
      return row("Lubang caster harus di dalam plat (sisa tepi ≥ 1 mm), tidak menimpa dinamo/komponen · tinggi caster = ground clearance = Ø<sub>ban</sub>/2 − T<sub>as</sub> − T<sub>plat</sub>", wcp.map(c => `Caster ${c.end === "front" ? "depan" : "belakang"}: pusat Y ${rptN(c.centerY, 1)} mm, pola ${rptEsc(state.wcPattern)} (${c.boltPoints.length} baut Ø${rptN(c.boltDia, 1)}), coakan bola Ø${rptN(c.centerDia, 1)} mm`).join("<br>") + `<br>Tinggi dasar plat → lantai = <b>${rptN(getTireElevationMetrics().groundClearance, 1)} mm</b>`);
    }
    case "ball": {
      const cbs = getCasterBalls();
      return row("Bola menyentuh lantai (z = 0), pusat z = Ø<sub>bola</sub>/2 · penetrasi ke plat = Ø<sub>bola</sub> − GC · lebar bola di dasar plat = 2·√(GC·(Ø<sub>bola</sub> − GC)) · lubang tengah ≥ lebar + 1 mm · penetrasi ≤ tebal plat", cbs.map(c => `${c.kind === "lf" ? "Caster LF" : "Caster " + (c.end === "front" ? "depan" : "belakang")}: Ø<sub>bola</sub> ${rptN(c.ballDia, 1)} mm${c.auto ? " (otomatis = GC)" : ""}, GC ${rptN(c.gc, 1)} mm → penetrasi <b>${rptN(Math.max(0, c.pdep), 1)} mm</b>, lebar di dasar plat ${rptN(c.chord, 1)} mm, lubang tengah ${rptN(c.centerDia, 1)} mm`).join("<br>"));
    }
    case "gc": {
      const te = getTireElevationMetrics();
      return row("GC = Ø<sub>ban</sub>/2 − (T<sub>as alami</sub> + elevasi) − T<sub>plat</sub><br>Kriteria: ≥ 2 mm Lulus · 0–2 mm Peringatan · &lt; 0 Gagal", `GC = ${state.wheelDia}/2 − (${te.shaftNatural} + ${rptN(te.axleElev, 1)}) − ${state.thickness} = <b>${rptN(te.groundClearance, 1)} mm</b>`);
    }
    case "tip": {
      const st = getStabilityMetrics();
      return row("h<sub>CoG</sub> = Σ(m<sub>i</sub>·z<sub>i</sub>)/Σm<sub>i</sub> (tinggi komponen diasumsikan " + COMP_HEIGHT_ASSUMED_MM + " mm)<br>Rasio rem = d<sub>depan</sub>/(μ·h) · rasio akselerasi = d<sub>belakang</sub>/(a/g·h) · rasio belok = (track/2 − |CoG<sub>x</sub>|)/(μ·h)<br>Sudut guling = atan(d/h) · Kriteria: ≥ 1,5 Lulus · 1,0–1,5 Peringatan · &lt; 1,0 Gagal",
        `h = <b>${rptN(st.hCog, 1)} mm</b>, track = <b>${rptN(st.track, 0)} mm</b>, μ = ${rptN(st.mu, 2)}, a = ${rptN(st.accel, 2)} m/s²<br>d<sub>depan</sub> = ${rptN(st.dF, 1)}, d<sub>belakang</sub> = ${rptN(st.dR, 1)}, d<sub>samping</sub> = ${rptN(st.dS, 1)} mm<br>Rasio rem <b>${rptN(st.rBrake, 2)}</b> · akselerasi <b>${rptN(st.rAccel, 2)}</b> · belok <b>${rptN(st.rSide, 2)}</b><br>Sudut guling depan ${rptN(st.angF, 0)}° · belakang ${rptN(st.angR, 0)}° · samping ${rptN(st.angS, 0)}°` + (st.skid ? "<br>Tanpa caster: tumpuan diasumsikan di ujung sasis." : ""));
    }
    case "cur": {
      const pw = getPowerMetrics();
      return row("I<sub>stall</sub>(V) = I<sub>stall,rated</sub> × V<sub>motor</sub>/V<sub>rated</sub> · I<sub>jalan</sub> = " + RUN_CURRENT_FRACTION + " × I<sub>stall</sub><br>I<sub>baterai</sub> = n·I·V<sub>motor</sub>/(η·V<sub>pack</sub>) + " + ELEC_BASE_A + " A (η = " + REG_EFFICIENCY + " bila ada regulator)<br>Waktu = " + BATT_USABLE + " × kapasitas / I<sub>baterai,jalan</sub> · batas driver per kanal: kontinu Lulus · ≤ puncak Peringatan · lebih Gagal",
        `I<sub>stall,rated</sub> = ${rptN(pw.iStallRated, 2)} A → I<sub>stall</sub> = <b>${rptN(pw.iStall, 2)} A</b> pada ${rptN(pw.vm, 1)} V (driver ${pw.drv.cont}/${pw.drv.peak} A)<br>${pw.n} dinamo, ${pw.ch} kanal tersedia<br>I<sub>baterai</sub> jalan <b>${rptN(pw.iBattRun, 2)} A</b>, stall <b>${rptN(pw.iBattStall, 2)} A</b> (${rptN(pw.cBattStall, 1)}C dari ${rptN(pw.mah, 0)} mAh)<br>Perkiraan pemakaian <b>${rptN(pw.runMin, 0)} menit</b> (butuh ≥ ${pw.needMin} menit)<br>Nilai stall, kapasitas, dan efisiensi adalah estimasi tipikal, bukan data pabrik.`);
    }
    case "upslot": {
      const ud = getStackedUpperDeckData();
      return row("Dinding dengan H = H<sub>spacer</sub> (±0,5 mm) → tab atas (lebar = tab bawah) + slot Deck 2 = tab + 2 × clearance · H &gt; H<sub>spacer</sub> + 0,5 mm → dinding menembus Deck 2: coakan tembus = (tebal + 2 × clearance) × panjang segmen", `${(verticalWalls || []).filter(w => w.visible !== false && wallSpansToUpperDeck(w)).length} dinding bertab · ${(verticalWalls || []).filter(w => w.visible !== false && wallPassesThroughUpperDeck(w)).length} dinding tembus · <b>${ud ? (ud.cutouts || []).length : 0} slot</b> di Deck 2`);
    }
    case "stack": {
      return row("H<sub>spacer</sub> ≥ H<sub>komponen/dinding tertinggi Deck 1</sub> + 3 mm · semua titik spacer di dalam poligon sasis", state.stackedChassis ? `Spacer <b>${state.spacerHeight} mm</b>` : "Sasis tunggal");
    }
    case "stiff":
      return row("Peringatan jika luas W × L &gt; 20.000 mm² dan tebal &lt; 2 mm", `W × L = ${state.W} × ${state.L} = <b>${state.W * state.L} mm²</b>, tebal ${state.thickness} mm`);
    case "role":
      if (state.role === "line_follower") return row("Jarak sensor = Lebar kepala / (kanal − 1) ≥ 8 mm · lubang caster harus di dalam kepala sensor", `Jarak = ${state.sensorBarWidth} / (${state.sensorChannels} − 1) = <b>${rptN(state.sensorBarWidth / Math.max(1, state.sensorChannels - 1), 1)} mm</b>`);
      if (state.role === "sumo") return row("Mini Sumo: W ≤ 100 mm, L ≤ 100 mm, massa ≤ 500 g", `W × L = ${state.W} × ${state.L} mm, massa ≈ <b>${geom.totalWeight} g</b>`);
      return row("Cekungan: lebar ≥ 0,7 × Ø bola · dalam ≥ 0,25 × Ø bola", `Bola Ø${state.ballDia} → min lebar ${rptN(state.ballDia * 0.7, 1)} mm, min dalam ${rptN(state.ballDia * 0.25, 1)} mm. Aktual ${state.pocketWidth} × ${state.pocketDepth} mm`);
  }
  return "";
}

function buildDesignReportHtml() {
  readInputs(); computeGeometry();
  const S = buildRobotSpecData(), R = runDesignAudit();
  const fails = R.filter(r => r.status === "fail").length, warns = R.filter(r => r.status === "warn").length;
  const score = Math.max(0, 100 - fails * 20 - warns * 7);
  const verdict = score >= 90 ? "SIAP POTONG" : (score >= 70 ? "PERLU REVISI" : "BELUM LAYAK");
  const tx = { pass: "LULUS", warn: "PERINGATAN", fail: "GAGAL" };
  const roleName = { soccer: "Soccer", sumo: "Sumo", line_follower: "Line Follower" }[state.role] || state.role;
  const kv = (rows) => `<table class="t kv">${rows.map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table>`;
  const calc = (rows) => `<table class="t"><tr><th>Besaran</th><th>Rumus</th><th>Substitusi</th><th>Hasil</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td class="m">${r[1]}</td><td class="m">${r[2]}</td><td><b>${r[3]}</b></td></tr>`).join("")}</table>`;

  // CoG komponen
  const motorsW = S.motor.weight * S.n, wheelsW = S.wheelW1 * S.n, axAvg = geom.axlesY.reduce((a, b) => a + b, 0) / geom.axlesY.length;
  const cogRows = [
    ["Plat sasis", S.plate, "0.0", rptN(geom.plateCy, 1)],
    ["Dinamo + roda", motorsW + wheelsW, "0.0", rptN(axAvg, 1)],
    ...geom.elecBoxes.map(e => [rptEsc(e.label), e.weight, rptN(e.cx, 1), rptN(e.cy, 1)])
  ];
  const sumM = cogRows.reduce((a, r) => a + r[1], 0);

  const specTable = kv([
    ["Proyek", rptEsc(currentProjectName)], ["Kategori / Penggerak", `${roleName} · ${S.is4wd ? "4WD" : "2WD"} (${S.n} roda penggerak)`],
    ["Sasis", `${state.W} × ${state.L} × ${state.thickness} mm · bentuk ${rptEsc(state.shape)} · ${state.stackedChassis ? "2 deck + spacer " + state.spacerHeight + " mm" : "single deck"}`],
    ["Dinamo", `${S.n}× ${rptEsc(S.motor.name)} · ${state.motorRpm} RPM @ ${state.motorRatedV} V · gear ratio ${state.extGearRatio}`],
    ["Ban", `${rptEsc(S.tire.name)} Ø${state.wheelDia} × ${state.wheelWidth} mm (μ = ${S.tire.mu})`],
    ["Baterai / Regulator", `${rptEsc(S.bat.label)} = ${S.bat.totalVolt} V · ${rptEsc(S.reg.name)}`],
    ["Mikrokontroler / Driver", `${rptEsc(MCU_DB[state.mcuPreset]?.name || "-")} · ${state.driverCount}× ${rptEsc(DRIVER_DB[state.driverPreset]?.name || "-")}`],
    ["Dinding vertikal", `${verticalWalls.filter(w => w.visible !== false).length} dinding`]
  ]);

  const perfRows = [
    ["RPM roda efektif", "RPM<sub>motor</sub> / gear ratio", `${state.motorRpm} / ${state.extGearRatio}`, `${rptN(S.rpmEff, 0)} RPM`],
    ["Keliling roda", "π × D", `π × ${S.D}`, `${rptN(S.circ, 1)} mm`],
    ["Kecepatan puncak", "v = π × D × RPM / 60000", `π × ${S.D} × ${rptN(S.rpmEff, 0)} / 60000`, `${rptN(S.vMs)} m/s = ${rptN(S.vKmh)} km/jam`],
    ["Torsi per dinamo (setelah gear)", "T = T<sub>basis</sub> × gear ratio", `${S.motor.torqueBase} × ${state.extGearRatio}`, `${rptN(S.Tm)} kgf·cm = ${rptN(S.TmNm, 3)} N·m`],
    ["Gaya dorong dinamo", "F<sub>m</sub> = n × T / r", `${S.n} × ${rptN(S.TmNm, 3)} / ${rptN(S.r_m, 4)}`, `${rptN(S.Fmotor)} N`],
    ["Berat robot", "W = m × g", `${rptN(S.mass, 3)} kg × ${S.G}`, `${rptN(S.Wt)} N (${geom.totalWeight} g)`],
    ["Beban roda penggerak", S.is4wd ? "4WD: 100% bobot" : "2WD: % beban belakang", S.is4wd ? "—" : `${S.rearPct}%`, `${rptN(S.drivenLoad * 100, 0)}%`],
    ["Gaya traksi maksimum", "F<sub>t</sub> = μ × W × porsi beban", `${S.tire.mu} × ${rptN(S.Wt)} × ${rptN(S.drivenLoad, 2)}`, `${rptN(S.Ftrac)} N`],
    ["Gaya dorong efektif", "F = min(F<sub>m</sub>, F<sub>t</sub>)", `min(${rptN(S.Fmotor)}, ${rptN(S.Ftrac)})`, `${rptN(S.Feff)} N (dibatasi ${S.limit})`],
    ["Percepatan ideal", "a = F / m", `${rptN(S.Feff)} / ${rptN(S.mass, 3)}`, `${rptN(S.accel)} m/s²`],
    ["Rasio dorong / berat", "F / W", `${rptN(S.Feff)} / ${rptN(S.Wt)}`, rptN(S.tw)],
    ["Waktu 0 → v puncak (ideal)", "t = v / a", `${rptN(S.vMs)} / ${rptN(S.accel)}`, Number.isFinite(S.tAccel) ? `${rptN(S.tAccel)} s` : "—"]
  ];

  const weightRows = [
    ["Plat sasis", state.shape === "lf_tbone" ? (state.stackedChassis ? "(Luas T-Bone + 0,85 × Luas body belakang) × t × 0,00118" : "Luas T-Bone × t × 0,00118") : `W × L × t × 0,00118${state.stackedChassis ? " × 1,85" : ""}`,
      state.shape === "lf_tbone" ? `${rptN(geom.plateArea, 0)} × ${state.thickness} × 0,00118` : `${state.W} × ${state.L} × ${state.thickness} × 0,00118${state.stackedChassis ? " × 1,85" : ""}`, `${S.plate} g`],
    ["Dinamo", "n × berat dinamo", `${S.n} × ${S.motor.weight}`, `${motorsW} g`],
    ["Roda", "n × π(D/2)² × lebar × densitas", `${S.n} × π(${S.D / 2})² × ${state.wheelWidth} × ${S.tire.density}`, `${wheelsW} g`],
    ...geom.elecBoxes.map(e => [rptEsc(e.label), "data komponen", "—", `${e.weight} g`]),
    ["Total", "Σ", "—", `${geom.totalWeight} g`]
  ];

  const cogCalc = calc([
    ["CoG X", "Σ(m·x) / Σm", `${cogRows.map(r => `${r[1]}×${r[2]}`).join(" + ")} / ${sumM}`, `${rptN(geom.cogX, 2)} mm`],
    ["CoG Y", "Σ(m·y) / Σm", `${cogRows.map(r => `${r[1]}×${r[3]}`).join(" + ")} / ${sumM}`, `${rptN(geom.cogY, 2)} mm`],
    ["Target CoG Y", S.is4wd ? "(Y<sub>sumbu 1</sub> + Y<sub>sumbu 2</sub>) / 2" : "Y<sub>sumbu</sub> + 6", S.is4wd ? `(${rptN(geom.axlesY[0], 1)} + ${rptN(geom.axlesY[1], 1)}) / 2` : `${rptN(geom.axlesY[0], 1)} + 6`, `${rptN(geom.targetCogY, 2)} mm`],
    ["Beban belakang", "clamp(55 − (CoG<sub>y</sub> − Target<sub>y</sub>) × 0,45 ; 20…85)", `55 − (${rptN(geom.cogY, 1)} − ${rptN(geom.targetCogY, 1)}) × 0,45`, `${S.rearPct}% belakang / ${100 - S.rearPct}% depan`]
  ]);

  const items = R.map(r => `
    <div class="item ${r.status}">
      <div class="ih"><span>${rptEsc(r.title)}</span><span class="b ${r.status}">${tx[r.status]}</span></div>
      <p>${rptEsc(r.desc)}</p>
      ${buildAuditFormulaHtml(r.id, r)}
      ${r.fixes.length ? `<div class="sg"><b>Saran:</b> ${r.fixes.map(f => rptEsc(f.label)).join(" · ")}</div>` : ""}
    </div>`).join("");

  const sugg = [...R.filter(r => r.status !== "pass").map(r => `<li><b>${rptEsc(r.title)}:</b> ${rptEsc(r.desc)}${r.fixes.length ? " → " + r.fixes.map(f => rptEsc(f.label)).join(" / ") : ""}</li>`),
    ...buildRobotSuggestions(S).map(t => `<li>${rptEsc(t)}</li>`)].join("");

  return `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Report Analisa - ${rptEsc(currentProjectName)}</title>
<style>
*{box-sizing:border-box}body{font-family:Segoe UI,Arial,sans-serif;color:#1e293b;background:#f1f5f9;margin:0;padding:24px;font-size:13px;line-height:1.5}
.page{max-width:900px;margin:0 auto;background:#fff;padding:32px 36px;border-radius:8px;box-shadow:0 2px 12px #0002}
h1{margin:0;font-size:22px}h2{font-size:15px;margin:26px 0 8px;padding-bottom:4px;border-bottom:2px solid #0ea5e9;color:#0369a1}
.sub{color:#64748b;font-size:12px}.score{display:flex;justify-content:space-between;align-items:center;margin:16px 0;padding:14px 18px;border-radius:8px;background:#f8fafc;border:1px solid #cbd5e1}
.score b{font-size:20px}.t{width:100%;border-collapse:collapse;margin:6px 0;font-size:12px}.t th,.t td{border:1px solid #cbd5e1;padding:5px 8px;text-align:left;vertical-align:top}
.t th{background:#f1f5f9}.kv th{width:200px}.m{font-family:Consolas,monospace;font-size:11.5px}
.item{border:1px solid #cbd5e1;border-left:5px solid #10b981;border-radius:6px;padding:10px 14px;margin:10px 0;break-inside:avoid}.item.warn{border-left-color:#f59e0b}.item.fail{border-left-color:#ef4444}
.ih{display:flex;justify-content:space-between;font-weight:700}.item p{margin:4px 0}.b{font-size:10px;padding:2px 8px;border-radius:10px;color:#fff;background:#10b981}.b.warn{background:#f59e0b}.b.fail{background:#ef4444}
.fx{background:#f8fafc;border:1px dashed #94a3b8;border-radius:4px;padding:6px 10px;margin:6px 0;font-size:12px}.fx-s{margin-top:4px;color:#0f766e}.sg{margin-top:6px;color:#b45309}
ul{padding-left:20px}li{margin:4px 0}.btn{background:#0284c7;color:#fff;border:0;padding:8px 16px;border-radius:6px;cursor:pointer;font-weight:600}.note{font-size:11px;color:#64748b;margin-top:20px}
@media print{body{background:#fff;padding:0}.page{box-shadow:none;padding:0}.np{display:none}}
</style></head><body><div class="page">
<div class="np" style="text-align:right"><button class="btn" onclick="window.print()">🖨️ Cetak / Simpan PDF</button></div>
<h1>Report Check Design &amp; Analisa Robot</h1>
<div class="sub">RoboCAD Design · DmarchX Robotic · dibuat ${rptEsc(new Date().toLocaleString("id-ID"))}</div>
<div class="score"><div><b>Skor Kesiapan Desain: ${score}/100</b><div class="sub">${fails} gagal · ${warns} peringatan dari ${R.length} pemeriksaan (skor = 100 − 20×gagal − 7×peringatan)</div></div><b>${verdict}</b></div>
<h2>1. Spesifikasi Robot</h2>${specTable}
<h2>2. Performa: Kecepatan, Torsi &amp; Traksi</h2>${calc(perfRows)}
<h2>3. Berat Robot</h2>${calc(weightRows)}
<h2>4. Titik Berat (CoG) &amp; Distribusi Beban</h2>${cogCalc}
<table class="t"><tr><th>Komponen</th><th>Massa (g)</th><th>X (mm)</th><th>Y (mm)</th></tr>${cogRows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join("")}</table>
<h2>5. Hasil Pemeriksaan Desain</h2>${items}
<h2>6. Rekomendasi &amp; Saran</h2><ul>${sugg}</ul>
<div class="note">Catatan: perhitungan bersifat estimasi teknik. Torsi memakai data basis dinamo di aplikasi (asumsi kgf·cm) tanpa memperhitungkan efisiensi gearbox, hambatan gelinding, atau penurunan torsi akibat tegangan. Berat belum mencakup dinding vertikal, baut, dan kabel. Selalu verifikasi dengan datasheet komponen.</div>
</div></body></html>`;
}

function exportDesignReport() {
  let html;
  try { html = buildDesignReportHtml(); } catch (e) { showToast("⚠️ Gagal membuat report: " + e.message); return; }
  triggerDownload(new Blob([html], { type: "text/html;charset=utf-8" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_Report_Analisa.html`);
  showToast("📄 Report analisa berhasil diekspor! (buka lalu Cetak → Simpan PDF)");
}

function finishAudit(results) {
  const fails = results.filter(r => r.status === "fail").length, warns = results.filter(r => r.status === "warn").length;
  const score = Math.max(0, 100 - fails * 20 - warns * 7);
  $("auditStageLabel").textContent = "Pemeriksaan selesai";
  $("auditScoreBanner").style.display = "flex";
  $("auditOverallTitle").textContent = `Skor Kesiapan Desain: ${score}/100`;
  $("auditOverallSub").textContent = fails || warns ? `${fails} gagal • ${warns} peringatan dari ${results.length} pemeriksaan.` : "Semua parameter mekanik & elektrik lolos verifikasi.";
  const badge = $("auditOverallBadge");
  badge.className = "status-pill " + (score >= 90 ? "st-ok" : (score >= 70 ? "st-warn" : "st-err"));
  badge.textContent = score >= 90 ? "SIAP POTONG" : (score >= 70 ? "PERLU REVISI" : "BELUM LAYAK");
  $("btnAutoFixAll").style.display = results.some(r => r.status !== "pass" && r.fixes.length) ? "inline-flex" : "none";
  const body = $("auditChecklistBody"); body.scrollTop = body.scrollHeight;
  try { updateProductionGateBadge(); } catch (e) {}
}

function applyAuditFix(resIdx, fixIdx) {
  const f = lastAuditResults[resIdx] && lastAuditResults[resIdx].fixes[fixIdx];
  if (!f) return;
  try { f.fn(); showToast(`🔧 ${f.label} — diterapkan`); } catch (e) { showToast("⚠️ Gagal menerapkan perbaikan."); }
  openDesignCheckModal();
}

function applyAllAuditFixes() {
  let n = 0;
  const tried = new Set(), unresolved = [];
  // Satu perbaikan per putaran, analisa diulang di antaranya; item yang sudah dicoba tidak diulang.
  for (let round = 0; round < 12; round++) {
    const fresh = runDesignAudit();
    let target = fresh.find(r => r.status !== "pass" && r.fixes.length && !tried.has(r.id));
    if (!target && round > 0 && !tried.has("__pass2")) {   // putaran kedua: perbaikan lain bisa membuat item lama kambuh
      tried.clear(); tried.add("__pass2");
      target = fresh.find(r => r.status !== "pass" && r.fixes.length);
    }
    if (!target) break;
    tried.add(target.id);
    try { target.fixes[0].fn(); n++; } catch (e) { continue; }
    const after = runDesignAudit().find(r => r.id === target.id);
    if (after && after.status !== "pass") unresolved.push(target.title);
  }
  showToast(n ? `✨ ${n} perbaikan diterapkan` + (unresolved.length ? ` — belum tuntas: ${unresolved.join(", ")}` : "") : "Tidak ada perbaikan otomatis yang tersedia.");
  openDesignCheckModal();
}

function showToast(msg) { const t = $("toast"); if (!t) return; t.textContent = msg; t.classList.add("show"); clearTimeout(t._timer); t._timer = setTimeout(() => t.classList.remove("show"), 2500); }

window.addEventListener("resize", () => { resizeCanvas(); if (!view.userAdjusted) fitView(true); });
window.addEventListener("load", () => {
  try { proInstallParamUndoHooks(); } catch (e) {}
  enhanceNumberInputsWithSteppers();
  initCompSnapBtn();
  buildMobileSubPills("sasis");
  let restored = false;
  try { const saved = localStorage.getItem(STORAGE_LAST_KEY); if (saved) restored = loadDesignPayload(JSON.parse(saved), null, false); } catch (e) {}
  if (!restored) applyPreset("soccer_4wd");
  resizeCanvas(); fitView(true);
  setTimeout(() => { try { updateProductionGateBadge(); } catch (e) {} }, 600);
});

/* =====================================================================
   PRO MODULE: status bar, palet perintah (Ctrl+K), riwayat autosave,
   lembar gambar teknik (cetak/PDF), registrasi PWA
   ===================================================================== */
let lastSavedAt = 0;
const SNAP_KEY = "robocad2d_snapshots_v1";
(function () {
  const _as = autoSaveLastState;
  autoSaveLastState = function () { _as(); lastSavedAt = Date.now(); proSnapThrottled(); proStatusRender(); };
})();
let proSnapAt = 0;
function proSnapThrottled() {
  const now = Date.now(); if (now - proSnapAt < 60000) return; proSnapAt = now;
  try {
    const list = JSON.parse(localStorage.getItem(SNAP_KEY) || "[]");
    const payload = JSON.stringify(serializeDesign(currentProjectName));
    if (list.length && list[0].data === payload) return;
    list.unshift({ t: now, name: currentProjectName, data: payload });
    while (list.length > 6) list.pop();
    localStorage.setItem(SNAP_KEY, JSON.stringify(list));
  } catch (e) { /* kuota penuh: abaikan */ }
}
function proOverlay(title, placeholder, rows, onPick, withInput) {
  closeProOverlay();
  const o = document.createElement("div"); o.id = "proOverlay"; o.className = "pro-overlay";
  o.innerHTML = `<div class="pro-box"><div class="pro-title">${title}</div>${withInput ? `<input id="proInput" type="text" autocomplete="off" placeholder="${placeholder}">` : ""}<div class="pro-list" id="proList"></div></div>`;
  o.addEventListener("click", e => { if (e.target === o) closeProOverlay(); });
  document.body.appendChild(o);
  let idx = 0, shown = rows;
  const list = $("proList");
  const draw = () => {
    list.innerHTML = "";
    if (!shown.length) { list.innerHTML = '<div class="pro-empty">Tidak ada hasil.</div>'; return; }
    shown.forEach((r, i) => {
      const d = document.createElement("div"); d.className = "pro-row" + (i === idx ? " sel" : "");
      d.innerHTML = `<span>${r.label}</span><small>${r.hint || ""}</small>`;
      d.addEventListener("click", () => { closeProOverlay(); onPick(r); });
      list.appendChild(d);
    });
    const s = list.querySelector(".sel"); if (s && s.scrollIntoView) s.scrollIntoView({ block: "nearest" });
  };
  draw();
  const inp = $("proInput");
  const key = e => {
    if (e.key === "Escape") { closeProOverlay(); e.preventDefault(); }
    else if (e.key === "ArrowDown") { idx = Math.min(shown.length - 1, idx + 1); draw(); e.preventDefault(); }
    else if (e.key === "ArrowUp") { idx = Math.max(0, idx - 1); draw(); e.preventDefault(); }
    else if (e.key === "Enter" && shown[idx]) { const r = shown[idx]; closeProOverlay(); onPick(r); e.preventDefault(); }
  };
  if (inp) {
    inp.addEventListener("input", () => { const q = inp.value.trim().toLowerCase(); shown = q ? rows.filter(r => (r.label + " " + (r.hint || "")).toLowerCase().includes(q)) : rows; idx = 0; draw(); });
    inp.addEventListener("keydown", key); setTimeout(() => inp.focus(), 30);
  } else { o._key = key; document.addEventListener("keydown", key, true); }
}
function closeProOverlay() { const o = $("proOverlay"); if (o) { if (o._key) document.removeEventListener("keydown", o._key, true); o.remove(); } }
function proCommands() {
  const cmds = [];
  document.querySelectorAll(".menubar .mb-item").forEach(mi => {
    const menu = mi.querySelector(".mb-btn").textContent.trim();
    mi.querySelectorAll(".mb-menu .drop-item").forEach(b => {
      const lab = (b.querySelector(".mi-l") || b).textContent.trim(); if (!lab) return;
      cmds.push({ label: lab, hint: menu + (b.querySelector(".kbd") ? " · " + b.querySelector(".kbd").textContent : ""), run: () => b.click() });
    });
  });
  cmds.push({ label: "🧊 Buka Viewer 3D", hint: "Navigasi", run: () => openViewer3D() });
  cmds.push({ label: "🗒 Lembar Gambar Teknik (PDF)", hint: "Produksi", run: () => doExportDrawingSheet() });
  cmds.push({ label: "🕘 Pulihkan Versi Otomatis...", hint: "File", run: () => openRecoverList() });
  return cmds;
}
function openCommandPalette() { const c = proCommands(); proOverlay("Cari perintah", "Ketik perintah, mis. dxf, undo, dinding...", c, r => r.run(), true); }
function openRecoverList() {
  let list = []; try { list = JSON.parse(localStorage.getItem(SNAP_KEY) || "[]"); } catch (e) {}
  const rows = list.map((s, i) => ({ label: `🕘 ${new Date(s.t).toLocaleString("id-ID")}`, hint: s.name, i }));
  if (!rows.length) return showToast("Belum ada versi otomatis. Versi dicatat tiap ±1 menit saat Anda mengedit.");
  proOverlay("Pulihkan versi otomatis", "", rows, r => {
    try { pushUndoSnapshot(); loadDesignPayload(JSON.parse(list[r.i].data), "🕘 Versi otomatis dipulihkan (bisa di-Undo).", false); } catch (e) { showToast("⚠️ Gagal memulihkan: " + e.message); }
  }, false);
}
/* ---- Status bar ---- */
let proStatusRaf = 0, proCursor = null;
function proStatusRender() {
  const el = $("proStatus"); if (!el) return;
  const u = proUnit === "in" ? 1 / 25.4 : 1, d = proUnit === "in" ? 3 : 1, c = proCursor ? `X ${(proCursor.x * u).toFixed(d)}  Y ${(proCursor.y * u).toFixed(d)} ${proUnit}` : `X –  Y – ${proUnit}`;
  const sv = lastSavedAt ? new Date(lastSavedAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) : "–";
  el.textContent = `${c} │ ${Math.round((view.zoom || 1) * 100)}% │ ${osnapOn ? "🧲 Snap" : "Snap off"} │ 💾 ${sv}`;
}
function proStatusSchedule() { if (proStatusRaf) return; proStatusRaf = requestAnimationFrame(() => { proStatusRaf = 0; proStatusRender(); }); }
/* ---- Lembar gambar teknik ---- */
/* Halaman 2 lembar gambar: tata letak potong SEMUA bagian (sasis, deck 2, dinding, pad) skala 1:1 pada lembar bahan (pengaturan Nesting) */
function buildCuttingPagesHTML(meta, esc) {
  const r = computeNesting(), k = getKerfMm();
  const rows = r.placed.slice().sort((a, b) => a.sheet - b.sheet || a.pt.code.localeCompare(b.pt.code)).map(pl => `<tr><td>${esc(pl.pt.code)}</td><td>${pl.pt.w.toFixed(1)}×${pl.pt.h.toFixed(1)}</td><td>${pl.pt.inner.length}/${pl.pt.holes.length}</td><td>${pl.sheet + 1}${pl.rot ? " R90" : ""}</td></tr>`).join("");
  let out = "";
  for (let si = 0; si < Math.max(1, r.sheets); si++) {
    let g = `<rect x="0" y="0" width="${r.W}" height="${r.H}" fill="none" stroke="#111" stroke-width="0.6"/>`;
    r.placed.filter(pl => pl.sheet === si).forEach(pl => {
      const pt = pl.pt, tf = q => { const t = nestTransformPoint(pt, Object.assign({}, pl, { sheet: 0, sheetW: r.W }), q); return { x: t.x, y: r.H - t.y }; };   // satu sumber transformasi dengan DXF nesting
      const path = pts => "M" + pts.map(q => { const t = tf(q); return t.x.toFixed(2) + " " + t.y.toFixed(2); }).join("L") + "Z";
      g += `<path d="${path(pt.outer)}" fill="#f1f5f9" stroke="#111" stroke-width="0.35"/>`;
      pt.inner.forEach(q => { g += `<path d="${path(q)}" fill="#fff" stroke="#0369a1" stroke-width="0.3"/>`; });
      pt.holes.forEach(h => { const c = tf(h); g += `<circle cx="${c.x.toFixed(2)}" cy="${c.y.toFixed(2)}" r="${Math.max(0.3, h.r).toFixed(2)}" fill="#fff" stroke="#b45309" stroke-width="0.3"/>`; });
      g += `<text x="${(pl.x + 1).toFixed(2)}" y="${(r.H - pl.y - pl.h - 1).toFixed(2)}" font-size="3" font-family="Arial" fill="#7c2d12">${esc(pt.code)}${pl.rot ? " R90" : ""}</text>`;
    });
    out += `<div class="pg2"><div class="cut"><svg viewBox="-4 -4 ${r.W + 8} ${r.H + 8}" preserveAspectRatio="xMidYMid meet">${g}</svg>
<div class="lst"><h3>HALAMAN ${si + 2} · TATA LETAK POTONG · LEMBAR ${si + 1}/${Math.max(1, r.sheets)}</h3><div>Lembar ${r.W} × ${r.H} mm · jarak ${r.gap} mm · kerf ${k} mm<br>Semua bagian skala 1:1 (mm) · biru = potongan dalam · oranye = lubang</div>
${si === 0 ? `<table class="pl"><tr><th>Bagian</th><th>Ukuran</th><th>Pot./Lbg</th><th>Lbr</th></tr>${rows}</table>` : ""}
${si === 0 ? `<p>Total ${r.placed.length} bagian · panjang potong ${Math.round(r.cutLen)} mm · pemakaian bahan ${r.util.toFixed(0)}%${r.unfit.length ? `<br><b>Tidak muat:</b> ${esc(r.unfit.join(", "))}` : ""}</p>` : ""}</div>
<table class="tb"><tr><td colspan="2"><span class="l">NAMA DESAIN</span><span class="big">${esc(currentProjectName)}</span></td></tr><tr><td><span class="l">REVISI</span>${esc(meta.rev)}</td><td><span class="l">SATUAN</span>mm</td></tr></table></div></div>`;
  }
  return out;
}
function exportDrawingSheet() {
  const meta = { rev: designMeta.rev || "A", by: designMeta.by || "DmarchX Robotic", notes: designMeta.notes || "" };   // ubah lewat File ▸ Info Dokumen & Revisi
  const saveL = Object.assign({}, layers), sv = { z: view.zoom, px: view.panX, py: view.panY, ua: view.userAdjusted };
  let img = "", bom = "";
  try {
    layers.dim = true; layers.ortho = true; layers.grid = false; layers.elec = true;
    view.userAdjusted = false; fitView(true); renderCAD();
    img = $("cadCanvas").toDataURL("image/png");
    openBomModal(); bom = $("bomContentBox").textContent; $("bomModal").classList.remove("show");
  } finally { Object.assign(layers, saveL); view.zoom = sv.z; view.panX = sv.px; view.panY = sv.py; view.userAdjusted = sv.ua; renderCAD(); }
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  const g = (state && geom) ? `${state.W} × ${state.L} × ${state.thickness} mm` : "";
  let page2 = "";
  try { page2 = buildCuttingPagesHTML(meta, esc); } catch (e) { page2 = `<div class="sheet"><p style="padding:10px">Halaman potong gagal dibuat: ${esc(e.message)}</p></div>`; }
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Lembar Gambar - ${esc(currentProjectName)}</title><style>
@page{size:A4 landscape;margin:8mm}*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#111}
.sheet{border:2px solid #111;height:194mm;display:grid;grid-template-columns:1fr 78mm;grid-template-rows:1fr auto}
.draw{grid-row:1/3;border-right:2px solid #111;display:flex;align-items:center;justify-content:center;overflow:hidden;background:#fff}
.draw img{max-width:100%;max-height:100%;filter:invert(1) hue-rotate(180deg)}
.bom{padding:6px 8px;font-size:9.5px;overflow:hidden}.bom h3{margin:0 0 4px;font-size:11px;border-bottom:1px solid #111;padding-bottom:2px}.bom pre{margin:0;white-space:pre-wrap;font-family:Consolas,monospace;font-size:8.6px;line-height:1.3}
table.tb{border-top:2px solid #111;border-collapse:collapse;width:100%;font-size:10px}table.tb td{border:1px solid #111;padding:3px 5px}table.tb .l{font-size:7.5px;color:#555;display:block}table.tb .big{font-size:14px;font-weight:700}
.pg2{page-break-before:always;break-before:page}.cut{border:2px solid #111;height:194mm;display:grid;grid-template-columns:1fr 78mm;grid-template-rows:1fr auto}.cut svg{width:100%;height:100%;background:#fff;border-right:2px solid #111}.cut .lst{padding:6px 8px;font-size:9px;overflow:hidden}.cut .lst h3{margin:0 0 4px;font-size:11px;border-bottom:1px solid #111;padding-bottom:2px}.cut table.pl{border-collapse:collapse;width:100%;font-size:8.5px}.cut table.pl td,.cut table.pl th{border:1px solid #999;padding:1px 3px;text-align:left}.noprint{position:fixed;top:6px;right:8px}@media print{.noprint{display:none}}
</style></head><body><button class="noprint" onclick="window.print()">🖨️ Cetak / Simpan PDF</button>
<div class="sheet"><div class="draw"><img src="${img}"></div>
<div class="bom"><h3>DAFTAR MATERIAL (BOM)</h3><pre>${esc(bom)}</pre></div>
<table class="tb"><tr><td colspan="2"><span class="l">NAMA DESAIN</span><span class="big">${esc(currentProjectName)}</span></td></tr>
<tr><td><span class="l">UKURAN SASIS</span>${esc(g)}</td><td><span class="l">SATUAN</span>mm</td></tr>
<tr><td><span class="l">TANGGAL</span>${new Date().toLocaleDateString("id-ID")}</td><td><span class="l">REVISI</span>${esc(meta.rev)}</td></tr>
<tr><td><span class="l">DIGAMBAR</span>${esc(meta.by)}</td><td><span class="l">SKALA</span>Sesuai tampilan (lihat dimensi)</td></tr>
${designMeta.log && designMeta.log.length ? `<tr><td colspan="2"><span class="l">RIWAYAT REVISI</span>${designMeta.log.slice(-4).map(l => esc(l.rev + " · " + l.date + " · " + l.note)).join("<br>")}</td></tr>` : ""}
<tr><td colspan="2"><span class="l">PERANGKAT LUNAK</span>RoboCAD Design · By DmarchX Robotic</td></tr></table></div>
${page2}<script>window.addEventListener("load",()=>setTimeout(()=>window.print(),400));</script></body></html>`;
  const w = window.open("", "_blank");
  if (!w) { triggerDownload(new Blob([html], { type: "text/html;charset=utf-8" }), `${currentProjectName.replace(/[^a-zA-Z0-9_-]/g, "_")}_Lembar_Gambar.html`); return showToast("Pop-up diblokir: lembar gambar diunduh sebagai HTML. Buka lalu Cetak → PDF."); }
  w.document.open(); w.document.write(html); w.document.close();
  showToast("🗒 Lembar gambar dibuka. Pilih Cetak → Simpan sebagai PDF.");
}
/* ---- Pasang listener ---- */
window.addEventListener("load", () => {
  const cv = $("cadCanvas");
  if (cv) {
    cv.addEventListener("pointermove", e => { const r = cv.getBoundingClientRect(); const w = screenToWorld(e.clientX - r.left, e.clientY - r.top); proCursor = { x: w.x, y: w.y }; proStatusSchedule(); });
    cv.addEventListener("wheel", proStatusSchedule, { passive: true });
  }
  setInterval(proStatusRender, 5000); proStatusRender();
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) { e.preventDefault(); $("proOverlay") ? closeProOverlay() : openCommandPalette(); }
  });
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(() => {});
});

/* =====================================================================
   PRO2: parameter & rumus, properti kontekstual, riwayat, info revisi,
   bandingkan desain, menu klik-kanan/tekan-lama, tema, tur, satuan, self-test
   ===================================================================== */
let paramRules = [], designMeta = { rev: "A", by: "", notes: "", log: [], production: { couponGeneratedAt: null, couponMeasuredAt: null, lastGateLevel: null, lastGateScore: null, lastGateAt: null, material: "", machine: "", measuredKerf: null } }, objMulti = new Set(), objMultiMode = false, proUnit = "mm";
let proSkipUndoPush = false, proParamEditActive = false, proParamFocusHooksInstalled = false;
try { proUnit = localStorage.getItem("robocad_unit") === "in" ? "in" : "mm"; } catch (e) {}
const proEsc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function proFieldLabel(id) { const el = $(id); const f = el && el.closest && el.closest(".field"); const l = f && f.querySelector("label"); return (l ? l.textContent.trim() : id).replace(/\s+/g, " "); }
function proModal(title, html) {
  closeProOverlay();
  const o = document.createElement("div"); o.id = "proOverlay"; o.className = "pro-overlay";
  o.innerHTML = `<div class="pro-box pro-wide"><div class="pro-title">${title}<button type="button" class="pro-x" onclick="closeProOverlay()">✕</button></div><div class="pro-body" id="proBody">${html}</div></div>`;
  o.addEventListener("click", e => { if (e.target === o) closeProOverlay(); });
  document.body.appendChild(o); return o;
}
/* ---- wrapper serialisasi / muat / perubahan parameter ---- */
(function () {
  const _ser = serializeDesign;
  serializeDesign = function (n) { const o = _ser(n); o.paramRules = paramRules.map(r => ({ id: r.id, expr: r.expr, off: !!r.off })); o.meta = JSON.parse(JSON.stringify(designMeta)); return o; };
  const _load = loadDesignPayload;
  loadDesignPayload = function (p, t, r) {
    if (p && p.inputs) {
      paramRules = Array.isArray(p.paramRules) ? p.paramRules.map(x => ({ id: x.id, expr: x.expr, off: !!x.off })) : [];
      designMeta = Object.assign({
        rev: "A", by: "", notes: "", log: [],
        production: { couponGeneratedAt: null, couponMeasuredAt: null, lastGateLevel: null, lastGateScore: null, lastGateAt: null, material: "", machine: "", measuredKerf: null }
      }, p.meta || {});
      if (!designMeta.production) designMeta.production = { couponGeneratedAt: null, couponMeasuredAt: null, lastGateLevel: null, lastGateScore: null, lastGateAt: null, material: "", machine: "", measuredKerf: null };
    }
    const ok = _load(p, t, r);
    try { proParamMark(); } catch (e) {}
    try { setTimeout(updateProductionGateBadge, 400); } catch (e) {}
    return ok;
  };
  const _opc = onParamChange;
  onParamChange = function () {
    proApplyRules();
    proSkipUndoPush = proParamEditActive;
    try { _opc(); } finally { proSkipUndoPush = false; }
    proParamMark(); try { setTimeout(updateProductionGateBadge, 350); } catch (e) {}
  };
})();
/* ---- 1. Parameter & rumus ---- */
const PRO_FN = { min: Math.min, max: Math.max, round: Math.round, abs: Math.abs, sqrt: Math.sqrt, floor: Math.floor, ceil: Math.ceil, PI: Math.PI };
function proNumFields() { return INPUT_IDS.filter(id => { const el = $(id); return el && el.tagName === "INPUT" && (el.type === "number" || el.type === "text") && el.value !== "" && Number.isFinite(parseFloat(el.value)); }); }
function proVars() { const v = {}; proNumFields().forEach(id => { v[id] = parseFloat($(id).value); }); return v; }
function proEval(expr, vars) {
  // Recursive-descent arithmetic parser: no eval/new Function and no property access.
  const src = String(expr == null ? "" : expr);
  if (!src.trim() || src.length > 240) throw new Error("rumus kosong atau terlalu panjang");
  const tokens = []; let i = 0;
  while (i < src.length) {
    if (/\s/.test(src[i])) { i++; continue; }
    const rest = src.slice(i), nm = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/), nu = rest.match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/);
    if (nu) { tokens.push({ t: "num", v: Number(nu[0]) }); i += nu[0].length; continue; }
    if (nm) { tokens.push({ t: "id", v: nm[0] }); i += nm[0].length; continue; }
    if ("+-*/%(),".includes(src[i])) { tokens.push({ t: src[i], v: src[i] }); i++; continue; }
    throw new Error("karakter tidak diizinkan: " + src[i]);
  }
  let pos = 0, depth = 0;
  const peek = () => tokens[pos], take = t => { if (!peek() || peek().t !== t) throw new Error("rumus tidak valid: diharapkan " + t); return tokens[pos++]; };
  const primary = () => {
    if (++depth > 40) throw new Error("rumus terlalu kompleks");
    let out;
    if (peek() && peek().t === "num") out = take("num").v;
    else if (peek() && peek().t === "(") { take("("); out = add(); take(")"); }
    else if (peek() && peek().t === "id") {
      const name = take("id").v;
      if (peek() && peek().t === "(") {
        if (!Object.prototype.hasOwnProperty.call(PRO_FN, name) || typeof PRO_FN[name] !== "function") throw new Error("fungsi tidak dikenal: " + name);
        take("("); const args = [];
        if (!peek() || peek().t !== ")") { args.push(add()); while (peek() && peek().t === ",") { take(","); args.push(add()); } }
        take(")");
        if ((name === "abs" || name === "sqrt" || name === "floor" || name === "ceil" || name === "round") && args.length !== 1) throw new Error(name + " membutuhkan 1 argumen");
        if ((name === "min" || name === "max") && args.length < 1) throw new Error(name + " membutuhkan minimal 1 argumen");
        out = PRO_FN[name](...args);
      } else if (name === "PI") out = Math.PI;
      else if (Object.prototype.hasOwnProperty.call(vars, name) && Number.isFinite(Number(vars[name]))) out = Number(vars[name]);
      else throw new Error("variabel tidak dikenal: " + name);
    } else throw new Error("rumus tidak lengkap");
    depth--; if (!Number.isFinite(out)) throw new Error("hasil bukan angka hingga"); return out;
  };
  const unary = () => { if (peek() && (peek().t === "+" || peek().t === "-")) { const op = take(peek().t).t, v = unary(); return op === "-" ? -v : v; } return primary(); };
  const mul = () => { let v = unary(); while (peek() && ["*", "/", "%"].includes(peek().t)) { const op = take(peek().t).t, b = unary(); v = op === "*" ? v * b : op === "/" ? v / b : v % b; if (!Number.isFinite(v)) throw new Error("hasil bukan angka hingga"); } return v; };
  const add = () => { let v = mul(); while (peek() && (peek().t === "+" || peek().t === "-")) { const op = take(peek().t).t, b = mul(); v = op === "+" ? v + b : v - b; if (!Number.isFinite(v)) throw new Error("hasil bukan angka hingga"); } return v; };
  const result = add(); if (pos !== tokens.length) throw new Error("token berlebih pada rumus");
  return result;
}
function proRulePlan(rules, allowedIds) {
  const active = (Array.isArray(rules) ? rules : []).filter(r => r && !r.off && String(r.expr || "").trim());
  const byTarget = new Map(), errors = [];
  for (const r of active) {
    if (!allowedIds.has(r.id)) { errors.push({ rule:r, message:"parameter tujuan tidak valid" }); continue; }
    if (byTarget.has(r.id)) { errors.push({ rule:r, message:"parameter tujuan digunakan lebih dari satu rumus" }); errors.push({ rule:byTarget.get(r.id), message:"parameter tujuan digunakan lebih dari satu rumus" }); }
    else byTarget.set(r.id, r);
  }
  if (errors.length) return { ordered:[], errors };
  const visiting = new Set(), visited = new Set(), ordered = [];
  function visit(r) {
    if (visited.has(r.id)) return;
    if (visiting.has(r.id)) throw new Error("siklus ketergantungan rumus terdeteksi");
    visiting.add(r.id);
    const ids = String(r.expr).match(/[A-Za-z_][A-Za-z0-9_]*/g) || [];
    for (const id of ids) if (byTarget.has(id)) visit(byTarget.get(id));
    visiting.delete(r.id); visited.add(r.id); ordered.push(r);
  }
  try { active.forEach(visit); } catch (e) { return { ordered:[], errors:active.map(rule => ({rule, message:e.message})) }; }
  return { ordered, errors:[] };
}
let proApplying = false;
function proApplyRules() {
  if (proApplying || !paramRules.length) return; proApplying = true;
  try {
    const allowed = new Set(proNumFields()), plan = proRulePlan(paramRules, allowed);
    if (plan.errors.length) { paramRules.forEach(r => { const e = plan.errors.find(x => x.rule === r); r.err = e ? e.message : "rumus tidak diterapkan karena ada konflik aturan"; }); return; }
    const staged = proVars();
    for (const r of plan.ordered) {
      const el = $(r.id);
      try {
        const nv = +proEval(r.expr, staged).toFixed(2), min = el.min === "" ? -Infinity : Number(el.min), max = el.max === "" ? Infinity : Number(el.max);
        if (nv < min || nv > max) throw new Error(`hasil ${nv} di luar batas ${min}…${max}`);
        staged[r.id] = nv; r.err = "";
      } catch (e) { r.err = e.message; paramRules.forEach(other => { if (other !== r && !other.err) other.err = "tidak diterapkan karena rumus lain gagal"; }); return; }
    }
    plan.ordered.forEach(r => { const el = $(r.id); if (el) el.value = staged[r.id]; });
    paramRules.filter(r => r.off || !r.expr).forEach(r => { r.err = ""; });
  } finally { proApplying = false; }
}
function proParamMark() {
  document.querySelectorAll(".param-driven").forEach(e => { e.classList.remove("param-driven"); e.removeAttribute("data-rule"); });
  paramRules.forEach(r => { const el = $(r.id); if (el && !r.off) { el.classList.add("param-driven"); el.title = "Dikendalikan rumus: " + r.expr; } });
}
function proInstallParamUndoHooks() {
  if (proParamFocusHooksInstalled) return;
  proParamFocusHooksInstalled = true;
  // Capture the pre-edit state once per focused editing session.
  document.addEventListener("focusin", e => {
    const t = e.target;
    if (!t || !t.closest) return;
    if (INPUT_IDS.includes(t.id) || t.closest("#proBody")) {
      if (!proParamEditActive) { pushUndoSnapshot(); proParamEditActive = true; }
    }
  });
  document.addEventListener("focusout", e => {
    const t = e.target;
    if (!t || !t.closest || !(INPUT_IDS.includes(t.id) || t.closest("#proBody"))) return;
    setTimeout(() => {
      const a = document.activeElement;
      if (!a || !(INPUT_IDS.includes(a.id) || (a.closest && a.closest("#proBody")))) proParamEditActive = false;
    }, 0);
  });
}
function openParamDialog() {
  const render = () => {
    const nf = proNumFields();
    const rows = paramRules.map((r, i) => `<div class="pr-row"><select onchange="paramRules[${i}].id=this.value;proParamApplyAll()">${nf.map(id => `<option value="${id}"${id === r.id ? " selected" : ""}>${proEsc(proFieldLabel(id))}</option>`).join("")}</select><span>=</span><input type="text" value="${proEsc(r.expr)}" placeholder="mis. chassisWidth*1.1" onchange="paramRules[${i}].expr=this.value.trim();proParamApplyAll()"><label class="pr-on"><input type="checkbox" ${r.off ? "" : "checked"} onchange="paramRules[${i}].off=!this.checked;proParamApplyAll()">aktif</label><button type="button" onclick="paramRules.splice(${i},1);proParamApplyAll()">✕</button>${r.err ? `<div class="pr-err">⚠ ${proEsc(r.err)}</div>` : ""}</div>`).join("") || '<div class="pro-empty">Belum ada rumus.</div>';
    const vars = nf.slice(0, 80).map(id => `<span class="pr-chip" title="${proEsc(proFieldLabel(id))} = ${$(id).value}" onclick="proParamInsert('${id}')">${id}</span>`).join("");
    $("proBody").innerHTML = `<div class="pr-help">Hubungkan satu parameter dengan rumus parameter lain. Contoh: <b>Panjang sasis</b> = <code>chassisWidth*1.1</code>. Fungsi: min, max, round, abs, sqrt, floor, ceil. Parameter yang dikendalikan rumus ditandai garis biru dan otomatis dihitung ulang saat parameter sumber berubah.</div><div id="prRows">${rows}</div><div class="pr-act"><button type="button" class="btn" onclick="paramRules.push({id:'${nf.includes("chassisLength") ? "chassisLength" : nf[0]}',expr:''});proParamDlgRefresh()">＋ Tambah rumus</button><button type="button" class="btn" onclick="paramRules.push({id:'chassisLength',expr:'chassisWidth*1.1'});proParamApplyAll()">Contoh</button></div><div class="pr-vars-t">Nama variabel (klik untuk menyisipkan ke rumus terakhir):</div><div class="pr-vars">${vars}</div>`;
  };
  window.proParamDlgRefresh = render;
  window.proParamApplyAll = () => { if (!proParamEditActive) pushUndoSnapshot(); proApplyRules(); readInputs(); computeGeometry(); renderCAD(); autoSaveLastState(); proParamMark(); render(); };
  proInstallParamUndoHooks();
  window.proParamInsert = id => { const ins = document.querySelectorAll("#prRows .pr-row > input[type=text]"); const t = ins[ins.length - 1]; if (t) { t.value += (t.value && !/[+\-*/(]\s*$/.test(t.value) ? "*" : "") + id; t.focus(); } };
  proModal("Parameter &amp; Rumus", ""); render();
}
/* ---- 2. Properti kontekstual + pilih banyak ---- */
(function () {
  const _os = objSelect;
  objSelect = function (t, i) {
    const ev = window.event, mod = ev && (ev.ctrlKey || ev.metaKey || ev.shiftKey);
    if ((mod || objMultiMode) && (t === "wall" || t === "pad")) {
      const k = t + ":" + i;
      if (!objMulti.size && objSel && (objSel.type === "wall" || objSel.type === "pad")) objMulti.add(objSel.type + ":" + objSel.id);
      if (objMulti.has(k)) objMulti.delete(k); else objMulti.add(k);
      objSel = { type: t, id: i }; objPanelSig = ""; renderObjPanel(); proPropsRender(); return;
    }
    objMulti.clear(); _os(t, i); proPropsRender();
  };
  const _ro = renderObjPanel;
  renderObjPanel = function () { _ro(); proMarkMulti(); };
})();
function proMarkMulti() {
  document.querySelectorAll("#objBody .ob-row").forEach(r => {
    const m = /objSelect\('(\w+)',\s*'?([^')]+)'?\)/.exec(r.getAttribute("onclick") || ""); r.classList.toggle("sel2", !!(m && objMulti.has(m[1] + ":" + m[2])));
  });
}
function proSelectedItems() {
  if (objMulti.size > 1) return [...objMulti].map(k => { const [t, ...r] = k.split(":"); return { type: t, id: t === "pad" ? +r.join(":") : r.join(":") }; });
  return objSel && (objSel.type === "wall" || objSel.type === "pad") ? [objSel] : [];
}
function proPropsRender() {
  let box = $("objProps"); const panel = $("objPanel"); if (!panel) return;
  if (!box) { box = document.createElement("div"); box.id = "objProps"; box.className = "ob-props"; panel.appendChild(box); }
  const multi = `<label class="pp-multi"><input type="checkbox" ${objMultiMode ? "checked" : ""} onchange="objMultiMode=this.checked;objMulti.clear();proPropsRender()"> Mode pilih banyak</label>`;
  let h = "";
  const items = proSelectedItems();
  if (items.length > 1) {
    h = `<div class="pp-t">${items.length} objek dipilih</div><div class="pp-b"><button onclick="proBulk('lock')">🔒 Kunci/Buka</button><button onclick="proBulk('vis')">👁 Tampil/Sembunyi</button><button onclick="proBulk('del')">🗑 Hapus</button></div>`;
  } else if (objSel && objSel.type === "wall") {
    const w = (verticalWalls || []).find(x => x.id === objSel.id);
    if (w) h = `<div class="pp-t">🧱 Dinding</div><div class="pp-f"><label>Nama</label><input type="text" value="${proEsc(w.name || "")}" ${w.locked ? "disabled" : ""} onchange="proPropSet('name',this.value)"></div><div class="pp-f"><label>Tinggi (mm)</label><input type="number" step="0.5" value="${w.height}" ${w.locked || w.padSupport ? "disabled" : ""} onchange="proPropSet('height',this.value)"></div><div class="pp-b"><button onclick="proBulk('lock')">${w.locked ? "🔓 Buka" : "🔒 Kunci"}</button><button onclick="proBulk('vis')">${w.visible === false ? "👁 Tampil" : "🙈 Sembunyi"}</button><button onclick="objEdit('wall','${w.id}')">✏️ Edit</button><button onclick="proBulk('del')">🗑</button></div>`;
  } else if (objSel && objSel.type === "pad") {
    const cp = customPads && customPads[objSel.id]; let pd = null; try { pd = getMezzPads()[objSel.id]; } catch (e) {}
    if (pd) h = `<div class="pp-t">🟪 Pad</div><div class="pp-i">${proEsc(pd.label)} · tebal ${pd.thick} mm · ${pd.solid ? "menempel di deck" : "celah " + pd.spacerLen.toFixed(1) + " mm"}</div>${cp ? `<div class="pp-f"><label>Nama</label><input type="text" value="${proEsc(cp.name || "")}" ${cp.locked ? "disabled" : ""} onchange="proPropSet('name',this.value)"></div><div class="pp-b"><button onclick="proBulk('lock')">${cp.locked ? "🔓 Buka" : "🔒 Kunci"}</button><button onclick="objEdit('pad',${objSel.id})">✏️ Edit</button><button onclick="proBulk('del')">🗑</button></div>` : '<div class="pp-i">Pad otomatis. Jadikan Pad Bebas untuk mengedit.</div>'}`;
  } else if (objSel && objSel.type === "chassis") {
    h = `<div class="pp-t">📐 Sasis</div><div class="pp-i">${state.W} × ${state.L} × ${state.thickness} mm · ${$("chassisShape") ? proEsc(($("chassisShape").selectedOptions[0] || {}).textContent || "") : ""}</div>`;
  } else if (objSel && objSel.type === "motor") {
    const m = (geom.motorBoxes || [])[objSel.id]; if (m) h = `<div class="pp-t">⚙️ Dinamo ${proEsc(m.id || "")}</div><div class="pp-i">sisi ${m.side || "-"} · panjang ${(m.yMax - m.yMin).toFixed(1)} mm · lebar ${(m.xMax - m.xMin).toFixed(1)} mm</div>`;
  } else h = "";
  box.innerHTML = h + multi; proMarkMulti();
}
function proPropSet(k, v) {
  if (!objSel) return; pushUndoSnapshot();
  if (objSel.type === "wall") { const w = verticalWalls.find(x => x.id === objSel.id); if (!w || w.locked) return; if (k === "name") w.name = String(v).trim().slice(0, 40); else { const n = parseFloat(v); if (!(n >= 3 && n <= 200)) return showToast("Tinggi dinding 3 – 200 mm."); w.height = n; } try { refreshWallSelect(); } catch (e) {} computeGeometry(); }
  else if (objSel.type === "pad" && customPads && customPads[objSel.id]) customPads[objSel.id].name = String(v).trim().slice(0, 30);
  autoSaveLastState(); objPanelSig = ""; renderObjPanel(); renderCAD(); proPropsRender();
}
function proBulk(op) {
  const items = proSelectedItems(); if (!items.length) return showToast("Pilih objek dulu.");
  if (op === "del") {
    if (items.length > 1 && !confirm(`Hapus ${items.length} objek?`)) return;
    pushUndoSnapshot(); const pads = items.filter(i => i.type === "pad").sort((a, b) => b.id - a.id), walls = items.filter(i => i.type === "wall");
    walls.forEach(i => objDelete("wall", i.id)); pads.forEach(i => objDelete("pad", i.id)); objMulti.clear(); objSel = null;
  } else {
    items.forEach(i => { if (i.type === "wall") { const w = verticalWalls.find(x => x.id === i.id); if (w) objToggle(op === "lock" ? "lock" : "vis", "wall", i.id); } else if (i.type === "pad" && op === "lock") objToggle("lock", "pad", i.id); });
  }
  objPanelSig = ""; renderObjPanel(); renderCAD(); proPropsRender(); autoSaveLastState();
}
/* ---- 3. Riwayat perubahan ---- */
function proSnapLabel(a, b) {
  try {
    const A = JSON.parse(a), B = JSON.parse(b);
    for (const k in (B.inputs || {})) if (String((A.inputs || {})[k]) !== String(B.inputs[k])) return `Ubah ${proFieldLabel(k)}: ${(A.inputs || {})[k]} → ${B.inputs[k]}`;
    for (const k in B) {
      if (["inputs", "name", "meta", "paramRules", "savedAt", "version", "app", "cadPolygons", "dxfFreshStart"].includes(k)) continue;
      const x = JSON.stringify(A[k]), y = JSON.stringify(B[k]);
      if (x !== y) { if (Array.isArray(A[k]) && Array.isArray(B[k]) && A[k].length !== B[k].length) return `${B[k].length > A[k].length ? "Tambah" : "Hapus"} ${k} (${A[k].length} → ${B[k].length})`; return `Ubah ${k}`; }
    }
  } catch (e) {}
  return "Perubahan";
}
function openHistory() {
  let cur; try { cur = JSON.stringify(serializeDesign(currentProjectName)); } catch (e) { return; }
  const n = undoStack.length;
  const rows = [`<div class="pro-row sel"><span>● Kondisi sekarang</span><small>${n} langkah di belakang</small></div>`];
  for (let i = n - 1; i >= 0; i--) {
    const next = i === n - 1 ? cur : undoStack[i + 1];
    rows.push(`<div class="pro-row" onclick="proHistoryJump(${i})"><span>${n - i}. ${proEsc(proSnapLabel(undoStack[i], next))}</span><small>kembali ke sini</small></div>`);
  }
  proModal("Riwayat perubahan", n ? `<div class="pro-list">${rows.join("")}</div>` : '<div class="pro-empty">Belum ada perubahan.</div>');
}
function proHistoryJump(i) {
  try {
    const cur = JSON.stringify(serializeDesign(currentProjectName)), tail = undoStack.slice(i + 1);
    redoStack.push(cur); for (let k = tail.length - 1; k >= 0; k--) redoStack.push(tail[k]);
    const target = undoStack[i]; undoStack.length = i;
    closeProOverlay(); loadDesignPayload(JSON.parse(target), "🕘 Kembali ke langkah terpilih (Redo tersedia).", false);
  } catch (e) { showToast("⚠️ Gagal: " + e.message); }
}
/* ---- 6. Info dokumen & revisi ---- */
function proNextRev(r) { r = String(r || "A").trim(); if (/^[A-Y]$/i.test(r)) return String.fromCharCode(r.toUpperCase().charCodeAt(0) + 1); if (/^\d+$/.test(r)) return String(+r + 1); return r + "'"; }
function openDocInfo() {
  const render = () => {
    const log = (designMeta.log || []).slice().reverse().map(l => `<tr><td>${proEsc(l.rev)}</td><td>${proEsc(l.date)}</td><td>${proEsc(l.note)}</td></tr>`).join("") || '<tr><td colspan="3" class="pro-empty">Belum ada catatan revisi.</td></tr>';
    $("proBody").innerHTML = `<div class="pr-help">Data ini tersimpan di file desain dan dicetak pada kotak judul Lembar Gambar.</div><div class="pp-f"><label>Revisi saat ini</label><input id="dmRev" type="text" value="${proEsc(designMeta.rev)}"></div><div class="pp-f"><label>Digambar oleh</label><input id="dmBy" type="text" value="${proEsc(designMeta.by)}" placeholder="Nama / tim"></div><div class="pp-f"><label>Catatan</label><input id="dmNotes" type="text" value="${proEsc(designMeta.notes)}"></div><div class="pr-act"><button type="button" class="btn" onclick="proDocSave()">💾 Simpan info</button><button type="button" class="btn" onclick="proDocNewRev()">＋ Catat revisi baru</button></div><table class="pr-log"><tr><th>Rev</th><th>Tanggal</th><th>Catatan</th></tr>${log}</table>`;
  };
  window.proDocSave = () => { designMeta.rev = $("dmRev").value.trim() || "A"; designMeta.by = $("dmBy").value.trim(); designMeta.notes = $("dmNotes").value.trim(); autoSaveLastState(); showToast("💾 Info dokumen disimpan."); };
  window.proDocNewRev = () => { proDocSave(); const note = prompt("Catatan perubahan untuk revisi ini:", ""); if (note === null) return; designMeta.log = designMeta.log || []; designMeta.log.push({ rev: designMeta.rev, date: new Date().toLocaleDateString("id-ID"), note: note || "-" }); designMeta.rev = proNextRev(designMeta.rev); autoSaveLastState(); render(); };
  proModal("Info Dokumen &amp; Revisi", ""); render();
}
/* ---- 7. Bandingkan desain ---- */
function proMetrics() { const g = id => ($(id) ? $(id).textContent.trim() : "-"); return { "Ukuran sasis": `${state.W} × ${state.L} × ${state.thickness} mm`, "Kecepatan": g("teleSpeed"), "ΔCoG": g("teleCogY"), "Panjang potong laser": g("teleCutLen"), "Berat": g("teleWeight"), "Dinding vertikal": String((verticalWalls || []).length) }; }
function openCompare() {
  let list = []; try { list = JSON.parse(localStorage.getItem(SNAP_KEY) || "[]"); } catch (e) {}
  const rows = list.map((s, i) => `<div class="pro-row" onclick="proCompareWith(${i})"><span>🕘 ${new Date(s.t).toLocaleString("id-ID")}</span><small>${proEsc(s.name)}</small></div>`).join("");
  proModal("Bandingkan desain", `<div class="pr-help">Bandingkan desain yang sedang dibuka (A) dengan versi otomatis atau file JSON (B). Desain Anda tidak diubah.</div><div class="pr-act"><button type="button" class="btn" onclick="proCompareFile()">📂 Pilih file desain (.json)...</button></div><div class="pr-vars-t">Atau pilih versi otomatis:</div><div class="pro-list">${rows || '<div class="pro-empty">Belum ada versi otomatis.</div>'}</div>`);
}
function proCompareFile() { const inp = document.createElement("input"); inp.type = "file"; inp.accept = ".json"; inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = e => { try { proCompare(JSON.parse(e.target.result), f.name); } catch (er) { showToast("⚠️ File tidak valid."); } }; r.readAsText(f); }; inp.click(); }
function proCompareWith(i) { try { const s = JSON.parse(localStorage.getItem(SNAP_KEY) || "[]")[i]; proCompare(JSON.parse(s.data), s.name + " (" + new Date(s.t).toLocaleTimeString("id-ID") + ")"); } catch (e) { showToast("⚠️ Gagal: " + e.message); } }
function proCompare(B, nameB) {
  if (!B || !B.inputs) return showToast("⚠️ Bukan file desain RoboCAD.");
  const A = serializeDesign(currentProjectName), uS = undoStack.slice(), rS = redoStack.slice(), nameA = currentProjectName;
  let mA, mB;
  try { mA = proMetrics(); loadDesignPayload(B, null, false); mB = proMetrics(); } finally { loadDesignPayload(A, null, false); undoStack.length = 0; undoStack.push(...uS); redoStack.length = 0; redoStack.push(...rS); autoSaveLastState(); }
  const diffs = []; Object.keys(B.inputs).forEach(k => { if (String(A.inputs[k]) !== String(B.inputs[k])) diffs.push(`<tr><td>${proEsc(proFieldLabel(k))}</td><td>${proEsc(A.inputs[k])}</td><td>${proEsc(B.inputs[k])}</td></tr>`); });
  const met = Object.keys(mA).map(k => `<tr${mA[k] !== mB[k] ? ' class="diff"' : ""}><td>${k}</td><td>${proEsc(mA[k])}</td><td>${proEsc(mB[k])}</td></tr>`).join("");
  proModal("Hasil perbandingan", `<table class="pr-log"><tr><th></th><th>A: ${proEsc(nameA)}</th><th>B: ${proEsc(nameB)}</th></tr>${met}</table><div class="pr-vars-t">${diffs.length} parameter berbeda:</div><table class="pr-log"><tr><th>Parameter</th><th>A</th><th>B</th></tr>${diffs.join("") || '<tr><td colspan="3" class="pro-empty">Semua parameter sama.</td></tr>'}</table>`);
}
/* ---- 8. Menu klik-kanan / tekan-lama ---- */
function proDistSeg(a, b, x, y) { const dx = b.x - a.x, dy = b.y - a.y, l2 = dx * dx + dy * dy; let t = l2 ? ((x - a.x) * dx + (y - a.y) * dy) / l2 : 0; t = Math.max(0, Math.min(1, t)); return Math.hypot(a.x + t * dx - x, a.y + t * dy - y); }
function proHitObject(wx, wy) {
  const tol = 7 / (view.zoom || 1);
  for (const w of verticalWalls || []) { if (w.visible === false || !w.points) continue; for (let i = 0; i < w.points.length - 1; i++) if (proDistSeg(w.points[i], w.points[i + 1], wx, wy) < tol) return { type: "wall", id: w.id }; }
  let pads = []; try { pads = (state.motor && state.motor.onPad) ? getMezzPads() : []; } catch (e) {}
  for (let i = 0; i < pads.length; i++) if (pads[i].poly && lfPtInPoly({ x: wx, y: wy }, pads[i].poly)) return { type: "pad", id: i };
  return null;
}
function closeProCtx() { const m = $("proCtx"); if (m) m.remove(); }
function openProCtx(cx, cy) {
  closeProCtx(); const cv = $("cadCanvas"), r = cv.getBoundingClientRect(), w = screenToWorld(cx - r.left, cy - r.top);
  const hit = proHitObject(w.x, w.y); if (hit) { objSelect(hit.type, hit.id); const op = $("objPanel"); if (op) op.classList.add("visible"); }
  const has = proSelectedItems().length > 0, it = (l, f, dis) => `<button type="button" ${dis ? "disabled" : ""} onclick="closeProCtx();${f}">${l}</button>`;
  const m = document.createElement("div"); m.id = "proCtx"; m.className = "pro-ctx";
  m.innerHTML = `<div class="pc-h">${hit ? (hit.type === "wall" ? "🧱 Dinding" : "🟪 Pad") : "Kanvas"}</div>` + it("🗂 Properti", "cadTool('objects');proPropsRender()", false) + it("🔒 Kunci / Buka", "proBulk('lock')", !has) + it("👁 Tampil / Sembunyi", "proBulk('vis')", !has || (objSel && objSel.type === "pad")) + it("🗑 Hapus", "proBulk('del')", !has) + '<div class="pc-s"></div>' + it("↩️ Undo", "undoAction()") + it("↪️ Redo", "redoAction()") + it("⤢ Pas Layar", "cadTool('fit')") + it("📏 Ukur", "cadTool('measure')") + it("🔍 Cari perintah", "openCommandPalette()");
  document.body.appendChild(m);
  m.style.left = Math.max(4, Math.min(cx, innerWidth - m.offsetWidth - 4)) + "px"; m.style.top = Math.max(4, Math.min(cy, innerHeight - m.offsetHeight - 4)) + "px";
}
/* ---- 11. Tema ---- */
function proApplyTheme(t) { document.body.classList.toggle("theme-light", t === "light"); try { localStorage.setItem("robocad_theme", t); } catch (e) {} const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === "light" ? "#eef2f7" : "#0B0F19"; }
function toggleTheme() { const light = !document.body.classList.contains("theme-light"); proApplyTheme(light ? "light" : "dark"); showToast(light ? "☀️ Tema terang (kanvas ikut dibalik)." : "🌙 Tema gelap."); }
/* ---- 9. Satuan ---- */
function proToggleUnit() { proUnit = proUnit === "mm" ? "in" : "mm"; try { localStorage.setItem("robocad_unit", proUnit); } catch (e) {} proStatusRender(); showToast(proUnit === "in" ? "Satuan tampilan status bar: inci (desain tetap mm)." : "Satuan tampilan: mm."); }
/* ---- 12. Tur pengenalan ---- */
const PRO_TOUR = [
  { sel: "#menuBar", t: "Baris menu", d: "Semua fitur dikelompokkan di sini: File, Edit, Tampilan, Gambar, Analisis, Produksi. Tekan Ctrl+K (atau 🔍) untuk mencari perintah." },
  { sel: "#cadDock", t: "Alat gambar", d: "Pilih, gambar sasis, dinding, pad, ukur, snap, dan browser objek. Shortcut: V, C, W, P, M, S, O." },
  { sel: "#cadCanvas", t: "Kanvas", d: "Klik kanan (atau tekan lama di HP) pada objek untuk menu cepat. Jepit/scroll untuk zoom." },
  { sel: ".bottom-nav, #mobileNav, .tab-nav", t: "Panel parameter", d: "Tab Sasis, Motor, Daya, dan Layout berisi semua parameter desain. Rumus antar parameter ada di Edit ▸ Parameter & Rumus." },
  { sel: "#mbProdBtn", t: "Cek lalu produksi", d: "Jalankan Analisis ▸ Check Design, lalu ekspor DXF, Cutting List, atau Lembar Gambar dari menu Produksi." }
];
function startTour(i) {
  i = i || 0; document.querySelectorAll(".tour-hl").forEach(e => e.classList.remove("tour-hl")); closeProOverlay();
  if (i >= PRO_TOUR.length) { try { localStorage.setItem("robocad_tour_v1", "1"); } catch (e) {} return; }
  const s = PRO_TOUR[i], el = document.querySelector(s.sel); if (el) el.classList.add("tour-hl");
  const o = document.createElement("div"); o.id = "proOverlay"; o.className = "pro-overlay tour";
  o.innerHTML = `<div class="pro-box"><div class="pro-title">Tur ${i + 1}/${PRO_TOUR.length}</div><div class="pro-body"><b>${s.t}</b><p>${s.d}</p><div class="pr-act">${i ? `<button class="btn" onclick="startTour(${i - 1})">◀ Kembali</button>` : ""}<button class="btn" onclick="startTour(${i + 1})">${i === PRO_TOUR.length - 1 ? "Selesai ✓" : "Lanjut ▶"}</button><button class="btn" onclick="startTour(99)">Lewati</button></div></div></div>`;
  document.body.appendChild(o);
}
/* ---- 14. Uji mandiri ---- */
function runSelfTest(silent) {
  const out = [], ok = (n, c, d) => out.push({ n, c: !!c, d: d || "" });
  const bak = { d: JSON.stringify(serializeDesign(currentProjectName)), u: undoStack.slice(), r: redoStack.slice(), last: null, snaps: null, name: currentProjectName };
  try { bak.last = localStorage.getItem(STORAGE_LAST_KEY); bak.snaps = localStorage.getItem(SNAP_KEY); } catch (e) {}
  const origDl = triggerDownload; let dl = null; triggerDownload = (b, f) => { dl = { b, f }; };
  const origToast = showToast; showToast = () => {};
  try {
    try { applyPreset("soccer_4wd"); const cl = getRealCutLength(), per = getChassisPolygon(false).reduce((t, a, i, A) => t + Math.hypot(A[(i + 1) % A.length].x - a.x, A[(i + 1) % A.length].y - a.y), 0); ok("Panjang potong nyata ≥ keliling sasis", cl >= per - 0.01 && cl < per * 8, Math.round(cl) + " mm"); applyPreset("sumo_10x10"); const sf = getSumoFeatures(); ok("Sumo: scoop & sensor ToF dihitung", sf && sf.sensors.length === (state.sumoSensors || 5) && sf.scoop.length === 4); const dp = dxfParseLoops ? dxfParseLoops("0\nSECTION\n2\nENTITIES\n0\nLWPOLYLINE\n90\n4\n70\n1\n10\n0\n20\n0\n10\n10\n20\n0\n10\n10\n20\n5\n10\n0\n20\n5\n0\nENDSEC\n0\nEOF\n") : null; ok("Parser DXF membaca poligon uji", dp && dp.loops.length === 1 && Math.abs(chPolyArea(dp.loops[0])) === 50); } catch (e) { ok("Tambahan self-test", false, e.message); }
    Object.keys(PRESETS).forEach(k => {
      try {
        applyPreset(k); const fin = (geom.motorBoxes || []).every(m => [m.xMin, m.xMax, m.yMin, m.yMax].every(Number.isFinite));
        ok(`Preset ${k}: geometri`, fin && state.W > 0 && state.L > 0);
        const au = runDesignAudit(); ok(`Preset ${k}: Check Design`, Array.isArray(au) && au.length > 5, au ? au.length + " item" : "");
        const ph = getInertiaMetrics(), tr = getTractionMetrics(); ok(`Preset ${k}: fisika`, [ph.ISI, ph.kMm, ph.alpha, tr.mu, tr.push].every(Number.isFinite) && ph.ISI > 0, `k=${ph.kMm.toFixed(0)} mm`);
        dl = null; exportDXF(); ok(`Preset ${k}: ekspor DXF`, !!dl && dl.b.size > 1500, dl ? dl.b.size + " byte" : "tidak ada file");
      } catch (e) { ok(`Preset ${k}`, false, e.message); }
    });
    try { applyPreset("soccer_4wd"); const L0 = $("chassisLength").value; pushUndoSnapshot(); $("chassisLength").value = +L0 + 10; readInputs(); computeGeometry(); undoAction(); ok("Undo mengembalikan nilai", $("chassisLength").value === L0, `${L0}`); redoAction(); ok("Redo menerapkan ulang", +$("chassisLength").value === +L0 + 10); } catch (e) { ok("Undo/Redo", false, e.message); }
    try { applyPreset("soccer_4wd"); const a = JSON.stringify(serializeDesign("x").inputs); loadDesignPayload(JSON.parse(JSON.stringify(serializeDesign("x"))), null, false); ok("Simpan→muat konsisten", a === JSON.stringify(serializeDesign("x").inputs)); } catch (e) { ok("Simpan→muat", false, e.message); }
    try { const v = proEval("min(chassisWidth, 999)*2", proVars()); ok("Evaluator rumus", Number.isFinite(v)); let bad = false; try { proEval("alert(1)", proVars()); } catch (e) { bad = true; } ok("Rumus menolak fungsi tak dikenal", bad); } catch (e) { ok("Evaluator rumus", false, e.message); }
  } finally {
    triggerDownload = origDl; showToast = origToast;
    undoStack.length = 0; undoStack.push(...bak.u); redoStack.length = 0; redoStack.push(...bak.r);
    try { loadDesignPayload(JSON.parse(bak.d), null, false); currentProjectName = bak.name; $("projectNameBadge").textContent = bak.name; if (bak.last != null) localStorage.setItem(STORAGE_LAST_KEY, bak.last); if (bak.snaps != null) localStorage.setItem(SNAP_KEY, bak.snaps); } catch (e) {}
    undoStack.length = 0; undoStack.push(...bak.u); redoStack.length = 0; redoStack.push(...bak.r);
  }
  const bad = out.filter(x => !x.c);
  if (!silent) proModal("Uji Mandiri", `<div class="pr-help">${out.length - bad.length}/${out.length} pengujian lulus. Desain Anda telah dikembalikan seperti semula.</div><table class="pr-log">${out.map(x => `<tr class="${x.c ? "" : "diff"}"><td>${x.c ? "✓" : "✗"}</td><td>${proEsc(x.n)}</td><td>${proEsc(x.d)}</td></tr>`).join("")}</table>`);
  return { total: out.length, failed: bad.length, results: out };
}
/* ---- pasang ---- */
window.addEventListener("load", () => {
  try { proApplyTheme(localStorage.getItem("robocad_theme") === "light" ? "light" : "dark"); } catch (e) {}
  const prod = document.querySelector('.mb-btn[data-menu="mnProd"]'); if (prod) prod.id = "mbProdBtn";
  const cv = $("cadCanvas");
  if (cv) {
    cv.addEventListener("contextmenu", e => { e.preventDefault(); if (typeof cadModeActive === "function" && cadModeActive()) return; openProCtx(e.clientX, e.clientY); });
    let lp = null;
    cv.addEventListener("pointerdown", e => { if (e.pointerType !== "touch" || (typeof cadModeActive === "function" && cadModeActive())) return; const x = e.clientX, y = e.clientY; clearTimeout(lp); lp = setTimeout(() => { lp = null; openProCtx(x, y); }, 650); cv._lp = { x, y }; });
    cv.addEventListener("pointermove", e => { if (lp && cv._lp && Math.hypot(e.clientX - cv._lp.x, e.clientY - cv._lp.y) > 10) { clearTimeout(lp); lp = null; } });
    ["pointerup", "pointercancel"].forEach(ev => cv.addEventListener(ev, () => { clearTimeout(lp); lp = null; }));
  }
  document.addEventListener("click", e => { if (!e.target.closest || !e.target.closest("#proCtx")) closeProCtx(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeProCtx(); closeProOverlay(); document.querySelectorAll(".tour-hl").forEach(x => x.classList.remove("tour-hl")); } });
  proParamMark(); proPropsRender();
  try { if (!localStorage.getItem("robocad_tour_v1") && !localStorage.getItem(STORAGE_LAST_KEY)) setTimeout(() => startTour(0), 900); } catch (e) {}
});

/* =====================================================================
   FISIKA: inersia yaw otomatis, gesekan ban-permukaan, batas slip
   (konsep dari Gazebo Jetty: inersia dari massa, gesekan per permukaan)
   ===================================================================== */
const PHYS_SURFACES = {
  std: { name: "Standar (μ tabel ban)", f: 1 },
  matte: { name: "Kertas / MDF matte (LF)", f: 1.05 },
  carpet: { name: "Karpet / felt (lapangan soccer)", f: 0.9 },
  vinyl: { name: "Banner vinyl glossy (LF)", f: 0.8 },
  dusty: { name: "Berdebu / kotor", f: 0.7 },
  acrylic: { name: "Akrilik / kaca licin", f: 0.55 },
  custom: { name: "Kustom (faktor sendiri)", f: 1 }
};
let physSurface = "std", physMuScale = 1;
function physSurfaceFactor() { const s = PHYS_SURFACES[physSurface] || PHYS_SURFACES.std; return physSurface === "custom" ? Math.max(0.2, Math.min(2, physMuScale || 1)) : s.f; }
(function () {
  const _ser = serializeDesign;
  serializeDesign = function (n) { const o = _ser(n); o.physics = { surface: physSurface, muScale: physMuScale }; return o; };
  const _load = loadDesignPayload;
  loadDesignPayload = function (p, t, r) { if (p && p.inputs) { const ph = p.physics || {}; physSurface = PHYS_SURFACES[ph.surface] ? ph.surface : "std"; physMuScale = Number.isFinite(+ph.muScale) ? +ph.muScale : 1; } return _load(p, t, r); };
})();
function getInertiaMetrics() {
  const S = buildRobotSpecData(), items = [];
  const add = (n, m, x, y, w, l) => { if (m > 0 && Number.isFinite(x) && Number.isFinite(y)) items.push({ n, m, x, y, w: w || 0, l: l || 0 }); };
  add("Plat sasis", geom.plateWeight || 0, 0, 0, state.W, state.L);
  const wxs = (geom.wheelCenterXByAxle && geom.wheelCenterXByAxle.length ? geom.wheelCenterXByAxle : [geom.wheelCenterX]);
  (geom.axlesY || []).forEach((ay, i) => { const wx = Math.abs(wxs[i] != null ? wxs[i] : (wxs[0] || 0)); [-1, 1].forEach(sg => add("Roda", S.wheelW1, sg * wx, ay, state.wheelWidth, state.wheelDia)); });
  (geom.motorBoxes || []).forEach(m => add("Dinamo " + (m.id || ""), state.motor.weight || 0, (m.xMin + m.xMax) / 2, (m.yMin + m.yMax) / 2, m.xMax - m.xMin, m.yMax - m.yMin));
  (geom.elecBoxes || []).forEach(e => add(e.label || e.key, e.weight || 0, e.cx, e.cy, e.w, e.l));
  const sumM = items.reduce((a, b) => a + b.m, 0), rest = Math.max(0, (geom.totalWeight || 0) - sumM);
  if (rest > 0) add("Lain-lain (baut, kabel, dll.)", rest, 0, 0, 0, 0);
  const M = items.reduce((a, b) => a + b.m, 0) || 1;
  const xc = items.reduce((a, b) => a + b.m * b.x, 0) / M, yc = items.reduce((a, b) => a + b.m * b.y, 0) / M;
  items.forEach(i => { i.I = i.m * ((i.x - xc) ** 2 + (i.y - yc) ** 2) + i.m * (i.w * i.w + i.l * i.l) / 12; });
  const Imm = items.reduce((a, b) => a + b.I, 0), kMm = Math.sqrt(Imm / M);
  const kIdeal = Math.sqrt((state.W * state.W + state.L * state.L) / 12);
  const wxMax = Math.max(1, ...wxs.map(v => Math.abs(v || 0))), track = 2 * wxMax, kM = kMm / 1000;
  const alpha = S.accel * (track / 1000) / (2 * kM * kM);          // rad/s²: a_roda · track / (2k²)
  const t180 = alpha > 0 ? 2 * Math.sqrt(Math.PI / alpha) : Infinity;
  return { items, M, xc, yc, Imm, ISI: Imm * 1e-9, kMm, kIdeal, kRatio: kMm / Math.max(1, kIdeal), track, alpha, t180, S };
}
function getTractionMetrics() {
  const S = buildRobotSpecData(), G = S.G, mu = S.tire.mu || 0.8, tireMu = S.tire.muBase || mu;
  const slipRatio = S.Fmotor / Math.max(1e-6, S.Ftrac);
  const climb = Math.atan(mu * S.drivenLoad) * 180 / Math.PI;
  const vCorner = R => Math.sqrt(mu * G * R / 1000) ;   // m/s
  return { S, mu, tireMu, factor: physSurfaceFactor(), slipRatio, climb, vc100: vCorner(100), vc200: vCorner(200), push: S.Feff, pushKgf: S.Feff / G, limit: S.limit };
}
function openPhysicsDialog() {
  const render = () => {
    let I, T; try { I = getInertiaMetrics(); T = getTractionMetrics(); } catch (e) { $("proBody").innerHTML = '<div class="pro-empty">Data belum siap: ' + proEsc(e.message) + "</div>"; return; }
    const f = (v, d) => Number.isFinite(v) ? v.toFixed(d) : "–";
    const rows = I.items.slice().sort((a, b) => b.I - a.I).slice(0, 8).map(i => `<tr><td>${proEsc(i.n)}</td><td>${f(i.m, 0)} g</td><td>${f(Math.hypot(i.x - I.xc, i.y - I.yc), 0)} mm</td><td>${f(100 * i.I / I.Imm, 0)}%</td></tr>`).join("");
    const sOpt = Object.keys(PHYS_SURFACES).map(k => `<option value="${k}"${k === physSurface ? " selected" : ""}>${PHYS_SURFACES[k].name}${k !== "custom" ? " (×" + PHYS_SURFACES[k].f + ")" : ""}</option>`).join("");
    const warn = T.slipRatio > 1.6 ? `<div class="pr-help">Torsi stall dinamo ${f(T.slipRatio, 1)}× batas gesekan (umum terjadi): ban slip bila PWM penuh dari diam. Pakai soft-start PWM atau ban lebih lengket. Gaya dorong efektif sudah dibatasi gesekan.</div>` : (T.slipRatio > 1 ? `<div class="pr-help">Torsi sedikit melebihi batas gesekan: slip bisa terjadi pada start penuh.</div>` : `<div class="pr-help">Traksi cukup: gaya dorong dibatasi torsi dinamo.</div>`);
    $("proBody").innerHTML = `<div class="pr-help">Estimasi untuk perbandingan desain. Koefisien gesek permukaan adalah perkiraan; kalibrasi dengan uji tarik (timbangan pegas) bila perlu.</div>
<div class="pp-t">🔄 Inersia yaw (massa otomatis dari komponen)</div>
<table class="pr-log"><tr><td>Massa total</td><td>${f(I.M, 0)} g</td><td>Momen inersia I<sub>zz</sub></td><td>${f(I.ISI * 1e4, 3)} ×10⁻⁴ kg·m²</td></tr>
<tr><td>Radius girasi k</td><td>${f(I.kMm, 1)} mm</td><td>Plat seragam (acuan)</td><td>${f(I.kIdeal, 1)} mm (${f(I.kRatio, 2)}×)</td></tr>
<tr><td>Percepatan sudut maks.</td><td>${f(I.alpha, 0)} rad/s²</td><td>Waktu putar di tempat 180°</td><td>${f(I.t180 * 1000, 0)} ms</td></tr></table>
<table class="pr-log"><tr><th>Penyumbang terbesar</th><th>Massa</th><th>Jarak ke pusat</th><th>Porsi I</th></tr>${rows}</table>
${I.kRatio > 1.25 ? '<div class="pr-err">⚠ Massa terkonsentrasi jauh dari pusat (k lebih dari 1,25× plat seragam): respons belok lambat dan cenderung overshoot. Dekatkan komponen berat ke sumbu tengah.</div>' : ""}
<div class="pp-t" style="margin-top:12px">🛞 Gesekan &amp; batas slip</div>
<div class="pp-f"><label>Permukaan</label><select id="physSurf" onchange="physSurface=this.value;proPhysApply()">${sOpt}</select></div>
<div class="pp-f" id="physCustomRow" style="display:${physSurface === "custom" ? "flex" : "none"}"><label>Faktor μ</label><input type="number" step="0.05" min="0.2" max="2" value="${physMuScale}" onchange="physMuScale=parseFloat(this.value)||1;proPhysApply()"></div>
<table class="pr-log"><tr><td>μ ban (tabel)</td><td>${f(T.tireMu, 2)}</td><td>μ efektif</td><td>${f(T.mu, 2)}</td></tr>
<tr><td>Gaya dinamo (total)</td><td>${f(I.S.Fmotor, 2)} N</td><td>Batas gesekan</td><td>${f(I.S.Ftrac, 2)} N</td></tr>
<tr><td>Gaya dorong efektif</td><td>${f(T.push, 2)} N (${f(T.pushKgf, 2)} kgf)</td><td>Dibatasi oleh</td><td>${proEsc(T.limit)}</td></tr>
<tr><td>Percepatan maks.</td><td>${f(I.S.accel, 2)} m/s²</td><td>Tanjakan maks.</td><td>${f(T.climb, 0)}°</td></tr>
<tr><td>Kecepatan tikungan R=100 mm</td><td>${f(T.vc100, 2)} m/s</td><td>R=200 mm</td><td>${f(T.vc200, 2)} m/s</td></tr></table>${warn}
<div class="pr-help" style="margin-top:8px">Simulator 3D memakai μ efektif dan batas percepatan sudut dari inersia ini. Noise &amp; latensi sensor LF diatur di panel "Auto Line Follower" pada viewer 3D.</div>`;
  };
  window.proPhysApply = () => { pushUndoSnapshot(); readInputs(); computeGeometry(); renderCAD(); autoSaveLastState(); render(); };
  proModal("Analisis Fisika", ""); render();
}
(function () {
  const _rda = runDesignAudit;
  runDesignAudit = function () {
    const R = _rda();
    try {
      const I = getInertiaMetrics(), T = getTractionMetrics(), f = (v, d) => v.toFixed(d);
      const ist = I.kRatio > 1.25 ? "warn" : "pass";
      R.push({ id: "inertia", title: "Inersia Yaw & Distribusi Massa", status: ist, desc: `Massa ${f(I.M, 0)} g, I<sub>zz</sub> = ${f(I.ISI * 1e4, 2)}×10⁻⁴ kg·m², radius girasi ${f(I.kMm, 1)} mm (${f(I.kRatio, 2)}× plat seragam), putar 180° ≈ ${f(I.t180 * 1000, 0)} ms.` + (ist === "warn" ? " Massa terkonsentrasi jauh dari pusat: respons belok lambat dan cenderung overshoot." : ""), fixes: [] });
      const role = state.robotRole || ($("robotRole") ? $("robotRole").value : "");
      const tst = (T.mu < 0.6 || T.S.drivenLoad < 0.35) ? "warn" : "pass";
      R.push({ id: "traction", title: "Traksi & Batas Slip", status: tst, desc: `μ efektif ${f(T.mu, 2)}${T.factor !== 1 ? " (ban " + f(T.tireMu, 2) + " × permukaan " + f(T.factor, 2) + ")" : ""}; gaya dinamo ${f(T.S.Fmotor, 2)} N vs batas gesekan ${f(T.S.Ftrac, 2)} N; dorong efektif ${f(T.push, 2)} N (${f(T.pushKgf, 2)} kgf), dibatasi ${T.limit}.` + (tst === "warn" ? " Gesekan efektif rendah atau beban roda penggerak kecil: ban mudah slip. Pakai ban lebih lengket, permukaan lebih kasar, atau geser beban ke roda penggerak." : (T.slipRatio > 1.6 ? " Torsi stall melebihi batas gesekan (normal): pakai soft-start PWM agar tidak slip saat start." : "")), fixes: [] });
    } catch (e) { /* data belum siap */ }
    return R;
  };
})();

/* =====================================================================
   Impor kontur sasis dari DXF (LWPOLYLINE / POLYLINE / LINE / ARC) → Sasis Bebas
   ===================================================================== */
function dxfParseLoops(text) {
  const L = text.replace(/\r/g, "").split("\n"), T = [];
  for (let i = 0; i + 1 < L.length; i += 2) T.push([parseInt(L[i].trim(), 10), L[i + 1].trim()]);
  let unitScale = 1;
  const dxfUnitToMm = { 0: 1, 1: 25.4, 2: 304.8, 3: 1609344, 4: 1, 5: 10, 6: 1000, 7: 1000000, 8: 0.0000254, 9: 0.0254, 10: 914.4, 11: 1e-7, 12: 1e-6, 13: 0.001, 14: 100, 15: 10000, 16: 100000, 17: 1e9, 18: 149597870700000, 19: 9.460730472e18, 20: 3.085677581e19 };
  for (let i = 0; i < T.length - 3; i++) if (T[i][0] === 9 && T[i][1] === "$INSUNITS") { const u = parseInt(T[i + 1][1], 10); unitScale = Object.prototype.hasOwnProperty.call(dxfUnitToMm, u) ? dxfUnitToMm[u] : 1; break; }
  // Tessellasi kurva dibatasi oleh sudut maksimum 5° dan sagitta maksimum 0,05 mm.
  // Batas jumlah segmen mencegah file DXF ekstrem menghabiskan memori.
  const dxfArcSegmentCount = (radius, sweep, maxSagitta = 0.05) => {
    const r = Math.abs(Number(radius)), a = Math.abs(Number(sweep));
    if (!Number.isFinite(r) || !Number.isFinite(a) || r < 1e-9 || a < 1e-9) return 1;
    const byAngle = 5 * Math.PI / 180;
    const ratio = Math.max(-1, Math.min(1, 1 - Math.min(maxSagitta, r) / r));
    const bySagitta = 2 * Math.acos(ratio);
    const step = Math.max(1e-6, Math.min(byAngle, bySagitta || byAngle));
    return Math.max(1, Math.min(20000, Math.ceil(a / step)));
  };
  const segs = [], loops = [], arcPts = (cx, cy, r, a0, a1, n) => { const pts = []; let d = a1 - a0; if (d <= 0) d += 2 * Math.PI; n = Math.max(n || 1, dxfArcSegmentCount(r, d)); for (let k = 0; k <= n; k++) { const a = a0 + d * k / n; pts.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }); } return pts; };
  const bulgeArc = (p, q, b) => {
    if (Math.abs(b) < 1e-9) return [];
    const dx = q.x - p.x, dy = q.y - p.y, c = Math.hypot(dx, dy); if (c < 1e-9) return [];
    const th = 4 * Math.atan(b), r = c / (2 * Math.sin(Math.abs(th) / 2)), mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2, h = r * Math.cos(th / 2), sg = b > 0 ? 1 : -1;
    const cx = mx - sg * h * dy / c, cy = my + sg * h * dx / c, a0 = Math.atan2(p.y - cy, p.x - cx), n = dxfArcSegmentCount(r, th), out = [];
    for (let k = 1; k < n; k++) { const a = a0 + th * k / n; out.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }); }
    return out;
  };
  const finishPoly = (pts, bul, closed) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) { out.push(pts[i]); const j = i + 1 < pts.length ? i + 1 : (closed ? 0 : -1); if (j >= 0 && bul[i]) bulgeArc(pts[i], pts[j], bul[i]).forEach(q => out.push(q)); }
    if (closed) loops.push(out); else for (let i = 0; i + 1 < out.length; i++) segs.push([out[i], out[i + 1]]);
  };
  let i = 0;
  while (i < T.length) {
    if (T[i][0] === 0 && T[i][1] === "LWPOLYLINE") {
      let flag = 0, pts = [], bul = [], k = i + 1;
      while (k < T.length && T[k][0] !== 0) { const [c, v] = T[k]; if (c === 70) flag = parseInt(v, 10); else if (c === 10) { pts.push({ x: parseFloat(v), y: 0 }); bul.push(0); } else if (c === 20 && pts.length) pts[pts.length - 1].y = parseFloat(v); else if (c === 42 && pts.length) bul[pts.length - 1] = parseFloat(v); k++; }
      finishPoly(pts, bul, !!(flag & 1)); i = k; continue;
    }
    if (T[i][0] === 0 && T[i][1] === "POLYLINE") {
      let flag = 0, k = i + 1, pts = [], bul = [];
      while (k < T.length && !(T[k][0] === 0 && T[k][1] !== "VERTEX")) { if (T[k][0] === 70 && !pts.length && T[k - 1] && T[k - 1][0] !== 0) { if (!pts.length && !(T[k][0] === 70 && pts.length)) flag = parseInt(T[k][1], 10); } if (T[k][0] === 0 && T[k][1] === "VERTEX") { let x = 0, y = 0, b = 0; k++; while (k < T.length && T[k][0] !== 0) { if (T[k][0] === 10) x = parseFloat(T[k][1]); else if (T[k][0] === 20) y = parseFloat(T[k][1]); else if (T[k][0] === 42) b = parseFloat(T[k][1]); k++; } pts.push({ x, y }); bul.push(b); continue; } k++; }
      finishPoly(pts, bul, !!(flag & 1)); i = k; continue;
    }
    if (T[i][0] === 0 && (T[i][1] === "LINE" || T[i][1] === "ARC")) {
      const type = T[i][1], o = {}; let k = i + 1;
      while (k < T.length && T[k][0] !== 0) { o[T[k][0]] = parseFloat(T[k][1]); k++; }
      if (type === "LINE") segs.push([{ x: o[10], y: o[20] }, { x: o[11], y: o[21] }]);
      else { let d = (o[51] - o[50]) * Math.PI / 180; if (d <= 0) d += 2 * Math.PI; const n = dxfArcSegmentCount(o[40], d), pts = arcPts(o[10], o[20], o[40], o[50] * Math.PI / 180, o[51] * Math.PI / 180, n); for (let q = 0; q + 1 < pts.length; q++) segs.push([pts[q], pts[q + 1]]); }
      i = k; continue;
    }
    i++;
  }
  // rangkai LINE/ARC yang ujungnya bersambung menjadi loop tertutup
  const tol = 0.05, near = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < tol, used = new Array(segs.length).fill(false);
  for (let s = 0; s < segs.length; s++) {
    if (used[s]) continue; used[s] = true; let chain = [segs[s][0], segs[s][1]], grew = true;
    while (grew) {
      grew = false;
      for (let q = 0; q < segs.length; q++) {
        if (used[q]) continue; const [a, b] = segs[q], end = chain[chain.length - 1], st = chain[0];
        if (near(a, end)) { chain.push(b); used[q] = grew = true; } else if (near(b, end)) { chain.push(a); used[q] = grew = true; } else if (near(b, st)) { chain.unshift(a); used[q] = grew = true; } else if (near(a, st)) { chain.unshift(b); used[q] = grew = true; }
      }
    }
    if (chain.length > 3 && near(chain[0], chain[chain.length - 1])) { chain.pop(); loops.push(chain); }
  }
  return { loops: loops.map(l => l.map(p => ({ x: p.x * unitScale, y: p.y * unitScale }))).filter(l => l.length >= 3 && l.every(p => Number.isFinite(p.x) && Number.isFinite(p.y))), unitScale };
}
function dxfClassifyLoops(loops) {
  const valid = (Array.isArray(loops) ? loops : []).filter(poly => Array.isArray(poly) && poly.length >= 3 && poly.every(p => Number.isFinite(p.x) && Number.isFinite(p.y)) && Math.abs(chPolyArea(poly)) > 1e-8);
  const area = valid.map(poly => Math.abs(chPolyArea(poly)));
  const inside = (pt, poly) => {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const a = poly[j], b = poly[i];
      if (lfPointOnSegment(pt, a, b, 1e-8)) return true;
      if ((a.y > pt.y) !== (b.y > pt.y) && pt.x < (b.x - a.x) * (pt.y - a.y) / (b.y - a.y) + a.x) hit = !hit;
    }
    return hit;
  };
  return valid.map((poly, i) => {
    const parentCandidates = valid.map((other, j) => ({ j, area: area[j] })).filter(o => o.j !== i && o.area > area[i] + 1e-8 && inside(poly[0], valid[o.j]));
    parentCandidates.sort((a, b) => a.area - b.area);
    return { poly, area: area[i], parent: parentCandidates.length ? parentCandidates[0].j : -1, depth: parentCandidates.length ? 1 : 0 };
  }).map((item, i, all) => {
    let depth = 0, parent = item.parent, guard = 0;
    while (parent >= 0 && guard++ < all.length) { depth++; parent = all[parent] ? all[parent].parent : -1; }
    return { ...item, depth, role: depth % 2 ? "hole" : "island" };
  });
}

function handleChassisDxfImport(event) {
  const file = event.target.files && event.target.files[0]; if (!file) return;
  const r = new FileReader();
  r.onload = e => {
    try {
      const { loops, unitScale } = dxfParseLoops(String(e.target.result));
      if (!loops.length) return showToast("⚠️ Tidak ada kontur tertutup (LWPOLYLINE/POLYLINE/LINE/ARC) di file DXF.");
      const classified = dxfClassifyLoops(loops);
      if (!classified.length) return showToast("⚠️ Tidak ada kontur DXF valid.");
      const outerItem = classified.reduce((best, item) => !best || item.area > best.area ? item : best, null);
      const outerIndex = classified.indexOf(outerItem);
      const innerCount = classified.filter(item => item.role === "hole" && item.depth === 1 && item.parent === outerIndex).length;
      if (innerCount) return showToast(`⚠️ Ditemukan ${innerCount} kontur lubang di dalam sasis. Import lubang DXF belum didukung oleh model sasis bebas; impor dibatalkan agar lubang tidak hilang. Hapus/ekspor lubang terpisah atau gunakan geometri lubang RoboCAD.`);
      if (classified.length > 1) return showToast(`⚠️ DXF berisi ${classified.length} kontur terpisah/bertingkat. Import sasis hanya menerima satu kontur luar; proses dibatalkan agar geometri tambahan tidak hilang.`);
      let poly = chCleanPoly(outerItem.poly); if (chPolyArea(poly) < 0) poly = poly.slice().reverse();
      if (poly.length < 3 || Math.abs(chPolyArea(poly)) < 100) return showToast("⚠️ Kontur terlalu kecil.");
      if (lfPolySelfIntersects(poly)) return showToast("⚠️ Kontur terluar saling bersilangan; rapikan di CAD asal.");
      const bb = chPolyBBox(poly), cx = (bb.x0 + bb.x1) / 2, cy = (bb.y0 + bb.y1) / 2;
      poly = poly.map(p => ({ x: +(p.x - cx).toFixed(3), y: +(p.y - cy).toFixed(3) }));
      pushUndoSnapshot(); customChassisPoly = poly; customChassisConstraints = []; chSelPt = 0; chBlank = false; $("chassisShape").value = "custom"; chCommit(true); fitView(true);
      showToast(`📥 Kontur sasis diimpor: ${poly.length} titik, ${(bb.x1 - bb.x0).toFixed(1)} × ${(bb.y1 - bb.y0).toFixed(1)} mm${unitScale !== 1 ? " (satuan dikonversi)" : ""}.`);
    } catch (err) { showToast("⚠️ Gagal membaca DXF: " + err.message); }
    event.target.value = "";
  };
  r.readAsText(file);
}


/* ===== Panjang potong nyata (dari geometri yang sama dengan DXF) ===== */
function getRealCutLength() {
  try {
    const per = p => { let t = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; t += Math.hypot(b.x - a.x, b.y - a.y); } return t; };
    let t = per(getChassisPolygon(false));
    [...getWeightReductionPolygons(), ...getZipTiePolygons()].forEach(p => { t += per(p); });
    getAllDrillHoles().forEach(h => { t += Math.PI * h.d; });
    return t;
  } catch (e) { return 0; }
}

/* ===== Sumo: scoop (pisau depan) + sensor ToF ===== */
function getSumoFeatures() {
  if (state.role !== "sumo") return null;
  let poly; try { poly = getChassisPolygon(false); } catch (e) { return null; }
  if (!poly || poly.length < 3) return null;
  const bb = chPolyBBox(poly), sl = Math.max(0, state.scoopLength || 0), n = state.sumoSensors || 5, ang = state.sumoSideAngle || 35;
  const yF = bb.y1, w = bb.x1 - bb.x0, tipHalf = Math.max(2, w * 0.35);
  // scoop: trapesium di depan sasis (titik pangkal selebar sasis, ujung menyempit)
  const scoop = sl > 0 ? [{ x: bb.x0, y: yF }, { x: bb.x1, y: yF }, { x: tipHalf, y: yF + sl }, { x: -tipHalf, y: yF + sl }] : [];
  // sensor ToF: posisi di tepi depan, arah (derajat dari sumbu depan)
  const dirs = n === 2 ? [-ang, ang] : n === 3 ? [-ang, 0, ang] : [-ang * 2, -ang, 0, ang, ang * 2];
  const mx = Math.max(1, ...dirs.map(Math.abs));
  const sensors = dirs.map(a => ({ x: +(a / mx * (w / 2 - 8)).toFixed(2), y: yF - 2, a }));
  return { scoop, sensors, yF, bb, totalLen: (bb.y1 - bb.y0) + sl };
}
function drawSumoFeatures() {
  const f = getSumoFeatures(); if (!f) return;
  ctx.save(); ctx.lineWidth = 1 / view.zoom;
  if (f.scoop.length) { ctx.setLineDash([3 / view.zoom, 2 / view.zoom]); ctx.strokeStyle = "#f59e0b"; ctx.beginPath(); f.scoop.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]); }
  f.sensors.forEach(s => { ctx.strokeStyle = "#22d3ee"; ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, Math.PI * 2); ctx.stroke(); const r = 12, rad = s.a * Math.PI / 180; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x + Math.sin(rad) * r, s.y + Math.cos(rad) * r); ctx.stroke(); });
  ctx.restore();
}


/* ===== Pop-up zoom mengambang (kapsul kanan bawah) ===== */
function closeZoomPopup() { const pop = $("zoomPopupMenu"), trig = $("zoomCapTrigger"); if (pop) pop.classList.remove("open"); if (trig) trig.classList.remove("active"); }
function toggleZoomPopup(ev) {
  if (ev) ev.stopPropagation();
  const pop = $("zoomPopupMenu"), trig = $("zoomCapTrigger"); if (!pop) return;
  const willOpen = !pop.classList.contains("open");
  closeZoomPopup();
  if (willOpen) { pop.classList.add("open"); if (trig) trig.classList.add("active"); }
}
window.addEventListener("click", closeZoomPopup);
document.addEventListener("pointerdown", e => { if (!e.target.closest || !e.target.closest(".zcap-wrap")) closeZoomPopup(); }, true);

/* ===== Ketuk kanvas -> panel pengaturan (bottom sheet) menutup otomatis (layar HP) ===== */
(function () {
  let down = null, multi = false;
  const active = new Set();
  canvas.addEventListener("pointerdown", e => { active.add(e.pointerId); if (active.size > 1) multi = true; if (active.size === 1) { multi = false; down = { x: e.clientX, y: e.clientY, t: Date.now() }; } }, true);
  const end = e => {
    active.delete(e.pointerId);
    if (!down || multi || active.size) { if (!active.size) down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y), dt = Date.now() - down.t; down = null;
    if (moved <= 8 && dt < 600 && window.innerWidth < 768 && !mobileSheetCollapsed) setMobileSheetCollapsed(true);   // hanya ketukan, bukan geser/cubit/tahan
  };
  canvas.addEventListener("pointerup", end, true);
  canvas.addEventListener("pointercancel", e => { active.delete(e.pointerId); if (!active.size) down = null; }, true);
})();
