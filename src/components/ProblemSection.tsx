import { AlertOctagon } from 'lucide-react';
import { FOUR_BOTTLENECKS } from '../config/brand';

export function ProblemSection() {
  return (
    <section id="problema" className="section section-bordered">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-dot" />
            QUEBRA DE MITO // TELEMETRIA REAL
          </div>
          <h2 className="section-title">
            FPS ALTO <span className="text-tactical">NÃO SIGNIFICA</span> JOGO LISO.
          </h2>
          <p className="section-subtitle">
            O contador marca <strong>300 FPS</strong> olhando pra parede, mas na hora da trocação a
            mira parece pesada e o jogo engasga? Quase nunca a culpa é da sua placa de vídeo — o
            inimigo invisível é o <strong>1% Low</strong> e os spikes de{' '}
            <strong>Frame-Time (ms)</strong>.
          </p>
        </div>

        <div className="myth-split">
          <div className="hardware-showcase">
            <img
              src="/assets/hardware-gpu.jpg"
              alt="Render 3D de Placa de Vídeo Carbono — Sua GPU quase nunca é o problema"
              loading="lazy"
            />
            <div className="hardware-hud-overlay">
              <span className="hardware-tag-top">
                <AlertOctagon size={13} className="text-tactical" />
                DIAGNÓSTICO DE HARDWARE // GPU SUBUTILIZADA
              </span>
              <div className="hardware-caption-box">
                <h3>SUA PLACA NÃO É O GARGALO.</h3>
                <p>
                  Antes de gastar R$ 2.500 em upgrade de peças, elimine os bloqueios de Windows,
                  DPC Latency, RAM fora do XMP e drivers inchados que estão travando seu PC hoje.
                </p>
              </div>
            </div>
          </div>

          <div className="hud-panel chamfer-md frametime-compare-card">
            <span className="font-mono text-tactical" style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.12em' }}>
              POST FIXADO #01 // O QUE REALMENTE DEFINE FLUIDEZ
            </span>
            <h3 className="font-display" style={{ fontSize: 34, fontWeight: 900, lineHeight: 0.98, margin: '10px 0 12px' }}>
              1% LOW &amp; FRAME-TIME vs. FPS MÉDIO
            </h3>
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              O <strong>FPS Médio</strong> engana porque mistura momentos parados com combate intenso.
              Já o <strong>1% Low</strong> mede os piores 1% de quadros — exatamente quando uma
              smoke estoura, um inimigo abre pixel ou o Endgame do Fortnite fecha. Se ele despenca,
              você sente travamento e atraso na mira.
            </p>

            <div className="ft-compare-block">
              <div className="ft-bar-label">
                <span className="text-red">ANTES // WINDOWS PADRÃO (STUTTER &amp; INPUT LAG)</span>
                <span className="text-red">11.4ms</span>
              </div>
              <div className="ft-bar-jagged" aria-hidden="true" />

              <div className="ft-bar-label">
                <span className="text-green">DEPOIS // VORTEX TUNE (1% LOW TRAVADO)</span>
                <span className="text-green">4.1ms (-64%)</span>
              </div>
              <div className="ft-bar-smooth" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="bottlenecks-grid">
          {FOUR_BOTTLENECKS.map((item) => (
            <article key={item.code} className="hud-panel bottleneck-card">
              <div className="bottleneck-head">
                <span className="bottleneck-num">{item.code}</span>
                <span className="bottleneck-metric">{item.metric}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
