import { memo, useImperativeHandle, useLayoutEffect, useRef, type Ref } from 'react'
import { TextScrambler } from '../lib/textScrambler.ts'

export type ScrambleTextHandle = {
  scrambleTo: (text: string, onDone?: () => void) => void
  clear: () => void
}

/**
 * The animation writes to the DOM directly: driving ~60 updates per second
 * through React state would re-render the tree on every frame.
 */
export const ScrambleText = memo(function ScrambleText({ ref }: { ref: Ref<ScrambleTextHandle> }) {
  const elementRef = useRef<HTMLDivElement>(null)
  const scramblerRef = useRef<TextScrambler | null>(null)

  useLayoutEffect(() => {
    if (!elementRef.current) return
    const scrambler = new TextScrambler(elementRef.current)
    scramblerRef.current = scrambler
    return () => {
      scrambler.clear()
      scramblerRef.current = null
    }
  }, [])

  useImperativeHandle(
    ref,
    () => ({
      scrambleTo: (text, onDone) => scramblerRef.current?.scrambleTo(text, onDone),
      clear: () => scramblerRef.current?.clear(),
    }),
    [],
  )

  return (
    <div className="display-container">
      <div className="display" ref={elementRef} />
    </div>
  )
})
