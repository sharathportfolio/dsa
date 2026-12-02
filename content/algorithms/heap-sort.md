---
title: "Heap Sort"
description: "Build a heap and repeatedly extract the maximum into the array suffix."
summary: "Build a heap and repeatedly extract the maximum into the array suffix."
tags: ["heap-sort"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Build a heap and repeatedly extract the maximum into the array suffix.

## 02 · Why and when to use it

Worst-case O(n log n) with constant auxiliary space.

Use when memory bounds matter and stability is unnecessary.

## 03 · How it works

Heapify bottom-up; swap root with final unsorted item, shrink heap, sift down.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n log n) | O(1) iterative auxiliary |

## 05 · Real-world use cases

Bounded-memory sorting.

## 06 · Common mistakes

Keep heap size separate from array length.

## 07 · Key points to remember

Build a heap and repeatedly extract the maximum into the array suffix.
