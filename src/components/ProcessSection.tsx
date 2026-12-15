import { PROCESS_STEPS } from '../config/brand';

export function ProcessSection() {
  return (
    <section id="como-funciona" className="section section-bordered">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker green">
            <span className="kicker-dot" />
            PIPELINE TRANSPARENTE // 4 ETAPAS
          </div>
          <h2 className="section-title">
            COMO FUNCIONA NA <span className="text-tactical">PRÁTICA</span>.
          </h2>
          <p className="section-subtitle">
            Processo enxuto, seguro e 100% acompanhável do primeiro diagnóstico até o comparativo de
            telemetria no seu jogo favorito.
          </p>
        </div>

        <div className="process-grid">
          {PROCESS_STEPS.map((item) => (
            <article key={item.step} className="hud-panel chamfer-md process-card">
              <div className="process-step-row">
                <span className="process-num">{item.step}</span>
                <span className="process-tag">{item.tag}</span>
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
