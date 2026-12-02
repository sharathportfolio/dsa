---
title: "Binary Search Tree"
description: "A binary tree ordered by key relative to each node."
summary: "A binary tree ordered by key relative to each node."
tags: ["binary-search-tree"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A binary tree ordered by key relative to each node.

## 02 · Why and when to use it

Supports ordered searching and range operations.

Use when sorted iteration or ordered lookup matters.

## 03 · How it works

Compare key and descend left or right; choose a duplicate policy; deletion may replace a node with its successor.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(h); balanced O(log n); worst O(n) | O(n) storage |

## 05 · Real-world use cases

Ordered indexes.

## 06 · Common mistakes

Unbalanced insertion order can degrade to linear height.

## 07 · Key points to remember

A binary tree ordered by key relative to each node.
