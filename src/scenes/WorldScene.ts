import Phaser from 'phaser'
import { character } from '../art/character.ts'
import { house, meadow, oak, pine, tree } from '../art/landscape.ts'
import { svg } from '../art/svg.ts'
import { iconImage, itemPaths, sword } from '../art/icons.ts'
import { critters } from '../art/animals.ts'
import { weapons } from '../config/weapons.ts'
import { advanceRaid, repair } from '../systems/combat.ts'
import { Creatures } from './Creatures.ts'
import { pieces, room } from '../art/furniture.ts'
import { exit, roomX } from '../config/furniture.ts'
import { canPlace, place, type Placement } from '../systems/building.ts'
import { height, items, regions, trees, width } from '../config/regions.ts'
import { collect, pickups } from '../systems/economy.ts'
import { canWalk, distance, houseDoor, regionAt, type GameState } from '../systems/game.ts'

interface Controls {
  state: GameState
  paused: () => boolean
  ready: () => void
  notify: (message: string) => void
  prompt: (text: string) => void
  interact: boolean
  refresh: () => void
  placement: Placement | null
}

class WorldScene extends Phaser.Scene {
  controls: Controls
  private player!: Phaser.GameObjects.Image
  private shadow!: Phaser.GameObjects.Ellipse
  private keys = new Set<string>()
  private lookKey = ''
  private finds: Phaser.GameObjects.Image[] = []
  private locks: Phaser.GameObjects.Container[] = []
  private scenery: Phaser.GameObjects.Image[] = []
  private creatures!: Creatures
  private clicked = false
  private furniture: Phaser.GameObjects.Image[] = []
  private preview!: Phaser.GameObjects.Image
  private tile!: Phaser.GameObjects.Rectangle
  private inRoom = false

  constructor(controls: Controls) {
    super('dal')
    this.controls = controls
  }

  preload() {
    const textures: Record<string, string> = {
      oak: svg(160, 200, tree),
      pine: svg(70, 124, pine, 1.6),
      gold: svg(160, 200, oak('#cd6f37', '#f7a042', '#ffda55')),
      lilac: svg(160, 200, oak('#795fa3', '#af78d6', '#f7b0dd')),
      house: svg(300, 260, house),
      player: character(this.controls.state.look),
      lock: iconImage('lock'),
      ...critters,
      room,
    }
    regions.forEach((region, id) => { textures[`ground${id}`] = meadow(region.tint, !id) })
    weapons.forEach((_, id) => { textures[`sword${id}`] = sword(id, 2.2) })
    pieces.forEach((art, id) => { textures[`piece${id}`] = art })
    for (const [key, body] of Object.entries(itemPaths)) {
      textures[key] = svg(32, 32, `<g stroke="#4d432d" stroke-width="2">${body}</g>`, 2)
    }
    this.load.on('loaderror', (file: Phaser.Loader.File) => {
      console.error('Billedet kunne ikke indlæses:', file.key)
      this.controls.notify('Kunne ikke hente grafikken. Genindlæs siden.')
    })
    for (const [name, src] of Object.entries(textures)) {
      this.load.image(name, 'data:image/svg+xml;base64,' + btoa(src))
    }
  }

  create() {
    const { state } = this.controls
    regions.forEach(({ col, row, tree }, i) => {
      const x = col * width
      const y = row * height
      this.add.image(x, y, `ground${i}`).setOrigin(0).setDepth(-2)
      for (const [tx, ty] of trees) {
        this.scenery.push(this.add.image(x + tx, y + ty, tree).setOrigin(.5, .92).setDepth(y + ty))
      }
      const lock = this.add.container(x, y).setDepth(9000)
      lock.add(this.add.rectangle(0, 0, width, height, 0x294940, .7).setOrigin(0))
      for (let j = 0; j < 6; j++) {
        lock.add(this.add.image(50, j * 160 + 80, 'lock'))
        lock.add(this.add.image(j * 210 + 150, 50, 'lock'))
      }
      this.locks.push(lock)
    })
    this.finds = pickups.map(p => this.add.image(p.x, p.y, p.kind).setScale(p.kind === 'chest' ? .86 : .57).setDepth(p.y))
    this.scenery.push(this.add.image(houseDoor.x, houseDoor.y, 'house').setOrigin(.5, .92).setScale(.86).setDepth(houseDoor.y))
    this.lookKey = JSON.stringify(state.look)
    this.add.image(roomX, 0, 'room').setOrigin(0)
    this.tile = this.add.rectangle(0, 0, 80, 80).setDepth(9100).setVisible(false)
    this.preview = this.add.image(0, 0, 'piece0').setScale(.5).setDepth(9101).setVisible(false)
    this.creatures = new Creatures(this)
    this.input.on('pointerdown', () => { if (!this.controls.paused()) this.clicked = true })
    this.shadow = this.add.ellipse(0, 0, 55, 15, 0x315832, .36)
    this.player = this.add.image(state.position.x, state.position.y, 'player').setOrigin(.5, 1).setDisplaySize(78, 104)
    this.input.keyboard!.on('keydown', (e: KeyboardEvent) => {
      if (this.controls.paused()) return
      this.keys.add(e.code)
      if (e.code === 'Space' && !e.repeat && !this.controls.placement) this.clicked = true
    })
    this.input.keyboard!.on('keyup', (e: KeyboardEvent) => this.keys.delete(e.code))
    this.game.events.on('blur', () => this.keys.clear())
    this.setCamera()
    this.scale.on('resize', () => this.setCamera())
    this.cameras.main.startFollow(this.player, true)
    this.controls.ready()
  }

  private setCamera() {
    const camera = this.cameras.main
    this.inRoom = this.controls.state.inside
    camera.setZoom(Math.max(this.scale.width / 1220, this.scale.height / 830, .84))
    if (this.inRoom) {
      camera.setBounds(roomX - 130, -60, 1220, 880).setBackgroundColor('#624538')
    } else {
      const cols = Math.max(...regions.map(r => r.col)) + 1
      const rows = Math.max(...regions.map(r => r.row)) + 1
      camera.setBounds(-80, -170, width * cols + 160, height * rows + 330).setBackgroundColor('#87c85a')
    }
  }

  private decorate() {
    const { state, placement, notify } = this.controls
    state.pieces.forEach(({ id, turn, position }, i) => {
      const sprite = this.furniture[i] ??= this.add.image(0, 0, `piece${id}`).setScale(.5)
      sprite.setVisible(!!position && placement?.index !== i)
      if (position) sprite.setPosition(position.x, position.y).setDepth(position.y - 40).setAngle(turn * 90)
    })
    this.tile.setVisible(!!placement)
    this.preview.setVisible(!!placement)
    if (!placement) return
    const pointer = this.input.activePointer
    const world = this.cameras.main.getWorldPoint(pointer.x, pointer.y)
    const p = { x: Math.round(world.x / 40) * 40, y: Math.round(world.y / 40) * 40 }
    const valid = canPlace(state, placement.index, p)
    this.tile.setPosition(p.x, p.y).setFillStyle(valid ? 0x42ff78 : 0xff4336, .65).setStrokeStyle(3, 0xffffff)
    this.preview.setTexture(`piece${state.pieces[placement.index].id}`).setPosition(p.x, p.y).setAngle(placement.turn * 90)
    if (this.clicked) {
      if (place(state, placement, p)) {
        this.controls.placement = null
        notify('Sådan! Du kan flytte tingen igen under Indret.')
      } else notify('Prøv et andet sted.')
    }
  }

  private gather() {
    const { state, notify, interact, prompt } = this.controls
    const here = regionAt(state.position)
    let closest: typeof pickups[number] | undefined
    let reach = 90
    pickups.forEach((p, i) => {
      const available = !(state.pickups[p.id] > state.time) && state.unlocked.includes(p.region) &&
        (p.kind !== 'chest' || distance(state.position, p) < 310)
      const image = this.finds[i].setVisible(available)
      if (!available || p.region !== here) return
      image.y = p.y - 13 + Math.sin(state.time * 3 + i) * 3
      const d = distance(state.position, p)
      if (p.kind === 'coin') {
        if (d < 38) notify(collect(state, p))
      } else if (d < reach) {
        reach = d
        closest = p
      }
    })
    if (this.controls.placement) {
      prompt('')
    } else if (distance(state.position, state.inside ? exit : houseDoor) < 110) {
      const damaged = !state.inside && state.house < 100
      prompt(state.inside ? 'Gå ud' : damaged ? 'Reparer gratis' : 'Gå ind')
      if (interact) {
        if (damaged) notify(repair(state))
        else {
          state.inside = !state.inside
          state.position = state.inside ? { ...exit } : { x: houseDoor.x, y: houseDoor.y + 48 }
          notify(state.inside ? 'Velkommen hjem! Tryk på Indret.' : 'Du er ude igen.')
        }
      }
    } else {
      if (interact && closest) notify(collect(state, closest))
      prompt(closest ? `Saml: ${items[closest.kind].name}` : '')
    }
    this.controls.interact = false
  }

  private changeLook(key: string) {
    this.lookKey = key
    const image = new Image()
    image.onload = () => {
      if (this.lookKey !== key) return
      const old = this.player.texture.key
      this.textures.addImage(key, image)
      this.player.setTexture(key)
      this.textures.remove(old)
    }
    image.onerror = () => this.controls.notify('Figuren kunne ikke vises.')
    image.src = 'data:image/svg+xml;base64,' + btoa(character(this.controls.state.look))
  }

  update(time: number, delta: number) {
    const { state, paused } = this.controls
    if (paused()) {
      this.keys.clear()
      this.clicked = false
      this.controls.interact = false
      return
    }
    const key = JSON.stringify(state.look)
    if (key !== this.lookKey) this.changeLook(key)
    const down = (a: string, b: string) => Number(this.keys.has(a) || this.keys.has(b))
    const dx = down('KeyD', 'ArrowRight') - down('KeyA', 'ArrowLeft')
    const dy = down('KeyS', 'ArrowDown') - down('KeyW', 'ArrowUp')
    const step = 230 * Math.min(delta, 60) / 1000 / (Math.hypot(dx, dy) || 1)
    const p = state.position
    const dt = Math.min(delta, 60) / 1000
    state.time += dt
    if (advanceRaid(state, dt)) this.controls.refresh()
    if (canWalk(state, { x: p.x + dx * step, y: p.y })) p.x += dx * step
    if (canWalk(state, { x: p.x, y: p.y + dy * step })) p.y += dy * step
    this.locks.forEach((lock, i) => lock.setVisible(!state.unlocked.includes(i)))
    this.scenery.forEach(s => s.setAlpha(p.y < s.y && p.y > s.y - 180 && Math.abs(p.x - s.x) < s.displayWidth / 2 ? .5 : 1))
    this.gather()
    if (state.inside !== this.inRoom) this.setCamera()
    if (!state.inside) {
      this.creatures.update(state, !this.controls.placement && (this.clicked || this.keys.has('Space')), this.controls.notify)
    }
    this.decorate()
    this.clicked = false
    const { x, y } = state.position
    this.player.setPosition(x, y).setDepth(y + 1)
    this.player.setAngle(dx || dy ? 5 * Math.sin(time / 64) : 0)
    if (dx) this.player.setFlipX(dx < 0)
    this.shadow.setPosition(x, y - 4).setDepth(y)
  }
}

export function launch(controls: Controls) {
  new Phaser.Game({
    type: Phaser.CANVAS, parent: 'game', backgroundColor: '#87c85a',
    scale: { mode: Phaser.Scale.RESIZE, width: '100%', height: '100%' },
    audio: { noAudio: true }, scene: new WorldScene(controls),
  })
}
