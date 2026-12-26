import type Phaser from 'phaser'
import { animals } from '../config/animals.ts'
import { weapons } from '../config/weapons.ts'
import { contact, hit, wildlife, type Animal } from '../systems/combat.ts'
import { distance, type GameState } from '../systems/game.ts'

export class Creatures {
  private scene: Phaser.Scene
  private herd = wildlife()
  private sprites: Phaser.GameObjects.Image[]
  private bars: Phaser.GameObjects.Graphics

  constructor(scene: Phaser.Scene) {
    this.scene = scene
    this.sprites = [...this.herd, { kind: 'bear' }].map(({ kind }) =>
      scene.add.image(0, 0, kind).setOrigin(.5, 1).setScale(kind === 'boar' ? .85 : .65).setVisible(false))
    this.bars = scene.add.graphics().setDepth(8000)
  }

  update(state: GameState, attack: boolean, notify: (text: string) => void) {
    const { time, position, raid } = state
    this.bars.clear()
    const targets: { animal: Animal; index: number; d: number }[] = []
    this.herd.forEach((a, i) => {
      a.x = a.home.x + 87 * Math.sin(time / 4 + i)
      a.y = a.home.y + 40 * Math.cos(time / 2 + i)
      if (a.hp === 0 && state.resting[i] <= time) a.hp = animals[a.kind].hp
    })
    const group = [...this.herd, raid]
    group.forEach((animal, index) => {
      const sprite = this.sprites[index]
      if (!animal || index < this.herd.length &&
        (!state.unlocked.includes(this.herd[index].region) || state.resting[index] > time)) {
        sprite.setVisible(false)
        return
      }
      const { x, y, kind, hp } = animal
      sprite.setVisible(true).setPosition(x, y).setDepth(y).setAngle(Math.sin(time * 4 + index) * 4)
      if (kind === 'rabbit') return
      const d = distance(position, animal)
      targets.push({ animal, index, d })
      if (hp < animals[kind].hp || kind === 'bear') {
        const top = y - sprite.displayHeight - 9
        this.bars.fillStyle(0x54352f).fillRoundedRect(x - 30, top, 60, 10, 4)
        this.bars.fillStyle(0xffca3c).fillRect(x - 28, top + 2, 56 * hp / animals[kind].hp, 6)
      }
    })

    const closest = targets.sort((a, b) => a.d - b.d)[0]
    const weapon = weapons[state.weapon]
    if (attack && state.nextStrike <= time) {
      state.nextStrike = time + weapon.delay / 1000
      const target = closest?.d <= weapon.range ? closest : null
      const angle = target ? Math.atan2(target.animal.y - position.y, target.animal.x - position.x) : -.5
      const slash = this.scene.add.image(position.x + Math.cos(angle) * 49,
        position.y - 40 + Math.sin(angle) * 49, `sword${state.weapon}`).setDepth(8100)
      slash.setRotation(angle - .5)
      this.scene.tweens.add({ targets: slash, rotation: angle + 1.5, alpha: 0, duration: 260, onComplete: () => slash.destroy() })
      if (target) {
        const message = hit(state, target.animal, target.index)
        const sprite = this.sprites[target.index]
        this.scene.tweens.add({ targets: sprite, alpha: .28, duration: 80, yoyo: true })
        if (message) notify(message)
      }
    }
    if (closest?.d < 52 && closest.animal.hp > 0) {
      const message = contact(state)
      if (message) notify(message)
    }
  }
}
