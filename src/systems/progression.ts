import { foodLevel, xpNeeded } from '../config/progression.ts'
import type { GameState } from './game.ts'

export function earnXp(state: GameState, amount: number) {
  state.xp += amount
  while (state.xp >= xpNeeded(state.level)) {
    state.xp -= xpNeeded(state.level)
    state.level++
  }
}

export function eat(state: GameState) {
  if (state.level < foodLevel) return `Mad åbner på niveau ${foodLevel}.`
  if (!state.food) return 'Du har ingen mad lige nu.'
  if (state.health >= 5) return 'Du har allerede alle dine hjerter.'
  state.food--
  state.health = Math.min(5, state.health + 2)
  return 'Mums! Nu har du flere hjerter.'
}
