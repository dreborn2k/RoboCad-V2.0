/**
 * RoboCAD 2D Canvas Renderer
 * Menggambar sasis, komponen, CoG, grid, proyeksi D/S/B
 */
(function(window) {
  'use strict';

  class Canvas2D {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      this.ctx = this.canvas.getContext('2d');
      this.zoom = 3;
      this.panX = 0;
      this.panY = 0;
      this.showGrid = true;
      this.showViews = false;
      this.showCoG = true;
      this._resize();
      window.addEventListener('resize', () => this._resize());
    }

    _resize() {
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this.canvas.width = rect.width;
      this.canvas.height = rect.height - 48; // status bar
      this.render(RoboCAD.state.getAll());
    }

    render(state) {
      const ctx = this.ctx;
      const W = this.canvas.width;
      const H = this.canvas.height;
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
      this._drawComponents(ctx, state);
      this._drawWheels(ctx, state);
      this._drawSensors(ctx, state);
      if (this.showCoG) this._drawCoG(ctx, state);

      ctx.restore();

      if (this.showViews) this._drawOrthoViews(ctx, state, W, H);
    }

    _drawGrid(ctx, cx, cy, z, W, H) {
      ctx.strokeStyle = '#1f2937';
      ctx.lineWidth = 1;
      const step = 10 * z;
      for (let x = cx % step; x < W; x += step) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = cy % step; y < H; y += step) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      // Axes
      ctx.strokeStyle = '#ef4444';
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.strokeStyle = '#10b981';
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, H); ctx.stroke();
    }

    _drawChassis(ctx, state) {
      const { length: L, width: W, radius: R, shape } = state.chassis;
      const x = -L / 2, y = -W / 2;
      ctx.strokeStyle = '#3b82f6';
      ctx.lineWidth = 0.5;
      ctx.fillStyle = 'rgba(59,130,246,0.05)';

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
      } else {
        ctx.rect(x, y, L, W);
      }
      ctx.fill();
      ctx.stroke();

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
        // auto - avoid wheel cutouts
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
          const size = Math.min(cellW, cellH) * 0.6;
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

    _drawComponents(ctx, state) {
      const comps = {
        battery: { w: 55, h: 30, color: '#10b981', label: '🔋' },
        mcu: { w: 22.5, h: 18, color: '#8b5cf6', label: '🧠' },
        driver: { w: 18.5, h: 16, color: '#ef4444', label: '🔌' }
      };
      Object.entries(comps).forEach(([key, c]) => {
        const comp = state.components[key];
        if (!comp) return;
        ctx.save();
        ctx.translate(comp.x, comp.y);
        ctx.rotate(comp.rot * Math.PI / 180);
        ctx.fillStyle = c.color + '33';
        ctx.strokeStyle = c.color;
        ctx.lineWidth = 0.3;
        ctx.fillRect(-c.w/2, -c.h/2, c.w, c.h);
        ctx.strokeRect(-c.w/2, -c.h/2, c.w, c.h);
        ctx.fillStyle = c.color;
        ctx.font = '3px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(c.label, 0, 1);
        ctx.restore();
      });
    }

    _drawWheels(ctx, state) {
      const { length: L, width: W } = state.chassis;
      const { diameter: D, width: TW } = state.tire;
      const clearance = state.wheels.clearance;
      const wb = state.wheels.wheelbase / 2;
      const wheelPositions = state.wheels.drive === '4wd'
        ? [[-wb, -W/2+D/2+2], [wb, -W/2+D/2+2], [-wb, W/2-D/2-2], [wb, W/2-D/2-2]]
        : [[0, -W/2+D/2+2], [0, W/2-D/2-2]];

      ctx.fillStyle = 'rgba(156,163,175,0.3)';
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 0.3;
      wheelPositions.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.ellipse(x, y, TW/2, D/2, 0, 0, Math.PI*2);
        ctx.fill();
        ctx.stroke();
      });

      // Cutouts
      if (state.wheels.position === 'inboard') {
        ctx.fillStyle = '#0a0e1a';
        wheelPositions.forEach(([x, y]) => {
          ctx.beginPath();
          ctx.arc(x, y, D/2 + clearance, 0, Math.PI*2);
          ctx.fill();
        });
      }
    }

    _drawSensors(ctx, state) {
      const { length: L, width: W } = state.chassis;
      const s = state.module.sensor;
      const headY = -W/2 - s.headL/2 - 5;
      ctx.fillStyle = 'rgba(239,68,68,0.2)';
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 0.3;

      if (s.shape === 'straight') {
        ctx.fillRect(-s.headW/2, headY - s.headL/2, s.headW, s.headL);
        ctx.strokeRect(-s.headW/2, headY - s.headL/2, s.headW, s.headL);
        // IR dots
        ctx.fillStyle = '#ef4444';
        for (let i = 0; i < s.ch; i++) {
          const x = -s.headW/2 + (s.headW / (s.ch + 1)) * (i + 1);
          ctx.beginPath();
          ctx.arc(x, headY, 1, 0, Math.PI*2);
          ctx.fill();
        }
      } else {
        // Curved
        const r = s.headW / (2 * Math.sin(s.curveDeg * Math.PI / 360));
        ctx.beginPath();
        ctx.arc(0, headY + r, r, -Math.PI/2 - s.curveDeg*Math.PI/360, -Math.PI/2 + s.curveDeg*Math.PI/360);
        ctx.stroke();
      }
    }

    _drawCoG(ctx, state) {
      if (!state.cog.show) return;
      // Current CoG
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.arc(state.cog.current.x, state.cog.current.y, 2, 0, Math.PI*2);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.setLineDash([1, 1]);
      ctx.beginPath();
      ctx.moveTo(state.cog.current.x - 4, state.cog.current.y);
      ctx.lineTo(state.cog.current.x + 4, state.cog.current.y);
      ctx.moveTo(state.cog.current.x, state.cog.current.y - 4);
      ctx.lineTo(state.cog.current.x, state.cog.current.y + 4);
      ctx.stroke();

      // Target CoG
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.arc(state.cog.target.x, state.cog.target.y, 2, 0, Math.PI*2);
      ctx.fill();
      ctx.setLineDash([]);
    }

    _drawOrthoViews(ctx, state, W, H) {
      const { length: L, width: Wd, thickness: T } = state.chassis;
      const D = state.tire.diameter;
      const views = [
        { label: 'DEPAN', x: W - 150, y: 80, w: Wd, h: D + T },
        { label: 'SAMPING', x: W - 150, y: 220, w: L, h: D + T },
        { label: 'BELAKANG', x: W - 150, y: 360, w: Wd, h: D + T }
      ];
      ctx.save();
      views.forEach(v => {
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 1;
        ctx.strokeRect(v.x, v.y, v.w, v.h);
        ctx.fillStyle = '#3b82f6';
        ctx.font = '11px sans-serif';
        ctx.fillText(v.label, v.x, v.y - 5);
        ctx.fillStyle = '#9ca3af';
        ctx.font = '10px monospace';
        ctx.fillText(`${v.w.toFixed(1)} × ${v.h.toFixed(1)} mm`, v.x, v.y + v.h + 12);
      });
      ctx.restore();
    }

    zoomIn() { this.zoom = Math.min(10, this.zoom * 1.2); this.render(RoboCAD.state.getAll()); }
    zoomOut() { this.zoom = Math.max(0.5, this.zoom / 1.2); this.render(RoboCAD.state.getAll()); }
    center() { this.panX = 0; this.panY = 0; this.render(RoboCAD.state.getAll()); }
    toggleGrid() { this.showGrid = !this.showGrid; this.render(RoboCAD.state.getAll()); }
    toggleViews() { this.showViews = !this.showViews; this.render(RoboCAD.state.getAll()); }
  }

  window.RoboCAD = window.RoboCAD || {};
  window.RoboCAD.Canvas2D = Canvas2D;
})(window);
