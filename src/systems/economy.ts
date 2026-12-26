import { quests, type Quest } from '../config/quests.ts'
import { finds, height, items, regions, width, type Item } from '../config/regions.ts'
import { weapons } from '../config/weapons.ts'
import { xpRewards } from '../config/progression.ts'
import { earnXp } from './progression.ts'
import { start, type GameState } from './game.ts'

export const pickups = regions.flatMap(({ col, row }, region) =>
  (Object.keys(finds) as Item[]).flatMap(kind =>
    finds[kind].map(([x, y], i) => ({
      id: `${region}-${kind}-${i}`, region, kind, x: col * width + x, y: row * height + y,
    }))))

export function progress(state: GameState, target: Quest['target']) {
  const current = state.active.find(q => quests[q.id].target === target)
  if (!current) return ''
  const quest = quests[current.id]
  current.count++
  if (current.count < quest.goal) return `${quest.title}: ${current.count}/${quest.goal}`

  state.completed.push(current.id)
  state.coins += quest.reward
  earnXp(state, xpRewards.quest)
  // Keep three distinct goals, skipping quests that are still locked.
  for (let i = 0; i < quests.length; i++) {
    const id = state.nextQuest
    state.nextQuest = (id + 1) % quests.length
    if (quests[id].level <= state.level && !state.active.some(q => quests[q.id].target === quests[id].target)) {
      current.id = id
      current.count = 0
      break
    }
  }
  return `Klaret! ${quest.title} · +${quest.reward} mønter`
}

export function collect(state: GameState, pickup: typeof pickups[number]) {
  const { id, kind, region } = pickup
  if (!state.unlocked.includes(region) || state.pickups[id] > state.time) return 'Her er ikke noget at hente endnu.'
  state.pickups[id] = state.time + (kind === 'chest' ? 50 : 18)
  const { name, value } = items[kind]
  state.bag[kind]++
  state.coins += value
  if (state.intro === 0 && kind !== 'coin') state.intro++
  if (state.intro === 1 && state.bag.coin > 0) state.intro++
  return progress(state, kind) || (value ? `+${value} mønter` : `Du fandt: ${name}`)
}

export function travel(state: GameState, id: number) {
  const region = regions[id]
  if (!region) return 'Området findes ikke.'
  if (!state.unlocked.includes(id)) {
    if (state.coins < region.cost) return 'Du mangler mønter.'
    state.coins -= region.cost
    state.unlocked.push(id)
    earnXp(state, xpRewards.travel)
  }
  state.inside = false
  state.position = { x: region.col * width + start.x, y: region.row * height + start.y }
  return `Velkommen til ${region.name}!`
}

export function equip(state: GameState, id: number) {
  const sword = weapons[id]
  if (!sword) return 'Sværdet findes ikke.'
  if (!state.weapons.includes(id)) {
    if (state.level < sword.level) return `Kræver niveau ${sword.level}.`
    if (state.coins < sword.price) return 'Du mangler mønter.'
    state.coins -= sword.price
    state.weapons.push(id)
  }
  state.weapon = id
  return `Du bruger nu: ${sword.name}`
}
