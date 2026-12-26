import { repeat, svg } from './svg.ts'

export const pieces = [
  `<rect x="12" y="3" width="56" height="74" rx="9"/><rect x="17" y="8" width="46" height="20" rx="8" fill="#fff8dc"/>
    <rect x="10" y="27" width="60" height="40" rx="6" fill="#ed6b82"/><path d="M12 37H68" stroke="#ffd6b4" stroke-width="6"/>`,
  `<rect x="7" y="13" width="66" height="49" rx="10" fill="#6980cd"/><rect x="7" y="36" width="66" height="31" rx="9" fill="#9fb1f2"/>
    <path d="M40 38V64"/><rect x="2" y="30" width="14" height="33" rx="6" fill="#7284d2"/><rect x="64" y="30" width="14" height="33" rx="6" fill="#7284d2"/>`,
  `<rect x="19" y="5" width="42" height="47" rx="8"/><path d="M25 44V70M55 44V70" stroke-width="8"/>
    <rect x="14" y="34" width="52" height="24" rx="8" fill="#8dc172"/><path d="M29 16H51M29 25H51"/>`,
  `<path d="M14 34V65H23V34M56 34V65H65V34"/><rect x="3" y="14" width="74" height="38" rx="9"/>
    <path d="M10 27H65M18 38H71" stroke="#b77745"/>`,
  `<ellipse cx="40" cy="69" rx="22" ry="7"/><path d="M40 36V66" stroke-width="9"/>
    <path d="M24 6H56L70 41Q40 49 10 41Z" fill="#ffd343"/><path d="M31 14L24 34" stroke="white"/>`,
  `<path d="M7 13H73V67H7Z" fill="#f39da7"/><path d="M14 21H66V59H14Z" fill="#bd5a77"/>
    <path d="M20 40L40 27L60 40L40 53Z" fill="#ffd982"/>`,
  `<rect x="10" y="5" width="60" height="70" rx="5"/><rect x="16" y="11" width="48" height="58" fill="#773e37"/>
    ${repeat(8, i => `<rect x="${18 + i % 4 * 11}" y="${18 + Math.floor(i / 4) * 27}" width="10" height="21" fill="${['#6dcc96', '#fb7b6b', '#6b9ddd', '#ffdc64'][i % 4]}"/>`)}<path d="M12 40H68"/>`,
  `<path d="M40 55Q-7 53 8 19Q27 17 32 33Q17 3 40 3Q63 3 48 34Q56 12 72 19Q81 54 40 55" fill="#5dc665"/>
    <path d="M18 43H62L56 72H24Z" fill="#e5824b"/><path d="M25 51H55" stroke="#ffd58c"/>`,
  `<path d="M40 54V70" stroke-width="6"/><ellipse cx="40" cy="70" rx="23" ry="6"/>
    <path d="M40 62C-32 19 24 -11 40 19C56 -11 112 19 40 62" fill="#fd6787"/><path d="M17 24Q18 16 26 17" stroke="white" stroke-width="5"/>`,
].map(body => svg(80, 80, `<g stroke="#56342b" stroke-width="3.5" fill="#efb168">${body}</g>`, 2))

export const room = svg(960, 740, `<rect x="6" y="6" width="948" height="728" rx="30" fill="#93583e" stroke="#48352f" stroke-width="12"/>
  <rect x="32" y="25" width="896" height="635" rx="10" fill="#ffefa9"/>
  ${repeat(13, i => `<path d="M${50 + i * 70} 30V200" stroke="#fdd989" stroke-width="15"/>`)}
  ${repeat(2, i => `<g transform="translate(${170 + i * 480} 45)" stroke="#91492f" stroke-width="9">
    <rect width="140" height="91" rx="8" fill="#8be1f5"/><path d="M70 0V91M0 46H140M-10 93H150"/>
    <path d="M-16 -7H36L12 53L30 84H-16ZM156 -7H104L128 53L110 84H156Z" fill="#f2816c"/></g>`)}
  ${repeat(10, i => `<rect x="32" y="${164 + i * 52}" width="896" height="52" fill="${i % 2 ? '#e9a963' : '#f7ba74'}" stroke="#c6814c" stroke-width="2"/>
    ${repeat(4, j => `<path d="M${100 + j * 213 + i % 2 * 86} ${164 + i * 52}v52" stroke="#c6814c" stroke-width="3"/>`)}`)}
  <path d="M394 738V641H566V738" fill="#84cc83" stroke="#885238" stroke-width="8"/>
  <path d="M447 673L480 700L513 673" fill="none" stroke="#fff5b2" stroke-width="12"/>`)
