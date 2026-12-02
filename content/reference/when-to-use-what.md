---
title: "When to Use What"
description: "Choose structures and algorithms based on required operations."
summary: "Choose structures and algorithms based on required operations."
tags: ["when-to-use-what"]
updated: "2026-11-24"
related: []
---

## Data structures

| Need | Consider | Reason |
| --- | --- | --- |
| Fast indexing | Array | O(1) access |
| Fast lookup | Hash Map | Expected O(1) |
| Nested operations | Stack | LIFO |
| Arrival order | Queue | FIFO |
| Known-node edits | Linked List | O(1) |
| Hierarchies | Tree | Parent/child |
| Networks | Graph | Vertices and edges |
| Repeated extrema | Heap | O(1) peek |
| Prefixes | Trie | O(L) lookup |
| Connectivity | Disjoint Set | Near constant amortized |

## Algorithms

| Need | Consider |
| --- | --- |
| Sorted search | Binary search |
| Stable sorting | Merge sort |
| Unweighted shortest path | BFS |
| Nonnegative weighted path | Dijkstra |
| Dependencies | Topological sort |
| Overlapping subproblems | DP |

These are guidelines, not guarantees. Check constraints and correctness.
