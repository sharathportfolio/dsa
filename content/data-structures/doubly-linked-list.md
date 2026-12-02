---
title: "Doubly Linked List"
description: "Each node has both previous and next references."
summary: "Each node has both previous and next references."
tags: ["doubly-linked-list"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

Each node has both previous and next references.

## 02 · Why and when to use it

Supports movement and deletion in both directions.

Use for deque or LRU cache ordering.

## 03 · How it works

Reconnect both neighboring references during insertion or deletion, updating endpoints.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Known-node deletion O(1); search O(n) | O(n) storage |

## 05 · Real-world use cases

LRU caches and navigation history.

## 06 · Common mistakes

Update both directions; handle head and tail deletion.

## 07 · Key points to remember

Each node has both previous and next references.
