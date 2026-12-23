---
title: "Transferring fraud detection between institutions"
summary: "A benchmark that counts every label used, to ask whether transfer learning is worth it for financial fraud detection."
order: 4
topics: ["Transfer learning", "Fraud detection", "Calibration"]
links: [{"label": "Code and results", "url": "https://github.com/Amoakoemma123/cross-domain-fraud-transfer"}]
---

## The question

A bank with few confirmed fraud cases could borrow a model trained elsewhere. Many studies of this idea quietly use target labels to tune the model, which makes transfer look better than it is.

## The approach

Every target label used for training, early stopping or threshold selection is charged to an explicit budget. Thirteen methods and eight threshold policies are compared on all 12 directed pairs of four public fraud datasets, over five seeds.

## What the benchmark shows

- Without target labels, the best method reached an F1 score of at most 0.10 at the default threshold.
- With a 5% label budget, the best transfer method scored 0.709 and the best target-only model 0.714. No budget showed a significant advantage for transfer.

This benchmark replaces an earlier version whose protocol was too generous to the methods it tested. The repository explains why those first results should not be used.

*Joint work with Mahamudu Amadu, James Quayson, Kingsford Donkor and Daniel Asamoah Apraku.*
