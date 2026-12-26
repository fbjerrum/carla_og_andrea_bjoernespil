export const foodLevel = 3
export const xpRewards = { quest: 40, travel: 50, boar: 15, bear: 65 }

export function xpNeeded(level: number) {
  return 80 + (level - 1) * 12
}
