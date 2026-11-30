import assert from 'node:assert/strict'
import {test} from 'node:test'
import {remark} from 'remark'
import applySettings from '../lib/apply-settings.mjs'

test('settings are applied when stringifying', async () => {
  const file = await remark().use(applySettings({bullet: '+'}))
    .process('- a\n- b\n')
  assert.equal(String(file), '+ a\n+ b\n')
})

test('settings are merged with earlier settings', async () => {
  const file = await remark()
    .data('settings', {bullet: '+', emphasis: '_'})
    .use(applySettings({bullet: '-'}))
    .process('* *a*\n')
  assert.equal(String(file), '- _a_\n')
})
