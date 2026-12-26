import { initialLook, type Look } from '../config/character.ts'
import { height, regions, width, type Item } from '../config/regions.ts'
import type { Animal } from './combat.ts'
import { nextRaid } from '../config/animals.ts'
import { roomX } from '../config/furniture.ts'
import type { Piece } from './building.ts'

export interface Point { x: number; y: number }
export const houseDoor = { x: 455, y: 365 }
export const start = { x: 630, y: 515 }

export interface GameState {
  look: Look
  position: Point
  sound: boolean
  coins: number
  level: number
  xp: number
  unlocked: number[]
  weapons: number[]
  weapon: number
  bag: Record<Item, number>
  pickups: Record<string, number>
  time: number
  active: { id: number; count: number }[]
  completed: number[]
  nextQuest: number
  health: number
  food: number
  intro: number
  house: number
  raid: Animal | null
  nextRaid: number
  nextDamage: number
  nextStrike: number
  safeUntil: number
  resting: Record<number, number>
  inside: boolean
  pieces: Piece[]
}

export function newGame(): GameState {
  return {
    look: { ...initialLook }, position: { ...start }, sound: true,
    coins: 30, level: 1, xp: 0, unlocked: [0], weapons: [0], weapon: 0,
    bag: { coin: 0, flower: 0, log: 0, gem: 0, chest: 0 }, pickups: {}, time: 0,
    active: [0, 1, 2].map(id => ({ id, count: 0 })), completed: [], nextQuest: 3,
    health: 5, food: 0, intro: 0, house: 100, raid: null, nextRaid: nextRaid(0), nextDamage: 0,
    nextStrike: 0, safeUntil: 0, resting: {},
    inside: false, pieces: [],
  }
}

export function distance(a: Point, b: Point) {
  return Math.hypot(a.x - b.x, a.y - b.y)
}

export function regionAt(p: Point) {
  return regions.findIndex(r => r.col === Math.floor(p.x / width) && r.row === Math.floor(p.y / height))
}

export function canWalk(state: GameState, p: Point) {
  if (state.inside) return p.x >= roomX + 55 && p.x <= roomX + 905 && p.y >= 184 && p.y <= 679
  return state.unlocked.includes(regionAt(p)) &&
    !(Math.abs(p.x - houseDoor.x) < 102 && p.y < houseDoor.y && p.y > houseDoor.y - 120)
}
