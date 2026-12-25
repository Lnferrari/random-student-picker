import { useCallback, useEffect, useReducer } from 'react'
import { studentsReducer } from '../lib/students.ts'
import { loadStudents, saveStudents } from '../lib/studentsStorage.ts'

// Not crypto.randomUUID(): it is missing on plain http, e.g. when testing from a phone.
const createId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`

/** The student list, saved in this browser. Opening the app also renews its expiry. */
export function useStudents() {
  const [students, dispatch] = useReducer(studentsReducer, undefined, () => loadStudents())

  useEffect(() => saveStudents(students), [students])

  const addStudent = useCallback(
    (name: string) => dispatch({ type: 'add', id: createId(), name }),
    [],
  )
  const removeStudent = useCallback((id: string) => dispatch({ type: 'remove', id }), [])
  const markPicked = useCallback((id: string) => dispatch({ type: 'pick', id }), [])
  const resetPicks = useCallback(() => dispatch({ type: 'resetPicks' }), [])

  return { students, addStudent, removeStudent, markPicked, resetPicks }
}
