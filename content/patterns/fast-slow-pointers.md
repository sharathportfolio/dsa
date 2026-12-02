---
title: "Fast & Slow Pointers"
description: "Move two references at different speeds."
summary: "Move two references at different speeds."
tags: ["fast-slow-pointers"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Move two references at different speeds.

## 02 · Why and when to use it

Detect cycles without extra set storage.

Use on linked lists.

## 03 · How it works

Slow advances once and fast twice; meeting indicates a cycle.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n) | O(1) |

## 05 · Real-world use cases

Cycle detection.

## 06 · Common mistakes

Check both fast and fast.next before advancing.

## 07 · Key points to remember

Move two references at different speeds.
