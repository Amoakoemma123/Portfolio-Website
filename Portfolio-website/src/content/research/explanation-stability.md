---
title: "Can we trust the reasons a model gives?"
summary: "An audit of whether SHAP and LIME explanations for individual customers survive retraining, a new model or a new explainer."
order: 3
topics: ["Explainable AI", "SHAP and LIME", "Customer churn"]
links: [{"label": "Code and result tables", "url": "https://github.com/Amoakoemma123/churn-explanation-audit"}]
---

## The question

When a model says a customer is likely to leave, explanation tools such as SHAP and LIME supply the reasons. If those reasons change each time the model is retrained, they are a poor basis for action.

## The approach

The audit covers three telecom churn datasets: IBM Telco, Cell2Cell and Iranian Churn. It measures how the reasons given for one customer change under:

- retraining on resampled data;
- a change of model: logistic regression, decision tree, random forest or XGBoost;
- a change of explainer.

The Cell2Cell replication plan was frozen with a checksum before any of its results were computed. Semi-synthetic experiments, where the true reasons are known, test whether stable explanations are also correct.

## What is available

The code, the replication plan and every result table are public.
