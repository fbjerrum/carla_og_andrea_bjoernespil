import { at, flower, repeat, svg } from './svg.ts'

export function oak(shade: string, leaves: string, highlight: string) {
  return `<ellipse cx="80" cy="185" rx="69" ry="12" fill="#316a42" opacity=".26"/>
  <g stroke="#285b43" stroke-width="4">
  <path fill="#ba7042" d="M65 122L96 117Q88 174 108 185Q86 187 78 180Q71 188 50 185Q70 169 65 122Z"/>
  <path fill="none" stroke="#834939" d="M82 144L78 171M72 154L70 166"/>
  <path fill="${shade}" d="M43 150C-6 158 -5 96 18 88Q9 48 42 40C46 -1 111 -3 117 43Q150 48 145 87C175 117 147 159 114 149Q80 175 43 150Z"/></g>
  <path fill="${leaves}" d="M14 111Q11 96 26 88Q13 52 49 46C51 2 113 7 112 54Q145 53 136 88Q152 101 142 120Q130 136 107 126Q69 156 44 125Q20 131 14 111Z"/>
  <path fill="${highlight}" d="M27 87Q21 53 54 50C57 11 102 13 107 54Q128 53 133 73Q122 91 102 83Q84 114 61 92Q43 104 27 87"/>
  <path fill="none" stroke="#d3ed72" stroke-width="8" d="M42 67l5 -4M66 43q6 -12 19 -11M69 76l5 -4"/>
  <path fill="none" stroke="#47994a" stroke-width="6" d="M40 111l5 4l6 -5M103 103l5 4l5 -6M75 120l4 3"/>`
}

export const tree = oak('#419856', '#71bd49', '#a5d94c')

export const pine = `<path fill="#346754" d="M28 87H42V121H28Z"/>
  <path fill="#398666" d="M35 1Q24 32 12 44L20 45L6 72L15 73L0 101Q35 113 70 101L55 73L64 72L50 45L58 44Z"/>
  <path fill="#67b76d" d="M35 1Q24 32 12 44L20 45Q27 46 35 40Q42 47 58 44ZM19 50L7 71Q19 79 32 68Q45 79 59 72L51 59Q35 68 19 50"/>`

export const bush = `<path fill="#287454" d="M2 50C-3 27 11 21 20 24C23 -4 60 -8 66 24C89 13 99 37 91 50Z"/>
  <path fill="#59af57" d="M3 39Q5 21 21 25Q25 1 44 3Q60 4 66 25Q84 18 91 36Q70 31 59 45Q40 27 28 42Q12 34 3 39Z"/>
  <path fill="none" stroke="#a1d451" stroke-width="6" d="M32 20l4 -4M47 13h2M12 31h3"/>`

const windowBox = `<rect width="44" height="54" rx="8" fill="#91dbec" stroke-width="4"/>
  <path d="M6 17L15 7M7 29L29 7" stroke="white" opacity=".7"/>
  <path d="M22 3V50M2 24H42" stroke="#874632" stroke-width="5"/>
  <rect x="-4" y="45" width="52" height="15" rx="4" fill="#d56841"/>
  <path fill="#4ca154" d="M0 45Q-5 30 11 37Q22 17 30 36Q50 24 44 45Z" stroke="none"/>
  ${at(9, 38, .75, flower('#ff7596'))}${at(23, 32, .7, flower())}${at(36, 40, .66, flower('#ff8090'))}`

export const house = `<ellipse cx="150" cy="238" rx="148" ry="19" opacity=".34" fill="#3a7646"/>
  <g stroke="#68382e" stroke-width="5">
  <rect x="209" y="26" width="34" height="80" fill="#ba6244"/>
  <rect x="202" y="16" width="48" height="19" rx="5" fill="#ee9561"/>
  <path d="M32 114L146 40L268 120V228Q268 237 258 237H42Q32 237 32 228Z" fill="#ffdfa0"/>
  <path d="M35 119H265V155H35" fill="#e59150" stroke="none"/>
  <path d="M45 145V229M255 145V229M38 220H260" stroke-width="10" stroke="#ac5732"/>
  <path d="M14 130L57 45Q62 34 75 34H225Q238 34 243 45L286 130Z" fill="#ed6336"/>
  ${repeat(3, i => `<path d="M${51 - i * 15} ${59 + i * 30}${'q12 14 25 0'.repeat(8 + i)}" fill="none" stroke="#bc4430" stroke-width="4"/>`)}
  <path d="M56 51L64 41H237" stroke="#ffab57" stroke-width="7" fill="none"/>
  <rect x="10" y="123" width="280" height="17" rx="7" fill="#a44832"/>
  <path d="M93 232V101L150 36L207 101V232" fill="#fff0b5" stroke="#995033" stroke-width="9"/>
  <path d="M72 109L141 24Q150 12 159 24L228 109Q235 121 215 122L150 48L85 122Q64 122 72 109Z" fill="#fa7342"/>
  <path d="M80 108L150 25L219 108" stroke="#ffb75a" stroke-width="6" fill="none"/>
  <circle cx="150" cy="97" r="23" fill="#9ae5ef" stroke-width="7"/>
  <path d="M150 78V116M130 97H170"/>
  <path fill="#399e96" d="M113 237V174C113 124 187 124 187 174V237Z" stroke-width="8"/>
  <path d="M128 173V230M150 152V230M172 173V230" stroke="#23746c" stroke-width="3"/>
  <path d="M150 187C118 169 142 155 150 168C158 155 182 169 150 187Z" fill="#ffb950" stroke-width="3"/>
  <circle cx="173" cy="202" r="6" fill="#ffd66d" stroke-width="3"/>
  <rect x="99" y="231" width="102" height="15" rx="6" fill="#cf8753"/>
  ${at(46, 159, .93, windowBox)}${at(213, 159, .93, windowBox)}</g>
  ${at(2, 210, .72, bush)}${at(230, 210, .73, bush)}`

export const bear = `<g stroke="#522f2a" stroke-width="4">
  <path fill="#9c5334" d="M45 83C31 108 21 116 18 147Q16 169 38 167H117Q150 164 119 111L99 78Z"/>
  <ellipse cx="76" cy="134" rx="34" ry="33" fill="#efb877" stroke="none"/>
  <path fill="#b6673b" d="M114 112Q141 130 134 147C128 161 96 148 105 131" />
  ${repeat(2, i => `<g transform="translate(${36 + 80 * i} 156) rotate(${i ? 26 : -26})">
    <ellipse rx="22" ry="26" fill="#b96a3c"/><ellipse cy="6" rx="13" ry="11" fill="#713c32" stroke="none"/>
    <path d="M-10 -7h0M0 -12h0M10 -7h0" stroke-width="7"/></g>`)}
  <g fill="#ae6038"><circle cx="36" cy="33" r="24"/><circle cx="124" cy="33" r="24"/></g>
  <g fill="#743b2d" stroke="none"><circle cx="36" cy="33" r="14"/><circle cx="124" cy="33" r="14"/></g>
  <path fill="#bb6e40" d="M16 69C16 34 47 17 80 17C118 17 145 38 145 75C149 132 7 129 16 69Z"/>
  <path fill="none" stroke="#df9154" stroke-width="7" d="M40 43Q49 32 68 28M77 27h3"/>
  <g fill="#35242a" stroke="none"><ellipse cx="50" cy="66" rx="6" ry="8"/><ellipse cx="109" cy="66" rx="6" ry="8"/></g>
  <path d="M48 63h0M107 63h0" stroke="white"/>
  <path d="M34 81h8M117 81h8" stroke="#ed876f" stroke-width="9"/>
  <ellipse cx="80" cy="86" rx="28" ry="23" fill="#ffd798" stroke="none"/>
  <path d="M71 91Q80 116 89 91" fill="#f6857d" stroke-width="3"/>
  <path d="M65 89Q71 96 80 87Q88 96 95 89M80 87V79" fill="#ffd798" stroke-width="3"/>
  <path d="M68 75C68 67 92 67 92 75Q80 91 68 75Z" fill="#35242a"/>
  <path d="M74 74h5" stroke="#a78068" stroke-width="3"/>
  <g transform="rotate(-32 24 116)"><rect x="7" y="84" width="37" height="59" rx="19" fill="#b9693b"/>
  <ellipse cx="25" cy="108" rx="11" ry="10" stroke="none" fill="#703b30"/>
  <path d="M16 97h0M25 93h0M34 97h0" stroke-width="6"/></g></g>`

const shrubs = [[23, 130], [85, 485], [238, 194], [300, 601], [467, 804], [699, 132],
  [751, 766], [908, 294], [1138, 572], [985, 688], [1124, 813], [24, 865]]

export function meadow(tint: string, home: boolean) {
  const path = 'M455 365 C430 550 850 584 669 993'
  return svg(1280, 960, `<rect width="1280" height="960" fill="${tint}"/>
    ${repeat(410, i => at((i * 79 + i * i * 23) % 1280, i * 239 % 960, .65 + (i % 8) * .1,
      i % 3 ? `<path d="M0 2l-4 -5M4 2l4 -7" stroke="${i % 4 ? '#51883d' : '#fcffa9'}" opacity=".33" stroke-width="3"/>`
        : '<ellipse rx="29" ry="7" fill="#e9ff83" opacity=".2"/>'))}
    ${home ? `<path d="${path}" stroke="#d9ab67" stroke-width="76" fill="none"/><path d="${path}" stroke="#f2cd83" stroke-width="68" fill="none"/>` : ''}
    ${repeat(34, i => at((i * 631) % 1280, i * 133 % 960, .55, flower(i % 2 ? '#fff5e6' : '#ffb0bc')))}
    ${shrubs.map(([x, y], i) => at(x, y, .7 + .16 * (i % 3), bush)).join('')}`)
}
