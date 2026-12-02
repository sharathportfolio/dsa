---
title: "Merge Intervals"
description: "Combine overlapping intervals into disjoint ranges."
summary: "Combine overlapping intervals into disjoint ranges."
tags: ["merge-intervals"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Combine overlapping intervals into disjoint ranges.

## 02 · Why and when to use it

Simplify coverage.

Use for schedules and ranges.

## 03 · How it works

Sort by start; merge if next start is within current end; otherwise emit current.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n log n) | O(n) output; auxiliary depends on sort |

## 05 · Real-world use cases

Scheduling.

## 06 · Common mistakes

Specify whether touching endpoints overlap.

## 07 · Key points to remember

Combine overlapping intervals into disjoint ranges.
