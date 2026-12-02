---
title: "Bubble Sort"
description: "Repeatedly swap adjacent out-of-order elements."
summary: "Repeatedly swap adjacent out-of-order elements."
tags: ["bubble-sort"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Repeatedly swap adjacent out-of-order elements.

## 02 · Why and when to use it

Simple baseline; optimized early exit handles sorted input.

Use mainly for learning.

## 03 · How it works

Scan adjacent pairs, shrinking the unsorted suffix each pass; stop if no swaps.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n²) worst; O(n) best with early exit | O(1) auxiliary |

## 05 · Real-world use cases

Teaching sorting invariants.

## 06 · Common mistakes

Only swap strictly out-of-order values to preserve stability.

## 07 · Key points to remember

Repeatedly swap adjacent out-of-order elements.
