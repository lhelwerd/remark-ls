import assert from 'node:assert/strict'
import {test} from 'node:test'
import {remark} from 'remark'
import tighten from '../plugins/tighten.mjs'

async function format(value) {
  return String(await remark().use(tighten).process(value))
}

test('loose lists become tight', async () => {
  assert.equal(await format('* a\n\n* b\n\n1. c\n\n2. d\n'),
    '* a\n* b\n\n1. c\n2. d\n')
})

test('nested loose lists and items become tight', async () => {
  assert.equal(await format('* a\n\n  * b\n\n  * c\n\n* d\n'),
    '* a\n  * b\n  * c\n* d\n')
})

test('other content is left alone', async () => {
  assert.equal(await format('# a\n\nb\n\nc\n'), '# a\n\nb\n\nc\n')
})
