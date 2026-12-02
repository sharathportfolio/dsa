---
title: "Breadth-First Search"
description: "Explore graph vertices in increasing distance from source."
summary: "Explore graph vertices in increasing distance from source."
tags: ["breadth-first-search"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Explore graph vertices in increasing distance from source.

## 02 · Why and when to use it

Finds shortest paths by edge count in unweighted graphs.

Use for levels, unweighted paths and connectivity.

## 03 · How it works

Queue source; mark visited when enqueued; process each adjacency list.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(V+E) | O(V) auxiliary |

## 05 · Real-world use cases

Unweighted routing and tree levels.

## 06 · Common mistakes

Marking visited too late can enqueue duplicates.

## 07 · Key points to remember

Explore graph vertices in increasing distance from source.
