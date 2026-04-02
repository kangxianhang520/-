# Array API Methods

一个轻量级的 JavaScript 数组 API 练习库，使用普通函数复现常见数组方法，便于学习方法行为与边界处理。

## 提供的方法

- `map(array, callback, thisArg?)`
- `filter(array, callback, thisArg?)`
- `reduce(array, callback, initialValue?)`
- `find(array, callback, thisArg?)`
- `findIndex(array, callback, thisArg?)`
- `some(array, callback, thisArg?)`
- `every(array, callback, thisArg?)`
- `flat(array, depth = 1)`
- `flatMap(array, callback, thisArg?)`
- `includes(array, valueToFind, fromIndex = 0)`

## 快速开始

```bash
npm test
```

## 使用示例

```js
const {
  map,
  filter,
  reduce,
  flat,
  flatMap,
  includes,
} = require("./src/arrayApiMethods");

const nums = [1, 2, 3, 4];

console.log(map(nums, (n) => n * 2)); // [2, 4, 6, 8]
console.log(filter(nums, (n) => n % 2 === 0)); // [2, 4]
console.log(reduce(nums, (sum, n) => sum + n, 0)); // 10
console.log(flat([1, [2, [3]]], 2)); // [1, 2, 3]
console.log(flatMap(nums, (n) => [n, n * 10])); // [1, 10, 2, 20, 3, 30, 4, 40]
console.log(includes([1, 2, NaN], NaN)); // true
```

> 说明：该库优先贴近原生行为，并对输入类型进行校验，抛出清晰错误信息，便于学习和调试。
