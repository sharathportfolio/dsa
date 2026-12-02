---
title: "Bellman-Ford Algorithm"
description: "Relax every edge repeatedly to find shortest paths with negative weights."
summary: "Relax every edge repeatedly to find shortest paths with negative weights."
tags: ["bellman-ford-algorithm"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Relax every edge repeatedly to find shortest paths with negative weights.

## 02 · Why and when to use it

Detects reachable negative cycles.

Use when negative edges may occur.

## 03 · How it works

Relax V-1 times; extra successful relaxation indicates a reachable negative cycle.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(VE) | O(V) auxiliary |

## 05 · Real-world use cases

Cost networks with negative edges.

## 06 · Common mistakes

Do not relax from unreachable infinite distances.

## 07 · Key points to remember

Relax every edge repeatedly to find shortest paths with negative weights.
