/**
 * Web Worker untuk kalkulasi CoG, kinematika, BOM
 */
self.onmessage = function(e) {
  if (e.data.type === 'recalc') {
    const s = e.data.state;
    const stats = calcStats(s);
    const cog = calcCoG(s);
    self.postMessage({ type: 'recalc-result', stats, cog });
  }
};

function calcStats(s) {
  const rpm = +s.motor.rpm || 300;
  const gear = Math.max(1, +s.motor.gearRatio || 1);
  const dia = +s.tire.diameter || 48;
  const effectiveRPM = rpm / gear;
  const circ = Math.PI * dia / 1000;
  const speed = (effectiveRPM * circ) / 60;

  const area = s.chassis.length * s.chassis.width;
  const t = +s.chassis.thickness || 3;
  const density = { '1.6':2.5, '2.0':2.7, '3.0':1.2, '4.0':1.2, '5.0':1.2 };
  const plate = area * t * (density[t] || 1.2) / 1000;
  const motorW = ({ n20:15, ga12:20, jga25:80, jgb37:150, 'tt-straight':50 })[s.motor.model] || 80;
  const count = s.wheels.drive === '4wd' ? 4 : 2;
  const weight = plate + motorW * count + 100 + 150;

  const perim = 2 * (s.chassis.length + s.chassis.width);
  const cutLength = perim + 200;

  const stallTorque = 0.45;
  const wheelR = dia / 2000;
  const accel = Math.min(20, (stallTorque * count) / (weight / 1000 * wheelR));

  const current = 1.8;
  const runtime = Math.round(500 / (current * 1000) * 60);

  return {
    speed: +speed.toFixed(2),
    weight: Math.round(weight),
    cutLength: Math.round(cutLength),
    stallTorque: +stallTorque.toFixed(2),
    accel: +accel.toFixed(1),
    current: +current.toFixed(1),
    runtime
  };
}

function calcCoG(s) {
  let totalMass = 0, sumX = 0, sumY = 0;
  const comps = s.components;

  const batMass = 100;
  sumX += (comps.battery?.x || 0) * batMass;
  sumY += (comps.battery?.y || 0) * batMass;
  totalMass += batMass;

  const motorMass = 80;
  const halfW = s.chassis.width / 2 - 10;
  const halfL = s.chassis.length / 2 - 10;
  const count = s.wheels.drive === '4wd' ? 4 : 2;
  const positions = count === 4
    ? [[-halfL,-halfW],[-halfL,halfW],[halfL,-halfW],[halfL,halfW]]
    : [[0,-halfW],[0,halfW]];
  positions.forEach(([x,y]) => {
    sumX += x * motorMass;
    sumY += y * motorMass;
    totalMass += motorMass;
  });

  const cogX = totalMass > 0 ? sumX / totalMass : 0;
  const cogY = totalMass > 0 ? sumY / totalMass : 0;
  const delta = Math.sqrt(cogX*cogX + cogY*cogY);

  return {
    current: { x: +cogX.toFixed(1), y: +cogY.toFixed(1) },
    target: { x: 0, y: 0 },
    delta: +delta.toFixed(1)
  };
}
