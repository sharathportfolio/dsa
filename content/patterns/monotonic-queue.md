---
title: "Monotonic Queue"
description: "Maintain a deque of candidate indices in monotone order."
summary: "Maintain a deque of candidate indices in monotone order."
tags: ["monotonic-queue"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Maintain a deque of candidate indices in monotone order.

## 02 · Why and when to use it

Get extrema over moving windows.

Use for sliding window maximum/minimum.

## 03 · How it works

Remove expired front indices; remove dominated back candidates; append current.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n) | O(k) window size |

## 05 · Real-world use cases

Rolling maximum.

## 06 · Common mistakes

Remove expired indices, not merely equal values.

## 07 · Key points to remember

Maintain a deque of candidate indices in monotone order.
