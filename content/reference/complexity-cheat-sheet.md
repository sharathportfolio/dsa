---
title: "Complexity Cheat Sheet"
description: "Compare common operations and algorithms at a glance."
summary: "Compare common operations and algorithms at a glance."
tags: ["complexity-cheat-sheet"]
updated: "2026-11-24"
related: []
---

## Data structures

| Structure | Access | Search | Insert |
| --- | --- | --- | --- |
| Array | O(1) | O(n) | O(n) arbitrary |
| Linked list | O(n) | O(n) | O(1) known position |
| Hash table | — | O(1) expected | O(1) expected amortized |
| Balanced BST | — | O(log n) | O(log n) |
| Heap | O(1) peek | O(n) | O(log n) |

## Algorithms

| Algorithm | Time | Auxiliary space |
| --- | --- | --- |
| Binary search | O(log n) | O(1) iterative |
| Bubble sort | O(n²) worst | O(1) |
| Merge sort | O(n log n) | O(n) array |
| Quick sort | O(n log n) expected | O(log n) expected stack |
| BFS / DFS | O(V+E) | O(V) |

## Growth rates

$O(1), O(\log n), O(n), O(n\log n), O(n^2), O(2^n)$.
