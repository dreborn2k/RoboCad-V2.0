/**
 * RoboCAD 2D Canvas Renderer - FIXED
 * Rendering yang benar untuk sasis, roda, komponen, sensor, CoG, ortho views
 */
(function(window) {
  'use strict';

  class Canvas2D {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas.getContext('2d');
      this.zoom = 4; // zoom default lebih besar agar terlihat jelas
      this.panX = 0;
      this.panY = 0;
      this.showGrid = true;
      this.showViews = false;
      this.showCoG = true;
      this._isDragging = false;
      this._dragStart = { x: 0, y: 0 };
      this._lastPan = { x: 0, y: 0 };
      
      this._resize();
      window.addEventListener('resize', () => this._resize());
      
      // Touch & mouse drag untuk pan
      this.canvas.addEventListener('mousedown', (e) => this._onDragStart(e));
      this.canvas.addEventListener('mousemove', (e) => this._onDragMove(e));
      this.canvas.addEventListener('mouseup', () => this._onDragEnd());
      this.canvas.addEventListener('mouseleave', () => this._onDragEnd());
      this.canvas.addEventListener('wheel', (e) => this._onWheel(e), { passive: false });
      this.canvas.addEventListener('touchstart', (e) => this._onTouchStart(e), { passive: false });
      this.canvas.addEventListener('touchmove', (e) => this._onTouchMove(e), { passive: false });
      this.canvas.addEventListener('touchend', () => this._onDragEnd());
    }

    _resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const toolbarH = 40;
      const statusH = 32;
      const dpr = window.devicePixelRatio || 1;
      const w = rect.width;
      const h = Math.max(300, rect.height - toolbarH - statusH);
      
      this.canvas.width = w * dpr;
      this.canvas.height = h * dpr;
      this.canvas.style.width = w + 'px';
      this.canvas.style.height = h + 'px';
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this._W = w;
      this._H = h;
      
      if (window.RoboCAD && window.RoboCAD.state) {
        this.render(window.RoboCAD.state.getAll());
      }
    }

    _onDragStart(e) {
      this._isDragging = true;
      this._dragStart = { x: e.clientX, y: e.clientY };
      this._lastPan = { x: this.panX, y: this.panY };
    }
    _onDragMove(e) {
      if (!this._isDragging) return;
      this.panX = this._lastPan.x + (e.clientX - this._dragStart.x);
      this.panY = this._lastPan.y + (e.clientY - this._dragStart.y);
      if (window.RoboCAD && window.RoboCAD.state) this.render(window.RoboCAD.state.getAll());
    }
    _onDragEnd() { this._isDragging = false; }
    _onWheel(e) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      this.zoom = Math.max(1, Math.min(20, this.zoom * delta));
      if (window.RoboCAD && window.RoboCAD.state) this.render(window.RoboCAD.state.getAll());
    }
    _onTouchStart(e) {
      if (e.touches.length === 1) {
        const t = e.touches[0];
        this._onDragStart({ clientX: t.clientX, clientY: t.clientY });
      }
    }
    _onTouchMove(e) {
      if (e.touches.length === 1) {
        e.preventDefault();
        const t = e.touches[0];
        this._onDragMove({ clientX: t.clientX, clientY: t.clientY });
      }
    }

    render(state) {
      const ctx = this.ctx;
      const W = this._W;
      const H = this._H;
      if (!W || !H) return;
      
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#0a0e1a';
      ctx.fillRect(0, 0, W, H);

      const cx = W / 2 + this.panX;
      const cy = H / 2 + this.panY;
      const z = this.zoom;

      if (this.showGrid) this._drawGrid(ctx, cx, cy, z, W, H);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(z, z);

      this._drawChassis(ctx, state);
      this._drawWheels(ctx, state);
      this._drawComponents(ctx, state);
      this._drawSensors(ctx, state);
      this._drawCaster(ctx, state);
      if (this.showCoG) this._drawCoG(ctx, state);

      ctx.restore();

      if (this.showViews) this._drawOrthoViews(ctx, state, W, H);
    }

    _drawGrid(ctx, cx, cy, z, W, H) {
      const step = 10 * z;
      ctx.strokeStyle = '#1a2332';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let x = cx % step; x < W; x += step) {
        ctx.moveTo(x, 0); ctx.lineTo(x, H);
      }
      for (let y = cy % step; y < H; y += step) {
        ctx.moveTo(0, y); ctx.lineTo(W, y);
      }
      ctx.stroke();
      
      // Major grid every 50mm
      const majorStep = 50 * z;
      ctx.strokeStyle = '#253347';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (let x = cx % majorStep; x < W; x += majorStep) {
        ctx.moveTo(x, 0); ctx.lineTo(x, H);
      }
      for (let y = cy % majorStep; y < H; y += majorStep) {
        ctx.moveTo(0, y); ctx.lineTo(W, y);
      }
      ctx.stroke();

      // Axes
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.strokeStyle = '#10b981';
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
    }

    _drawChassis(ctx, state) {
      const { length: L, width: W, radius: R, shape } = state.chassis;
      const x = -L / 2, y = -W / 2;
      
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 0.8 / this.zoom;
      ctx.fillStyle = 'rgba(59,130,246,0.08)';

      ctx.beginPath();
      if (shape === 'square') {
        ctx.rect(x, y, L, W);
      } else if (shape === 'fillet' || shape === 'chamfer') {
        const r = Math.min(R, L/2, W/2);
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + L - r, y);
        if (shape === 'fillet') ctx.arcTo(x + L, y, x + L, y + r, r);
        else ctx.lineTo(x + L, y + r);
        ctx.lineTo(x + L, y + W - r);
        if (shape === 'fillet') ctx.arcTo(x + L, y + W, x + L - r, y + W, r);
        else ctx.lineTo(x + L - r, y + W);
        ctx.lineTo(x + r, y + W);
        if (shape === 'fillet') ctx.arcTo(x, y + W, x, y + W - r, r);
        else ctx.lineTo(x, y + W - r);
        ctx.lineTo(x, y + r);
        if (shape === 'fillet') ctx.arcTo(x, y, x + r, y, r);
        else ctx.lineTo(x + r, y);
      } else if (shape === 'oval') {
        const rx = L/2, ry = W/2;
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI*2);
      } else if (shape === 'tapered') {
        const fw = W * (state.chassis.frontRatio / 100);
        ctx.moveTo(-L/2, -fw/2);
        ctx.lineTo(L/2, -W/2);
        ctx.lineTo(L/2, W/2);
        ctx.lineTo(-L/2, fw/2);
        ctx.closePath();
      } else if (shape === 'tbone') {
        const neckW = W * 0.4;
        const bodyL = L * 0.6;
        ctx.moveTo(-L/2, -neckW/2);
        ctx.lineTo(-L/2 + bodyL, -neckW/2);
        ctx.lineTo(-L/2 + bodyL, -W/2);
        ctx.lineTo(L/2, -W/2);
        ctx.lineTo(L/2, W/2);
        ctx.lineTo(-L/2 + bodyL, W/2);
        ctx.lineTo(-L/2 + bodyL, neckW/2);
        ctx.lineTo(-L/2, neckW/2);
        ctx.closePath();
      } else {
        ctx.rect(x, y, L, W);
      }
      ctx.fill();
      ctx.stroke();

      // Center cross
      ctx.strokeStyle = 'rgba(59,130,246,0.3)';
      ctx.lineWidth = 0.3 / this.zoom;
      ctx.setLineDash([2/this.zoom, 2/this.zoom]);
      ctx.beginPath();
      ctx.moveTo(0, -W/2); ctx.lineTo(0, W/2);
      ctx.moveTo(-L/2, 0); ctx.lineTo(L/2, 0);
      ctx.stroke();
      ctx.setLineDash([]);

      // Weight reduction holes
      if (state.weightReduction.pattern !== 'none') {
        this._drawWeightReduction(ctx, state);
      }

      // Deck spacer holes
      if (state.deck.enabled) {
        ctx.fillStyle = '#f59e0b';
        const pts = this._getSpacerPoints(state);
        pts.forEach(p => {
          ctx.beginPath();
          ctx.arc(p.x - L/2, p.y - W/2, state.deck.spacerHole/2, 0, Math.PI*2);
          ctx.fill();
        });
      }
    }

    _getSpacerPoints(state) {
      const { length: L, width: W } = state.chassis;
      const m = state.deck;
      if (m.mode === 'edge') {
        return [
          {x: m.edgeX, y: m.edgeY},
          {x: L - m.edgeX, y: m.edgeY},
          {x: L - m.edgeX, y: W - m.edgeY},
          {x: m.edgeX, y: W - m.edgeY}
        ];
      } else if (m.mode === 'coord') {
        return m.coords;
      } else {
        const off = 15;
        return [
          {x: off, y: off},
          {x: L - off, y: off},
          {x: L - off, y: W - off},
          {x: off, y: W - off}
        ];
      }
    }

    _drawWeightReduction(ctx, state) {
      const { length: L, width: W } = state.chassis;
      const { pattern, rows, cols } = state.weightReduction;
      ctx.fillStyle = '#0a0e1a';
      const cellW = (L - 20) / cols;
      const cellH = (W - 20) / rows;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cx = -L/2 + 10 + cellW * c + cellW/2;
          const cy = -W/2 + 10 + cellH * r + cellH/2;
          const size = Math.min(cellW, cellH) * 0.5;
          ctx.beginPath();
          if (pattern === 'hex') {
            for (let i = 0; i < 6; i++) {
              const a = Math.PI/3 * i - Math.PI/6;
              const px = cx + Math.cos(a) * size/2;
              const py = cy + Math.sin(a) * size/2;
              i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else if (pattern === 'oct') {
            for (let i = 0; i < 8; i++) {
              const a = Math.PI/4 * i;
              const px = cx + Math.cos(a) * size/2;
              const py = cy + Math.sin(a) * size/2;
              i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
            }
            ctx.closePath();
          } else {
            ctx.ellipse(cx, cy, size/2, size/3, 0, 0, Math.PI*2);
          }
          ctx.fill();
        }
      }
    }

    _drawWheels(ctx, state) {
      const { length: L, width: W } = state.chassis;
      const { diameter: D, width: TW } = state.tire;
      const clearance = state.wheels.clearance;
      const wb = state.wheels.wheelbase / 2;
      const axisOff = state.wheels.axisOffset || 0;
      const axisY = (W / 2) * (axisOff / 100);
      
      const is4wd = state.wheels.drive === '4wd';
      const is2wdPivot = state.wheels.drive === '2wd-pivot';
      
      let wheelPositions;
      if (is4wd) {
        wheelPositions = [
          { x: -wb, y: -W/2 + D/2 + 2 + axisY, side: 'left' },
          { x: wb, y: -W/2 + D/2 + 2 + axisY, side: 'right' },
          { x: -wb, y: W/2 - D/2 - 2 + axisY, side: 'left' },
          { x: wb, y: W/2 - D/2 - 2 + axisY, side: 'right' }
        ];
      } else if (is2wdPivot) {
        wheelPositions = [
          { x: -wb/2, y: -W/2 + D/2 + 2, side: 'left' },
          { x: wb/2, y: -W/2 + D/2 + 2, side: 'right' },
          { x: -wb/2, y: W/2 - D/2 - 2, side: 'left' },
          { x: wb/2, y: W/2 - D/2 - 2, side: 'right' }
        ];
      } else {
        // 2WD rear
        wheelPositions = [
          { x: -wb, y: W/2 - D/2 - 2, side: 'left' },
          { x: wb, y: W/2 - D/2 - 2, side: 'right' }
        ];
      }

      const inboard = state.wheels.position === 'inboard';
      
      wheelPositions.forEach(w => {
        // Roda (ban) - digambar sebagai ellips dengan orientasi vertikal
        ctx.save();
        ctx.translate(w.x, w.y);
        
        // Ban (outer)
        ctx.fillStyle = 'rgba(30,30,30,0.9)';
        ctx.strokeStyle = '#555';
        ctx.lineWidth = 0.5 / this.zoom;
        ctx.beginPath();
        ctx.ellipse(0, 0, TW/2, D/2, 0, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();
        
        // Velg (inner)
        ctx.fillStyle = 'rgba(100,100,100,0.5)';
        ctx.beginPath();
        ctx.ellipse(0, 0, TW/3, D/3, 0, 0, Math.PI*2);
        ctx.fill();
        
        // As roda (titik tengah)
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.arc(0, 0, 1.5, 0, Math.PI*2);
        ctx.fill();
        
        ctx.restore();

        // Coakan (cutout) jika inboard
        if (inboard) {
          ctx.save();
          ctx.globalCompositeOperation = 'destination-out';
          ctx.fillStyle = 'rgba(0,0,0,1)';
          ctx.beginPath();
          ctx.arc(w.x, w.y, D/2 + clearance, 0, Math.PI*2);
          ctx.fill();
          ctx.restore();
          
          // Gambar ulang outline coakan
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 0.5 / this.zoom;
          ctx.setLineDash([2/this.zoom, 2/this.zoom]);
          ctx.beginPath();
          ctx.arc(w.x, w.y, D/2 + clearance, 0, Math.PI*2);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      });
    }

    _drawComponents(ctx, state) {
      const comps = {
        battery: { w: 55, h: 30, color: '#10b981', label: 'BAT' },
        mcu: { w: 22.5, h: 18, color: '#8b5cf6', label: 'MCU' },
        driver: { w: 18.5, h: 16, color: '#ef4444', label: 'DRV' },
        driver2: { w: 18.5, h: 16, color: '#f97316', label: 'DRV2' },
        regulator: { w: 17, h: 36, color: '#06b6d4', label: 'REG' }
      };
      
      Object.entries(comps).forEach(([key, c]) => {
        const comp = state.components[key];
        if (!comp) return;
        ctx.save();
        ctx.translate(comp.x, comp.y);
        ctx.rotate(comp.rot * Math.PI / 180);
        
        ctx.fillStyle = c.color + '22';
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 0.5 / this.zoom;
        ctx.fillRect(-c.w/2, -c.h/2, c.w, c.h);
        ctx.strokeRect(-c.w/2, -c.h/2, c.w, c.h);
        
        ctx.fillStyle = c.color;
        ctx.font = `${Math.max(2, 3/this.zoom)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(c.label, 0, 0);
        
        ctx.restore();
      });
    }

    _drawSensors(ctx, state) {
      const { length: L, width: W } = state.chassis;
      const s = state.module.sensor;
      if (!s) return;
      
      const headY = -W/2 - s.headL/2 - 5;
      
      ctx.save();
      ctx.fillStyle = 'rgba(239,68,68,0.15)';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 0.5 / this.zoom;
      
      if (s.shape === 'straight') {
        // Kepala sensor
        ctx.fillRect(-s.headW/2, headY - s.headL/2, s.headW, s.headL);
        ctx.strokeRect(-s.headW/2, headY - s.headL/2, s.headW, s.headL);
        
        // Titik IR
        ctx.fillStyle = '#ef4444';
        const spacing = s.headW / (s.ch + 1);
        for (let i = 0; i < s.ch; i++) {
          const x = -s.headW/2 + spacing * (i + 1);
          ctx.beginPath();
          ctx.arc(x, headY, 1.2, 0, Math.PI*2);
          ctx.fill();
        }
        
        // Leher
        if (s.neck > 0) {
          ctx.fillStyle = 'rgba(239,68,68,0.1)';
          ctx.fillRect(-s.neckTruss/2, headY + s.headL/2, s.neckTruss, s.neck);
          ctx.strokeRect(-s.neckTruss/2, headY + s.headL/2, s.neckTruss, s.neck);
        }
        
        // Body belakang
        if (s.body > 0) {
          const bodyY = headY + s.headL/2 + s.neck;
          ctx.fillStyle = 'rgba(239,68,68,0.15)';
          ctx.fillRect(-s.headW/2, bodyY, s.headW, s.body);
          ctx.strokeRect(-s.headW/2, bodyY, s.headW, s.body);
        }
      } else {
        // Curved sensor
        const r = s.headW / (2 * Math.sin(s.curveDeg * Math.PI / 360));
        const centerY = headY + r;
        const startAngle = -Math.PI/2 - s.curveDeg * Math.PI / 360;
        const endAngle = -Math.PI/2 + s.curveDeg * Math.PI / 360;
        
        ctx.beginPath();
        ctx.arc(0, centerY, r, startAngle, endAngle);
        ctx.lineWidth = s.headL;
        ctx.strokeStyle = 'rgba(239,68,68,0.3)';
        ctx.stroke();
        ctx.lineWidth = 0.5 / this.zoom;
        ctx.strokeStyle = '#ef4444';
        ctx.stroke();
        
        // Titik IR pada arc
        ctx.fillStyle = '#ef4444';
        for (let i = 0; i < s.ch; i++) {
          const t = (i + 1) / (s.ch + 1);
          const angle = startAngle + (endAngle - startAngle) * t;
          const x = Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;
          ctx.beginPath();
          ctx.arc(x, y, 1.2, 0, Math.PI*2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    _drawCaster(ctx, state) {
      const c = state.module.caster;
      if (!c) return;
      const { length: L, width: W } = state.chassis;
      const casterY = -W/2 + c.offY;
      
      ctx.save();
      ctx.fillStyle = 'rgba(139,92,246,0.15)';
      ctx.strokeStyle = '#8b5cf6';
      ctx.lineWidth = 0.5 / this.zoom;
      
      const positions = this._getCasterPositions(c, L);
      positions.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, casterY, c.bolt/2, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();
      });
      
      // Lubang bola tengah
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      ctx.beginPath();
      ctx.arc(0, casterY, c.hole/2, 0, Math.PI*2);
      ctx.fill();
      ctx.stroke();
      
      ctx.restore();
    }

    _getCasterPositions(c, L) {
      const halfL = L / 2 - 20;
      switch (c.pattern) {
        case '4sq':
          return [
            { x: -c.pitchX/2, y: -c.pitchY/2 },
            { x: c.pitchX/2, y: -c.pitchY/2 },
            { x: c.pitchX/2, y: c.pitchY/2 },
            { x: -c.pitchX/2, y: c.pitchY/2 }
          ];
        case '2side':
          return [
            { x: -c.pitchX/2, y: 0 },
            { x: c.pitchX/2, y: 0 }
          ];
        case '2fb':
          return [
            { x: 0, y: -c.pitchY/2 },
            { x: 0, y: c.pitchY/2 }
          ];
        case '3tri':
          return [
            { x: 0, y: -c.pitchY/2 },
            { x: -c.pitchX/2, y: c.pitchY/2 },
            { x: c.pitchX/2, y: c.pitchY/2 }
          ];
        default:
          return [];
      }
    }

    _drawCoG(ctx, state) {
      if (!state.cog.show) return;
      
      // Current CoG (kuning)
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(state.cog.current.x, state.cog.current.y, 2, 0, Math.PI*2);
      ctx.fill();
      
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 0.5 / this.zoom;
      ctx.setLineDash([1/this.zoom, 1/this.zoom]);
      ctx.beginPath();
      ctx.moveTo(state.cog.current.x - 4, state.cog.current.y);
      ctx.lineTo(state.cog.current.x + 4, state.cog.current.y);
      ctx.moveTo(state.cog.current.x, state.cog.current.y - 4);
      ctx.lineTo(state.cog.current.x, state.cog.current.y + 4);
      ctx.stroke();
      
      // Target CoG (hijau)
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(state.cog.target.x, state.cog.target.y, 2, 0, Math.PI*2);
      ctx.fill();
      ctx.setLineDash([]);
      
      // Garis penghubung
      ctx.strokeStyle = 'rgba(245,158,11,0.5)';
      ctx.lineWidth = 0.3 / this.zoom;
      ctx.setLineDash([2/this.zoom, 2/this.zoom]);
      ctx.beginPath();
      ctx.moveTo(state.cog.current.x, state.cog.current.y);
      ctx.lineTo(state.cog.target.x, state.cog.target.y);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    _drawOrthoViews(ctx, state, W, H) {
      const { length: L, width: Wd, thickness: T } = state.chassis;
      const D = state.tire.diameter;
      const clearance = state.wheels.clearance;
      const groundClearance = (D/2) - 5;
      
      const viewW = 80;
      const viewH = 60;
      const startX = W - viewW - 20;
      const startY = 20;
      const gap = 15;
      
      const views = [
        { label: 'DEPAN', w: Wd, h: D + T + groundClearance, x: startX, y: startY },
        { label: 'SAMPING', w: L, h: D + T + groundClearance, x: startX, y: startY + viewH + gap },
        { label: 'BELAKANG', w: Wd, h: D + T + groundClearance, x: startX, y: startY + (viewH + gap) * 2 }
      ];
      
      ctx.save();
      views.forEach(v => {
        // Scale to fit
        const scale = Math.min(viewW / v.w, viewH / v.h) * 0.8;
        const drawW = v.w * scale;
        const drawH = v.h * scale;
        const offsetX = v.x + (viewW - drawW) / 2;
        const offsetY = v.y + (viewH - drawH) / 2;
        
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 1;
        ctx.strokeRect(offsetX, offsetY, drawW, drawH);
        
        ctx.fillStyle = '#3b82f6';
        ctx.font = '10px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(v.label, v.x, v.y - 4);
        
        ctx.fillStyle = '#9ca3af';
        ctx.font = '9px monospace';
        ctx.fillText(`${v.w.toFixed(1)} × ${v.h.toFixed(1)} mm`, v.x, v.y + viewH + 10);
      });
      ctx.restore();
    }

    zoomIn() { this.zoom = Math.min(20, this.zoom * 1.3); this.render(window.RoboCAD.state.getAll()); }
    zoomOut() { this.zoom = Math.max(1, this.zoom / 1.3); this.render(window.RoboCAD.state.getAll()); }
    center() { this.panX = 0; this.panY = 0; this.render(window.RoboCAD.state.getAll()); }
    toggleGrid() { this.showGrid = !this.showGrid; this.render(window.RoboCAD.state.getAll()); }
    toggleViews() { this.showViews = !this.showViews; this.render(window.RoboCAD.state.getAll()); }
  }

  window.RoboCAD = window.RoboCAD || {};
  window.RoboCAD.Canvas2D = Canvas2D;
})(window);
