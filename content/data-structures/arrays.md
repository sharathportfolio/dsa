---
title: "Arrays"
description: "An array is an indexed collection; conventional arrays store contiguous slots."
summary: "An array is an indexed collection; conventional arrays store contiguous slots."
tags: ["arrays"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

An array is an indexed collection; conventional arrays store contiguous slots.

## 02 · Why and when to use it

Direct indexing and locality.

Use for sequential traversal or random access.

## 03 · How it works

Access by index; insertion at an arbitrary position shifts the suffix. Dynamic capacity growth occasionally reallocates.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Access O(1); search O(n); append amortized O(1) | O(n) storage |

## 05 · Real-world use cases

Buffers, datasets and lookup tables.

## 06 · Common mistakes

In JavaScript, numeric sort needs a comparator.

## 07 · Key points to remember

An array is an indexed collection; conventional arrays store contiguous slots.
