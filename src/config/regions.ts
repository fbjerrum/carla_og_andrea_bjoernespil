export const width = 1280
export const height = 960

export const regions = [
  { name: 'Hjemmeengen', col: 0, row: 0, cost: 0, tint: '#a4db63', tree: 'oak' },
  { name: 'Kløverskoven', col: 1, row: 0, cost: 80, tint: '#76ce8c', tree: 'pine' },
  { name: 'Solbakkerne', col: 0, row: 1, cost: 180, tint: '#e3d469', tree: 'gold' },
  { name: 'Lavendeldalen', col: 1, row: 1, cost: 320, tint: '#c3acd9', tree: 'lilac' },
]

export const trees = [[112, 165], [230, 220], [94, 412], [878, 206], [990, 277], [1181, 478],
  [253, 678], [91, 864], [784, 905], [991, 750], [1134, 823]]

export const items = {
  coin: { name: 'Mønt', value: 5 },
  flower: { name: 'Blomst', value: 0 },
  log: { name: 'Træ', value: 0 },
  gem: { name: 'Blå sten', value: 10 },
  chest: { name: 'Skat', value: 25 },
}
export type Item = keyof typeof items

export const finds: Record<Item, number[][]> = {
  coin: [[687, 513], [747, 478], [810, 430], [215, 463], [346, 795], [595, 217], [948, 852]],
  flower: [[564, 485], [367, 463], [479, 684], [903, 562], [765, 285], [188, 339]],
  log: [[283, 344], [145, 583], [627, 767], [820, 688], [1059, 416], [603, 318]],
  chest: [[1109, 173]],
  gem: [[186, 770], [797, 150]],
}
