import { z } from 'zod'
import { choices, type Feature } from '../config/character.ts'
import { furniture } from '../config/furniture.ts'
import { quests } from '../config/quests.ts'
import { regions } from '../config/regions.ts'
import { weapons } from '../config/weapons.ts'
import { canWalk, regionAt, type GameState } from './game.ts'

export const key = 'bjoernedalen-v1'
const count = z.int().nonnegative()
const time = z.number().nonnegative()
const point = z.object({ x: z.number(), y: z.number() })
const choice = (feature: Feature) => count.lt(choices[feature].length - 1)
const quest = count.lt(quests.length)
const weapon = count.lt(weapons.length)

const schema: z.ZodType<GameState> = z.object({
  look: z.object({
    style: choice('style'), hair: choice('hair'), shape: choice('shape'), eyes: choice('eyes'),
    skin: choice('skin'), shirt: choice('shirt'), pants: choice('pants'), shoes: choice('shoes'),
    extra: choice('extra'), ornament: choice('ornament'),
  }),
  position: point, sound: z.boolean(), inside: z.boolean(), time,
  coins: count, level: count.min(1), xp: count, intro: count.max(3),
  health: count.min(1).max(5), food: count, house: count.max(100),
  unlocked: z.array(count.lt(regions.length)), weapons: z.array(weapon), weapon,
  bag: z.object({ coin: count, flower: count, log: count, gem: count, chest: count }),
  pickups: z.record(z.string(), time), resting: z.record(z.string(), time),
  active: z.array(z.object({ id: quest, count })).length(3), nextQuest: quest, completed: z.array(quest),
  raid: point.extend({ kind: z.literal('bear'), hp: count.positive() }).nullable(),
  nextRaid: time, nextDamage: time, nextStrike: time, safeUntil: time,
  pieces: z.array(z.object({ id: count.lt(furniture.length), position: point.nullable(), turn: count.max(3) })),
})

export function loadGame(storage: Storage) {
  const json = storage.getItem(key)
  if (json === null) return null
  const state = schema.parse(JSON.parse(json))
  if (!state.weapons.includes(state.weapon) || !state.unlocked.includes(0) || !canWalk(state, state.position) ||
      state.pieces.some(p => p.position && p.position.x >= 0 && !state.unlocked.includes(regionAt(p.position)))) {
    throw new Error('Ugyldige spildata')
  }
  return state
}

export function saveGame(storage: Storage, state: GameState) {
  storage.setItem(key, JSON.stringify(state))
}
