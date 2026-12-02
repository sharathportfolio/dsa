---
title: "Hash Table"
description: "Maps keys to buckets using a hash function."
summary: "Maps keys to buckets using a hash function."
tags: ["hash-table"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

Maps keys to buckets using a hash function.

## 02 · Why and when to use it

Fast lookup, counting and deduplication.

Use when key ordering is not required.

## 03 · How it works

Hash the key, resolve collisions, and resize at a chosen load factor.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Expected lookup O(1); worst O(n) | O(n) storage |

## 05 · Real-world use cases

Caches, dictionaries and indexes.

## 06 · Common mistakes

Do not assume guaranteed constant-time lookup; check key existence.

## 07 · Key points to remember

Maps keys to buckets using a hash function.
