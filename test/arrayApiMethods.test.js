"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");

const {
  map,
  filter,
  reduce,
  find,
  findIndex,
  some,
  every,
  flat,
  flatMap,
  includes,
} = require("../src/arrayApiMethods");

test("map should transform values and preserve holes", () => {
  const source = [1, , 3];
  const result = map(source, (value) => value * 2);

  assert.equal(result.length, 3);
  assert.equal(0 in result, true);
  assert.equal(1 in result, false);
  assert.equal(2 in result, true);
  assert.deepEqual(result, [2, , 6]);
});

test("filter should select values and skip holes", () => {
  const source = [1, , 2, 3, , 4];
  const result = filter(source, (value) => value % 2 === 0);
  assert.deepEqual(result, [2, 4]);
});

test("reduce should support initial value and skip holes", () => {
  const source = [1, , 2, 3];
  const result = reduce(source, (acc, value) => acc + value, 0);
  assert.equal(result, 6);
});

test("reduce should throw on empty input without initial value", () => {
  assert.throws(
    () => reduce([], (acc, value) => acc + value),
    /Reduce of empty array with no initial value/
  );
});

test("find should iterate holes as undefined", () => {
  const source = [, , "x"];
  const calls = [];

  const value = find(source, (item, index) => {
    calls.push([index, item]);
    return item === undefined;
  });

  assert.equal(value, undefined);
  assert.deepEqual(calls, [[0, undefined]]);
});

test("findIndex should iterate holes as undefined", () => {
  const source = [, "a"];
  const index = findIndex(source, (value) => value === undefined);
  assert.equal(index, 0);
});

test("some should return true when any value matches", () => {
  const result = some([1, 2, 3], (value) => value > 2);
  assert.equal(result, true);
});

test("every should return true for empty array", () => {
  const result = every([], () => false);
  assert.equal(result, true);
});

test("flat should flatten one level by default and drop holes", () => {
  const result = flat([1, , [2, , [3]]]);
  assert.deepEqual(result, [1, 2, [3]]);
});

test("flat should flatten to provided depth", () => {
  const result = flat([1, [2, [3, [4]]]], 2);
  assert.deepEqual(result, [1, 2, 3, [4]]);
});

test("flatMap should map and flatten one level", () => {
  const result = flatMap([1, 2, 3], (value) => [value, value * 10]);
  assert.deepEqual(result, [1, 10, 2, 20, 3, 30]);
});

test("includes should use SameValueZero (NaN === NaN)", () => {
  assert.equal(includes([1, 2, NaN], NaN), true);
});

test("includes should support negative fromIndex", () => {
  assert.equal(includes([1, 2, 3], 1, -1), false);
  assert.equal(includes([1, 2, 3], 3, -1), true);
});

test("methods should throw when callback is not a function", () => {
  assert.throws(() => map([1], null), /map callback must be a function/);
  assert.throws(() => filter([1], 1), /filter callback must be a function/);
  assert.throws(() => reduce([1], {}), /reduce callback must be a function/);
  assert.throws(() => find([1], "fn"), /find callback must be a function/);
  assert.throws(() => findIndex([1], "fn"), /findIndex callback must be a function/);
  assert.throws(() => some([1], 3), /some callback must be a function/);
  assert.throws(() => every([1], 3), /every callback must be a function/);
  assert.throws(() => flatMap([1], 3), /flatMap callback must be a function/);
});
