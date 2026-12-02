---
title: "Prefix Sum"
description: "Store cumulative sums to answer static range sums."
summary: "Store cumulative sums to answer static range sums."
tags: ["prefix-sum"]
updated: "2026-11-24"
related: []
---

## 01 · What is it?

Store cumulative sums to answer static range sums.

## 02 · Why and when to use it

Avoid scanning every query.

Use for repeated range queries without updates.

## 03 · How it works

Define prefix[0]=0; sum of half-open [l,r) is prefix[r]-prefix[l].

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Build O(n); query O(1) | O(n) |

## 05 · Real-world use cases

Range analytics.

## 06 · Common mistakes

Keep interval convention consistent.

## 07 · Key points to remember

Store cumulative sums to answer static range sums.
