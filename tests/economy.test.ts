import test from 'node:test'
import assert from 'node:assert/strict'
import { canWalk, newGame } from '../src/systems/game.ts'
import { collect, equip, pickups, travel } from '../src/systems/economy.ts'

test('a find cannot pay twice, and completion replaces the quest', () => {
  const state = newGame()
  const coins = pickups.filter(p => p.kind === 'coin')
  for (const coin of coins.slice(0, 3)) collect(state, coin)
  assert.equal(state.coins, 30 + 15 + 25)
  collect(state, coins[2])
  assert.equal(state.coins, 70)
  assert.deepEqual(state.completed, [1])
  assert.equal(state.active.length, 3)
  assert.ok(!state.active.some(q => q.id === 1))
  state.time += 20
  collect(state, coins[2])
  assert.equal(state.coins, 75)
})

test('a locked region blocks walking and travel until bought, then travel is free', () => {
  const state = newGame()
  const beyond = { x: 1281, y: 300 }
  travel(state, 1)
  assert.equal(state.coins, 30)
  assert.equal(canWalk(state, beyond), false)
  state.coins = 80
  travel(state, 1)
  assert.ok(state.position.x >= beyond.x)
  assert.equal(canWalk(state, beyond), true)
  travel(state, 0)
  travel(state, 1)
  assert.equal(state.coins, 0)
  assert.equal(state.xp, 50)
})

test('weapons require both level and funds and can be equipped again for free', () => {
  const state = newGame()
  state.coins = 100
  equip(state, 1)
  assert.equal(state.weapon, 0)
  state.level = 2
  state.coins = 99
  equip(state, 1)
  assert.deepEqual(state.weapons, [0])
  state.coins++
  equip(state, 1)
  equip(state, 0)
  equip(state, 1)
  assert.equal(state.weapon, 1)
  assert.equal(state.coins, 0)
})
