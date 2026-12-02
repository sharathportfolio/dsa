---
title: "Stack"
description: "A last-in-first-out collection."
summary: "A last-in-first-out collection."
tags: ["stack"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A last-in-first-out collection.

## 02 · Why and when to use it

Tracks most recent unfinished operation.

Use for matching, undo or DFS.

## 03 · How it works

Push and pop at the same end; peek without removal.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Push amortized O(1); pop/peek O(1) | O(n) storage |

## 05 · Real-world use cases

Call stack, parsing and undo.

## 06 · Common mistakes

Handle underflow.

## 07 · Key points to remember

A last-in-first-out collection.
