/**
 * RoboCAD State Management - Observer Pattern
 * Single source of truth untuk sinkronisasi 2D ↔ 3D ↔ BOM
 */
(function(window) {
  'use strict';

  class RoboCADState {
    constructor() {
      this._state = this._defaultState();
      this._listeners = new Map();
      this._history = [];
      this._historyIdx = -1;
      this._MAX_HISTORY = 50;
      this._worker = null;
      this._initWorker();
    }

    _defaultState() {
      return {
        project: { name: 'Untitled', category: 'soccer', preset: 'Soccer_4WD_Default' },
        chassis: { length: 100, width: 100, thickness: 3, radius: 5, frontRatio: 50, shape: 'square' },
        deck: { enabled: false, spacerHeight: 20, spacerHole: 3.2, mode: 'auto', edgeX: 5, edgeY: 5,
                coords: [{x:10,y:10},{x:90,y:10},{x:90,y:90},{x:10,y:90}], frontMark: true },
        weightReduction: { pattern: 'none', rows: 3, cols: 3, zipTie: false },
        module: {
          ball: { shape: 'half', diam: 42.7, depth: 20, width: 45 },
          sensor: { shape: 'straight', ch: 12, headW: 80, headL: 25, body: 30, neck: 20, neckTruss: 15, curveDeg: 65, curveDir: 'convex' },
          caster: { pattern: '4sq', offY: 54, pitchX: 20, pitchY: 20, bolt: 3, hole: 16 },
          tof: { count: 2, angle: 90 }
        },
        wheels: { drive: '4wd', position: 'inboard', clearance: 3, dogbone: 0, wheelbase: 90, axisOffset: 0 },
        motor: { model: 'jga25', orient: 'normal', rpm: 300, volt: '6V DC', gearRatio: 30,
                 custom: { l: 52, w: 25, shaft: 4 }, bracketHoles: true },
        tire: { preset: 'omni48', diameter: 48, width: 19, tread: 'omni' },
        battery: { type: 'LiPo 2S 500mAh (55×30 mm • 7.4V)', qty: 2, layout: 'Berjajar (1×N)' },
        mcu: { model: 'ESP32-C3 SuperMini (22.5×18.0 mm)' },
        driver: { model: 'DRV8833 (18.5×16)', qty: 1 },
        regulator: { type: 'MT3608 Step-Up' },
        components: {
          battery: { x: 0, y: 0, rot: 0, deck: 1 },
          mcu: { x: 0, y: 0, rot: 0, deck: 1 },
          driver: { x: 0, y: 0, rot: 0, deck: 1 },
          driver2: { x: 0, y: 0, rot: 0, deck: 1 },
          regulator: { x: 0, y: 0, rot: 0, deck: 1 }
        },
        cog: { current: { x: 0, y: 2.4 }, target: { x: 0, y: 0 }, delta: 2.4, show: true },
        stats: { speed: 2.01, cutLength: 820, weight: 512, stallTorque: 0.45, accel: 3.2, current: 1.8, runtime: 16 },
        view: { showViews: false, showGrid: true, zoom: 1, panX: 0, panY: 0 },
        calib3D: {} // kalibrasi 3D per komponen
      };
    }

    // === Observer ===
    on(event, cb) {
      if (!this._listeners.has(event)) this._listeners.set(event, new Set());
      this._listeners.get(event).add(cb);
      return () => this._listeners.get(event).delete(cb);
    }

    emit(event, data) {
      if (this._listeners.has(event)) {
        this._listeners.get(event).forEach(cb => {
          try { cb(data); } catch (e) { console.error(`[State] ${event}:`, e); }
        });
      }
    }

    // === Accessors ===
    get(path) {
      return path.split('.').reduce((o, k) => o?.[k], this._state);
    }

    set(path, value, opts = {}) {
      const keys = path.split('.');
      const last = keys.pop();
      const target = keys.reduce((o, k) => o[k] = o[k] || {}, this._state);
      const old = target[last];
      if (old === value) return;
      if (opts.pushHistory !== false) this._pushHistory();
      target[last] = value;
      if (!opts.silent) {
        this.emit('change', { path, value, old });
        this.emit(`change:${path}`, { value, old });
        this._scheduleRecalc();
      }
    }

    batch(updates) {
      this._pushHistory();
      Object.entries(updates).forEach(([path, value]) => {
        const keys = path.split('.');
        const last = keys.pop();
        const target = keys.reduce((o, k) => o[k] = o[k] || {}, this._state);
        target[last] = value;
      });
      this.emit('change:batch', updates);
      this._scheduleRecalc();
    }

    getAll() { return structuredClone(this._state); }

    load(data) {
      this._state = this._validate(data);
      this.emit('load', this._state);
      this._scheduleRecalc();
    }

    // === History ===
    _pushHistory() {
      this._history = this._history.slice(0, this._historyIdx + 1);
      this._history.push(structuredClone(this._state));
      if (this._history.length > this._MAX_HISTORY) this._history.shift();
      this._historyIdx = this._history.length - 1;
    }

    undo() {
      if (this._historyIdx > 0) {
        this._historyIdx--;
        this._state = structuredClone(this._history[this._historyIdx]);
        this.emit('undo', this._state);
        this._scheduleRecalc();
      }
    }

    redo() {
      if (this._historyIdx < this._history.length - 1) {
        this._historyIdx++;
        this._state = structuredClone(this._history[this._historyIdx]);
        this.emit('redo', this._state);
        this._scheduleRecalc();
      }
    }

    // === Validation ===
    _validate(data) {
      const defaults = this._defaultState();
      const merged = this._deepMerge(defaults, data || {});
      merged.chassis.length = Math.max(20, Math.min(500, +merged.chassis.length || 100));
      merged.chassis.width = Math.max(20, Math.min(500, +merged.chassis.width || 100));
      merged.motor.rpm = Math.max(10, Math.min(20000, +merged.motor.rpm || 300));
      return merged;
    }

    _deepMerge(target, source) {
      const out = { ...target };
      for (const key in source) {
        if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
          out[key] = this._deepMerge(target[key] || {}, source[key]);
        } else if (source[key] !== undefined) {
          out[key] = source[key];
        }
      }
      return out;
    }

    // === Web Worker Recalculation ===
    _recalcTimer = null;
    _scheduleRecalc() {
      clearTimeout(this._recalcTimer);
      this._recalcTimer = setTimeout(() => {
        if (this._worker) {
          this._worker.postMessage({ type: 'recalc', state: this._state });
        }
      }, 50);
    }

    _initWorker() {
      try {
        this._worker = new Worker('assets/js/workers/calc.worker.js');
        this._worker.onmessage = (e) => {
          if (e.data.type === 'recalc-result') {
            Object.assign(this._state.stats, e.data.stats);
            Object.assign(this._state.cog, e.data.cog);
            this.emit('stats:update', { stats: this._state.stats, cog: this._state.cog });
          }
        };
      } catch (err) {
        console.warn('[State] Web Worker unavailable:', err);
      }
    }
  }

  window.RoboCAD = window.RoboCAD || {};
  window.RoboCAD.state = new RoboCADState();
})(window);
