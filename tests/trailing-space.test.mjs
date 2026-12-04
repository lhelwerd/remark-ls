import assert from 'node:assert/strict'
import {test} from 'node:test'
import {remark} from 'remark'
import trailingSpaceText from '../plugins/trailing-space.mjs'

async function format(value) {
  const processor = remark()
    .data('settings', {handlers: {text: trailingSpaceText}})
  return String(await processor.process(value))
}

test('soft line breaks get a trailing space', async () => {
  assert.equal(await format('a\nb\nc\n'), 'a \nb \nc\n')
  assert.equal(await format('* a\n  b\n'), '* a \n  b\n')
})

test('soft line breaks around other inline nodes', async () => {
  assert.equal(await format('a\n*b*\nc\n'), 'a \n*b* \nc\n')
})

test('text that needs escaping is still escaped', async () => {
  assert.equal(await format('a\n\\*b\n'), 'a \n\\*b\n')
})

test('existing trailing spaces are left alone', async () => {
  assert.equal(await format('a \nb\n'), 'a \nb\n')
})

test('hard breaks, code and single-line text are left alone', async () => {
  assert.equal(await format('a\\\nb\n'), 'a\\\nb\n')
  assert.equal(await format('```\na\nb\n```\n'), '```\na\nb\n```\n')
  assert.equal(await format('# a\n'), '# a\n')
})
