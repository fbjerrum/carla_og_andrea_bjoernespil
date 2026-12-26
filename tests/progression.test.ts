import test from 'node:test'
import assert from 'node:assert/strict'
import { newGame } from '../src/systems/game.ts'
import { earnXp, eat } from '../src/systems/progression.ts'
import { hit } from '../src/systems/combat.ts'
import { xpNeeded } from '../src/config/progression.ts'

test('XP rolls over across several levels, including level 100', () => {
  const state = newGame()
  let total = 0
  for (let level = 1; level < 100; level++) total += xpNeeded(level)
  earnXp(state, total - 1)
  assert.equal(state.level, 99)
  earnXp(state, 9)
  assert.deepEqual([state.level, state.xp], [100, 8])
})

test('bear meals unlock later, heal up to five hearts and are not wasted at full health', () => {
  const state = newGame()
  const bear = { kind: 'bear' as const, hp: 10, x: 200, y: 500 }
  hit(state, { ...bear }, 0)
  assert.equal(state.food, 0)
  earnXp(state, 120)
  hit(state, bear, 0)
  eat(state)
  assert.equal(state.food, 1)
  state.health = 4
  eat(state)
  assert.equal(state.health, 5)
  assert.equal(state.food, 0)
})
