---
title: "Comparisons"
description: "Understand trade-offs between similar concepts."
summary: "Understand trade-offs between similar concepts."
tags: ["comparisons"]
updated: "2026-11-24"
related: []
---

## Array vs Linked List

| Feature | Array | Linked List |
| --- | --- | --- |
| Index | O(1) | O(n) |
| Insert at head | O(n) | O(1) |
| Locality | Typically better | Typically poorer |

## Stack vs Queue

| Feature | Stack | Queue |
| --- | --- | --- |
| Order | LIFO | FIFO |
| Use | Undo, DFS | Scheduling, BFS |

## BFS vs DFS

| Feature | BFS | DFS |
| --- | --- | --- |
| Structure | Queue | Stack |
| Unweighted shortest paths | Yes | Not generally |
| Time | O(V+E) | O(V+E) |

## Merge Sort vs Quick Sort

| Feature | Merge Sort | Quick Sort |
| --- | --- | --- |
| Worst | O(n log n) | O(n²) |
| Stability | Typically stable | Typically unstable |
| Auxiliary | O(n) array | O(log n) expected stack |

## Memoization vs Tabulation

| Feature | Memoization | Tabulation |
| --- | --- | --- |
| Direction | Top-down | Bottom-up |
| Stack | Usually needed | Usually not needed |
