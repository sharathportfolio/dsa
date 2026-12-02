---
title: "Quick Sort"
description: "Partition around a pivot, then sort partitions."
summary: "Partition around a pivot, then sort partitions."
tags: ["quick-sort"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Partition around a pivot, then sort partitions.

## 02 · Why and when to use it

Often fast in practice.

Use for in-memory sorting when stability is unnecessary.

## 03 · How it works

Random pivot or good partition reduces typical depth; recurse on disjoint partitions.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Expected O(n log n); worst O(n²) | Expected O(log n) stack; worst O(n) |

## 05 · Real-world use cases

General-purpose in-memory sort.

## 06 · Common mistakes

Handle equal keys and worst-case pivot selection.

## 07 · Key points to remember

Partition around a pivot, then sort partitions.
