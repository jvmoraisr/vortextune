import { ArrowRight, Instagram, MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

interface FooterSectionProps {
  onOpenDiagnosis: (presetPlan?: string) => void;
}

export function FooterSection({ onOpenDiagnosis }: FooterSectionProps) {
  return (
    <>
      <section className="section section-bordered" style={{ paddingTop: 64, paddingBottom: 80 }}>
        <div className="container">
          <div className="final-cta-box">
            <div className="final-cta-copy">
              <div className="section-kicker green" style={{ marginBottom: 14 }}>
                <span className="kicker-dot" />
                MAIS 1% LOW • MENOS INPUT LAG • ZERO ACHISMO
              </div>
              <h2>
                DESCUBRA QUANTO DE FPS SEU PC ESTÁ{' '}
                <span className="text-tactical">DESPERDIÇANDO</span>.
              </h2>
              <p>
                Envie sua configuração para um diagnóstico gratuito e honesto. Só avançamos para o
                Software ou Otimização 1 a 1 se o seu hardware tiver ganho real para destravar.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 250 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onOpenDiagnosis()}
              >
                <MessageCircle size={16} />
                DIAGNÓSTICO GRATUITO
                <ArrowRight size={15} />
              </button>
              <a
                href={BRAND_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Instagram size={16} />
                CHAMAR EM {BRAND_CONFIG.handle}
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <a href="#topo" className="brand-lockup" style={{ marginBottom: 16 }}>
                <div className="brand-emblem-wrap" style={{ width: 48, height: 48 }}>
                  <img src="/assets/logo-emblem.png" alt="Emblema VORTEX TUNE" />
                </div>
                <div className="brand-wordmark">
                  <span className="brand-title" style={{ fontSize: 30 }}>
                    {BRAND_CONFIG.shortName} <span>{BRAND_CONFIG.accentName}</span>
                  </span>
                  <span className="brand-sub">FPS ENGINEERING // LOW LATENCY LAB</span>
                </div>
              </a>
              <p>
                Engenharia de performance para PCs e Notebooks competitivos, fundada por formado em
                Ciência da Computação. Mais 1% Low, menos Input Lag e zero packs genéricos.
              </p>
            </div>

            <div className="footer-cols">
              <div className="footer-col">
                <h5>Navegação</h5>
                <ul>
                  <li><a href="#problema">1% Low &amp; Gargalos</a></li>
                  <li><a href="#engenharia">Ciência da Computação</a></li>
                  <li><a href="#jogos">Jogos &amp; Notebooks</a></li>
                  <li><a href="#planos">Os 3 Planos</a></li>
                  <li><a href="#comparativo">Vortex vs. Mercado</a></li>
                  <li><a href="#faq">Dúvidas Frequentes</a></li>
                </ul>
              </div>

              <div className="footer-col">
                <h5>Planos</h5>
                <ul>
                  <li>
                    <a href="#planos">Vortex Engine (Software — R$ 59)</a>
                  </li>
                  <li>
                    <a href="#planos">Otimização Express 1 a 1 (R$ 149)</a>
                  </li>
                  <li>
                    <a href="#planos">Otimização Pro + BIOS/RAM (R$ 269)</a>
                  </li>
                  <li>
                    <button
                      type="button"
                      style={{ color: 'var(--gain-green)', fontWeight: 600 }}
                      onClick={() => onOpenDiagnosis()}
                    >
                      Diagnóstico Gratuito →
                    </button>
                  </li>
                </ul>
              </div>

              <div className="footer-col">
                <h5>Canais Oficiais</h5>
                <ul>
                  <li>
                    <a href={BRAND_CONFIG.socials.instagram} target="_blank" rel="noreferrer">
                      Instagram ({BRAND_CONFIG.handle})
                    </a>
                  </li>
                  <li>
                    <a href={BRAND_CONFIG.socials.tiktok} target="_blank" rel="noreferrer">
                      TikTok ({BRAND_CONFIG.handle})
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onOpenDiagnosis()}
                      style={{ color: 'var(--text-muted)' }}
                    >
                      WhatsApp: {BRAND_CONFIG.whatsappDisplay}
                    </button>
                  </li>
                  <li style={{ opacity: 0.6 }}>Área do Cliente (Em Breve)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} VORTEX TUNE // FPS ENGINEERING LAB</span>
            <span>IDENTIDADE ESPORTS TACTICAL • ATENDIMENTO CONSULTIVO DIRETO</span>
          </div>
        </div>
      </footer>
    </>
  );
}
