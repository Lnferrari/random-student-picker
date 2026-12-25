import { randomItem } from './random.ts'

const SYMBOLS = '$!<>-_\\/[]@&{}—=+*^?#_____'
const FRAME_MS = 1000 / 60
const MIN_SLOTS = 14
const MAX_DELAY_FRAMES = 40
const SYMBOL_CHANGE_CHANCE = 0.28

type Slot = {
  element: HTMLSpanElement
  shown: string
  isSymbol: boolean
  from: string
  to: string
  start: number
  end: number
}

const randomFrames = () => Math.floor(Math.random() * MAX_DELAY_FRAMES)

/** Morphs an element's text into another one through random symbols. */
export class TextScrambler {
  readonly #element: HTMLElement
  #slots: Slot[] = []
  #frameRequest = 0

  constructor(element: HTMLElement) {
    this.#element = element
  }

  /** Starts a new animation, replacing the current one (whose onDone is never called). */
  scrambleTo(text: string, onDone?: () => void): void {
    cancelAnimationFrame(this.#frameRequest)

    const from = [...this.#slots.map((slot) => slot.shown).join('')]
    const to = [...text]
    this.#resize(Math.max(MIN_SLOTS, from.length, to.length))
    this.#slots.forEach((slot, i) => {
      slot.from = from[i] ?? ''
      slot.to = to[i] ?? ''
      slot.start = randomFrames()
      slot.end = slot.start + randomFrames()
    })
    // Lets the CSS shrink names that would not fit on the screen.
    this.#element.style.setProperty('--chars', String(Math.max(1, to.length)))

    // Based on time, so it runs at the same speed on 60 Hz and 120 Hz screens.
    let startTime: number | undefined
    let lastFrame = -1
    const step = (now: number) => {
      startTime ??= now
      const frame = Math.round((now - startTime) / FRAME_MS)
      if (frame !== lastFrame) {
        lastFrame = frame
        if (this.#draw(frame)) {
          onDone?.()
          return
        }
      }
      this.#frameRequest = requestAnimationFrame(step)
    }
    this.#frameRequest = requestAnimationFrame(step)
  }

  clear(): void {
    cancelAnimationFrame(this.#frameRequest)
    this.#slots = []
    this.#element.replaceChildren()
  }

  /** Returns true once every slot shows its final character. */
  #draw(frame: number): boolean {
    let isDone = true
    for (const slot of this.#slots) {
      if (frame >= slot.end) {
        this.#show(slot, slot.to, false)
        continue
      }
      isDone = false
      if (frame < slot.start) {
        this.#show(slot, slot.from, false)
      } else if (!slot.isSymbol || Math.random() < SYMBOL_CHANGE_CHANCE) {
        this.#show(slot, randomItem(SYMBOLS) ?? '', true)
      }
    }
    return isDone
  }

  /** Touches the DOM only for what changed. textContent also keeps names from being parsed as HTML. */
  #show(slot: Slot, text: string, isSymbol: boolean): void {
    if (slot.shown !== text) {
      slot.shown = text
      slot.element.textContent = text
    }
    if (slot.isSymbol !== isSymbol) {
      slot.isSymbol = isSymbol
      slot.element.className = isSymbol ? 'symbol' : ''
    }
  }

  /** Reuses the existing spans between animations. */
  #resize(length: number): void {
    while (this.#slots.length > length) this.#slots.pop()?.element.remove()
    while (this.#slots.length < length) {
      const element = document.createElement('span')
      this.#element.append(element)
      this.#slots.push({ element, shown: '', isSymbol: false, from: '', to: '', start: 0, end: 0 })
    }
  }
}
