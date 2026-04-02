# 数组 API 完全指南 (Array API Complete Guide)

JavaScript 数组方法的系统化参考手册，涵盖创建、遍历、变换、查找、排序等全部核心 API，附带示例代码与性能提示。

---

## 目录

- [一、数组基础](#一数组基础)
- [二、创建数组](#二创建数组)
- [三、添加与删除元素](#三添加与删除元素)
- [四、遍历方法](#四遍历方法)
- [五、变换方法 (映射、过滤、归约)](#五变换方法-映射过滤归约)
- [六、查找与判断](#六查找与判断)
- [七、排序与翻转](#七排序与翻转)
- [八、拼接与截取](#八拼接与截取)
- [九、扁平化](#九扁平化)
- [十、静态方法](#十静态方法)
- [十一、迭代器方法](#十一迭代器方法)
- [十二、类型化数组简介 (Typed Arrays)](#十二类型化数组简介-typed-arrays)
- [十三、实用技巧与模式](#十三实用技巧与模式)
- [十四、性能对比与建议](#十四性能对比与建议)
- [十五、常见面试题](#十五常见面试题)

---

## 一、数组基础

### 什么是数组

数组是一种有序的数据集合，在 JavaScript 中数组是对象的特殊形式，具有以下特性：

- 元素可以是任意类型（数字、字符串、对象、甚至其他数组）
- 长度动态可变
- 基于零索引 (0-indexed)

```javascript
const arr = [1, 'hello', { name: 'Alice' }, [2, 3]];
console.log(arr.length); // 4
console.log(arr[0]);     // 1
```

### 判断是否为数组

```javascript
Array.isArray([1, 2, 3]);           // true
Array.isArray('hello');              // false
Array.isArray({ length: 3 });       // false
Array.isArray(new Int8Array(3));     // false
```

### 稀疏数组 (Sparse Array)

```javascript
const sparse = [1, , , 4];
console.log(sparse.length); // 4
console.log(sparse[1]);     // undefined（但该位置并没有值）
console.log(1 in sparse);   // false — 位置 1 不存在
```

> ⚠️ 尽量避免稀疏数组，大多数数组方法对空槽的处理不一致。

---

## 二、创建数组

| 方式 | 示例 | 说明 |
|------|------|------|
| **字面量** | `[1, 2, 3]` | 最常用 |
| **Array 构造函数** | `new Array(3)` | 创建长度为 3 的空数组 |
| **Array.of()** | `Array.of(3)` | 创建包含元素 3 的数组 `[3]` |
| **Array.from()** | `Array.from('abc')` | 从类数组/可迭代对象创建 `['a','b','c']` |
| **Array.from() + mapFn** | `Array.from({length:5}, (_, i) => i)` | `[0,1,2,3,4]` |
| **展开运算符** | `[...new Set([1,2,2,3])]` | 从可迭代对象展开 `[1,2,3]` |
| **fill + map** | `new Array(5).fill(0).map((_, i) => i * 2)` | `[0,2,4,6,8]` |

### Array.of() vs Array()

```javascript
Array(3);      // [ , , ] — 长度为 3 的稀疏数组
Array.of(3);   // [3]     — 包含元素 3 的数组
Array.of(1, 2, 3); // [1, 2, 3]
```

### Array.from() 详解

```javascript
// 从字符串
Array.from('hello'); // ['h', 'e', 'l', 'l', 'o']

// 从 Set
Array.from(new Set([1, 2, 2, 3])); // [1, 2, 3]

// 从 Map
Array.from(new Map([['a', 1], ['b', 2]])); // [['a', 1], ['b', 2]]

// 从 NodeList（DOM 环境）
Array.from(document.querySelectorAll('div'));

// 带映射函数
Array.from([1, 2, 3], x => x * 2); // [2, 4, 6]

// 生成序列
Array.from({ length: 5 }, (_, i) => i + 1); // [1, 2, 3, 4, 5]
```

---

## 三、添加与删除元素

### 会修改原数组的方法 (Mutating)

| 方法 | 作用 | 返回值 |
|------|------|--------|
| `push(…items)` | 末尾添加一个或多个元素 | 新长度 |
| `pop()` | 移除末尾元素 | 被移除的元素 |
| `unshift(…items)` | 开头添加一个或多个元素 | 新长度 |
| `shift()` | 移除开头元素 | 被移除的元素 |
| `splice(start, deleteCount, …items)` | 任意位置增删改 | 被删除元素的数组 |

```javascript
const arr = [1, 2, 3];

arr.push(4);         // arr = [1, 2, 3, 4],  返回 4
arr.pop();           // arr = [1, 2, 3],     返回 4
arr.unshift(0);      // arr = [0, 1, 2, 3],  返回 4
arr.shift();         // arr = [1, 2, 3],     返回 0

// splice: 从索引 1 开始删除 1 个元素，并插入 'a', 'b'
arr.splice(1, 1, 'a', 'b'); // arr = [1, 'a', 'b', 3], 返回 [2]
```

### 不修改原数组的方法 (Non-mutating)

| 方法 | 作用 | 说明 |
|------|------|------|
| `concat(…arrays)` | 合并数组 | 返回新数组 |
| `slice(start, end)` | 截取子数组 | 返回新数组 |
| `toSpliced(start, deleteCount, …items)` | splice 的非变异版 | ES2023+ |
| `with(index, value)` | 替换指定位置元素 | ES2023+，返回新数组 |

```javascript
const a = [1, 2, 3];
const b = [4, 5];

a.concat(b);           // [1, 2, 3, 4, 5]  — a 不变
a.slice(1, 3);         // [2, 3]           — a 不变

// ES2023
a.toSpliced(1, 1, 9);  // [1, 9, 3]       — a 不变
a.with(0, 99);          // [99, 2, 3]      — a 不变
```

---

## 四、遍历方法

| 方法 | 用途 | 返回值 | 是否可中断 |
|------|------|--------|------------|
| `forEach(fn)` | 对每个元素执行操作 | `undefined` | ❌ |
| `for...of` | 遍历值 | — | ✅ (`break`) |
| `for...in` | 遍历索引（不推荐用于数组） | — | ✅ |
| `entries()` | 获取索引+值的迭代器 | Iterator | — |
| `keys()` | 获取索引迭代器 | Iterator | — |
| `values()` | 获取值迭代器 | Iterator | — |

### forEach

```javascript
const fruits = ['apple', 'banana', 'cherry'];

fruits.forEach((fruit, index, array) => {
  console.log(`${index}: ${fruit}`);
});
// 0: apple
// 1: banana
// 2: cherry
```

> ⚠️ `forEach` 无法使用 `break` 或 `return` 中断循环。如果需要提前退出，使用 `for...of` 或 `some()/every()`。

### for...of 与解构

```javascript
const scores = [85, 92, 78, 96];

for (const score of scores) {
  if (score > 90) {
    console.log(`高分: ${score}`);
    break;
  }
}

// 带索引
for (const [index, score] of scores.entries()) {
  console.log(`第 ${index + 1} 名: ${score} 分`);
}
```

---

## 五、变换方法 (映射、过滤、归约)

这些是函数式编程中最重要的数组方法，**都不修改原数组**。

### map() — 映射

对每个元素执行函数，返回新数组。

```javascript
const nums = [1, 2, 3, 4, 5];

const doubled = nums.map(n => n * 2);
// [2, 4, 6, 8, 10]

const users = [
  { name: 'Alice', age: 25 },
  { name: 'Bob', age: 30 }
];
const names = users.map(u => u.name);
// ['Alice', 'Bob']
```

### filter() — 过滤

返回满足条件的元素组成的新数组。

```javascript
const nums = [1, 2, 3, 4, 5, 6];

const evens = nums.filter(n => n % 2 === 0);
// [2, 4, 6]

// 去除假值 (falsy values)
const mixed = [0, 1, '', 'hello', null, undefined, false, 42];
const truthy = mixed.filter(Boolean);
// [1, 'hello', 42]
```

### reduce() — 归约

将数组归约为单个值。

```javascript
const nums = [1, 2, 3, 4, 5];

// 求和
const sum = nums.reduce((acc, cur) => acc + cur, 0);
// 15

// 求最大值
const max = nums.reduce((a, b) => Math.max(a, b));
// 5

// 分组
const people = [
  { name: 'Alice', city: 'Beijing' },
  { name: 'Bob', city: 'Shanghai' },
  { name: 'Carol', city: 'Beijing' }
];
const grouped = people.reduce((groups, person) => {
  const key = person.city;
  (groups[key] ??= []).push(person);
  return groups;
}, {});
// { Beijing: [{name:'Alice',...}, {name:'Carol',...}], Shanghai: [{name:'Bob',...}] }
```

### reduceRight() — 从右向左归约

```javascript
const nested = [[1, 2], [3, 4], [5, 6]];
const flattened = nested.reduceRight((acc, cur) => acc.concat(cur), []);
// [5, 6, 3, 4, 1, 2]
```

### flatMap() — 映射 + 扁平化

等价于 `map().flat(1)`，但更高效。

```javascript
const sentences = ['Hello World', 'Foo Bar'];
const words = sentences.flatMap(s => s.split(' '));
// ['Hello', 'World', 'Foo', 'Bar']

// 过滤 + 变换的简洁写法
const nums = [1, 2, 3, 4, 5];
const doubledEvens = nums.flatMap(n => n % 2 === 0 ? [n * 2] : []);
// [4, 8]
```

---

## 六、查找与判断

### 查找元素

| 方法 | 作用 | 返回值 |
|------|------|--------|
| `indexOf(item, fromIndex)` | 查找元素首次出现的索引 | 索引 或 `-1` |
| `lastIndexOf(item, fromIndex)` | 从后向前查找 | 索引 或 `-1` |
| `find(fn)` | 查找第一个满足条件的元素 | 元素 或 `undefined` |
| `findIndex(fn)` | 查找第一个满足条件的元素的索引 | 索引 或 `-1` |
| `findLast(fn)` | 从后向前查找满足条件的元素 | 元素 或 `undefined`（ES2023） |
| `findLastIndex(fn)` | 从后向前查找满足条件的元素的索引 | 索引 或 `-1`（ES2023） |

```javascript
const users = [
  { id: 1, name: 'Alice', age: 25 },
  { id: 2, name: 'Bob', age: 30 },
  { id: 3, name: 'Carol', age: 25 }
];

users.find(u => u.age === 25);
// { id: 1, name: 'Alice', age: 25 }

users.findIndex(u => u.name === 'Bob');
// 1

users.findLast(u => u.age === 25);
// { id: 3, name: 'Carol', age: 25 }

users.findLastIndex(u => u.age === 25);
// 2
```

### 判断方法

| 方法 | 作用 | 返回值 |
|------|------|--------|
| `includes(item, fromIndex)` | 是否包含某个值 | `boolean` |
| `some(fn)` | 是否存在至少一个满足条件的元素 | `boolean` |
| `every(fn)` | 是否所有元素都满足条件 | `boolean` |

```javascript
const nums = [1, 2, 3, 4, 5];

nums.includes(3);           // true
nums.includes(3, 3);        // false（从索引 3 开始查找）

nums.some(n => n > 4);      // true
nums.every(n => n > 0);     // true
nums.every(n => n > 3);     // false
```

> 💡 `includes()` 可以检测 `NaN`，而 `indexOf()` 不能：
> ```javascript
> [NaN].includes(NaN);   // true
> [NaN].indexOf(NaN);    // -1
> ```

---

## 七、排序与翻转

### sort() — 排序（修改原数组）

```javascript
// 默认按 Unicode 码点排序（字符串比较）
[10, 9, 80, 1].sort();
// [1, 10, 80, 9] — ⚠️ 不是数值排序！

// 数值升序
[10, 9, 80, 1].sort((a, b) => a - b);
// [1, 9, 10, 80]

// 数值降序
[10, 9, 80, 1].sort((a, b) => b - a);
// [80, 10, 9, 1]

// 中文按拼音排序
['张三', '李四', '王五', '赵六'].sort((a, b) =>
  a.localeCompare(b, 'zh-CN')
);
```

### 对象数组排序

```javascript
const students = [
  { name: 'Alice', score: 85 },
  { name: 'Bob', score: 92 },
  { name: 'Carol', score: 78 }
];

// 按成绩降序
students.sort((a, b) => b.score - a.score);
// [{ name: 'Bob', score: 92 }, { name: 'Alice', score: 85 }, ...]

// 多条件排序：先按成绩降序，成绩相同按姓名升序
students.sort((a, b) =>
  b.score - a.score || a.name.localeCompare(b.name)
);
```

### toSorted() — 非变异排序（ES2023）

```javascript
const arr = [3, 1, 2];
const sorted = arr.toSorted((a, b) => a - b);
// sorted = [1, 2, 3], arr 仍为 [3, 1, 2]
```

### reverse() 与 toReversed()

```javascript
const arr = [1, 2, 3];

arr.reverse();         // arr = [3, 2, 1] — 修改原数组
arr.toReversed();      // [1, 2, 3] — 不修改原数组（ES2023）
```

---

## 八、拼接与截取

### concat() — 合并

```javascript
const a = [1, 2];
const b = [3, 4];
const c = [5, 6];

a.concat(b, c);        // [1, 2, 3, 4, 5, 6]
[...a, ...b, ...c];    // [1, 2, 3, 4, 5, 6] — 等效写法
```

### slice() — 截取

```javascript
const arr = [0, 1, 2, 3, 4, 5];

arr.slice(2);        // [2, 3, 4, 5]      — 从索引 2 到末尾
arr.slice(1, 4);     // [1, 2, 3]         — 从索引 1 到 4（不含 4）
arr.slice(-2);       // [4, 5]            — 最后 2 个元素
arr.slice(-3, -1);   // [3, 4]            — 倒数第 3 个到倒数第 1 个（不含）

// 浅拷贝
const copy = arr.slice();
```

### splice() — 增删改（修改原数组）

```javascript
const arr = [0, 1, 2, 3, 4, 5];

// 删除：从索引 2 开始删除 2 个元素
arr.splice(2, 2);      // 返回 [2, 3], arr = [0, 1, 4, 5]

// 插入：在索引 2 处插入元素，不删除
arr.splice(2, 0, 'a', 'b');  // 返回 [], arr = [0, 1, 'a', 'b', 4, 5]

// 替换：从索引 1 开始删除 1 个，插入新元素
arr.splice(1, 1, 'x');       // 返回 [1], arr = [0, 'x', 'a', 'b', 4, 5]
```

### join() — 转字符串

```javascript
[2026, '04', '02'].join('-');   // '2026-04-02'
['Hello', 'World'].join(' ');   // 'Hello World'
[1, 2, 3].join('');             // '123'
```

---

## 九、扁平化

### flat() — 扁平化

```javascript
const nested = [1, [2, [3, [4]]]];

nested.flat();       // [1, 2, [3, [4]]]   — 默认展开 1 层
nested.flat(2);      // [1, 2, 3, [4]]     — 展开 2 层
nested.flat(Infinity); // [1, 2, 3, 4]     — 完全展开
```

### flatMap() — 映射后展开一层

```javascript
const arr = [1, 2, 3];
arr.flatMap(x => [x, x * 2]);
// [1, 2, 2, 4, 3, 6]

// 对比 map
arr.map(x => [x, x * 2]);
// [[1, 2], [2, 4], [3, 6]]
```

---

## 十、静态方法

| 方法 | 说明 |
|------|------|
| `Array.isArray(value)` | 判断是否为数组 |
| `Array.from(arrayLike, mapFn?)` | 从类数组/可迭代对象创建数组 |
| `Array.of(...items)` | 从参数创建数组 |
| `Array.fromAsync(asyncIterable)` | 从异步可迭代对象创建数组（ES2024） |

### Array.fromAsync()

```javascript
async function* asyncGen() {
  yield 1;
  yield 2;
  yield 3;
}

const arr = await Array.fromAsync(asyncGen());
// [1, 2, 3]

// 从 Promise 数组
const arr2 = await Array.fromAsync([
  Promise.resolve(1),
  Promise.resolve(2),
  Promise.resolve(3)
]);
// [1, 2, 3]
```

---

## 十一、迭代器方法

```javascript
const arr = ['a', 'b', 'c'];

// keys() — 索引迭代器
for (const key of arr.keys()) {
  console.log(key); // 0, 1, 2
}

// values() — 值迭代器
for (const val of arr.values()) {
  console.log(val); // 'a', 'b', 'c'
}

// entries() — [索引, 值] 迭代器
for (const [i, val] of arr.entries()) {
  console.log(i, val); // 0 'a', 1 'b', 2 'c'
}
```

### 将迭代器转为数组

```javascript
const arr = [10, 20, 30];
[...arr.keys()];     // [0, 1, 2]
[...arr.values()];   // [10, 20, 30]
[...arr.entries()];  // [[0, 10], [1, 20], [2, 30]]
```

---

## 十二、类型化数组简介 (Typed Arrays)

类型化数组用于处理二进制数据，常见于 WebGL、音频处理、网络通信等场景。

| 类型 | 元素大小 | 取值范围 |
|------|---------|---------|
| `Int8Array` | 1 字节 | -128 ~ 127 |
| `Uint8Array` | 1 字节 | 0 ~ 255 |
| `Uint8ClampedArray` | 1 字节 | 0 ~ 255（溢出自动钳制） |
| `Int16Array` | 2 字节 | -32768 ~ 32767 |
| `Uint16Array` | 2 字节 | 0 ~ 65535 |
| `Int32Array` | 4 字节 | -2³¹ ~ 2³¹-1 |
| `Uint32Array` | 4 字节 | 0 ~ 2³²-1 |
| `Float32Array` | 4 字节 | IEEE 754 单精度 |
| `Float64Array` | 8 字节 | IEEE 754 双精度 |
| `BigInt64Array` | 8 字节 | -2⁶³ ~ 2⁶³-1 |
| `BigUint64Array` | 8 字节 | 0 ~ 2⁶⁴-1 |

```javascript
const buffer = new ArrayBuffer(16);
const int32View = new Int32Array(buffer);

int32View[0] = 42;
int32View[1] = 100;

console.log(int32View.length);     // 4（16 字节 / 4 字节每元素）
console.log(int32View.byteLength); // 16

const uint8 = new Uint8Array([255, 128, 0]);
const mapped = uint8.map(x => x / 255);
// Float64Array? 不！仍然是 Uint8Array — 类型化数组的 map 返回同类型
```

> 💡 类型化数组支持大部分普通数组方法（`map`, `filter`, `reduce`, `sort` 等），但不支持 `push`, `pop`, `splice` 等会改变长度的方法。

---

## 十三、实用技巧与模式

### 数组去重

```javascript
// Set 去重（推荐，简洁高效）
const unique = [...new Set([1, 2, 2, 3, 3, 3])];
// [1, 2, 3]

// filter + indexOf
const unique2 = [1, 2, 2, 3].filter((item, i, arr) =>
  arr.indexOf(item) === i
);

// 对象数组按属性去重
const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 1, name: 'Alice' }
];
const uniqueUsers = users.filter((user, i, arr) =>
  arr.findIndex(u => u.id === user.id) === i
);
```

### 数组分块 (Chunk)

```javascript
function chunk(arr, size) {
  return Array.from(
    { length: Math.ceil(arr.length / size) },
    (_, i) => arr.slice(i * size, i * size + size)
  );
}

chunk([1, 2, 3, 4, 5], 2);
// [[1, 2], [3, 4], [5]]
```

### 数组交集、并集、差集

```javascript
const a = [1, 2, 3, 4];
const b = [3, 4, 5, 6];

// 交集
const intersection = a.filter(x => b.includes(x));
// [3, 4]

// 并集
const union = [...new Set([...a, ...b])];
// [1, 2, 3, 4, 5, 6]

// 差集（a 中有但 b 中没有）
const difference = a.filter(x => !b.includes(x));
// [1, 2]

// 对称差集
const symDiff = [
  ...a.filter(x => !b.includes(x)),
  ...b.filter(x => !a.includes(x))
];
// [1, 2, 5, 6]
```

### 数组洗牌 (Fisher-Yates Shuffle)

```javascript
function shuffle(arr) {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

shuffle([1, 2, 3, 4, 5]);
// 如 [3, 5, 1, 4, 2]（随机结果）
```

### 数组求和、平均值、最大/最小值

```javascript
const nums = [10, 20, 30, 40, 50];

const sum = nums.reduce((a, b) => a + b, 0);           // 150
const avg = sum / nums.length;                           // 30
const max = Math.max(...nums);                           // 50
const min = Math.min(...nums);                           // 10
```

> ⚠️ 当数组非常大时（> 100,000 个元素），`Math.max(...nums)` 可能因参数过多导致栈溢出，应使用 `reduce`：
> ```javascript
> const max = nums.reduce((a, b) => Math.max(a, b), -Infinity);
> ```

### 管道式处理 (Pipeline Pattern)

```javascript
const orders = [
  { product: 'Phone', price: 999, quantity: 2 },
  { product: 'Case', price: 29, quantity: 5 },
  { product: 'Charger', price: 49, quantity: 3 },
  { product: 'Screen Protector', price: 15, quantity: 10 }
];

const result = orders
  .filter(o => o.price * o.quantity > 100)
  .map(o => ({
    product: o.product,
    total: o.price * o.quantity
  }))
  .sort((a, b) => b.total - a.total)
  .map(o => `${o.product}: ¥${o.total}`);
// ['Phone: ¥1998', 'Case: ¥145', 'Charger: ¥147']
// → 排序后：['Phone: ¥1998', 'Charger: ¥147', 'Case: ¥145']
```

### 使用 Object.groupBy()（ES2024）

```javascript
const inventory = [
  { name: 'apple', type: 'fruit', quantity: 5 },
  { name: 'banana', type: 'fruit', quantity: 0 },
  { name: 'carrot', type: 'vegetable', quantity: 8 },
  { name: 'potato', type: 'vegetable', quantity: 0 }
];

const grouped = Object.groupBy(inventory, item =>
  item.quantity > 0 ? 'inStock' : 'outOfStock'
);
// {
//   inStock: [{ name: 'apple', ... }, { name: 'carrot', ... }],
//   outOfStock: [{ name: 'banana', ... }, { name: 'potato', ... }]
// }
```

---

## 十四、性能对比与建议

### 方法性能速查表

| 操作 | 时间复杂度 | 说明 |
|------|-----------|------|
| `push` / `pop` | O(1) | 末尾操作，最快 |
| `unshift` / `shift` | O(n) | 头部操作，需移动所有元素 |
| `splice` | O(n) | 取决于位置 |
| `indexOf` / `includes` | O(n) | 线性查找 |
| `find` / `findIndex` | O(n) | 线性查找 |
| `sort` | O(n log n) | 通常为 TimSort |
| `concat` | O(n) | 需要复制所有元素 |
| `slice` | O(n) | 需要复制选中元素 |
| `map` / `filter` / `reduce` | O(n) | 遍历全部元素 |
| `flat(depth)` | O(n) | n 为展开后的总元素数 |

### 大数组优化建议

```javascript
// ❌ 在循环中多次 push — 可考虑预分配
const result = [];
for (let i = 0; i < 1000000; i++) {
  result.push(i);
}

// ✅ 预分配长度
const result = new Array(1000000);
for (let i = 0; i < 1000000; i++) {
  result[i] = i;
}

// ❌ 多次链式调用创建大量中间数组
const final = hugeArray
  .filter(predicate)
  .map(transform)
  .filter(predicate2);

// ✅ 使用 reduce 单次遍历
const final = hugeArray.reduce((acc, item) => {
  if (predicate(item)) {
    const transformed = transform(item);
    if (predicate2(transformed)) {
      acc.push(transformed);
    }
  }
  return acc;
}, []);
```

### 什么时候用 for 循环 vs 数组方法

| 场景 | 推荐 |
|------|------|
| 简单遍历，需要 break/continue | `for...of` |
| 变换数据 | `map` |
| 过滤数据 | `filter` |
| 归约/聚合 | `reduce` |
| 需要索引 | `for` 循环 或 `entries()` |
| 性能关键的热路径 | `for` 循环 |
| 可读性和维护性 | 数组方法（函数式风格） |

---

## 十五、常见面试题

### 1. 手写 map

```javascript
Array.prototype.myMap = function(fn, thisArg) {
  const result = new Array(this.length);
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = fn.call(thisArg, this[i], i, this);
    }
  }
  return result;
};
```

### 2. 手写 reduce

```javascript
Array.prototype.myReduce = function(fn, initialValue) {
  let acc = initialValue;
  let startIndex = 0;

  if (acc === undefined) {
    if (this.length === 0) throw new TypeError('Reduce of empty array with no initial value');
    acc = this[0];
    startIndex = 1;
  }

  for (let i = startIndex; i < this.length; i++) {
    if (i in this) {
      acc = fn(acc, this[i], i, this);
    }
  }
  return acc;
};
```

### 3. 手写 flat

```javascript
function myFlat(arr, depth = 1) {
  if (depth <= 0) return arr.slice();
  return arr.reduce((acc, item) =>
    acc.concat(Array.isArray(item) ? myFlat(item, depth - 1) : item),
    []
  );
}

myFlat([1, [2, [3, [4]]]], Infinity);
// [1, 2, 3, 4]
```

### 4. 数组转树结构

```javascript
function arrayToTree(items, parentId = null) {
  return items
    .filter(item => item.parentId === parentId)
    .map(item => ({
      ...item,
      children: arrayToTree(items, item.id)
    }));
}

const data = [
  { id: 1, name: '根节点', parentId: null },
  { id: 2, name: '子节点A', parentId: 1 },
  { id: 3, name: '子节点B', parentId: 1 },
  { id: 4, name: '孙节点', parentId: 2 }
];

const tree = arrayToTree(data);
```

### 5. 实现 Promise.all（基于数组）

```javascript
function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    const results = new Array(promises.length);
    let completed = 0;

    if (promises.length === 0) {
      resolve(results);
      return;
    }

    promises.forEach((p, i) => {
      Promise.resolve(p).then(value => {
        results[i] = value;
        completed++;
        if (completed === promises.length) {
          resolve(results);
        }
      }, reject);
    });
  });
}
```

---

## 方法速查表

### 变异方法（修改原数组）

| 方法 | 作用 |
|------|------|
| `push()` | 末尾添加 |
| `pop()` | 末尾删除 |
| `unshift()` | 开头添加 |
| `shift()` | 开头删除 |
| `splice()` | 任意位置增删改 |
| `sort()` | 排序 |
| `reverse()` | 翻转 |
| `fill()` | 填充 |
| `copyWithin()` | 内部复制 |

### 非变异方法（返回新数组/值）

| 方法 | 返回值 |
|------|--------|
| `map()` | 新数组 |
| `filter()` | 新数组 |
| `reduce()` / `reduceRight()` | 单个值 |
| `flat()` / `flatMap()` | 新数组 |
| `concat()` | 新数组 |
| `slice()` | 新数组 |
| `toSorted()` | 新数组（ES2023） |
| `toReversed()` | 新数组（ES2023） |
| `toSpliced()` | 新数组（ES2023） |
| `with()` | 新数组（ES2023） |
| `find()` / `findLast()` | 元素或 undefined |
| `findIndex()` / `findLastIndex()` | 索引或 -1 |
| `indexOf()` / `lastIndexOf()` | 索引或 -1 |
| `includes()` | boolean |
| `some()` / `every()` | boolean |
| `join()` | 字符串 |
| `entries()` / `keys()` / `values()` | 迭代器 |
| `forEach()` | undefined |

---

> 📖 **参考资料**
> - [MDN Web Docs — Array](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array)
> - [ECMAScript 2023 Language Specification](https://tc39.es/ecma262/)
> - [JavaScript Info — 数组方法](https://zh.javascript.info/array-methods)
