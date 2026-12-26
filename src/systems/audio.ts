import type { GameState } from './game.ts'

const tunes = {
  coin: [880, 1319],
  quest: [523, 659, 784, 1047],
  purchase: [659, 523, 880],
  level: [523, 659, 784, 1047, 1319, 1568],
  raid: [196, 147, 196, 147],
}

let audio: AudioContext | undefined

export function enableAudio() {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') void audio.resume()
}

export function play(sound: keyof typeof tunes) {
  const ctx = audio
  if (!ctx) return
  tunes[sound].forEach((frequency, i) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const start = ctx.currentTime + i * (sound === 'raid' ? .24 : .1)
    osc.type = sound === 'raid' ? 'triangle' : 'sine'
    osc.frequency.value = frequency
    gain.gain.setValueAtTime(.001, start)
    gain.gain.exponentialRampToValueAtTime(.09, start + .015)
    gain.gain.exponentialRampToValueAtTime(.001, start + .25)
    osc.connect(gain).connect(ctx.destination)
    osc.start(start)
    osc.stop(start + .26)
  })
}

export function feedback(state: GameState) {
  let { coins, level, raid } = state
  let completed = state.completed.length
  return () => {
    const up = level < state.level
    if (state.sound) {
      if (!raid && state.raid) play('raid')
      else if (up) play('level')
      else if (completed < state.completed.length) play('quest')
      else if (coins < state.coins) play('coin')
      else if (coins > state.coins) play('purchase')
    }
    coins = state.coins
    level = state.level
    raid = state.raid
    completed = state.completed.length
    return up
  }
}
