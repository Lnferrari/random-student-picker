export const MAX_NAME_LENGTH = 30

export type Student = {
  readonly id: string
  readonly name: string
  readonly picked: boolean
}

export type StudentsAction =
  | { type: 'add'; id: string; name: string }
  | { type: 'remove'; id: string }
  | { type: 'pick'; id: string }
  | { type: 'resetPicks' }

export function studentsReducer(
  students: readonly Student[],
  action: StudentsAction,
): readonly Student[] {
  switch (action.type) {
    case 'add': {
      const name = action.name.trim()
      return name ? [...students, { id: action.id, name, picked: false }] : students
    }
    case 'remove':
      return students.filter((student) => student.id !== action.id)
    case 'pick':
      return students.map((student) =>
        student.id === action.id ? { ...student, picked: true } : student,
      )
    case 'resetPicks':
      return students.map((student) => (student.picked ? { ...student, picked: false } : student))
  }
}

export function getAvailable(students: readonly Student[]): Student[] {
  return students.filter((student) => !student.picked)
}
