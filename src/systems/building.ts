import { exit, furniture, roomX } from '../config/furniture.ts'
import { height, trees, width } from '../config/regions.ts'
import { canWalk, distance, houseDoor, type GameState, type Point } from './game.ts'
import { pickups } from './economy.ts'

export interface Piece {
  id: number
  turn: number
  position: Point | null
}

export interface Placement { index: number; turn: number }

export function buy(state: GameState, id: number) {
  const item = furniture[id]
  if (!item) return 'Tingen findes ikke.'
  if (state.coins < item.price) return 'Du mangler mønter.'
  state.coins -= item.price
  state.pieces.push({ id, position: null, turn: 0 })
  return `${item.name} ligger nu i dit lager.`
}

export function canPlace(state: GameState, index: number, p: Point) {
  const item = furniture[state.pieces[index].id]
  if (state.inside) {
    if (p.x < roomX + 75 || p.x > roomX + 885 || p.y < 205 || p.y > 640 || distance(exit, p) < 100) return false
  } else {
    if (!item.outside || distance(houseDoor, p) < 145 || !canWalk(state, p)) return false
    const x = p.x % width
    const y = p.y % height
    if (x < 40 || y < 40 || x > width - 40 || y > height - 40) return false
    if (trees.some(([tx, ty]) => Math.abs(x - tx) < 100 && y > ty - 195 && y < ty + 38)) return false
    if (pickups.some(item => distance(item, p) < 62)) return false
  }
  return !state.pieces.some(({ position }, i) => i !== index && position &&
    Math.abs(position.x - p.x) < 78 && Math.abs(position.y - p.y) < 78)
}

export function place(state: GameState, draft: Placement, position: Point) {
  if (!canPlace(state, draft.index, position)) return false
  const piece = state.pieces[draft.index]
  piece.position = position
  piece.turn = draft.turn
  return true
}
