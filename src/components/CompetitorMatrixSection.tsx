import { CheckCircle2, XCircle, MinusCircle } from 'lucide-react';
import { COMPETITOR_MATRIX } from '../config/brand';

export function CompetitorMatrixSection() {
  return (
    <section id="comparativo" className="section section-bordered">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-dot" />
            ANÁLISE DE MERCADO // COMPARATIVO REAL
          </div>
          <h2 className="section-title">
            VORTEX TUNE <span className="text-tactical">VS. O MERCADO</span>.
          </h2>
          <p className="section-subtitle">
            Entenda por que criamos uma estrutura de engenharia superior tanto aos{' '}
            <strong>packs grátis do YouTube/Discord</strong> quanto aos{' '}
            <strong>perfis comuns de otimização</strong> focados apenas em atendimentos manuais
            genéricos.
          </p>
        </div>

        <div className="matrix-wrap">
          <table className="matrix-table">
            <thead>
              <tr>
                <th>Critério Técnico</th>
                <th>Packs Grátis (.bat / YouTube)</th>
                <th>Perfis Comuns do Mercado</th>
                <th className="col-vortex">
                  <span style={{ color: 'var(--accent-tactical)' }}>● </span>
                  VORTEX TUNE (ENGENHARIA)
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPETITOR_MATRIX.map((row) => (
                <tr key={row.criterion}>
                  <td>{row.criterion}</td>
                  <td>
                    <div className="matrix-cell-flex">
                      <XCircle size={16} className="text-red" />
                      <span>{row.packs}</span>
                    </div>
                  </td>
                  <td>
                    <div className="matrix-cell-flex">
                      <MinusCircle size={16} style={{ color: '#D99B26' }} />
                      <span>{row.market}</span>
                    </div>
                  </td>
                  <td className="col-vortex">
                    <div className="matrix-cell-flex">
                      <CheckCircle2 size={16} className="text-green" />
                      <span>{row.vortex}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
