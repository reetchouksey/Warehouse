import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';

export function FaqAccordion() {
  const { ref, visible } = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="section section-surface">
      <Container>
        <div ref={ref} className={`faq-layout reveal ${visible ? 'visible' : ''}`}>
          <SectionHeader
            eyebrow="FREQUENTLY ASKED QUESTIONS"
            title="Straight answers on accuracy, privacy, and operations."
            description="Everything warehouse owners and depot leads ask before launching an on-site pilot."
          />

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 160ms ease',
                      }}
                    />
                  </button>
                  {isOpen && <p className="faq-answer">{item.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
