/* Motif SVG unik per project — murni dekoratif, tidak menggantikan screenshot asli. */
const C = 'currentColor'

const art = {
  shop: (
    <>
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
        <rect key={`${r}${c}`} x={40 + c * 80} y={30 + r * 62} width="66" height="50" rx="8" fill="none" stroke={C} strokeOpacity={c === 1 && r === 1 ? 1 : 0.3} strokeWidth="1.5" />
      )))}
      <rect x="120" y="92" width="66" height="50" rx="8" fill={C} fillOpacity="0.18" />
      <circle cx="320" cy="200" r="18" fill={C} /><path d="M312 200h16M320 192v16" stroke="#0B0D0D" strokeWidth="2" />
    </>
  ),
  books: (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect key={i} x={50 + i * 34} y={200 - (60 + ((i * 37) % 70))} width="26" height={60 + ((i * 37) % 70)} rx="3" fill={i % 3 === 0 ? C : 'none'} fillOpacity={i % 3 === 0 ? 0.25 : 1} stroke={C} strokeOpacity="0.6" strokeWidth="1.5" />
      ))}
      <path d="M40 200h330" stroke={C} strokeWidth="2" />
    </>
  ),
  landing: (
    <>
      <rect x="40" y="26" width="320" height="208" rx="14" fill="none" stroke={C} strokeOpacity="0.5" strokeWidth="1.5" />
      <path d="M40 54h320" stroke={C} strokeOpacity="0.5" />
      <circle cx="60" cy="40" r="4" fill={C} /><circle cx="76" cy="40" r="4" fill={C} fillOpacity=".5" /><circle cx="92" cy="40" r="4" fill={C} fillOpacity=".25" />
      <rect x="64" y="80" width="170" height="16" rx="4" fill={C} /><rect x="64" y="104" width="120" height="16" rx="4" fill={C} fillOpacity=".4" />
      <rect x="64" y="140" width="76" height="26" rx="13" fill={C} fillOpacity=".25" stroke={C} />
      <circle cx="292" cy="130" r="42" fill="none" stroke={C} strokeWidth="1.5" strokeDasharray="4 6" />
    </>
  ),
  social: (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${50 + i * 8}, ${34 + i * 64})`}>
          <circle cx="16" cy="16" r="14" fill={C} fillOpacity={0.9 - i * 0.25} />
          <rect x="42" y="4" width={170 - i * 20} height="10" rx="5" fill={C} fillOpacity=".7" />
          <rect x="42" y="22" width={240 - i * 30} height="8" rx="4" fill={C} fillOpacity=".3" />
        </g>
      ))}
      <path d="M330 190c0-12 14-18 14-30a14 14 0 0 0-28 0c0 12 14 18 14 30Z" transform="translate(-4 -10)" fill={C} />
    </>
  ),
  portfolio: (
    <>
      <text x="44" y="150" fontSize="130" fontWeight="800" fill="none" stroke={C} strokeWidth="1.5" strokeOpacity=".7" fontFamily="Manrope, sans-serif" letterSpacing="-6">V1</text>
      <path d="M44 190h312M44 206h200" stroke={C} strokeOpacity=".4" strokeWidth="2" />
      <circle cx="330" cy="70" r="24" fill={C} fillOpacity=".2" stroke={C} />
    </>
  ),
  village: (
    <>
      {[[60, 130, 70], [150, 100, 90], [260, 120, 80]].map(([x, y, w], i) => (
        <g key={i}>
          <path d={`M${x} ${y + 50}V${y + 90}H${x + w}V${y + 50}L${x + w / 2} ${y}Z`} fill={i === 1 ? C : 'none'} fillOpacity={i === 1 ? 0.2 : 1} stroke={C} strokeWidth="1.5" strokeOpacity=".8" />
          <rect x={x + w / 2 - 8} y={y + 62} width="16" height="28" fill={C} fillOpacity=".5" />
        </g>
      ))}
      <path d="M30 222h340" stroke={C} strokeWidth="2" /><circle cx="330" cy="50" r="20" fill="none" stroke={C} />
    </>
  ),
  reserve: (
    <>
      {[...Array(21)].map((_, i) => {
        const c = i % 7, r = Math.floor(i / 7)
        const on = i === 9 || i === 10 || i === 16
        return <rect key={i} x={44 + c * 46} y={44 + r * 56} width="38" height="46" rx="8" fill={on ? C : 'none'} fillOpacity={on ? 0.3 : 1} stroke={C} strokeOpacity={on ? 1 : 0.3} strokeWidth="1.5" />
      })}
      <rect x="44" y="20" width="120" height="10" rx="5" fill={C} />
    </>
  ),
  vote: (
    <>
      <rect x="56" y="64" width="290" height="140" rx="12" fill="none" stroke={C} strokeOpacity=".6" strokeWidth="1.5" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(80, ${86 + i * 38})`}>
          <rect width="22" height="22" rx="5" fill={i === 1 ? C : 'none'} stroke={C} strokeWidth="1.5" />
          {i === 1 && <path d="M5 11l5 5 8-10" stroke="#0B0D0D" strokeWidth="2.5" fill="none" />}
          <rect x="38" y="6" width={150 - i * 20} height="10" rx="5" fill={C} fillOpacity=".5" />
          <rect x="210" y="6" width={20 + (i === 1 ? 24 : 0) * 2} height="10" rx="5" fill={C} fillOpacity={i === 1 ? 1 : 0.3} />
        </g>
      ))}
      <path d="M170 64V40h62v24" fill="none" stroke={C} strokeWidth="2" />
    </>
  ),
  ticket: (
    <>
      <path d="M40 70h320v40a14 14 0 0 0 0 28v40H40v-40a14 14 0 0 0 0-28Z" fill="none" stroke={C} strokeWidth="1.5" strokeOpacity=".8" />
      <path d="M270 70v108" stroke={C} strokeDasharray="5 6" strokeOpacity=".6" />
      {[...Array(25)].map((_, i) => {
        const c = i % 5, r = Math.floor(i / 5)
        return (i * 7) % 3 !== 0 ? <rect key={i} x={286 + c * 12} y={90 + r * 12} width="9" height="9" fill={C} /> : null
      })}
      <rect x="64" y="94" width="130" height="16" rx="4" fill={C} /><rect x="64" y="120" width="90" height="10" rx="4" fill={C} fillOpacity=".4" />
      <rect x="64" y="150" width="150" height="10" rx="4" fill={C} fillOpacity=".25" />
    </>
  ),
}

export default function ProjectVisual({ variant, className = '' }) {
  return (
    <svg viewBox="0 0 400 260" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid slice" className={className}>
      {art[variant]}
    </svg>
  )
}
