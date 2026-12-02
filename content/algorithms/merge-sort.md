---
title: "Merge Sort"
description: "Divide into halves, sort recursively, and merge."
summary: "Divide into halves, sort recursively, and merge."
tags: ["merge-sort"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Divide into halves, sort recursively, and merge.

## 02 · Why and when to use it

Stable with predictable worst-case time.

Use for stable or external sorting.

## 03 · How it works

Merge sorted halves by comparing front values; choose left on equality.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n log n) | O(n) typical array auxiliary |

## 05 · Real-world use cases

External sorting and linked-list sorting.

## 06 · Common mistakes

Do not repeatedly shift arrays in a merge loop.

## 07 · Key points to remember

Divide into halves, sort recursively, and merge.
