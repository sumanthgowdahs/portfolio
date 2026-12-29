import { test } from 'node:test'
import assert from 'node:assert/strict'
import { projects, notes, routes, routeInfo } from '../src/data.js'
test('every case study and note has a unique prerender route', () => {
  assert.equal(new Set(routes).size, routes.length)
  assert.equal(routes.length, projects.length + notes.length + 2)
  for (const project of projects) {
    const route = routeInfo('/projects/' + project.slug + '/')
    assert.equal(route.kind, 'project')
    assert.equal(route.item, project)
    assert.ok(project.problem && project.approach && project.outcome)
  }
  for (const note of notes) assert.equal(routeInfo('/notes/' + note.slug).kind, 'note')
})
test('root, resume and missing routes resolve predictably', () => {
  assert.equal(routeInfo('/').kind, 'home')
  assert.equal(routeInfo('/resume/').kind, 'resume')
  assert.equal(routeInfo('/nonexistent').kind, 'missing')
})
