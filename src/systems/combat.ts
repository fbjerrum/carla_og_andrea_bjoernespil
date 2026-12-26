import { animals, nextRaid, raids, type Kind } from '../config/animals.ts'
import { height, regions, width } from '../config/regions.ts'
import { weapons } from '../config/weapons.ts'
import { progress } from './economy.ts'
import { earnXp } from './progression.ts'
import { foodLevel, xpRewards } from '../config/progression.ts'
import { distance, houseDoor, start, type GameState, type Point } from './game.ts'

export interface Animal extends Point {
  kind: Kind
  hp: number
}

export const den = { x: houseDoor.x + 38, y: houseDoor.y + 60 }

export function advanceRaid(state: GameState, dt: number) {
  if (!state.raid) {
    if (state.time < state.nextRaid) return false
    state.raid = {
      kind: 'bear', hp: animals.bear.hp,
      x: Math.random() > .5 ? 1200 : 100, y: 650 + Math.random() * 230,
    }
    return true
  }
  const bear = state.raid
  const d = distance(bear, den)
  if (d > 1) {
    const step = Math.min(1, dt * raids.speed / d)
    bear.x += (den.x - bear.x) * step
    bear.y += (den.y - bear.y) * step
  } else if (state.house > 0 && state.time >= state.nextDamage) {
    state.house = Math.max(0, state.house - raids.damage)
    state.nextDamage = state.time + raids.interval
    return true
  }
  return false
}

export function repair(state: GameState) {
  if (state.raid) return 'Skræm bjørnen væk først!'
  if (distance(state.position, houseDoor) > 130) return 'Gå hen til døren først.'
  state.house = 100
  return 'Huset er så godt som nyt!'
}

export function wildlife() {
  return regions.flatMap(({ col, row }, region) => {
    const spawn = (kind: Kind, x: number, y: number) => ({
      region, kind, hp: animals[kind].hp, x: 0, y: 0,
      home: { x: col * width + x, y: row * height + y },
    })
    return [spawn('boar', 930, 392), spawn('boar', 390, 776), spawn('rabbit', 737, 598), spawn('rabbit', 175, 293)]
  })
}

export function hit(state: GameState, target: Animal, index: number) {
  if (target.kind === 'rabbit' || target.hp <= 0) return ''
  target.hp = Math.max(0, target.hp - weapons[state.weapon].damage)
  if (target.hp > 0) return ''
  const bear = target.kind === 'bear'
  if (bear) {
    state.raid = null
    state.nextRaid = nextRaid(state.time)
  } else {
    state.resting[index] = state.time + 24
  }
  const xp = xpRewards[target.kind]
  earnXp(state, xp)
  const message = progress(state, target.kind) || `${bear ? 'Du reddede huset!' : 'Vildsvinet løb væk!'} +${xp} XP`
  if (bear && state.level >= foodLevel) {
    state.food++
    return `${message} · +1 mad i rygsækken`
  }
  return message
}

export function contact(state: GameState) {
  if (state.time < state.safeUntil) return ''
  state.safeUntil = state.time + 2.5
  if (--state.health > 0) return 'Av! Hold lidt afstand.'
  state.health = 5
  state.position = { ...start }
  return 'Du fik et hvil ved huset og har alle dine hjerter igen.'
}
