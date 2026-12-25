import { memo, type ComponentProps } from 'react'
import { MAX_NAME_LENGTH, type Student } from '../lib/students.ts'
import { PixelButton } from './PixelButton.tsx'
import { StudentRow } from './StudentRow.tsx'

type StudentListPanelProps = {
  isOpen: boolean
  students: readonly Student[]
  onAdd: (name: string) => void
  onRemove: (id: string) => void
  onClose: () => void
}

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>

/** Stays mounted while closed, so scroll position and half-typed names survive. */
export const StudentListPanel = memo(function StudentListPanel({
  isOpen,
  students,
  onAdd,
  onRemove,
  onClose,
}: StudentListPanelProps) {
  const handleSubmit: SubmitHandler = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    onAdd(String(new FormData(form).get('name') ?? ''))
    form.reset()
  }

  return (
    <div className="list-container" hidden={!isOpen}>
      <ul className="list">
        {students.map((student) => (
          <StudentRow key={student.id} student={student} onRemove={onRemove} />
        ))}
      </ul>

      <form onSubmit={handleSubmit}>
        <label htmlFor="student-name">Add to list:</label>
        <input
          id="student-name"
          name="name"
          type="text"
          maxLength={MAX_NAME_LENGTH}
          spellCheck={false}
          autoComplete="off"
        />
        <div className="form-buttons">
          <PixelButton type="submit">Add</PixelButton>
          <PixelButton variant="danger" onClick={onClose}>Close</PixelButton>
        </div>
      </form>
    </div>
  )
})
