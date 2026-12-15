import { GraduationCap, ShieldCheck, RotateCcw, Eye } from 'lucide-react';
import { AUTHORITY_PILLARS } from '../config/brand';

export function AuthoritySection() {
  return (
    <section id="engenharia" className="section section-bordered">
      <div className="container">
        <div className="section-header">
          <div className="section-kicker green">
            <span className="kicker-dot" />
            NOSSO DIFERENCIAL // ZERO ACHISMO
          </div>
          <h2 className="section-title">
            ENGENHARIA DE <span className="text-tactical">CIÊNCIA DA COMPUTAÇÃO</span>, NÃO
            &ldquo;PACK MÁGICO&rdquo;.
          </h2>
          <p className="section-subtitle">
            95% do mercado de otimização é feito por perfis anônimos vendendo arquivos{' '}
            <code>.bat</code> e <code>.reg</code> copiados do YouTube sem saber o que alteram no
            Kernel. A <strong>VORTEX TUNE</strong> nasceu dentro da computação séria para entregar
            performance previsível, segura e auditável.
          </p>
        </div>

        <div className="authority-layout">
          <div className="cpu-visual-card">
            <div className="cpu-image-wrap">
              <img
                src="/assets/hardware-cpu.jpg"
                alt="Arquitetura de Processador CPU — Engenharia de Sistemas VORTEX TUNE"
                loading="lazy"
              />
              <div className="cpu-image-fade" />
            </div>

            <div className="cpu-card-footer">
              <span className="cs-credential-pill">
                <GraduationCap size={14} />
                B.SC. COMPUTER SCIENCE // SYSTEM ARCHITECTURE
              </span>
              <h3>POR QUE ISSO PROTEGE O SEU PC?</h3>
              <p>
                Quando quem projeta o seu ajuste manual — e desenvolve o código do{' '}
                <strong>Vortex Engine</strong> — é formado em <strong>Ciência da Computação</strong>,
                cada alteração tem causa técnica real. Sem quebrar áudio, rede, Windows Update ou
                tomar erro no Vanguard/Faceit.
              </p>
            </div>
          </div>

          <div className="authority-pillars">
            {AUTHORITY_PILLARS.map((pillar) => (
              <article key={pillar.code} className="hud-panel pillar-card">
                <div className="pillar-top">
                  <span className="pillar-code">{pillar.code}</span>
                  <span className="pillar-sub">{pillar.subtitle}</span>
                </div>
                <h4>{pillar.title}</h4>
                <p>{pillar.description}</p>
              </article>
            ))}

            <div className="safety-guarantees">
              <div className="safety-pill">
                <RotateCcw size={15} className="text-green" />
                BACKUP ANTES DE TUDO
              </div>
              <div className="safety-pill">
                <ShieldCheck size={15} className="text-green" />
                ANTI-CHEATS 100% OK
              </div>
              <div className="safety-pill">
                <Eye size={15} className="text-green" />
                VOCÊ ACOMPANHA AO VIVO
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
