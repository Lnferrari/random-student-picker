import { useCallback, useRef, useState } from 'react'
import { PixelButton } from './components/PixelButton.tsx'
import { ScrambleText, type ScrambleTextHandle } from './components/ScrambleText.tsx'
import { StudentListPanel } from './components/StudentListPanel.tsx'
import { useDraw } from './hooks/useDraw.ts'
import { useStudents } from './hooks/useStudents.ts'

export function App() {
  const { students, addStudent, removeStudent, markPicked, resetPicks } = useStudents()
  const displayRef = useRef<ScrambleTextHandle>(null)
  const { canPick, isPicking, pick, cancel } = useDraw({ students, displayRef, onPick: markPicked })
  const [isListOpen, setIsListOpen] = useState(false)
  const closeList = useCallback(() => setIsListOpen(false), [])

  const handleReset = () => {
    cancel()
    resetPicks()
  }

  return (
    <main>
      <ScrambleText ref={displayRef} />

      <StudentListPanel
        isOpen={isListOpen}
        students={students}
        onAdd={addStudent}
        onRemove={removeStudent}
        onClose={closeList}
      />

      <div className="buttons">
        <div className="button-wrapper">
          <PixelButton variant="danger" onClick={handleReset}>Reset</PixelButton>
          <PixelButton variant="warning" onClick={() => setIsListOpen(true)}>Edit list</PixelButton>
        </div>
        <div className="button-wrapper">
          {/* aria-disabled rather than disabled, so the button keeps its focus and look mid-draw. */}
          <PixelButton fullWidth aria-disabled={!canPick} aria-busy={isPicking} onClick={pick}>
            Pick one!
          </PixelButton>
        </div>
      </div>
    </main>
  )
}
