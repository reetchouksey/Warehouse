export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  light = false,
  className = '',
}) {
  return (
    <div
      className={`section-header ${light ? 'section-header-light' : ''} ${
        action ? 'has-action' : ''
      } ${className}`.trim()}
    >
      <div className="section-header-text">
        {eyebrow && <span className="eyebrow-pill">{eyebrow}</span>}
        <h2 className="section-title">{title}</h2>
        {description && <p className="section-desc">{description}</p>}
      </div>
      {action && <div className="section-header-action">{action}</div>}
    </div>
  );
}

