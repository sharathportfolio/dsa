---
title: "Memoization"
description: "Cache results of recursive subproblems."
summary: "Cache results of recursive subproblems."
tags: ["memoization"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Cache results of recursive subproblems.

## 02 · Why and when to use it

Compute each reachable state once.

Use for overlapping recursive states.

## 03 · How it works

Key cache by all state variables; define base cases.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(states × transitions) | O(states + depth) |

## 05 · Real-world use cases

Dynamic optimization.

## 06 · Common mistakes

Missing a state variable causes incorrect reuse.

## 07 · Key points to remember

Cache results of recursive subproblems.
