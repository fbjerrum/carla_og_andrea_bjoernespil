export const animals = {
  rabbit: { name: 'Kanin', hp: 0 },
  boar: { name: 'Vildsvin', hp: 30 },
  bear: { name: 'Bjørn', hp: 60 },
}
export type Kind = keyof typeof animals

export const raids = {
  minWait: 55, maxWait: 125, speed: 32, damage: 5, interval: 2,
}

export function nextRaid(time: number) {
  return time + raids.minWait + Math.random() * (raids.maxWait - raids.minWait)
}
