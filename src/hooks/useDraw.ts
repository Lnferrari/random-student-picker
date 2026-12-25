import { useEffect, useEffectEvent, useRef, useState, type RefObject } from 'react'
import type { ScrambleTextHandle } from '../components/ScrambleText.tsx'
import { randomItem, randomOtherItem } from '../lib/random.ts'
import { getAvailable, type Student } from '../lib/students.ts'
import { useSounds } from './useSounds.ts'

const SPIN_MS = 2500
const REVEAL_MS = 700

/** idle -> spinning (names roll by) -> revealing (winner appears) -> idle */
type Phase = 'idle' | 'spinning' | 'revealing'

type UseDrawOptions = {
  students: readonly Student[]
  displayRef: RefObject<ScrambleTextHandle | null>
  onPick: (id: string) => void
}

export function useDraw({ students, displayRef, onPick }: UseDrawOptions) {
  const [phase, setPhase] = useState<Phase>('idle')
  const rollingRef = useRef<Student>(undefined)
  const { playMusic, pauseMusic, playSuccess } = useSounds()

  const available = getAvailable(students)
  const isPicking = phase !== 'idle'
  const canPick = !isPicking && available.length > 0

  const pick = () => {
    if (!canPick) return
    playMusic()
    setPhase('spinning')
  }

  const cancel = () => {
    pauseMusic()
    displayRef.current?.clear()
    setPhase('idle')
  }

  // Effect Events read the latest list, which can be edited while a draw is running.
  const nextRollingName = useEffectEvent(() => {
    rollingRef.current = randomOtherItem(available, rollingRef.current)
    return rollingRef.current?.name
  })

  const revealWinner = useEffectEvent(() => {
    const winner = randomItem(available)
    if (!winner) {
      cancel()
      return
    }
    displayRef.current?.scrambleTo(winner.name)
    onPick(winner.id)
    setPhase('revealing')
  })

  const finish = useEffectEvent(() => {
    pauseMusic()
    playSuccess()
    setPhase('idle')
  })

  useEffect(() => {
    if (phase === 'spinning') {
      const roll = () => {
        const name = nextRollingName()
        if (name !== undefined) displayRef.current?.scrambleTo(name, roll)
      }
      roll()
      const timer = window.setTimeout(() => revealWinner(), SPIN_MS)
      return () => window.clearTimeout(timer)
    }
    if (phase === 'revealing') {
      const timer = window.setTimeout(() => finish(), REVEAL_MS)
      return () => window.clearTimeout(timer)
    }
  }, [phase, displayRef])

  return { canPick, isPicking, pick, cancel }
}
