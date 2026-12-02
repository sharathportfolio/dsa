---
title: "Top K Elements"
description: "Maintain a bounded heap for the best k candidates."
summary: "Maintain a bounded heap for the best k candidates."
tags: ["top-k-elements"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Maintain a bounded heap for the best k candidates.

## 02 · Why and when to use it

Avoid sorting all elements.

Use when k is small relative to n.

## 03 · How it works

For largest k, keep a min-heap of k; replace root when a larger value arrives.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n log k) | O(k) |

## 05 · Real-world use cases

Leaderboards and streaming ranking.

## 06 · Common mistakes

Handle k=0 and k exceeding input size.

## 07 · Key points to remember

Maintain a bounded heap for the best k candidates.
