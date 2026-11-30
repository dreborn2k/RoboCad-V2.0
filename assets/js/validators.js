/**
 * RoboCAD Schema Validator
 * Memastikan file JSON lama tetap kompatibel dengan versi baru
 */
(function(window) {
  'use strict';

  const SCHEMA_VERSION = '1.0.0';

  const validators = {
    chassis: (v) => ({
      length: clamp(+v.length, 20, 500, 100),
      width: clamp(+v.width, 20, 500, 100),
      thickness: ['1.6','2.0','3.0','4.0','5.0'].includes(String(v.thickness)) ? v.thickness : '3.0',
      radius: clamp(+v.radius, 0, 50, 5),
      frontRatio: clamp(+v.frontRatio, 20, 80, 50),
      shape: ['square','chamfer','fillet','oval','tapered','tbone'].includes(v.shape) ? v.shape : 'square'
    }),
    motor: (v) => ({
      model: v.model || 'jga25',
      orient: v.orient || 'normal',
      rpm: clamp(+v.rpm, 10, 20000, 300),
      volt: v.volt || '6V DC',
      gearRatio: Math.max(1, +v.gearRatio || 30)
    }),
    tire: (v) => ({
      preset: v.preset || 'omni48',
      diameter: clamp(+v.diameter, 10, 200, 48),
      width: clamp(+v.width, 5, 100, 19),
      tread: v.tread || 'omni'
    })
  };

  function clamp(v, min, max, def) {
    v = +v;
    if (isNaN(v)) return def;
    return Math.max(min, Math.min(max, v));
  }

  function validateProject(data) {
    const result = { valid: true, warnings: [], patched: {} };
    if (!data || typeof data !== 'object') {
      return { valid: false, warnings: ['Data tidak valid'], patched: null };
    }
    // Auto-patch missing fields
    if (!data.schemaVersion) {
      result.warnings.push('File dari versi lama, auto-patch diterapkan');
      result.patched.schemaVersion = SCHEMA_VERSION;
    }
    if (data.chassis) result.patched.chassis = validators.chassis(data.chassis);
    if (data.motor) result.patched.motor = validators.motor(data.motor);
    if (data.tire) result.patched.tire = validators.tire(data.tire);
    return result;
  }

  window.RoboCAD = window.RoboCAD || {};
  window.RoboCAD.validators = { validateProject, SCHEMA_VERSION };
})(window);
