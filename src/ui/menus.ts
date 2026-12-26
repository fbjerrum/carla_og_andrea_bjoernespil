import { icon, sword } from '../art/icons.ts'
import { items, regions, width, height, type Item } from '../config/regions.ts'
import { quests } from '../config/quests.ts'
import { weapons } from '../config/weapons.ts'
import { houseDoor, regionAt, type GameState } from '../systems/game.ts'
import { furniture } from '../config/furniture.ts'
import { pieces } from '../art/furniture.ts'
import { foodLevel } from '../config/progression.ts'

export function wallet(state: GameState) {
  return `<span class="wallet" aria-label="${state.coins} mønter">${icon('coin')}${state.coins}</span>`
}

export function worldMap(state: GameState) {
  const p = state.inside ? houseDoor : state.position
  return `<div class="map">${regions.map(({ name, col, row, cost, tint }, i) => {
    const open = state.unlocked.includes(i)
    const here = regionAt(p) === i
    return `<button class="region" style="--tint:${open ? tint : '#dedfca'};grid-area:${row + 1}/${col + 1}"
      data-action="travel" data-id="${i}" ${!open && state.coins < cost ? 'disabled' : ''}>
      ${i === 0 ? `<span class="marker" style="left:${houseDoor.x * 100 / width}%;top:${houseDoor.y * 100 / height}%">${icon('house')}</span>` : ''}
      ${here ? `<span class="marker pin" style="left:${p.x % width * 100 / width}%;top:${p.y % height * 100 / height}%"></span>` : ''}
      ${open ? '' : icon('lock')}<b>${name}</b><span>${open ? (here ? 'Til midten' : 'Rejs hertil') : `Køb · ${cost} ${icon('coin')}`}</span>
    </button>`
  }).join('')}</div><footer>Den røde prik er dig. Tryk på et område for at rejse.</footer>`
}

export function questList(state: GameState) {
  const last = state.completed.slice(-3).reverse()
  return `<div class="stack"><h3>I gang</h3>${state.active.map(({ id, count }) => {
    const q = quests[id]
    return `<article>${icon(q.target)}<div><h3>${q.title}</h3>${q.description}
      <div class="row"><progress value="${count}" max="${q.goal}"></progress>${count}/${q.goal}</div></div>
      <span class="wallet">${icon('coin')}${q.reward}</span></article>`
  }).join('')}<p>Du får automatisk din belønning.</p>
    <h3>Klaret · ${state.completed.length}</h3>
    ${last.length ? `<p>Senest: ${last.map(id => quests[id].title).join(' · ')}</p>` : ''}</div>`
}

export function backpack(state: GameState) {
  return `<div class="stack"><article>${icon('bear')}<div><h3>Mad · ${state.food}</h3>
    ${state.level < foodLevel ? `Fra niveau ${foodLevel} giver bjørne mad.` : 'En portion giver op til 2 hjerter.'}</div>
    <button data-action="eat" ${state.food > 0 && state.health < 5 ? '' : 'disabled'}>Spis</button></article>
    <h3>Dine fund i alt</h3>${(Object.keys(items) as Item[]).map(key =>
    `<article>${icon(key)}<div>${items[key].name}</div>× ${state.bag[key]}</article>`).join('')}</div>`
}

export function swords(state: GameState, shop: boolean) {
  return `<div class="stack">${shop ? '<button data-action="furniture">Se møbler og pynt</button>' : ''}${weapons.map((w, i) => {
    const owned = state.weapons.includes(i)
    if (!shop && !owned) return ''
    const locked = state.level < w.level
    return `<article><span class="icon">${sword(i)}</span><div><h3>${w.name}</h3>
      <small>Niveau ${w.level} · Skade ${w.damage}<br>Rækkevidde ${w.range} · ${(1000 / w.delay).toFixed(1).replace('.', ',')} slag/s</small></div>
      <button data-action="equip" data-id="${i}" ${i === state.weapon || !owned && (locked || state.coins < w.price) ? 'disabled' : ''}>
      ${owned ? (i === state.weapon ? 'Valgt' : 'Brug') : `${locked ? icon('lock') : ''}${w.price}${icon('coin')}`}</button></article>`
  }).join('')}${shop ? '' : '<button data-action="shop">Køb sværd i butikken</button>'}</div>`
}

export function furnishings(state: GameState) {
  return `<div class="stack"><button data-action="build">Mit lager · ${state.pieces.length}</button>
    ${furniture.map(({ name, price, outside }, i) => `<article><span class="icon">${pieces[i]}</span>
      <div><h3>${name}</h3>${outside ? 'Inde og ude' : 'Kun inde'}</div>
      <button data-action="buy" data-id="${i}" ${state.coins < price ? 'disabled' : ''}>Køb · ${price}${icon('coin')}</button>
    </article>`).join('')}</div>`
}

export function inventory(state: GameState) {
  return `<div class="stack"><button data-action="furniture">${icon('shop')}Køb møbler og pynt</button>
    <p>${state.inside ? 'Du er inde i huset.' : 'Gå hen til huset, og tryk E for at gå ind.'}</p>
    ${state.pieces.map(({ id, position }, i) => {
      const item = furniture[id]
      const location = position ? (position.x < 0 ? 'I huset' : regions[regionAt(position)].name) : 'På lager'
      return `<article><span class="icon">${pieces[id]}</span><div><h3>${item.name}</h3>${location}</div>
        ${position ? `<button data-action="store" data-id="${i}">Læg væk</button>` : ''}
        <button data-action="place" data-id="${i}" ${item.outside || state.inside ? '' : 'disabled'}>
          ${!item.outside && !state.inside ? 'Kun inde' : position ? 'Flyt' : 'Placer'}</button></article>`
    }).join('')}</div>`
}
