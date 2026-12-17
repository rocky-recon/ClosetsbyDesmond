// Drawn clothes, so the app needs no photos until there are real products to show.
// Colors use the fill attribute, not style, because the page's security policy blocks inline styles.
const LONG = 'M44 22Q60 33 76 22L96 31Q104 36 107 54L114 110 101 113 91 64 92 122Q60 127 28 122L29 64 19 113 6 110 13 54Q16 36 24 31Z'
const SHORT = 'M44 22Q60 34 76 22L98 32 113 58 97 67 90 57 91 122Q60 127 29 122L30 57 23 67 7 58 22 32Z'
const BODY = {
  tee: SHORT, polo: SHORT, shirt: LONG, sweater: LONG, jacket: LONG,
  coat: 'M43 20Q60 32 77 20L97 29Q106 34 109 54L115 106 102 109 93 66 97 138Q60 143 23 138L27 66 18 109 5 106 11 54Q14 34 23 29Z',
  pants: 'M36 26H84L91 138H67L60 60 53 138H29Z',
  shorts: 'M34 26H86L95 88 64 91 60 58 56 91 25 88Z',
  shoe: 'M15 119Q14 103 24 101L46 94Q62 110 92 113 107 116 106 130H15Z',
  boot: 'M32 70H65L67 101Q94 105 103 119L103 130H30Z',
}
const SHADE = {
  coat: 'M72 25L97 29Q106 34 109 54L115 106 102 109 93 66 97 138Q86 141 74 141Z',
  pants: 'M60 60L67 138H91L88 92Z', shorts: 'M60 58L64 91 95 88 91 62Z', shoe: 'M15 122H106V130H15Z', boot: 'M30 122H103V130H30Z',
}
const SIDE = 'M70 27L96 31Q104 36 107 54L114 110 101 113 91 64 92 122Q82 124 72 125Z'
const COLLAR = 'M44 22L60 36 76 22 80 30 68 45 60 36 52 45 40 30Z'

function Details({ shape }) {
  switch (shape) {
    case 'polo': return <path d="M60 36V62" />
    case 'shirt': return <path d="M60 36V124M70 60H84V74H70Z" />
    case 'sweater': return <path d="M42 25Q60 41 78 25M28 115Q60 120 92 115M19 106L6 103M101 106L114 103" />
    case 'jacket': return <path d="M60 36V125M34 82H52V102H34ZM68 82H86V102H68Z" />
    case 'coat': return <path d="M60 34V141M33 94L50 98M87 94L70 98" />
    case 'pants': case 'shorts': return <path d="M35 34H85M60 34V58M42 36Q42 46 36 50M78 36Q78 46 84 50" />
    case 'boot': return <path d="M62 84L72 89M63 93L75 98M30 122H103" />
    case 'shoe': return <path d="M54 102L64 97M63 107L72 101M15 122H106" />
    default: return <path d="M42 24Q60 39 78 24" />
  }
}

/** Decoration only: the name and color are always written next to it. */
export default function Garment({ piece, x }) {
  const { shape, hex } = piece
  const hung = shape !== 'shoe' && shape !== 'boot'
  return (
    <svg className="garment" viewBox="0 0 120 146" aria-hidden="true" width={x === undefined ? undefined : 120} height={x === undefined ? undefined : 146} x={x}>
      {hung && <path className="hanger" d="M60 24V13Q60 9 64 8 68 5 64 2 59 0 57 4M38 30L60 18 82 30" />}
      <path d={BODY[shape]} fill={hex} className="cloth" />
      <path d={SHADE[shape] ?? SIDE} fill="#000" opacity="0.13" />
      {['polo', 'shirt', 'jacket', 'coat'].includes(shape) && <path d={COLLAR} fill={hex} className="cloth" />}
      <g className="stitch"><Details shape={shape} /></g>
    </svg>
  )
}
