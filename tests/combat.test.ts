import test from 'node:test'
import assert from 'node:assert/strict'
import { newGame, houseDoor } from '../src/systems/game.ts'
import { advanceRaid, hit, repair, type Animal } from '../src/systems/combat.ts'

test('a bear walks to the house, damages it and can be defeated before free repairs', () => {
  const state = newGame()
  state.time = state.nextRaid
  advanceRaid(state, .1)
  assert.ok(state.raid)
  assert.equal(state.house, 100)
  for (let i = 0; i < 40; i++) {
    state.time++
    advanceRaid(state, 1)
  }
  assert.ok(state.house < 100)
  state.position = houseDoor
  repair(state)
  assert.ok(state.house < 100)
  const bear = state.raid
  for (let i = 0; i < 6; i++) hit(state, bear, 0)
  assert.equal(state.raid, null)
  assert.ok(state.nextRaid > state.time)
  const xp = state.xp
  hit(state, bear, 0)
  assert.equal(state.xp, xp)
  repair(state)
  assert.equal(state.house, 100)
  assert.equal(state.coins, 30)
})

test('stronger swords take fewer swings and hunting goals pay for distinct defeats', () => {
  const state = newGame()
  state.active = [{ id: 3, count: 0 }]
  const boar: Animal = { kind: 'boar', hp: 30, x: 0, y: 0 }
  hit(state, boar, 0)
  assert.equal(boar.hp, 20)
  state.weapon = 2
  hit(state, boar, 0)
  hit(state, boar, 0)
  assert.equal(state.coins, 30)
  hit(state, { ...boar, hp: 30 }, 1)
  assert.equal(state.coins, 95)
})
