import { useState } from 'react';
import { Flame, Snowflake, ArrowRight } from 'lucide-react';
import { GAME_BENCHMARKS } from '../config/brand';

interface GamesAndNotebookSectionProps {
  onOpenDiagnosis: (presetPlan?: string, presetMachine?: string) => void;
}

export function GamesAndNotebookSection({ onOpenDiagnosis }: GamesAndNotebookSectionProps) {
  const [nbOptimized, setNbOptimized] = useState(true);
  const competitiveGames = GAME_BENCHMARKS.filter((g) => g.id !== 'notebook');

  return (
    <section id="jogos" className="section section-bordered">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-dot" />
            ESPECIALIDADE COMPETITIVA // PC &amp; NOTEBOOK
          </div>
          <h2 className="section-title">
            RESULTADOS REAIS NO <span className="text-tactical">CS2, VALORANT E FORTNITE</span>.
          </h2>
          <p className="section-subtitle">
            Não vendemos números vazios olhando pro céu do mapa. Medimos{' '}
            <strong>AVG FPS, 1% Low, Frame-Time (ms) e Temperatura (°C)</strong> em cenário real de
            partida competitiva — tanto em <strong>PCs Desktop</strong> quanto em{' '}
            <strong>Notebooks Gamer</strong>.
          </p>
        </div>

        {/* 3 Competitive Game Cards */}
        <div className="games-grid">
          {competitiveGames.map((game) => (
            <article key={game.id} className="hud-panel chamfer-md game-card">
              <div className="game-card-top">
                <div className="game-emblem">
                  <img src={game.image} alt={`Emblema ${game.label}`} loading="lazy" />
                </div>
                <div className="game-meta">
                  <h3>{game.label}</h3>
                  <span>{game.subtitle}</span>
                </div>
              </div>

              <div className="game-metric-rows">
                <div className="game-metric-row">
                  <span className="gm-label">AVG FPS</span>
                  <span className="gm-before">{game.before.avgFps}</span>
                  <span className="gm-arrow">→</span>
                  <span className="gm-after">
                    {game.after.avgFps}{' '}
                    <small style={{ fontSize: 10.5, opacity: 0.85 }}>{game.after.gainAvg}</small>
                  </span>
                </div>

                <div className="game-metric-row" style={{ borderColor: 'rgba(255, 59, 29, 0.35)' }}>
                  <span className="gm-label" style={{ color: 'var(--text-white)' }}>1% LOW</span>
                  <span className="gm-before">{game.before.low1}</span>
                  <span className="gm-arrow">→</span>
                  <span className="gm-after">
                    {game.after.low1}{' '}
                    <small style={{ fontSize: 10.5, opacity: 0.85 }}>{game.after.gainLow1}</small>
                  </span>
                </div>

                <div className="game-metric-row">
                  <span className="gm-label">FRAME TIME</span>
                  <span className="gm-before">{game.before.frameTime.toFixed(1)}ms</span>
                  <span className="gm-arrow">→</span>
                  <span className="gm-after">
                    {game.after.frameTime.toFixed(1)}ms{' '}
                    <small style={{ fontSize: 10.5, opacity: 0.85 }}>{game.after.gainFrameTime}</small>
                  </span>
                </div>
              </div>

              <div className="tm-chips-row">
                {game.after.tags.map((tag) => (
                  <span key={tag} className="tm-chip success">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        {/* Notebook Optimization Spotlight (60 -> 120 FPS + Longevity) */}
        <div className="notebook-spotlight">
          <div className="notebook-stage">
            <div className="notebook-frame">
              <img
                src="/assets/notebook-cutout.png"
                alt="Otimização de Notebook — 60 para 120 FPS e redução térmica"
                className="notebook-img"
              />
              <div className={`notebook-screen-hud ${nbOptimized ? '' : 'throttled'}`}>
                <span className={`nb-hud-tag ${nbOptimized ? 'text-green' : 'text-red'}`}>
                  {nbOptimized ? 'VORTEX TUNE // OTIMIZADO' : 'THERMAL THROTTLING // PADRÃO'}
                </span>
                <div className={`nb-hud-fps ${nbOptimized ? 'text-green' : 'text-red'}`}>
                  {nbOptimized ? '120 FPS' : '60 FPS'}
                </div>
                <div className="nb-hud-sub">
                  {nbOptimized ? (
                    <span className="text-green">72°C • 6.8ms (-59% DELAY)</span>
                  ) : (
                    <span className="text-red">91°C • 16.6ms (TRAVADO)</span>
                  )}
                </div>
              </div>
            </div>

            <div className="nb-toggle-row">
              <button
                type="button"
                className={`tm-switch-btn ${!nbOptimized ? 'active-before' : ''}`}
                style={{ border: '1px solid var(--border-tac)', padding: '9px 14px' }}
                onClick={() => setNbOptimized(false)}
              >
                <Flame size={14} />
                ANTES (91°C)
              </button>
              <button
                type="button"
                className={`tm-switch-btn ${nbOptimized ? 'active-after' : ''}`}
                style={{ border: '1px solid var(--border-tac)', padding: '9px 14px' }}
                onClick={() => setNbOptimized(true)}
              >
                <Snowflake size={14} />
                DEPOIS (72°C)
              </button>
            </div>
          </div>

          <div>
            <div className="section-kicker green">
              <span className="kicker-dot" />
              ENGENHARIA PARA NOTEBOOKS // VIDA ÚTIL + FPS
            </div>
            <h3 className="font-display" style={{ fontSize: 'clamp(34px, 4.2vw, 48px)', fontWeight: 900, lineHeight: 0.96, marginBottom: 14 }}>
              DE <span className="text-red">60 FPS TRAVADO</span> PARA{' '}
              <span className="text-green">120 FPS LISO</span> — PROLONGANDO A VIDA ÚTIL.
            </h3>
            <p style={{ fontSize: 15.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              A maioria dos notebooks perde metade do desempenho real por causa de Windows inchado,
              gestão ruim de energia e <strong>Thermal Throttling</strong> (passando de 85°C–91°C
              e reduzindo o clock à força). Nossa otimização reduz o input lag da mira em até{' '}
              <strong>-59%</strong> enquanto derruba a temperatura para proteger seus componentes.
            </p>

            <div className="notebook-benefits">
              <div className="nb-benefit-chip">PLACA PROTEGIDA ✓</div>
              <div className="nb-benefit-chip">BATERIA SAUDÁVEL ✓</div>
              <div className="nb-benefit-chip">CPU MAIS FRIA ✓</div>
            </div>

            <button
              type="button"
              className="btn btn-whatsapp"
              onClick={() => onOpenDiagnosis('Diagnóstico Grátis — Notebook Gamer', 'Notebook')}
            >
              DIAGNÓSTICO GRÁTIS PARA MEU NOTEBOOK
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
