---
title: "Heap / Priority Queue"
description: "A heap maintains a partial order with the minimum or maximum at the root."
summary: "A heap maintains a partial order with the minimum or maximum at the root."
tags: ["heap-priority-queue"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A heap maintains a partial order with the minimum or maximum at the root.

## 02 · Why and when to use it

Efficient repeated access to extreme priority.

Use for top-k and priority scheduling.

## 03 · How it works

Array parent/child indices enable sift-up and sift-down; bottom-up heapify is linear.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Peek O(1); push/pop O(log n); heapify O(n) | O(n) storage |

## 05 · Real-world use cases

Schedulers, Dijkstra and top-k.

## 06 · Common mistakes

Heap order is not full sorted order.

## 07 · Key points to remember

A heap maintains a partial order with the minimum or maximum at the root.
