import './cutout.css';

/** The BNDH tennis ball, as wide as its container, with whatever sits on it as children. */
export default function TennisBall({ children }: { children: React.ReactNode }) {
  return (
    <span className="tball">
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="23.5" fill="#EDFF00" />
        <path d="M5.5 9.5c8.5 6.8 8.5 22.2 0 29M42.5 9.5c-8.5 6.8-8.5 22.2 0 29" fill="none" stroke="#C7D800" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
      {children}
    </span>
  );
}
