import assert from 'node:assert/strict'
import {test} from 'node:test'
import {remark} from 'remark'
import stripRedundantLinkTitles from '../plugins/strip-link-titles.mjs'

async function format(value) {
  return String(await remark().use(stripRedundantLinkTitles).process(value))
}

test('title equal to the link text is dropped', async () => {
  assert.equal(await format('[a *b*](https://x.test "a b")\n'),
    '[a *b*](https://x.test)\n')
  assert.equal(await format('[![i](i.png)a](https://x.test "a")\n'),
    '[![i](i.png)a](https://x.test)\n')
})

test('title equal to the URL is dropped', async () => {
  assert.equal(await format('[a](https://x.test "https://x.test")\n'),
    '[a](https://x.test)\n')
})

test('nested links in other nodes are handled', async () => {
  assert.equal(await format('* *[a](https://x.test "a")*\n'),
    '* *[a](https://x.test)*\n')
})

test('a distinct title is kept', async () => {
  assert.equal(await format('[a](https://x.test "Tooltip")\n'),
    '[a](https://x.test "Tooltip")\n')
})
