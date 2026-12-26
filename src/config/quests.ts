import type { Item } from './regions.ts'

export interface Quest {
  title: string
  description: string
  target: Item | 'boar' | 'bear'
  goal: number
  reward: number
  level: number
}

export const quests: Quest[] = [
  { title: 'En fin buket', description: 'Pluk 5 lyserøde blomster med E.', target: 'flower', goal: 5, reward: 40, level: 1 },
  { title: 'Mønter i græsset', description: 'Gå hen over 3 guldmønter.', target: 'coin', goal: 3, reward: 25, level: 1 },
  { title: 'Brænde til bålet', description: 'Saml 5 stykker træ med E.', target: 'log', goal: 5, reward: 45, level: 1 },
  { title: 'En rolig eng', description: 'Skræm 2 vildsvin væk med dit sværd.', target: 'boar', goal: 2, reward: 65, level: 1 },
  { title: 'Den skjulte skat', description: 'Åbn kisten mod nordøst med E.', target: 'chest', goal: 1, reward: 55, level: 1 },
  { title: 'Husets helt', description: 'Besejr den næste bjørn ved huset.', target: 'bear', goal: 1, reward: 95, level: 2 },
  { title: 'Noget der glitrer', description: 'Find en blå sten med E.', target: 'gem', goal: 1, reward: 30, level: 1 },
  { title: 'Skovhuggeren', description: 'Saml 10 stykker træ med E.', target: 'log', goal: 10, reward: 110, level: 3 },
  { title: 'En hel blomsterkrans', description: 'Pluk 12 blomster med E.', target: 'flower', goal: 12, reward: 140, level: 5 },
]
