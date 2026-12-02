---
title: "Deque"
description: "A double-ended queue supporting both ends."
summary: "A double-ended queue supporting both ends."
tags: ["deque"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A double-ended queue supporting both ends.

## 02 · Why and when to use it

Enables efficient bidirectional insertion and removal.

Use for monotonic windows and scheduling.

## 03 · How it works

Use circular storage or doubly linked nodes.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(1) end operations, amortized if resizing | O(n) storage |

## 05 · Real-world use cases

Sliding window maximum.

## 06 · Common mistakes

Do not use front deletion in a plain dynamic array as constant time.

## 07 · Key points to remember

A double-ended queue supporting both ends.
