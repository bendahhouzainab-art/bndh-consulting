export default function Wave({ tone = 'blue' }: { tone?: 'blue' | 'coral' }) {
  return (
    <svg className={`wave ${tone}`} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 50C260-10 460 0 720 45s480 50 720 0" fill="none" stroke="currentColor" strokeWidth="7" />
    </svg>
  );
}
