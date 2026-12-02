---
title: "Counting Sort"
description: "Count occurrences of bounded integer keys."
summary: "Count occurrences of bounded integer keys."
tags: ["counting-sort"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Count occurrences of bounded integer keys.

## 02 · Why and when to use it

Avoid comparison sorting when key range is small.

Use when integer key range k is manageable.

## 03 · How it works

Count each key, then emit in order; prefix positions give a stable record sort.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(n+k) | O(k) counts; O(n+k) stable output |

## 05 · Real-world use cases

Small-range integer sorting.

## 06 · Common mistakes

Large key range can exhaust memory.

## 07 · Key points to remember

Count occurrences of bounded integer keys.
