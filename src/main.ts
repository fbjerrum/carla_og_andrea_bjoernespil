import '@fontsource-variable/baloo-2'
import '@fontsource-variable/nunito'
import './style.css'
import { cover } from './art/cover.ts'
import { icon, sword, type Icon } from './art/icons.ts'
import { type Feature } from './config/character.ts'
import { houseDoor, newGame, type GameState } from './systems/game.ts'
import { editor } from './ui/editor.ts'
import { backpack, furnishings, inventory, questList, swords, wallet, worldMap } from './ui/menus.ts'
import { equip, travel } from './systems/economy.ts'
import { weapons } from './config/weapons.ts'
import { buy, type Placement } from './systems/building.ts'
import { key, loadGame, saveGame } from './systems/save.ts'
import { eat } from './systems/progression.ts'
import { foodLevel, xpNeeded } from './config/progression.ts'
import { enableAudio, feedback, play } from './systems/audio.ts'

const home = document.querySelector<HTMLElement>('#home')!
const hud = document.querySelector<HTMLElement>('#hud')!
const overlay = document.querySelector<HTMLElement>('#overlay')!
const toast = document.querySelector<HTMLElement>('#toast')!
const warning = document.querySelector<HTMLElement>('#storage-warning')!
let saving = true
let saved: GameState | null = null
try {
  saved = loadGame(localStorage)
} catch (error) {
  console.error('Kunne ikke åbne spillet', error)
  saving = false
  warning.textContent = 'Kan ikke åbne dit spil. Der gemmes ikke. Du kan starte forfra i Indstillinger.'
}
const state = saved ?? newGame()
const effects = feedback(state)
let draft = { ...state.look }
let playing = false
let screen = ''
let timeout: number

function save() {
  if (!saving || (!playing && !saved)) return
  try {
    saveGame(localStorage, state)
  } catch (error) {
    console.error('Kunne ikke gemme spillet', error)
    saving = false
    warning.textContent = 'Spillet kan ikke gemmes. Tjek plads og tilladelser i browseren.'
  }
}

function reset() {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.error('Kunne ikke slette spillet', error)
    warning.textContent = 'Kunne ikke slette det gemte spil.'
    return
  }
  saving = false
  window.location.reload()
}

function notify(message: string) {
  if (playing) {
    if (effects()) {
      message += ` · Niveau ${state.level}!`
      if (state.level === foodLevel) message += ' Nu giver bjørne mad.'
    }
    drawHud()
    save()
  }
  toast.textContent = message
  clearTimeout(timeout)
  timeout = window.setTimeout(() => { toast.textContent = '' }, 3200)
}

function round(action: string, label: string, name: Icon) {
  return `<button class="round" data-action="${action}" title="${label}" aria-label="${label}">${icon(name)}</button>`
}

function title() {
  home.innerHTML = `${cover(state.look)}
    <div class="corners">${round('sound', state.sound ? 'Slå lyd fra' : 'Slå lyd til', state.sound ? 'sound' : 'mute')}${round('settings', 'Indstillinger', 'settings')}</div>
    <section class="logo">
      <div class="byline">${icon('paw')}Carla &amp; Andreas${icon('paw')}</div>
      <h1>Bjørnedalen</h1>
      <button class="primary play" data-action="start">${icon('play')}${saved ? 'Fortsæt' : 'Spil'}</button>
    </section>
    <button class="help" data-action="help">${icon('help')}Sådan spiller du</button>`
}

function panel(heading: string, body: string) {
  overlay.innerHTML = `<section class="panel" role="dialog" aria-modal="true" aria-label="${heading}">
    <header><h2>${heading}</h2>${playing ? wallet(state) : ''}${round('close', 'Luk', 'close')}</header>${body}</section>`
}

function menu(next: string) {
  const scroller = overlay.querySelector('.options, .panel:not(:has(.options))')
  const scroll = next === screen ? scroller?.scrollTop : 0
  screen = next
  hud.inert = home.inert = !!next
  switch (next) {
    case '':
      overlay.replaceChildren()
      break
    case 'look':
      panel('Din figur', editor(draft, !playing))
      overlay.querySelector('.options')!.scrollTop = scroll ?? 0
      break
    case 'settings':
      panel(playing ? 'Pause' : 'Indstillinger', `<div class="stack">
        <button data-action="sound">${icon(state.sound ? 'sound' : 'mute')}Lyd: ${state.sound ? 'til' : 'fra'}</button>
        <button data-action="help">${icon('help')}Sådan spiller du</button>
        ${playing || saved || !saving ? '<button data-action="confirm">Start nyt spil</button>' : ''}
        <button class="primary" data-action="close">${playing ? 'Spil videre' : 'Tilbage'}</button></div>`)
      break
    case 'confirm':
      panel('Start forfra?', `<div class="stack"><p>Dit gamle spil, dine mønter og alle dine ting bliver slettet. Det kan ikke fortrydes.</p>
        <button data-action="reset">Ja, slet og start forfra</button>
        <button class="primary" data-action="settings">Nej, behold mit spil</button></div>`)
      break
    case 'map': panel('Verdenskort', worldMap(state)); break
    case 'quests':
      if (state.intro === 2) {
        state.intro++
        drawHud()
        save()
      }
      panel('Dine opgaver', questList(state))
      break
    case 'bag': panel('Rygsæk', backpack(state)); break
    case 'shop': panel('Butik', swords(state, true)); break
    case 'furniture': panel('Møbelbutik', furnishings(state)); break
    case 'build': panel('Indret', inventory(state)); break
    case 'weapons': panel('Dine våben', swords(state, false)); break
    case 'help':
      panel('Sådan spiller du', `<div class="stack"><p>Brug piletasterne eller W A S D til at gå rundt.</p>
        <p>Gå hen over mønter. Tryk E ved blomster, træ, blå sten og skatte.</p>
        <p>Tryk Q for at se opgaver. Køb nye steder på kortet med M.</p>
        <p>Klik eller hold mellemrum nede tæt på et vildsvin eller en bjørn. Tryk på bjørnevarslet for at komme hjem. Brug E ved døren for at reparere gratis.</p>
        <p>Brug E ved døren for at gå ind og ud. Under Indret kan du købe ting, flytte dem eller lægge dem på lager.</p>
        <p>Tryk på trøjen for at skifte tøj. Du kan sætte spillet på pause med Esc.</p>
        <button class="primary" data-action="close">Forstået!</button></div>`)
      break
  }
  const panelElement = overlay.querySelector('.panel')
  if (panelElement && scroll && next !== 'look') panelElement.scrollTop = scroll
}

function drawHud() {
  const required = xpNeeded(state.level)
  const tips = ['Brug pilene. Tryk E ved en blomst.', 'Gå hen over en mønt.', 'Åbn Opgaver med Q.']
  hud.innerHTML = `<div class="stats"><div class="row">${wallet(state)}<span>Niveau ${state.level}</span></div>
      <div class="health" aria-label="${state.health} liv">${'♥'.repeat(state.health)}${'♡'.repeat(5 - state.health)}</div>
      <div class="xp"><progress value="${state.xp}" max="${required}"></progress> ${state.xp}/${required} XP</div></div>
    ${state.raid ? `<button class="raid" data-action="home">${icon('bear')}<span>Pas på! En bjørn angriber dit hus!
      <br>Hus: ${state.house}% <progress value="${state.house}" max="100"></progress> Til huset</span></button>` :
      state.intro < tips.length && !state.inside && !controls.placement ? `<div class="intro">
        <span><b>Prøv selv · ${state.intro + 1}/3</b><br>${tips[state.intro]}</span>${round('skip', 'Spring over', 'close')}</div>` : ''}
    <div class="corners">${round('look', 'Din figur', 'look')}${round('settings', 'Pause', 'settings')}</div>
    <button id="interact" data-action="interact" hidden></button>
    ${controls.placement ? `<div class="placing"><span>Klik på et grønt felt</span>
      <button data-action="rotate">Drej</button><button data-action="cancel">Fortryd</button></div>` :
    `<nav><button data-action="map">${icon('map')}Kort</button>
      <button data-action="quests">${icon('quests')}Opgaver</button>
      <button data-action="shop">${icon('shop')}Butik</button>
      <button data-action="bag">${icon('bag')}Rygsæk</button>
      <button data-action="weapons" title="Våben"><span class="icon">${sword(state.weapon)}</span>${weapons[state.weapon].name}</button>
      <button data-action="build">${icon('house')}Indret</button></nav>`}`
}

const controls = {
  state, paused: () => !!screen || document.hidden, notify, interact: false,
  refresh() {
    effects()
    drawHud()
    save()
  },
  placement: null as Placement | null,
  prompt(text: string) {
    const button = document.querySelector<HTMLButtonElement>('#interact')!
    if (button.hidden !== !text) button.hidden = !text
    const label = `E · ${text}`
    if (button.textContent !== label) button.textContent = label
  },
  ready() {
    playing = true
    home.replaceChildren()
    menu('')
    drawHud()
    save()
    window.setInterval(() => { if (!screen && !document.hidden) save() }, 2000)
  },
}

async function start() {
  screen = 'loading'
  overlay.innerHTML = '<h2 class="loading">Gør dalen klar …</h2>'
  try {
    const { launch } = await import('./scenes/WorldScene.ts')
    launch(controls)
  } catch (error) {
    console.error(error)
    menu('')
    notify('Spillet kunne ikke starte. Prøv at genindlæse siden.')
  }
}

document.addEventListener('click', event => {
  if (!(event.target instanceof Element)) return
  const button = event.target.closest('button')
  if (!button) return
  const { feature, choice, action, id } = button.dataset
  button.blur()
  if (state.sound || action === 'sound') enableAudio()
  if (feature && choice) {
    draft[feature as Feature] = Number(choice)
    menu('look')
    return
  }
  switch (action) {
    case 'start':
      if (saved) void start()
      else menu('look')
      break
    case 'look':
      draft = { ...state.look }
      menu('look')
      break
    case 'save-look':
      state.look = draft
      if (!playing) void start()
      else {
        menu('')
        save()
      }
      break
    case 'sound':
      state.sound = !state.sound
      if (state.sound) play('coin')
      save()
      if (!playing) title()
      menu(screen)
      break
    case 'close': menu(''); break
    case 'reset': reset(); break
    case 'skip':
      state.intro = 3
      controls.refresh()
      break
    case 'eat':
      notify(eat(state))
      menu('bag')
      break
    case 'travel':
      notify(travel(state, Number(id)))
      menu('')
      break
    case 'equip':
      notify(equip(state, Number(id)))
      menu(screen)
      break
    case 'interact': controls.interact = true; break
    case 'home':
      controls.placement = null
      state.inside = false
      state.position = { x: houseDoor.x - 40, y: houseDoor.y + 60 }
      controls.refresh()
      break
    case 'buy':
      notify(buy(state, Number(id)))
      menu('furniture')
      break
    case 'store':
      state.pieces[Number(id)].position = null
      save()
      menu('build')
      break
    case 'place':
      controls.placement = { index: Number(id), turn: state.pieces[Number(id)].turn }
      menu('')
      drawHud()
      break
    case 'rotate':
      if (controls.placement) controls.placement.turn = (controls.placement.turn + 1) % 4
      break
    case 'cancel':
      controls.placement = null
      drawHud()
      break
    case 'build':
    case 'confirm':
    case 'furniture':
    case 'map':
    case 'quests':
    case 'shop':
    case 'weapons':
    case 'bag':
    case 'settings':
    case 'help': menu(action); break
  }
})

window.addEventListener('keydown', event => {
  if (screen === 'loading' || event.repeat) return
  if (controls.placement && !screen) {
    if (event.code === 'Escape') {
      controls.placement = null
      drawHud()
    }
    return
  }
  if (event.code === 'Escape') menu(screen ? '' : 'settings')
  if (!playing) return
  if (event.code === 'KeyM') menu(screen === 'map' ? '' : 'map')
  if (event.code === 'KeyQ') menu(screen === 'quests' ? '' : 'quests')
  if (!screen && event.code === 'KeyE') controls.interact = true
})

window.addEventListener('pagehide', save)
document.addEventListener('visibilitychange', () => { if (document.hidden) save() })
title()
