---
title: "Binary Search"
description: "Repeatedly halve a sorted search interval or monotone predicate."
summary: "Repeatedly halve a sorted search interval or monotone predicate."
tags: ["binary-search"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Repeatedly halve a sorted search interval or monotone predicate.

## 02 · Why and when to use it

Reduces search to logarithmic time.

Use for sorted data or boundary search.

## 03 · How it works

Compare midpoint and discard impossible half; inclusive bounds require left <= right and mid +/- 1.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(log n) | O(1) iterative |

## 05 · Real-world use cases

Sorted indexes and feasibility boundaries.

## 06 · Common mistakes

Do not search unsorted data or keep the same midpoint.

## 07 · Key points to remember

Repeatedly halve a sorted search interval or monotone predicate.
