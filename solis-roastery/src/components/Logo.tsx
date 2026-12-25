export default function Logo({ light = false }: { light?: boolean }) {
  const stroke = light ? '#FAF7F1' : '#2C1D17';
  const accent = '#B77D4E';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.65rem' }}>
      <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <circle cx="18" cy="18" r="16" stroke={stroke} strokeWidth="1.6" />
        <path
          d="M11 21C11 16.5 14 13 18 13C22 13 25 16.5 25 21"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M9 21H27" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M18 8V10.5" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <strong
          style={{
            fontFamily: 'var(--font-serif), Georgia, serif',
            fontSize: '1.25rem',
            letterSpacing: '0.06em',
            fontWeight: 400
          }}
        >
          SOLIS
        </strong>
        <small
          style={{
            fontSize: '0.56rem',
            letterSpacing: '0.24em',
            opacity: 0.78,
            marginTop: '2px'
          }}
        >
          ROASTERY
        </small>
      </span>
    </span>
  );
}
