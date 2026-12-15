import { ArrowRight, GraduationCap, ShieldCheck, Cpu, Laptop } from 'lucide-react';
import { TelemetryMonitor } from './TelemetryMonitor';

interface HeroSectionProps {
  onOpenDiagnosis: (presetPlan?: string) => void;
}

export function HeroSection({ onOpenDiagnosis }: HeroSectionProps) {
  return (
    <section id="topo" className="hero-section">
      <div className="container hero-grid">
        <div>
          <div className="hero-badge-row">
            <span className="hero-degree-badge">
              <GraduationCap size={14} />
              CIÊNCIA DA COMPUTAÇÃO // ENGENHARIA FPS
            </span>
            <span className="hero-beta-tag">DIAGNÓSTICO GRÁTIS</span>
          </div>

          <h1 className="hero-headline">
            SEU PC NÃO É FRACO.
            <span className="hl-accent">SÓ ESTÁ MAL CONFIGURADO.</span>
          </h1>

          <p className="hero-description">
            <strong>FPS alto no contador não significa jogo liso.</strong> Aplicamos engenharia real
            de Sistemas Operacionais, Arquitetura e Redes para elevar seu{' '}
            <strong>1% Low</strong>, travar o <strong>Frame-Time</strong> e cortar o{' '}
            <strong>Input Lag</strong> no CS2, Valorant, Fortnite e Notebooks —{' '}
            <strong>zero packs genéricos</strong> que quebram seu Windows.
          </p>

          <div className="hero-cta-row">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenDiagnosis()}
            >
              FAZER DIAGNÓSTICO GRÁTIS
              <ArrowRight size={16} />
            </button>

            <a href="#planos" className="btn btn-secondary">
              CONHECER OS 3 PLANOS
            </a>
          </div>

          <div className="hero-trust-strip">
            <div className="trust-item">
              <span className="trust-item-label">
                <ShieldCheck size={14} className="text-green" />
                100% REVERSÍVEL
              </span>
              <span className="trust-item-sub">
                Ponto de restauração obrigatório antes de qualquer clique.
              </span>
            </div>

            <div className="trust-item">
              <span className="trust-item-label">
                <Cpu size={14} className="text-tactical" />
                ZERO SCRIPTS CEGOS
              </span>
              <span className="trust-item-sub">
                Software próprio ou 1 a 1 ao vivo + BIOS com base acadêmica.
              </span>
            </div>

            <div className="trust-item">
              <span className="trust-item-label">
                <Laptop size={14} className="text-volt" />
                DESKTOP &amp; NOTEBOOK
              </span>
              <span className="trust-item-sub">
                Mais FPS, menos °C e maior vida útil da placa e bateria.
              </span>
            </div>
          </div>
        </div>

        <TelemetryMonitor />
      </div>
    </section>
  );
}
