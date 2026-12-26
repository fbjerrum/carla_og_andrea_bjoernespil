import { choices, type Feature, type Look } from '../config/character.ts'
import { at, flower, repeat, svg } from './svg.ts'

export function character(look: Look) {
  const color = (key: Feature) => choices[key][look[key] + 1]
  const hair = color('hair')
  const skin = color('skin')
  const shirt = color('shirt')
  const pants = color('pants')
  const locks = [
    '', '<rect x="15" y="42" width="90" height="76" rx="21"/>',
    '<circle cx="26" cy="32" r="20"/><circle cx="94" cy="32" r="20"/>',
    repeat(9, i => `<circle cx="${60 - 42 * Math.cos(i * .49)}" cy="${57 - 33 * Math.sin(i * .49)}" r="16"/>`),
    '<path d="M84 21Q120 3 110 60Q106 86 119 97Q71 101 84 21"/>',
  ][look.style]
  const eye = look.shape === 1
    ? `<path d="M-6 0Q0 -10 6 0" fill="none" stroke="${color('eyes')}" stroke-width="4"/>`
    : `<g transform="scale(${look.shape === 2 ? 1.25 : 1})"><ellipse rx="5.6" ry="7.8" fill="${color('eyes')}" stroke-width="1.5"/>
      <ellipse cy="-2" rx="4.5" ry="5" fill="#31232e" stroke="none"/><circle cx="-2" cy="-4" r="2.3" fill="white" stroke="none"/></g>`
  const extra = [
    '', `<path fill="${shirt}" d="M39 101H81L94 134Q62 146 26 134Z"/><path stroke="white" stroke-width="3" fill="none" d="M34 131Q60 138 86 131"/>`,
    `<path fill="${pants}" d="M40 89H48V105H72V89H80L85 128H35Z"/><path stroke="#ffe797" stroke-width="5" d="M46 110h0M74 110h0"/>`,
    '<path fill="#ffc641" d="M70 89L96 108L86 117L60 93Z"/><rect x="35" y="84" width="50" height="14" rx="7" fill="#ff993b"/>',
  ][look.extra]
  const ornament = [
    '', at(91, 36, 1.25, flower(), 10),
    '<path fill="#fc6382" d="M90 31Q66 11 73 39L90 35Q109 54 107 26Z"/><circle fill="#ffe191" cx="90" cy="34" r="6"/>',
    '<path fill="#ffd849" d="M40 24L36 5L51 15L60 2L69 15L84 5L80 24Z"/><circle cx="60" cy="16" r="4" fill="#f65e74"/>',
  ][look.ornament]
  return svg(120, 160, `<g stroke="#492e30" stroke-width="3">
    <g fill="${hair}">${locks}<rect x="13" y="18" width="94" height="74" rx="36"/></g>
    <path fill="${pants}" d="M38 117H82V148H64L60 132L56 148H38Z"/>
    <g fill="${color('shoes')}"><rect x="31" y="141" width="25" height="15" rx="7"/><rect x="64" y="141" width="25" height="15" rx="7"/>
    <path stroke="#fff0cc" d="M36 152H51M69 152H84"/></g>
    <g fill="${skin}"><circle cx="24" cy="114" r="8"/><circle cx="96" cy="114" r="8"/></g>
    <path fill="${shirt}" d="M45 84Q28 85 18 105L30 114L39 106L36 123Q60 128 84 123L81 106L90 114L102 105Q92 85 75 84Z"/>
    ${extra}
    <path fill="#ffed87" stroke="none" d="M60 102C52 93 44 105 60 114C76 105 68 93 60 102"/>
    <g fill="${skin}"><circle cx="19" cy="67" r="9"/><circle cx="101" cy="67" r="9"/>
    <rect x="20" y="31" width="80" height="63" rx="31"/></g>
    <path fill="${hair}" d="M17 61Q6 16 59 15Q109 14 103 61Q83 58 70 36Q58 54 32 56L39 48Q27 58 17 61Z"/>
    ${look.style === 3 ? `<g fill="${hair}" stroke="none">${repeat(5, i => `<circle cx="${28 + i * 16}" cy="${43 - 5 * Math.sin(i * .8)}" r="13"/>`)}</g>` : ''}
    <path d="M30 34Q40 24 52 25M59 24h3" stroke="#fff3bc" opacity=".4" stroke-width="5"/>
    ${at(42, 65, 1, eye)}${at(78, 65, 1, eye)}
    <g fill="#f56968" opacity=".54" stroke="none"><ellipse cx="32" cy="75" rx="7" ry="4"/><ellipse cx="88" cy="75" rx="7" ry="4"/></g>
    <path d="M53 77Q60 86 67 77" fill="#f7847c" stroke-width="2.5"/>${ornament}</g>`, 2)
}
