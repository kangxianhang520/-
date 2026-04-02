"use strict";

function assertArrayLike(value, methodName) {
  if (value == null) {
    throw new TypeError(`${methodName} called on null or undefined`);
  }
}

function assertFunction(callback, methodName) {
  if (typeof callback !== "function") {
    throw new TypeError(`${methodName} callback must be a function`);
  }
}

function toLength(value) {
  const number = Number(value);
  if (Number.isNaN(number) || number <= 0) {
    return 0;
  }
  if (!Number.isFinite(number)) {
    return Number.MAX_SAFE_INTEGER;
  }
  return Math.min(Math.floor(number), Number.MAX_SAFE_INTEGER);
}

function toIntegerOrInfinity(value) {
  const number = Number(value);
  if (Number.isNaN(number) || number === 0) {
    return 0;
  }
  if (!Number.isFinite(number)) {
    return number;
  }
  return Math.trunc(number);
}

function map(array, callback, thisArg) {
  assertArrayLike(array, "map");
  assertFunction(callback, "map");

  const source = Object(array);
  const length = toLength(source.length);
  const result = new Array(length);

  for (let index = 0; index < length; index += 1) {
    if (!(index in source)) {
      continue;
    }
    result[index] = callback.call(thisArg, source[index], index, source);
  }

  return result;
}

function filter(array, callback, thisArg) {
  assertArrayLike(array, "filter");
  assertFunction(callback, "filter");

  const source = Object(array);
  const length = toLength(source.length);
  const result = [];

  for (let index = 0; index < length; index += 1) {
    if (!(index in source)) {
      continue;
    }
    const value = source[index];
    if (callback.call(thisArg, value, index, source)) {
      result.push(value);
    }
  }

  return result;
}

function reduce(array, callback, initialValue) {
  assertArrayLike(array, "reduce");
  assertFunction(callback, "reduce");

  const source = Object(array);
  const length = toLength(source.length);
  let index = 0;
  let accumulator;

  if (arguments.length >= 3) {
    accumulator = initialValue;
  } else {
    while (index < length && !(index in source)) {
      index += 1;
    }
    if (index >= length) {
      throw new TypeError("Reduce of empty array with no initial value");
    }
    accumulator = source[index];
    index += 1;
  }

  for (; index < length; index += 1) {
    if (!(index in source)) {
      continue;
    }
    accumulator = callback(accumulator, source[index], index, source);
  }

  return accumulator;
}

function find(array, callback, thisArg) {
  assertArrayLike(array, "find");
  assertFunction(callback, "find");

  const source = Object(array);
  const length = toLength(source.length);

  for (let index = 0; index < length; index += 1) {
    const value = source[index];
    if (callback.call(thisArg, value, index, source)) {
      return value;
    }
  }

  return undefined;
}

function findIndex(array, callback, thisArg) {
  assertArrayLike(array, "findIndex");
  assertFunction(callback, "findIndex");

  const source = Object(array);
  const length = toLength(source.length);

  for (let index = 0; index < length; index += 1) {
    if (callback.call(thisArg, source[index], index, source)) {
      return index;
    }
  }

  return -1;
}

function some(array, callback, thisArg) {
  assertArrayLike(array, "some");
  assertFunction(callback, "some");

  const source = Object(array);
  const length = toLength(source.length);

  for (let index = 0; index < length; index += 1) {
    if (!(index in source)) {
      continue;
    }
    if (callback.call(thisArg, source[index], index, source)) {
      return true;
    }
  }

  return false;
}

function every(array, callback, thisArg) {
  assertArrayLike(array, "every");
  assertFunction(callback, "every");

  const source = Object(array);
  const length = toLength(source.length);

  for (let index = 0; index < length; index += 1) {
    if (!(index in source)) {
      continue;
    }
    if (!callback.call(thisArg, source[index], index, source)) {
      return false;
    }
  }

  return true;
}

function flattenInto(result, source, length, depth) {
  for (let index = 0; index < length; index += 1) {
    if (!(index in source)) {
      continue;
    }

    const value = source[index];
    if (Array.isArray(value) && depth > 0) {
      flattenInto(result, value, toLength(value.length), depth - 1);
    } else {
      result.push(value);
    }
  }
}

function flat(array, depth = 1) {
  assertArrayLike(array, "flat");

  const source = Object(array);
  const length = toLength(source.length);
  const normalizedDepth = depth === undefined ? 1 : toIntegerOrInfinity(depth);
  const result = [];

  flattenInto(result, source, length, normalizedDepth < 0 ? 0 : normalizedDepth);
  return result;
}

function flatMap(array, callback, thisArg) {
  assertArrayLike(array, "flatMap");
  assertFunction(callback, "flatMap");

  const mapped = map(array, callback, thisArg);
  return flat(mapped, 1);
}

function sameValueZero(a, b) {
  return a === b || (Number.isNaN(a) && Number.isNaN(b));
}

function includes(array, valueToFind, fromIndex = 0) {
  assertArrayLike(array, "includes");

  const source = Object(array);
  const length = toLength(source.length);
  if (length === 0) {
    return false;
  }

  let start = toIntegerOrInfinity(fromIndex);
  if (start === Infinity) {
    return false;
  }
  if (start < 0) {
    start = Math.max(length + start, 0);
  }

  for (let index = start; index < length; index += 1) {
    if (sameValueZero(source[index], valueToFind)) {
      return true;
    }
  }
  return false;
}

module.exports = {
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
};
