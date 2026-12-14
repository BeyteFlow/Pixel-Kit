export default function Gift({ className = 'gift' }) {
  return (
    <svg className={className} viewBox="0 0 80 74" aria-hidden="true">
      <ellipse cx="40" cy="69" rx="24" ry="4" fill="rgba(0,0,0,.45)" />
      <rect x="10" y="30" width="60" height="38" rx="3" fill="#ecefef" />
      <rect x="42" y="30" width="28" height="38" rx="3" fill="#c9cece" />
      <rect x="33" y="30" width="14" height="38" fill="#a8d92f" />
      <rect x="6" y="20" width="68" height="13" rx="2.5" fill="#f6f8f8" />
      <rect x="44" y="20" width="30" height="13" fill="#d5dada" />
      <rect x="33" y="20" width="14" height="13" fill="#93c026" />
      <path d="M40 22c-6-12-20-9-17-1 2 5 12 3 17 1Z" fill="#b7e63f" />
      <path d="M40 22c6-12 20-9 17-1-2 5-12 3-17 1Z" fill="#9ed32a" />
      <circle cx="40" cy="21" r="3.4" fill="#d9ff8a" />
      <g className="gift-sparks">
        <circle cx="9" cy="12" r="1.4" />
        <circle cx="68" cy="9" r="1.1" />
        <circle cx="75" cy="31" r="1.5" />
        <circle cx="5" cy="36" r="1.2" />
        <circle cx="24" cy="5" r="1" />
        <circle cx="58" cy="3" r="1.3" />
      </g>
    </svg>
  );
}
