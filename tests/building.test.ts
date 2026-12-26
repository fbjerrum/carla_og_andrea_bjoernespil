import test from 'node:test'
import assert from 'node:assert/strict'
import { newGame, houseDoor } from '../src/systems/game.ts'
import { buy, place } from '../src/systems/building.ts'
import { exit, roomX } from '../src/config/furniture.ts'

test('moving and rotating a purchased chair costs nothing; invalid moves preserve it', () => {
  const state = newGame()
  buy(state, 0)
  assert.equal(state.pieces.length, 0)
  buy(state, 2)
  const draft = { index: 0, turn: 1 }
  const outdoors = { x: 640, y: 400 }
  assert.ok(place(state, draft, outdoors))
  assert.ok(!place(state, draft, houseDoor))
  assert.deepEqual(state.pieces[0].position, outdoors)
  state.inside = true
  assert.ok(!place(state, draft, exit))
  assert.ok(place(state, { ...draft, turn: 2 }, { x: roomX + 300, y: 500 }))
  assert.equal(state.pieces[0].turn, 2)
  assert.equal(state.coins, 15)
})

test('indoor furniture cannot be placed outside or on another piece', () => {
  const state = newGame()
  state.coins = 100
  buy(state, 0)
  buy(state, 0)
  assert.ok(!place(state, { index: 0, turn: 0 }, { x: 640, y: 400 }))
  state.inside = true
  const p = { x: roomX + 200, y: 400 }
  assert.ok(place(state, { index: 0, turn: 0 }, p))
  assert.ok(!place(state, { index: 1, turn: 0 }, p))
})
