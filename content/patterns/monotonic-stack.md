---
title: "Monotonic Stack"
description: "Maintain stack keys in monotone order."
summary: "Maintain stack keys in monotone order."
tags: ["monotonic-stack"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Maintain stack keys in monotone order.

## 02 · Why and when to use it

Find nearest greater/smaller elements.

Use for next greater element and histogram.

## 03 · How it works

Pop elements invalidated by current value, then push current index.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n) total | O(n) |

## 05 · Real-world use cases

Price span and range analysis.

## 06 · Common mistakes

Decide strict versus non-strict comparisons.

## 07 · Key points to remember

Maintain stack keys in monotone order.
