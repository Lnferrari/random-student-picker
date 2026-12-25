import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { Student } from './students.ts'
import { loadStudents, MAX_AGE_MS, parseStudents, saveStudents } from './studentsStorage.ts'

const students: Student[] = [{ id: '1', name: 'Ana', picked: false }]
const raw = JSON.stringify({ savedAt: 1000, students })

test('the list expires after 48 hours', () => {
  assert.deepEqual(parseStudents(raw, 1000 + MAX_AGE_MS), students)
  assert.deepEqual(parseStudents(raw, 1001 + MAX_AGE_MS), [])
})

test('missing or corrupt data gives an empty list', () => {
  for (const bad of [null, '', '{', 'null', '[]', '{"savedAt":1000,"students":[{"id":1}]}']) {
    assert.deepEqual(parseStudents(bad, 1000), [])
  }
})

test('blocked storage does not break the app', () => {
  const blocked = () => {
    throw new Error('SecurityError')
  }
  assert.deepEqual(loadStudents(blocked), [])
  assert.doesNotThrow(() => saveStudents(students, blocked))
})
