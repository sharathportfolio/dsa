import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { groups, slug, validSlug, rankSearch } from '../lib/shared.mjs';
const base = new URL('../content/', import.meta.url);
function variants(cat, slug) {
  return JSON.parse(
    fs.readFileSync(new URL(`${cat}/${slug}.solutions.json`, base), 'utf8'),
  );
}
function fn(code, name, extras = {}) {
  return vm.runInNewContext(`${code}\n${name}`, extras);
}
const array = (x) => JSON.parse(JSON.stringify(x));
test('unique categories and valid slugs', () => {
  assert.equal(new Set(groups.map((g) => g[0])).size, groups.length);
  assert.equal(slug('Fast & Slow Pointers'), 'fast-slow-pointers');
  assert.ok(validSlug('linked-list'));
  assert.ok(!validSlug('../bad'));
});
test('rank search prioritizes titles and supports multiword text', () => {
  const a = [
    { title: 'Arrays', search: 'index and linked list' },
    { title: 'Linked List', search: 'node references' },
  ];
  assert.equal(rankSearch(a, 'linked list')[0].title, 'Linked List');
  assert.equal(rankSearch(a, 'node references').length, 1);
  assert.equal(rankSearch(a, 'notfound').length, 0);
});
for (const v of variants('problems', 'two-sum'))
  test(`Two Sum: ${v.label}`, () => {
    const f = fn(v.code.JavaScript, 'twoSum');
    for (const [input, target] of [
      [[2, 7, 11, 15], 9],
      [[3, 3], 6],
      [[-3, 4, 3, 90], 0],
    ]) {
      let [i, j] = f(input, target);
      assert.notEqual(i, j);
      assert.equal(input[i] + input[j], target);
    }
  });
class ListNode {
  constructor(val = 0, next = null) {
    this.val = val;
    this.next = next;
  }
}
const list = (a) => a.reduceRight((n, v) => new ListNode(v, n), null);
const values = (n) => {
  let a = [];
  while (n) {
    a.push(n.val ?? n.value);
    n = n.next;
    if (a.length > 100) throw Error('Cycle');
  }
  return a;
};
for (const v of variants('problems', 'merge-two-sorted-lists'))
  test(`Merge lists: ${v.label}`, () => {
    if (v.label.startsWith('Custom')) {
      const { Node, LinkedList } = fn(v.code.JavaScript, '({Node,LinkedList})');
      const make = (a) =>
        a.reduceRight((n, v) => {
          const x = new Node(v);
          x.next = n;
          return x;
        }, null);
      assert.deepEqual(
        values(LinkedList.mergeTwoLists(make([1, 2, 4]), make([1, 3, 4]))),
        [1, 1, 2, 3, 4, 4],
      );
      assert.equal(LinkedList.mergeTwoLists(null, null), null);
    } else {
      const f = fn(v.code.JavaScript, 'mergeTwoLists', { ListNode });
      assert.deepEqual(
        values(f(list([1, 2, 4]), list([1, 3, 4]))),
        [1, 1, 2, 3, 4, 4],
      );
      assert.deepEqual(values(f(null, list([0]))), [0]);
      assert.equal(f(null, null), null);
    }
  });
for (const v of variants('problems', 'reverse-linked-list'))
  test(`Reverse list: ${v.label}`, () => {
    const f = fn(v.code.JavaScript, 'reverseList');
    assert.deepEqual(values(f(list([1, 2, 3]))), [3, 2, 1]);
    assert.equal(f(null), null);
  });
for (const v of variants('problems', 'binary-search'))
  test(`Binary search: ${v.label}`, () => {
    const f = fn(v.code.JavaScript, 'search');
    assert.equal(f([-1, 0, 3, 5, 9, 12], 9), 4);
    assert.equal(f([1, 3, 5], 2), -1);
    assert.equal(f([], 1), -1);
  });
for (const v of variants('problems', 'valid-parentheses'))
  test(`Parentheses: ${v.label}`, () => {
    const f = fn(v.code.JavaScript, 'isValid');
    assert.equal(f('({[]})'), true);
    assert.equal(f('([)]'), false);
    assert.equal(f('('), false);
  });
for (const v of variants(
  'problems',
  'longest-substring-without-repeating-characters',
))
  test(`Substring: ${v.label}`, () => {
    const f = fn(v.code.JavaScript, 'lengthOfLongestSubstring');
    assert.equal(f('abcabcbb'), 3);
    assert.equal(f(''), 0);
    assert.equal(f('bbbbb'), 1);
  });
for (const [slug, name] of [
  ['bubble-sort', 'bubbleSort'],
  ['selection-sort', 'selectionSort'],
  ['insertion-sort', 'insertionSort'],
])
  test(name, () => {
    const f = fn(variants('algorithms', slug)[0].code.JavaScript, name);
    assert.deepEqual(array(f([5, 1, 3, 1, 0])), [0, 1, 1, 3, 5]);
    assert.deepEqual(array(f([])), []);
  });
test('LinkedList custom append and reversal', () => {
  const C = fn(
    variants('data-structures', 'linked-list')[0].code.JavaScript,
    'LinkedList',
  );
  const l = new C();
  l.reverse();
  l.push(1);
  l.push(2);
  l.push(3);
  l.reverse();
  assert.deepEqual(array(l.toArray()), [3, 2, 1]);
  l.push(4);
  assert.deepEqual(array(l.toArray()), [3, 2, 1, 4]);
});
test('Queue FIFO and empty behavior', () => {
  const C = fn(
    variants('data-structures', 'queue')[0].code.JavaScript,
    'Queue',
  );
  const q = new C();
  assert.equal(q.dequeue(), undefined);
  q.enqueue(1);
  q.enqueue(2);
  assert.equal(q.dequeue(), 1);
  assert.equal(q.dequeue(), 2);
  q.enqueue(3);
  assert.equal(q.dequeue(), 3);
});
// test('DSU merges and recognizes existing components', () => {
//   const C = fn(
//     variants('data-structures', 'disjoint-set')[0].code.JavaScript,
//     'DSU',
//   );
//   const d = new C(4);
//   assert.equal(d.union(0, 1), true);
//   assert.equal(d.union(0, 1), false);
//   assert.equal(d.union(1, 2), true);
//   assert.equal(d.find(0), d.find(2));
//   assert.notEqual(d.find(0), d.find(3));
// });
test('prefix sum and half-open query', () => {
  const { prefixSums, rangeSum } = fn(
    variants('patterns', 'prefix-sum')[0].code.JavaScript,
    '({prefixSums,rangeSum})',
  );
  assert.deepEqual(array(prefixSums([1, 2, 3])), [0, 1, 3, 6]);
  assert.equal(rangeSum(prefixSums([1, 2, 3]), 1, 3), 5);
});
test('fixed sliding window handles negative values', () => {
  const f = fn(
    variants('patterns', 'sliding-window')[0].code.JavaScript,
    'maxWindow',
  );
  assert.equal(f([-4, -2, -5], 2), -6);
  assert.equal(f([1, 4, 2, 3], 2), 6);
});
test('merge sort and empty input', () => {
  const f = fn(
    variants('algorithms', 'merge-sort')[0].code.JavaScript,
    'mergeSort',
  );
  assert.deepEqual(array(f([5, 1, 3, 1, 0])), [0, 1, 1, 3, 5]);
  assert.deepEqual(array(f([])), []);
});
test('BFS and DFS visit reachable vertices once', () => {
  for (const [slug, name] of [
    ['breadth-first-search', 'bfs'],
    ['depth-first-search', 'dfs'],
  ]) {
    const f = fn(variants('algorithms', slug)[0].code.JavaScript, name);
    const g = [[1, 2], [0, 2], [0, 1], []];
    assert.deepEqual(array(f(g, 0)).sort(), [0, 1, 2]);
  }
});
test('DP stairs recurrence', () => {
  const f = fn(
    variants('algorithms', 'dynamic-programming')[0].code.JavaScript,
    'climbStairs',
  );
  assert.equal(f(0), 1);
  assert.equal(f(1), 1);
  assert.equal(f(5), 8);
});
test('all supplied JavaScript snippets parse', () => {
  for (const cat of fs.readdirSync(base)) {
    const dir = new URL(cat + '/', base);
    for (const file of fs
      .readdirSync(dir)
      .filter((x) => x.endsWith('.solutions.json'))) {
      for (const v of JSON.parse(fs.readFileSync(new URL(file, dir), 'utf8')))
        assert.doesNotThrow(
          () => new vm.Script(v.code.JavaScript),
          cat + '/' + file + ' ' + v.label,
        );
    }
  }
});
