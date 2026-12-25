import type { Student } from './students.ts'

export const STORAGE_KEY = 'random-student-picker:students'
/** The list is forgotten after this long without being used. */
export const MAX_AGE_MS = 48 * 60 * 60 * 1000

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>

function isStudent(value: unknown): value is Student {
  if (typeof value !== 'object' || value === null) return false
  const { id, name, picked } = value as Record<string, unknown>
  return typeof id === 'string' && typeof name === 'string' && typeof picked === 'boolean'
}

export function parseStudents(raw: string | null, now: number): Student[] {
  if (!raw) return []
  try {
    const data = JSON.parse(raw) as { savedAt?: unknown; students?: unknown } | null
    if (typeof data?.savedAt !== 'number' || now - data.savedAt > MAX_AGE_MS) return []
    return Array.isArray(data.students) ? data.students.filter(isStudent) : []
  } catch {
    return []
  }
}

// Storage can throw (blocked cookies, full quota): the app then works without saving.

export function loadStudents(getStorage: () => StorageLike = () => localStorage): Student[] {
  try {
    return parseStudents(getStorage().getItem(STORAGE_KEY), Date.now())
  } catch {
    return []
  }
}

export function saveStudents(
  students: readonly Student[],
  getStorage: () => StorageLike = () => localStorage,
): void {
  try {
    if (students.length === 0) getStorage().removeItem(STORAGE_KEY)
    else getStorage().setItem(STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), students }))
  } catch {
    // Not saved; nothing else depends on it.
  }
}
