import { Check, Clock, Monitor, MessageSquare, ShieldAlert, Sparkles } from 'lucide-react';
import { PLANS } from '../config/brand';

interface PlansSectionProps {
  onOpenDiagnosis: (presetPlan?: string) => void;
}

export function PlansSection({ onOpenDiagnosis }: PlansSectionProps) {
  return (
    <section id="planos" className="section section-bordered">
      <div className="container">
        <div className="section-header centered">
          <div className="section-kicker">
            <span className="kicker-dot" />
            ESCADA DE VALOR // 3 NÍVEIS DE ENGENHARIA
          </div>
          <h2 className="section-title">
            ESCOLHA O PLANO IDEAL PARA O <span className="text-tactical">SEU HARDWARE</span>.
          </h2>
          <p className="section-subtitle">
            Do nosso <strong>software proprietário guiado</strong> para quem quer escala e economia
            até o <strong>atendimento 1 a 1 completo na BIOS/RAM</strong> para jogadores
            competitivos exigentes.
          </p>
        </div>

        {/* Transparent Phase 1 Banner (No Stripe / Direct Consultative Diagnosis) */}
        <div className="no-stripe-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="live-dot" />
            <p>
              <strong>Atendimento Consultivo Direto (Sem Checkout Automático):</strong> primeiro
              fazemos um <strong>Diagnóstico Gratuito de 5 minutos</strong> via WhatsApp ou Direct
              para validar sua máquina e recomendar o plano exato — você não gasta R$ 1 no escuro.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onOpenDiagnosis('Quero recomendação no Diagnóstico Grátis')}
          >
            <MessageSquare size={14} />
            NÃO SEI QUAL ESCOLHER
          </button>
        </div>

        {/* 3 Plan Cards */}
        <div className="plans-grid">
          {PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`plan-card ${plan.featured ? 'featured' : ''}`}
            >
              <div>
                <div className="plan-top-meta">
                  <span className="plan-code">{plan.code}</span>
                  <span
                    className={`plan-badge ${
                      plan.featured ? 'volt' : plan.isBeta ? 'beta' : ''
                    }`}
                  >
                    {plan.badge}
                  </span>
                </div>

                <h3 className="plan-name">{plan.name}</h3>
                <p className="plan-tagline">{plan.tagline}</p>

                <div className="plan-price-block">
                  <div className="plan-price-row">
                    <span className="plan-price">{plan.price}</span>
                    <span className="font-mono text-muted" style={{ fontSize: 12 }}>
                      {plan.isBeta ? '/ licença beta' : '/ serviço único'}
                    </span>
                  </div>
                  <p className="plan-price-note">{plan.priceRangeNote}</p>
                </div>

                <div className="plan-specs-pills">
                  <span className="plan-spec-pill">
                    <Clock size={13} className="text-tactical" />
                    {plan.duration}
                  </span>
                  <span className="plan-spec-pill">
                    <Monitor size={13} className="text-green" />
                    {plan.delivery}
                  </span>
                </div>

                <p className="plan-description">{plan.description}</p>

                <ul className="plan-features">
                  {plan.features.map((feat) => (
                    <li key={feat}>
                      <Check size={16} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="plan-ideal">
                  <strong>Ideal para:</strong> {plan.idealFor}
                </div>

                <button
                  type="button"
                  className={`btn btn-block ${
                    plan.featured
                      ? 'btn-volt'
                      : plan.isBeta
                      ? 'btn-secondary'
                      : 'btn-primary'
                  }`}
                  onClick={() => onOpenDiagnosis(plan.whatsappPreset)}
                >
                  {plan.featured && <Sparkles size={15} />}
                  {plan.ctaLabel}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Anti-Objection Narrative Box (Software vs Manual harmony) */}
        <div className="hud-panel chamfer-md anti-objection-box">
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <ShieldAlert size={16} className="text-tactical" />
              <span className="font-mono text-tactical" style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em' }}>
                TRANSPARÊNCIA TÉCNICA // SOFTWARE VS. 1 A 1
              </span>
            </div>
            <h3>POR QUE OFERECEMOS SOFTWARE PRÓPRIO E ATENDIMENTO MANUAL?</h3>
            <p>
              Packs piratas e scripts genéricos do YouTube quebram seu Windows porque rodam comandos
              cegos sem verificar seu hardware. O <strong>Vortex Engine</strong> só aplica módulos
              validados, seguros e reversíveis — e quando você quer extrair o limite físico da sua{' '}
              <strong>BIOS, CPU e RAM</strong>, nossa engenharia entra ao vivo na sua máquina.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onOpenDiagnosis('Diagnóstico Gratuito (Fase Beta)')}
          >
            PEDIR DIAGNÓSTICO GRÁTIS
          </button>
        </div>
      </div>
    </section>
  );
}
