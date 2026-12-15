import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

interface NavbarProps {
  onOpenDiagnosis: (presetPlan?: string) => void;
}

const NAV_ITEMS = [
  { href: '#problema', label: '1% Low' },
  { href: '#engenharia', label: 'Engenharia' },
  { href: '#jogos', label: 'Resultados' },
  { href: '#planos', label: 'Planos' },
  { href: '#comparativo', label: 'Comparativo' },
  { href: '#redes', label: 'Redes' },
  { href: '#faq', label: 'FAQ' },
];

export function Navbar({ onOpenDiagnosis }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#topo" className="brand-lockup" aria-label="VORTEX TUNE Início">
          <div className="brand-emblem-wrap">
            <img src="/assets/logo-emblem.png" alt="Emblema VORTEX TUNE" />
          </div>
          <div className="brand-wordmark">
            <span className="brand-title">
              {BRAND_CONFIG.shortName} <span>{BRAND_CONFIG.accentName}</span>
            </span>
            <span className="brand-sub">FPS ENGINEERING // LAB</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <span className="nav-status-pill" title="Atendimento direto para diagnóstico gratuito">
            <span className="live-dot" />
            DIAGNÓSTICO GRÁTIS
          </span>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onOpenDiagnosis()}
          >
            ANALISAR MEU PC
            <ArrowUpRight size={15} />
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => {
            setMenuOpen(false);
            onOpenDiagnosis();
          }}
        >
          FAZER DIAGNÓSTICO GRÁTIS
          <ArrowUpRight size={16} />
        </button>
      </div>
    </header>
  );
}
