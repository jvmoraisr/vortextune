import { useEffect, useState } from 'react';
import { X, MessageCircle, Copy, Check, Terminal } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsAppUrl } from '../config/brand';

interface DiagnosisModalProps {
  open: boolean;
  presetPlan?: string;
  presetMachine?: string;
  onClose: () => void;
}

const MACHINE_OPTIONS = ['PC Desktop', 'Notebook Gamer / Comum'];
const GAME_OPTIONS = ['CS2', 'Valorant', 'Fortnite', 'Outro / Vários'];
const PLAN_OPTIONS = [
  'Diagnóstico Grátis (quero recomendação)',
  'Vortex Engine (Software Guiado — R$ 59)',
  'Otimização Express 1 a 1 (R$ 149)',
  'Otimização Pro + BIOS/RAM (R$ 269)',
];
const PAIN_OPTIONS = [
  'FPS oscilando / 1% Low caindo',
  'Mira pesada / Input Lag',
  'Aquecimento (85°C+) / Notebook travado',
  'Quero o máximo no competitivo',
];

export function DiagnosisModal({
  open,
  presetPlan,
  presetMachine,
  onClose,
}: DiagnosisModalProps) {
  const [machine, setMachine] = useState(MACHINE_OPTIONS[0]);
  const [game, setGame] = useState(GAME_OPTIONS[0]);
  const [plan, setPlan] = useState(PLAN_OPTIONS[0]);
  const [pain, setPain] = useState(PAIN_OPTIONS[0]);
  const [specs, setSpecs] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (presetPlan) {
      const matched = PLAN_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(presetPlan.toLowerCase().slice(0, 12))
      );
      setPlan(matched ?? presetPlan);
    } else {
      setPlan(PLAN_OPTIONS[0]);
    }

    if (presetMachine && presetMachine.toLowerCase().includes('notebook')) {
      setMachine(MACHINE_OPTIONS[1]);
      setPain(PAIN_OPTIONS[2]);
    } else {
      setMachine(MACHINE_OPTIONS[0]);
    }
    setCopied(false);
  }, [open, presetPlan, presetMachine]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const ticketText = [
    `Olá VORTEX TUNE! Quero fazer meu Diagnóstico Gratuito:`,
    `• Máquina: ${machine}`,
    `• Jogo principal: ${game}`,
    `• Interesse: ${plan}`,
    `• Principal dor: ${pain}`,
    specs.trim() ? `• Config (CPU/GPU/RAM): ${specs.trim()}` : `• Config: (posso mandar print no chat)`,
  ].join('\n');

  const whatsappLink = buildWhatsAppUrl(ticketText);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(ticketText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="diagnosis-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <span className="font-mono text-tactical" style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.12em', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Terminal size={13} />
              DIAGNÓSTICO GRATUITO // SEM COMPROMISSO
            </span>
            <h3
              id="diagnosis-modal-title"
              className="font-display"
              style={{ fontSize: 34, fontWeight: 900, lineHeight: 0.98, marginTop: 6 }}
            >
              MONTE SEU TICKET DE ANÁLISE
            </h3>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Fechar janela"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="form-group">
          <span className="form-label">1. Tipo de máquina</span>
          <div className="chip-select-row">
            {MACHINE_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`chip-option ${machine === opt ? 'selected' : ''}`}
                onClick={() => setMachine(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <span className="form-label">2. Jogo principal</span>
          <div className="chip-select-row">
            {GAME_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`chip-option ${game === opt ? 'selected' : ''}`}
                onClick={() => setGame(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <span className="form-label">3. Plano de interesse</span>
          <div className="chip-select-row">
            {PLAN_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`chip-option ${plan === opt ? 'selected' : ''}`}
                onClick={() => setPlan(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <span className="form-label">4. Principal sintoma hoje</span>
          <div className="chip-select-row">
            {PAIN_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                className={`chip-option ${pain === opt ? 'selected' : ''}`}
                onClick={() => setPain(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="pc-specs-input" className="form-label">
            5. Sua configuração (opcional)
          </label>
          <input
            id="pc-specs-input"
            type="text"
            className="form-input"
            placeholder="Ex: Ryzen 5 5600, RTX 3060, 16GB RAM (ou modelo do notebook)"
            value={specs}
            onChange={(e) => setSpecs(e.target.value)}
          />
        </div>

        <div className="ticket-preview">{ticketText}</div>

        <div className="modal-actions">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-whatsapp btn-block"
          >
            <MessageCircle size={16} />
            ENVIAR NO WHATSAPP
          </a>

          <button
            type="button"
            className="btn btn-secondary btn-block"
            onClick={handleCopy}
          >
            {copied ? <Check size={16} className="text-green" /> : <Copy size={16} />}
            {copied ? 'COPIADO PRO DIRECT!' : `COPIAR P/ ${BRAND_CONFIG.handle}`}
          </button>
        </div>
      </div>
    </div>
  );
}
