---
title: "Strings"
description: "A string is a sequence of characters or code units."
summary: "A string is a sequence of characters or code units."
tags: ["strings"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A string is a sequence of characters or code units.

## 02 · Why and when to use it

Represent text and solve sequence problems.

Use for parsing and matching.

## 03 · How it works

Traverse or compare units; immutable strings require new storage for edits. Unicode representation varies by language.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Traversal O(n) | O(n) storage |

## 05 · Real-world use cases

Search, parsing and text validation.

## 06 · Common mistakes

Do not assume a UTF-16 code unit equals a user-perceived character.

## 07 · Key points to remember

A string is a sequence of characters or code units.
