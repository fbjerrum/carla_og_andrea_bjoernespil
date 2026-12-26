import { character } from '../art/character.ts'
import { choices, type Feature, type Look } from '../config/character.ts'
import { icon } from '../art/icons.ts'

export function editor(look: Look, first: boolean) {
  const options = (Object.keys(choices) as Feature[]).map(key => {
    const [name, ...items] = choices[key]
    const buttons = items.map((item, i) => {
      const color = item.startsWith('#')
      const label = color ? `${name} ${i + 1}` : item
      return `<button data-feature="${key}" data-choice="${i}" aria-pressed="${look[key] === i}"
        aria-label="${label}" ${color ? `class="swatch" style="--color:${item}"` : ''}>${color ? '' : item}</button>`
    }).join('')
    return `<div class="option"><strong>${name}</strong><div class="row">${buttons}</div></div>`
  }).join('')
  return `<div class="editor"><div class="preview">${character(look)}</div>
    <div class="options">${options}</div></div>
    <footer><button class="primary" data-action="save-look">${icon('play')}${first ? 'Start eventyret' : 'Gem figur'}</button></footer>`
}
