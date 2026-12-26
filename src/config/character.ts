export const choices = {
  style: ['Frisure', 'Kort hår', 'Langt hår', 'To knolde', 'Krøller', 'Hestehale'],
  hair: ['Hårfarve', '#683a2c', '#e87333', '#ffce62', '#302d40', '#ef87b2', '#9470c9'],
  shape: ['Øjne', 'Runde', 'Smilende', 'Store'],
  eyes: ['Øjenfarve', '#54382c', '#337dbe', '#19825c', '#8153a5'],
  skin: ['Hudfarve', '#ffdaaf', '#f5b37e', '#ce8354', '#91553d', '#653927'],
  shirt: ['Bluse', '#ea6860', '#f7b52d', '#37af99', '#549be8', '#a27ade', '#ef85af'],
  pants: ['Bukser', '#354979', '#3899b3', '#785343', '#8a589c', '#518338'],
  shoes: ['Sko', '#92402e', '#e76448', '#f7ab39', '#3a445a', '#fff9d6'],
  extra: ['Ekstra tøj', 'Intet', 'Kjole', 'Overalls', 'Halstørklæde'],
  ornament: ['Hårpynt', 'Ingen', 'Blomst', 'Sløjfe', 'Krone'],
}

export type Feature = keyof typeof choices
export type Look = Record<Feature, number>
export const initialLook: Look = {
  style: 2, hair: 0, shape: 0, eyes: 0, skin: 1, shirt: 4, pants: 0, shoes: 1, extra: 1, ornament: 1,
}
