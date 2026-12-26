import { at, flower, svg } from './svg.ts'
import { critters } from './animals.ts'
import { weapons } from '../config/weapons.ts'

export const itemPaths = {
  coin: '<circle cx="16" cy="16" r="14" fill="#ffa625" stroke="#8e5224"/><circle cx="16" cy="15" r="10" fill="#ffd347" stroke="#fff595"/><path d="M16 8L18 13L24 14L20 18L21 23L16 20L11 23L12 18L8 14L14 13Z" fill="#e89210" stroke="none"/>',
  log: '<path fill="#bf7145" d="M5 14L18 4Q30 1 30 17L15 28Z"/><path d="M18 16L27 10M14 12L22 7"/><ellipse cx="10" cy="21" rx="8" ry="8" fill="#ffcf84"/><path d="M10 17Q15 22 10 24Q6 24 8 21" stroke="#c57e39"/>',
  flower: '<path d="M16 29V14M16 29Q2 29 2 20Q13 19 16 29Q17 20 30 20Q29 29 16 29" fill="#8ad945"/><circle cx="16" cy="12" r="11" fill="#d53e75" stroke="white" stroke-width="2"/>' + at(16, 12, 1, flower('#ff83ba')),
  gem: '<path d="M2 13L9 5H23L30 13L16 29Z" fill="#4b9ffa"/><path d="M9 13L16 5L23 13L16 27Z" fill="#92f6ff" stroke="none"/><path d="M3 13H29"/>',
  chest: '<rect x="2" y="6" width="28" height="22" rx="5" fill="#b76638"/><path d="M3 16H29M8 7V26M24 7V26" stroke="#ffc037"/><rect x="12" y="13" width="8" height="8" rx="2" fill="#ffdf43"/>',
}

export function sword(id: number, scale = 1) {
  return svg(32, 32, `<g stroke="#493333" stroke-width="1.9"><path fill="${weapons[id].color}" d="M8 18L23 3L30 2L29 9L14 24Z"/>
    <path stroke="#fff7de" d="M14 18L26 6"/><path d="M4 28L12 20" stroke-width="5"/>
    <path d="M5 17L15 27M3 27L5 29" stroke="#ffb82f" stroke-width="4"/></g>`, scale)
}

const paths = {
  ...itemPaths,
  map: '<path fill="#97df84" d="M2 6L11 2L21 6L30 2V26L21 30L11 26L2 30Z"/><path d="M11 2V26M21 6V30" stroke="#579d69"/><path d="M3 22Q9 24 14 16L29 11" stroke="#fff7cd" stroke-width="4"/><path d="M14 9l8 8M14 17l8 -8" stroke="#df5a46" stroke-width="3"/>',
  quests: '<rect x="5" y="4" width="22" height="26" rx="4" fill="#f6ba63"/><rect x="9" y="9" width="14" height="17" fill="#fffadc" stroke="none"/><rect x="11" y="2" width="10" height="6" rx="2" fill="#9cd3d6"/><path d="M11 17L15 21L21 14" stroke="#36935e" stroke-width="3"/>',
  shop: '<path fill="#ffdb8d" d="M5 10V29H27V10Z"/><path d="M12 29V20H20V29" fill="#b66d46"/><path fill="#f87d65" d="M6 4H26L31 13Q27 19 22 14Q16 19 10 14Q6 19 1 13Z"/><path d="M12 6L10 13M20 6L22 13" stroke="#fff7cc" stroke-width="4"/>',
  bag: '<rect x="11" y="2" width="10" height="9" rx="4"/><rect x="4" y="6" width="24" height="24" rx="8" fill="#e98c49"/><rect x="8" y="17" width="16" height="10" rx="3" fill="#ffc970"/><path d="M13 11H19M16 17V21"/>',
  lock: '<path d="M8 16V10A8 8 0 0 1 24 10V16" stroke-width="4"/><rect x="4" y="13" width="24" height="17" rx="4" fill="#ffc040"/><path d="M16 20V24" stroke-width="4"/>',
  play: '<path fill="currentColor" stroke="currentColor" d="M10 5L29 16L10 27Z"/>',
  sound: '<path fill="#ffa947" d="M3 11H9L17 4V28L9 21H3Z"/><path d="M22 11Q27 16 22 21M26 6Q35 16 26 26"/>',
  mute: '<path fill="#a9c1b1" d="M3 11H9L17 4V28L9 21H3Z"/><path d="M22 12l8 8M22 20l8 -8"/>',
  help: '<path d="M9 10C9 0 25 1 24 11Q24 15 16 18V20M16 26v1" stroke-width="4"/>',
  close: '<path d="M8 8L24 24M8 24L24 8" stroke-width="4"/>',
  settings: '<path fill="#93cdc2" d="M13 2H19L20 6L24 7L27 6L31 12L27 15V18L30 21L27 26L22 25L20 27L19 31H13L12 27L9 25L5 26L2 21L5 17V14L1 11L5 6L10 7L12 6Z"/><circle cx="16" cy="16" r="5.5" fill="#fff8de"/>',
  look: '<path d="M11 4Q16 11 21 4L30 9L26 17L23 15V28H9V15L6 17L2 9Z" fill="#f2859b"/><path d="M16 21C6 14 15 13 16 16C17 13 26 14 16 21" fill="#fff2a8" stroke="none"/>',
  house: '<path d="M5 14V28H27V14L16 4Z" fill="#ffd686"/><path d="M2 14L16 2L30 14L27 17L16 8L5 17Z" fill="#f97d51"/><path d="M12 28V19Q16 14 20 19V28" fill="#62bfa4"/>',
  paw: '<g fill="#ffce5d" stroke-width="1.7"><path d="M6 21Q16 4 26 21C34 33 16 26 16 26C16 26 -2 33 6 21Z"/><ellipse cx="5" cy="13" rx="3" ry="4"/><ellipse cx="12" cy="7" rx="3" ry="4"/><ellipse cx="21" cy="7" rx="3" ry="4"/><ellipse cx="28" cy="13" rx="3" ry="4"/></g>',
}

export type Icon = keyof typeof paths | keyof typeof critters

export function iconImage(name: Icon) {
  if (name === 'bear' || name === 'boar' || name === 'rabbit') return critters[name]
  return svg(32, 32, `<g fill="none" stroke="#33493f" stroke-width="2.4">${paths[name]}</g>`)
}

export function icon(name: Icon) {
  return `<span class="icon" aria-hidden="true">${iconImage(name)}</span>`
}
