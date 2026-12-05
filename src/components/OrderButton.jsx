export function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 7h12l1 14H5L6 7Z" />
      <path d="M9 7a3 3 0 0 1 6 0" />
    </svg>
  );
}

/** Opens the order form. */
export default function OrderButton({ label, onClick, ghost = false, className = '' }) {
  return (
    <button type="button" className={`wa${ghost ? ' ghost' : ''} ${className}`.trim()} onClick={onClick}>
      <BagIcon />
      <span>{label}</span>
    </button>
  );
}
