---
title: "Sliding Window"
description: "Maintain state for a contiguous range."
summary: "Maintain state for a contiguous range."
tags: ["sliding-window"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Maintain state for a contiguous range.

## 02 · Why and when to use it

Avoid repeated recomputation.

Use for fixed-size windows or monotone validity.

## 03 · How it works

Expand right and shrink left while invalid; update answer only for valid window.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n) when both pointers move monotonically | Depends on window state |

## 05 · Real-world use cases

Rolling analytics.

## 06 · Common mistakes

Not all constraints support a monotone window.

## 07 · Key points to remember

Maintain state for a contiguous range.
