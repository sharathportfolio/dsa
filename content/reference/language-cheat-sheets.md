---
title: "Language Cheat Sheets"
description: "JavaScript, TypeScript and Python syntax for common DSA operations."
summary: "JavaScript, TypeScript and Python syntax for common DSA operations."
tags: ["language-cheat-sheets"]
updated: "2026-11-24"
related: []
---

## Common syntax

| Operation | JavaScript | TypeScript | Python |
| --- | --- | --- | --- |
| Array | `const arr = [];` | `const arr: number[] = [];` | `arr = []` |
| Map | `new Map()` | `new Map<string, number>()` | `{}` |
| Set | `new Set()` | `new Set<number>()` | `set()` |
| Push | `stack.push(x)` | `stack.push(x)` | `stack.append(x)` |
| Pop | `stack.pop()` | `stack.pop()` | `stack.pop()` |
| Length | `arr.length` | `arr.length` | `len(arr)` |
| Sort | `arr.sort((a,b)=>a-b)` | `arr.sort((a,b)=>a-b)` | `arr.sort()` |
| Infinity | `Infinity` | `Infinity` | `float('inf')` |
| Floor division | `Math.floor(a/b)` | `Math.floor(a/b)` | `a // b` |

## Queue caveat

JavaScript shift and Python list.pop(0) can be linear. Use a ring buffer, linked queue or Python deque.
