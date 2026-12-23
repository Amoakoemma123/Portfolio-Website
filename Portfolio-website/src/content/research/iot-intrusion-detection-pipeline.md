---
title: "Reliable machine learning for IoT security"
summary: "A reproducible pipeline for testing robustness, continual learning, federated privacy and explainability in IoT intrusion detection."
order: 2
topics: ["Federated learning", "Explainable AI", "Reproducibility"]
links: [{"label": "Code and results", "url": "https://github.com/Amoakoemma123/iot-ids-pipeline"}, {"label": "Version 1 archive", "url": "https://doi.org/10.5281/zenodo.21844113"}]
---

## The question

Intrusion detection models often report near-perfect scores. This programme asks how much of that performance survives a careful protocol, and what it costs to make such models robust, private and explainable.

## The approach

- **Continual learning:** adding new attack classes without forgetting the earlier ones.
- **Federated learning:** training across sites without pooling their traffic, including differentially private training.
- **Explainability:** checking what SHAP, LIME and counterfactual explanations reveal about a detector.
- **Adversarial robustness and multi-modal fusion:** testing models under attack and with combined data sources.

## Correcting the record

Version 1 of the pipeline used a row index as a feature on one dataset, which also stopped duplicates from being removed. Version 2 fixes the error, fits every cleaning step on training data only, and documents exactly what changed. Version 1 remains archived, and version 2 supersedes it.
