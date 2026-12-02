import {
  ArrowRight,
  Box,
  Camera,
  Cpu,
  Database,
  Eye,
  ScanFace,
  ScanLine,
  Search,
} from 'lucide-react';
import { WORKS_WITH } from '../data/landingContent';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Container } from './Container';
import { SectionHeader } from './SectionHeader';

const STACK_ICONS = [Camera, Box, Eye, Cpu, ScanLine, ScanFace, Search, Database];

export function WorksWithStrip() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="integrations"
      className="section section-canvas section-tiles"
      aria-label="Warehouse workflow coverage"
    >
      <Container>
        <div ref={ref} className={`reveal ${visible ? 'visible' : ''}`}>
          <SectionHeader
            eyebrow="OPERATIONAL COVERAGE"
            title="Built for every part of your warehouse workflow"
            action={
              <a className="section-action-link" href="#how-it-works">
                <span>See deployment workflow</span>
                <ArrowRight size={14} />
              </a>
            }
          />

          <div className="reference-tiles-row">
            {WORKS_WITH.map((item, idx) => {
              const Icon = STACK_ICONS[idx % STACK_ICONS.length];
              return (
                <div key={item.name} className="tile-card">
                  <span className="tile-icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <strong className="tile-name">{item.name}</strong>
                  <span className="tile-note">{item.note}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
