import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../config/brand';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="section section-bordered">
      <div className="container">
        <div className="section-header centered">
          <div className="section-kicker">
            <span className="kicker-dot" />
            DÚVIDAS FREQUENTES // ZERO ENROLAÇÃO
          </div>
          <h2 className="section-title">
            PERGUNTAS <span className="text-tactical">FREQUENTES</span>.
          </h2>
          <p className="section-subtitle">
            Respostas diretas sobre segurança, garantia, anti-cheats, notebooks e como funciona o
            atendimento sem checkout automático nesta primeira fase.
          </p>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                >
                  <span>{item.question}</span>
                  <ChevronDown size={18} />
                </button>
                {isOpen && <div className="faq-answer">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
