import { initialLook, type Look } from '../config/character.ts'
import { character } from './character.ts'
import { bear, bush, house, pine, tree } from './landscape.ts'
import { at, flower, repeat, svg } from './svg.ts'

const cloud = `<path d="M2 44Q1 25 24 25C32 -6 86 -7 95 23Q118 10 131 38Q156 34 160 48Q164 54 145 54H17Q1 54 2 44" fill="#fffef1"/>`
const sprig = `<path d="M0 2Q-12 -38 -27 -32Q-35 -17 0 2Q-5 -55 12 -47Q27 -38 0 2Q18 -34 33 -22Q40 -8 0 2" fill="#4aab58"/>`
const butterfly = `<path fill="#ffbb32" stroke="#c26b2c" stroke-width="2" d="M0 0C-35 -52 -36 4 -14 4Q-10 26 0 4Q14 25 15 4C42 0 25 -40 0 0Z"/><path d="M0 -3V10" stroke="#663039" stroke-width="5"/>`

const panorama = svg(1440, 880, `<defs>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#65ceef"/><stop offset=".57" stop-color="#c4f4ef"/><stop offset="1" stop-color="#fff9c9"/></linearGradient>
  <linearGradient id="field" x2="0" y2="1"><stop stop-color="#cde960"/><stop offset=".65" stop-color="#91d849"/><stop offset="1" stop-color="#63be53"/></linearGradient></defs>
  <path fill="url(#sky)" d="M0 0H1440V560H0Z"/>
  <circle cx="196" cy="164" r="94" fill="#fff7bc" opacity=".22"/><circle cx="196" cy="164" r="73" fill="#fff6b8" opacity=".38"/>
  <circle cx="196" cy="164" r="59" fill="#ffec89" stroke="#fff5bc" stroke-width="7"/>
  ${at(-25, 160, 1.62, cloud)}${at(280, 76, .71, cloud)}${at(1084, 105, 1.3, cloud)}${at(1240, 220, 1.65, cloud)}
  ${at(338, 255, 1.12, cloud)}${at(948, 292, 1.5, cloud)}${at(567, 326, .89, cloud)}
  <path stroke="#428da2" stroke-width="4" fill="none" d="M1023 92q11 -3 17 9q2 -12 13 -16M1060 71q8 -2 12 5q4 -10 12 -9M294 191q8 -1 12 7q5 -10 14 -10"/>
  <path fill="#8cd3d4" d="M0 430L197 248Q224 214 246 239L365 362L456 291Q474 269 491 289L689 440L958 251Q982 227 1009 259L1100 333L1212 185Q1237 157 1255 190L1440 365V500H0Z"/>
  <path fill="#e4fff6" d="M174 269L197 248Q224 214 246 239L299 294L245 273L226 286L204 266ZM1144 275L1212 185Q1237 157 1255 190L1326 274L1262 248L1238 263L1209 238Z"/>
  <path fill="#56bca8" d="M0 350Q234 281 529 414Q686 334 956 391Q1193 280 1440 360V537H0Z"/>
  ${repeat(44, i => at(i * 34 - 20, 359 + 30 * Math.sin(i * .28) + i * 17 % 39, .5 + i % 5 * .09, pine))}
  <path d="M0 433Q308 393 729 458Q1010 382 1440 437V590H0Z" fill="#91d658"/>
  <path d="M0 484Q259 379 807 481Q1120 420 1440 468V880H0Z" fill="url(#field)"/>
  <path fill="#f7d480" d="M811 442C1142 534 559 493 951 664L805 682C482 493 1095 550 811 442Z"/>
  ${repeat(130, i => at(i * 223 % 1440, 480 + i * 131 % 400, .45 + i % 6 * .15,
    i % 3 ? `<path d="M-8 0l-4 -6M0 1v-11M9 0l5 -5" fill="none" stroke="#459e4f" stroke-width="4" opacity=".46"/>`
      : '<ellipse rx="42" ry="6" fill="#e6fb75" opacity=".46"/>'))}
  ${repeat(26, i => at((i * 313) % 1470, 537 + i * 121 % 313, .5 + i % 4 * .26, flower(i % 2 ? '#fffbe5' : '#ff93a1')))}
  ${at(880, 418, .8, tree)}${at(919, 480, .92, bush)}
  ${at(410, 360, .95, tree)}${at(1010, 317, 1.3, tree)}${at(1178, 254, 1.74, tree)}
  ${at(-149, 130, 2.85, tree)}${at(1244, 102, 3.1, tree)}
  ${repeat(7, i => at(53 + i * 79, 505, 1, `<path d="M0 19H79V32H0ZM0 49H79V62H0ZM-8 72V2L0 -6L9 2V72Z" fill="#ffe7a9" stroke="#b87542" stroke-width="3"/>`))}
  ${at(-55, 534, 2.3, bush)}${at(1242, 548, 2.65, bush)}${at(1397, 440, 2.95, bush)}
  <g class="flutter">${at(493, 484, .75, butterfly, -15)}${at(984, 442, .77, butterfly, 22)}</g>
  <path d="M0 715Q172 656 512 836Q640 880 920 835Q1221 713 1440 724V880H0Z" fill="#62be4a"/>
  ${repeat(2, i => `<g transform="translate(${1440 * i} 0) scale(${i ? -1 : 1} 1)">
    ${at(-60, 658, 3.1, bush)}${at(110, 752, 2.9, bush)}${at(273, 805, 2.3, bush)}
    ${repeat(7, j => at(j * 66, 835 + Math.sin(j * 2) * 35, 1 + j % 4 * .43, sprig, j * 11 - 30))}
    ${at(68, 750, 2.55, flower('#ff858c'))}${at(134, 794, 1.64, flower())}${at(212, 837, 2.1, flower('#ffab54'))}
    ${at(331, 801, 1.55, flower())}${at(407, 847, 1, flower('#ff91b5'))}</g>`)}
  `).replace('<svg ', '<svg preserveAspectRatio="none" ')

export function cover(look: Look) {
  return `<div class="panorama">${panorama}</div>
    <div class="illustration cottage">${svg(300, 260, house)}</div>
    <div class="illustration teddy">${svg(160, 185, bear)}</div>
    <div class="illustration friend">${character({ ...initialLook, hair: 1, skin: 0, style: 1, shirt: 2, extra: 2, shoes: 2, ornament: 2 })}</div>
    <div class="illustration hero">${character(look)}</div>`
}
