import assert from 'node:assert/strict'
import { test } from 'node:test'
import { getAvailable, studentsReducer, type Student } from './students.ts'

const ana: Student = { id: '1', name: 'Ana', picked: true }
const leo: Student = { id: '2', name: 'Leo', picked: false }
const otherLeo: Student = { id: '3', name: 'Leo', picked: false }

test('removing an already picked student keeps everyone else in the draw', () => {
  const next = studentsReducer([ana, leo, otherLeo], { type: 'remove', id: ana.id })
  assert.deepEqual(getAvailable(next), [leo, otherLeo])
})

test('students with the same name are independent', () => {
  const next = studentsReducer([leo, otherLeo], { type: 'pick', id: otherLeo.id })
  assert.deepEqual(getAvailable(next), [leo])
})

test('names are trimmed and blank ones ignored', () => {
  const added = studentsReducer([], { type: 'add', id: '1', name: '  Ana ' })
  assert.deepEqual(added, [{ id: '1', name: 'Ana', picked: false }])
  assert.equal(studentsReducer(added, { type: 'add', id: '2', name: '   ' }), added)
})

test('resetting the picks keeps the list', () => {
  const next = studentsReducer([ana, leo], { type: 'resetPicks' })
  assert.deepEqual(next.map((s) => s.name), ['Ana', 'Leo'])
  assert.equal(getAvailable(next).length, 2)
})
