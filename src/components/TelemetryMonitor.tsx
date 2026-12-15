import { useEffect, useRef, useState } from 'react';
import { Activity, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { GAME_BENCHMARKS, type GameBenchmark } from '../config/brand';

export function TelemetryMonitor() {
  const [selectedId, setSelectedId] = useState<GameBenchmark['id']>('cs2');
  const [mode, setMode] = useState<'after' | 'before'>('after');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const current = GAME_BENCHMARKS.find((g) => g.id === selectedId) ?? GAME_BENCHMARKS[0];
  const isAfter = mode === 'after';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 460;
    const height = 92;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    let offset = 0;

    const render = () => {
      offset += isAfter ? 0.09 : 0.14;
      ctx.clearRect(0, 0, width, height);

      // Tactical horizontal grid lines
      ctx.strokeStyle = 'rgba(38, 42, 54, 0.7)';
      ctx.lineWidth = 1;
      for (let y = 18; y < height; y += 22) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Vertical reference grid
      ctx.strokeStyle = 'rgba(38, 42, 54, 0.35)';
      for (let x = 0; x < width; x += 46) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      const color = isAfter ? '#00E676' : '#FF2A4B';
      const fillTop = isAfter ? 'rgba(0, 230, 118, 0.22)' : 'rgba(255, 42, 75, 0.25)';

      ctx.beginPath();
      const points = 72;
      for (let i = 0; i <= points; i++) {
        const x = (i / points) * width;
        const phase = i * 0.38 + offset;

        let y: number;
        if (isAfter) {
          // Flat, steady competitive frametime line
          const ripple = Math.sin(phase) * 1.9 + Math.cos(phase * 1.7) * 1.1;
          y = height * 0.72 + ripple;
        } else {
          // Chaotic stutter spikes simulating bad 1% low & DPC spikes
          const wave = Math.sin(phase * 1.3) * 11 + Math.sin(phase * 3.1) * 7;
          const spikeTrigger = Math.sin(i * 0.9 + offset * 0.9);
          const spike = spikeTrigger > 0.84 ? -28 * (spikeTrigger - 0.8) * 5 : 0;
          y = Math.max(10, Math.min(height - 10, height * 0.56 + wave + spike));
        }

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      // Glow stroke
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.stroke();

      // Subtle gradient area fill
      ctx.shadowBlur = 0;
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, fillTop);
      grad.addColorStop(1, 'rgba(8, 9, 12, 0)');
      ctx.fillStyle = grad;
      ctx.fill();

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(animId);
  }, [isAfter, selectedId]);

  const activeData = isAfter ? current.after : current.before;

  return (
    <div
      className={`telemetry-monitor ${isAfter ? 'mode-after' : 'mode-before'}`}
      aria-label="Monitor de telemetria interativo Antes e Depois"
    >
      <div className="tm-topbar">
        <div className="tm-title-group">
          <span className="tm-sys-label">BENCHMARK AO VIVO // VORTEX LAB</span>
          <span className="tm-game-name">{current.subtitle}</span>
        </div>
        <span
          className="plan-badge volt"
          style={{ flexShrink: 0 }}
        >
          {current.badge}
        </span>
      </div>

      {/* Game selector */}
      <div className="tm-game-tabs" role="tablist" aria-label="Selecionar jogo">
        {GAME_BENCHMARKS.map((game) => (
          <button
            key={game.id}
            type="button"
            role="tab"
            aria-selected={selectedId === game.id}
            className={`tm-game-tab ${selectedId === game.id ? 'active' : ''}`}
            onClick={() => setSelectedId(game.id)}
          >
            {game.label}
          </button>
        ))}
      </div>

      {/* Before / After toggle */}
      <div className="tm-mode-switch" role="group" aria-label="Comparar Antes e Depois">
        <button
          type="button"
          className={`tm-switch-btn ${!isAfter ? 'active-before' : ''}`}
          onClick={() => setMode('before')}
        >
          <AlertTriangle size={14} />
          ANTES (PADRÃO)
        </button>
        <button
          type="button"
          className={`tm-switch-btn ${isAfter ? 'active-after' : ''}`}
          onClick={() => setMode('after')}
        >
          <CheckCircle2 size={14} />
          DEPOIS (VORTEX)
        </button>
      </div>

      {/* Live Frame-Time Graph */}
      <div className="tm-graph-box">
        <div className="tm-graph-header">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: isAfter ? 'var(--gain-green)' : 'var(--loss-red)' }}>
            <Activity size={13} />
            {activeData.status}
          </span>
          <span className="text-muted">FRAME-TIME (MS)</span>
        </div>
        <canvas ref={canvasRef} className="tm-canvas" />
      </div>

      {/* 4 Telemetry Metrics */}
      <div className="tm-metrics-grid">
        <div className="tm-metric-cell">
          <div className="tm-metric-head">
            <span>AVG FPS</span>
            {isAfter ? (
              <span className="tm-delta-pill">{current.after.gainAvg}</span>
            ) : (
              <span className="tm-delta-pill warn">OSCILANDO</span>
            )}
          </div>
          <div className={`tm-metric-val ${isAfter ? 'text-green' : 'text-red'}`}>
            {activeData.avgFps}
            <small>FPS</small>
          </div>
        </div>

        <div className="tm-metric-cell highlight-low">
          <div className="tm-metric-head">
            <span>1% LOW (FLUIDEZ)</span>
            {isAfter ? (
              <span className="tm-delta-pill">{current.after.gainLow1}</span>
            ) : (
              <span className="tm-delta-pill warn">QUEDA BRUSCA</span>
            )}
          </div>
          <div className={`tm-metric-val ${isAfter ? 'text-green' : 'text-red'}`}>
            {activeData.low1}
            <small>FPS</small>
          </div>
        </div>

        <div className="tm-metric-cell">
          <div className="tm-metric-head">
            <span>FRAME TIME</span>
            {isAfter ? (
              <span className="tm-delta-pill">{current.after.gainFrameTime}</span>
            ) : (
              <span className="tm-delta-pill warn">SPIKES</span>
            )}
          </div>
          <div className={`tm-metric-val ${isAfter ? 'text-green' : 'text-red'}`}>
            {activeData.frameTime.toFixed(1)}
            <small>ms</small>
          </div>
        </div>

        <div className="tm-metric-cell">
          <div className="tm-metric-head">
            <span>TEMPERATURA</span>
            {isAfter ? (
              <span className="tm-delta-pill">{current.after.gainTemp}</span>
            ) : (
              <span className="tm-delta-pill warn">QUENTE</span>
            )}
          </div>
          <div className={`tm-metric-val ${isAfter ? 'text-green' : 'text-red'}`}>
            {activeData.temp}
            <small>°C</small>
          </div>
        </div>
      </div>

      {/* Status Chips */}
      <div className="tm-chips-row">
        {(isAfter ? current.after.tags : current.before.alerts).map((chip) => (
          <span key={chip} className={`tm-chip ${isAfter ? 'success' : 'danger'}`}>
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}
