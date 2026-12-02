---
title: "Linked List"
description: "A linked list is a linear structure of nodes connected by references."
summary: "A linked list is a linear structure of nodes connected by references."
tags: ["linked-list"]
updated: "2026-11-24"
related: ["/reference/complexity-cheat-sheet/"]
---

## 01 · What is it?

A linked list is a linear structure of nodes connected by references.

## 02 · Why and when to use it

Efficient modifications at known nodes without shifting elements.

Use when known-node insertion and deletion matter more than random access.

## 03 · How it works

Head points to the first node; each node stores a value and next reference. Tail is optional. Singly, doubly and circular lists differ in references.

## 04 · Time and space complexity

| Operation / assumption | Time | Space |
| --- | --- | --- |
| Typical operation | Search O(n); insert at head O(1); reverse O(n) | O(n) storage; O(1) auxiliary reversal |

## Operations and types

| Operation | Time | Auxiliary space |
| --- | --- | --- |
| Access by index | O(n) | O(1) |
| Search | O(n) | O(1) |
| Insert/delete at head | O(1) | O(1) |
| Append with tail | O(1) | O(1) |
| Reverse in place | O(n) | O(1) |

Singly linked lists store next; doubly linked lists store both previous and next; circular lists link the tail back to the head.

## Advantages and disadvantages

- Efficient modifications at known positions and dynamic size.
- No constant-time random access, extra references and typically poorer cache locality.

## 05 · Real-world use cases

LRU caches, deques and separate chaining.

## 06 · Common mistakes

Save next before reversing a link; update head and tail; handle empty lists.

## 07 · Key points to remember

A linked list is a linear structure of nodes connected by references.
