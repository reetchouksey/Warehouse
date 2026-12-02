import { BRAND } from '../data/landingContent';

export function BrandMark({ href = '#top', onClick }) {
  return (
    <a className="brand-link" href={href} onClick={onClick} aria-label="CargoProof home">
      <span className="brand-emblem" aria-hidden="true">
        <svg viewBox="0 0 44 48" width="32" height="35" fill="none">
          <g transform="translate(5 7.4) skewY(-8)">
            <rect width="34" height="38" rx="9" fill="#386cf0" />
            <rect x="9.5" y="10.5" width="15" height="17" rx="2" fill="none" stroke="white" strokeWidth="2" />
            <rect x="15.5" y="16.5" width="12" height="14" rx="2" fill="none" stroke="#a6c0ff" strokeWidth="2" />
          </g>
        </svg>
      </span>
      <span className="brand-text">
        <span className="brand-name">{BRAND.name}</span>
        <span className="brand-sub">WAREHOUSE VERIFICATION</span>
      </span>
    </a>
  );
}
