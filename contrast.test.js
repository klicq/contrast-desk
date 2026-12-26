const {test} = require('node:test');
const assert = require('node:assert/strict');
const {parseColors,rankPairs} = require('./contrast.js');

test('expands, normalizes and deduplicates hex codes', () => {
  assert.deepEqual(parseColors('fff,#a23  FFFFFF'), ['#FFFFFF','#AA2233']);
  assert.throws(() => parseColors('123# abc'));
  assert.throws(() => parseColors('#aaa aaaaaa'));
});
test('ranks every unordered pair once', () => {
  const result = rankPairs(parseColors('fff 000 abc 123'));
  assert.equal(result.length,6);
  assert.equal(result[0].ratio,21);
  assert.equal(result[0].paper,'#FFFFFF');
});
test('filters using the unrounded ratio', () => {
  const colors = parseColors('777 fff');
  assert.equal(rankPairs(colors,4.5).length,0);
  assert.equal(rankPairs(colors,4.4).length,1);
});
