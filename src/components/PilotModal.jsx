import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, X } from 'lucide-react';

export function PilotModal({ isOpen, initialPlan, onClose }) {
  const [name, setName] = useState('');
  const [warehouse, setWarehouse] = useState('');
  const [contact, setContact] = useState('');
  const [plan, setPlan] = useState(initialPlan || 'Enterprise Site Pilot');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPlan(initialPlan || 'Enterprise Site Pilot');
  }, [initialPlan]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pilot-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) handleClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div className="modal-header-text">
            <h3 id="pilot-modal-title">Request a Warehouse Site Pilot</h3>
            <p>Our deployment team will review your warehouse setup and follow up within 24 hours.</p>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close modal"
            onClick={handleClose}
          >
            <X size={16} />
          </button>
        </div>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '24px 8px' }}>
            <CheckCircle2
              size={44}
              color="var(--accent)"
              style={{ marginInline: 'auto', marginBottom: 14 }}
            />
            <h4 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8, color: 'var(--ink-primary)' }}>
              Pilot Request Received
            </h4>
            <p style={{ margin: '0 0 22px', fontSize: 14, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
              Thank you, <strong>{name || 'Warehouse Lead'}</strong>. Your request for{' '}
              <strong>{plan}</strong>
              {warehouse ? ` at ${warehouse}` : ''} has been scheduled with our onboarding team.
            </p>
            <button
              type="button"
              className="modal-submit-btn"
              style={{ maxWidth: 200, marginInline: 'auto' }}
              onClick={handleClose}
            >
              Done
            </button>
          </div>
        ) : (
          <form
            className="modal-form"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="modal-form-row">
              <div className="modal-field">
                <label htmlFor="modal-name">Your name</label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  placeholder="e.g., Rajesh Verma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label htmlFor="modal-contact">Work email or phone</label>
                <input
                  id="modal-contact"
                  type="text"
                  required
                  placeholder="e.g., rajesh@depot.in"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                />
              </div>
            </div>

            <div className="modal-form-row">
              <div className="modal-field">
                <label htmlFor="modal-wh">Warehouse / depot location</label>
                <input
                  id="modal-wh"
                  type="text"
                  required
                  placeholder="e.g., Mandideep Depot, Bhopal"
                  value={warehouse}
                  onChange={(e) => setWarehouse(e.target.value)}
                />
              </div>

              <div className="modal-field">
                <label htmlFor="modal-plan">Deployment option</label>
                <select
                  id="modal-plan"
                  value={plan}
                  onChange={(e) => setPlan(e.target.value)}
                >
                  <option value="Enterprise Site Pilot">Enterprise Site Pilot</option>
                  <option value="Standard Depot Edition">Standard Depot Edition</option>
                </select>
              </div>
            </div>

            <div className="modal-field">
              <label htmlFor="modal-notes">
                <span>Loading bay &amp; depot notes</span>
                <span className="opt-tag">Optional</span>
              </label>
              <textarea
                id="modal-notes"
                rows={2}
                placeholder="Number of loading bays, entry gates, or specific godown requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div className="modal-submit-wrap">
              <button type="submit" className="modal-submit-btn">
                <span>Submit Pilot Request</span>
                <ArrowRight size={16} />
              </button>
              <div className="modal-trust-note">
                <ShieldCheck size={14} color="#10b981" />
                <span>Confidential site assessment with direct specialist response</span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
