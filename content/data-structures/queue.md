---
title: "Queue"
description: "A first-in-first-out collection."
summary: "A first-in-first-out collection."
tags: ["queue"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A first-in-first-out collection.

## 02 · Why and when to use it

Preserves arrival order.

Use for BFS and scheduling.

## 03 · How it works

Enqueue at back and dequeue at front with a ring buffer or linked list.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(1) with suitable implementation | O(n) storage |

## 05 · Real-world use cases

Task queues and breadth-first traversal.

## 06 · Common mistakes

Array shift/pop(0) can take O(n).

## 07 · Key points to remember

A first-in-first-out collection.
