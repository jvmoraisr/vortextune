import { Instagram, MessageCircle, Video, Terminal, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

interface SocialSectionProps {
  onOpenDiagnosis: (presetPlan?: string) => void;
}

export function SocialSection({ onOpenDiagnosis }: SocialSectionProps) {
  return (
    <section id="redes" className="section section-bordered">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker">
            <span className="kicker-dot" />
            ECOSSISTEMA OFICIAL // CONTEÚDO DIÁRIO
          </div>
          <h2 className="section-title">
            ACOMPANHE A <span className="text-tactical">{BRAND_CONFIG.handle}</span> NAS REDES.
          </h2>
          <p className="section-subtitle">
            Reels técnicos todos os dias às <strong>20h</strong>, provas reais de{' '}
            <strong>Antes vs. Depois</strong>, dicas práticas de CS2/Valorant/Notebook e
            bastidores do desenvolvimento do <strong>Vortex Engine</strong>.
          </p>
        </div>

        <div className="social-grid">
          {/* Official Instagram HUD Preview Card */}
          <div className="ig-hud-card">
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                <span className="font-mono text-tactical" style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.1em' }}>
                  PERFIL PRINCIPAL // INSTAGRAM
                </span>
                <span className="tm-chip success">REELS TODO DIA ÀS 20H</span>
              </div>

              <div className="ig-profile-head">
                <div className="ig-avatar-ring">
                  <img src="/assets/logo-emblem.png" alt="Foto de perfil @vortextune.gg" />
                </div>
                <div>
                  <div className="ig-handle-row">
                    <span>{BRAND_CONFIG.handle}</span>
                  </div>
                  <div className="ig-seo-line">{BRAND_CONFIG.seoName}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                    Tecnologia &amp; Hardware Competitivo
                  </div>
                </div>
              </div>
            </div>

            <div className="ig-bio-lines">
              {BRAND_CONFIG.instagramBio.map((line) => (
                <div key={line}>{line}</div>
              ))}
            </div>

            <div>
              <span className="font-mono text-muted" style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: '0.1em', display: 'block', marginBottom: 12 }}>
                5 DESTAQUES OFICIAIS DO PERFIL
              </span>
              <div className="ig-highlights-row">
                {BRAND_CONFIG.highlights.map((hl) => (
                  <div key={hl.label} className="ig-hl-item" title={hl.desc}>
                    <div className="ig-hl-circle">{hl.code}</div>
                    <span className="ig-hl-label">{hl.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={BRAND_CONFIG.socials.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary btn-block"
            >
              <Instagram size={16} />
              SEGUIR {BRAND_CONFIG.handle} NO INSTAGRAM
              <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Right Channels Stack */}
          <div className="channels-stack">
            <article className="hud-panel channel-card">
              <div className="channel-left">
                <div className="channel-icon green">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <h4>WHATSAPP // DIAGNÓSTICO GRÁTIS</h4>
                  <p>
                    Canal principal de atendimento direto. Mande a config do seu PC ou notebook e
                    receba uma análise sincera + indicação do plano ideal.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-whatsapp btn-sm"
                onClick={() => onOpenDiagnosis()}
              >
                CHAMAR
                <ArrowUpRight size={14} />
              </button>
            </article>

            <article className="hud-panel channel-card">
              <div className="channel-left">
                <div className="channel-icon">
                  <Instagram size={20} />
                </div>
                <div>
                  <h4>COMENTE &ldquo;FPS&rdquo; OU &ldquo;NOTEBOOK&rdquo;</h4>
                  <p>
                    Nos nossos Reels e no Carrossel Fixado #1, comentar a palavra-chave libera o
                    atendimento prioritário direto no Direct para avaliar sua máquina.
                  </p>
                </div>
              </div>
              <a
                href={BRAND_CONFIG.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                ABRIR IG
                <ArrowUpRight size={14} />
              </a>
            </article>

            <article className="hud-panel channel-card">
              <div className="channel-left">
                <div className="channel-icon">
                  <Video size={20} />
                </div>
                <div>
                  <h4>TIKTOK // {BRAND_CONFIG.handle}</h4>
                  <p>
                    Cortes rápidos de 1% Low, benchmarks de CS2/Valorant/Fortnite, testes de
                    temperatura em notebook e quebras de mito em 35 segundos.
                  </p>
                </div>
              </div>
              <a
                href={BRAND_CONFIG.socials.tiktok}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                VISITAR
                <ArrowUpRight size={14} />
              </a>
            </article>

            <article className="hud-panel channel-card">
              <div className="channel-left">
                <div className="channel-icon">
                  <Terminal size={20} />
                </div>
                <div>
                  <h4>FASE BETA // VORTEX ENGINE</h4>
                  <p>
                    Entre na lista prioritária para testar o nosso software próprio em 1 clique com
                    valor de lançamento e acompanhamento direto no WhatsApp.
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onOpenDiagnosis('Vortex Engine (Software Guiado — R$ 59)')}
              >
                ENTRAR NA LISTA
              </button>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
