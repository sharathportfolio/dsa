---
title: "Binary Search on Answer"
description: "Binary search a monotone feasibility condition over candidate answers."
summary: "Binary search a monotone feasibility condition over candidate answers."
tags: ["binary-search-on-answer"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Binary search a monotone feasibility condition over candidate answers.

## 02 · Why and when to use it

Avoid enumerating all candidates.

Use when feasibility switches at a threshold.

## 03 · How it works

Choose feasible/infeasible bounds; evaluate predicate at midpoint and move toward threshold.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | O(log R × predicate cost) | Predicate-dependent |

## 05 · Real-world use cases

Resource allocation.

## 06 · Common mistakes

Prove monotonicity and boundary behavior.

## 07 · Key points to remember

Binary search a monotone feasibility condition over candidate answers.
