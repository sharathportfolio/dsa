---
title: "Dijkstra’s Algorithm"
description: "Find shortest distances from a source with nonnegative edge weights."
summary: "Find shortest distances from a source with nonnegative edge weights."
tags: ["dijkstra-s-algorithm"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Find shortest distances from a source with nonnegative edge weights.

## 02 · Why and when to use it

Efficient weighted shortest paths.

Use when all edges are nonnegative.

## 03 · How it works

Initialize distances; pop smallest tentative distance; relax outgoing edges; skip stale entries.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O((V+E) log V) with indexed heap; lazy heap O((V+E) log E) | O(V+E) for lazy heap and graph |

## 05 · Real-world use cases

Weighted routing.

## 06 · Common mistakes

Negative weights invalidate the guarantee.

## 07 · Key points to remember

Find shortest distances from a source with nonnegative edge weights.
