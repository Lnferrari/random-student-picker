import { memo } from 'react'
import type { Student } from '../lib/students.ts'
import { TrashIcon } from './TrashIcon.tsx'

type StudentRowProps = {
  student: Student
  onRemove: (id: string) => void
}

/** Memoized: adding or removing one student does not re-render the others. */
export const StudentRow = memo(function StudentRow({ student, onRemove }: StudentRowProps) {
  return (
    <li className="student-row">
      <span className={student.picked ? 'student-name student-name--picked' : 'student-name'}>
        {student.name}
      </span>
      <button
        type="button"
        className="delete"
        aria-label={`Remove ${student.name}`}
        onClick={() => onRemove(student.id)}
      >
        <TrashIcon />
      </button>
    </li>
  )
})
