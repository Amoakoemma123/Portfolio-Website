---
title: "Graph-based intrusion detection for IoT networks"
summary: "Do graph-based detectors recognise attacks, or do they only remember the attackers they were trained on?"
order: 1
topics: ["Graph neural networks", "Intrusion detection", "Evaluation"]
links: [{"label": "Code and results", "url": "https://github.com/Amoakoemma123/ngids"}, {"label": "Zenodo archive", "url": "https://doi.org/10.5281/zenodo.25401669"}]
---

## The question

Graph neural networks see which devices talk to each other, which makes them attractive for spotting intrusions in Internet of Things networks. The same structure can also let a model memorise the identity of a known attacker. A detector that does this looks accurate in testing and fails when the attacker changes address.

## The approach

Seven detectors are compared on two public datasets, TON_IoT and IoT-23. They range from a probe that sees only host identity, through random forests, to GCN, GraphSAGE and GATv2 edge classifiers. The data splits are chronological and separated by host or capture, with five seeds and corrected paired tests.

Two further tests isolate memorisation directly:

- **Identity swaps** exchange host identities at test time to see whether predictions follow the behaviour or the address.
- **Memory interventions** alter or reset the stored state of temporal graph models during streaming detection.

## What is available

The pipeline, per-seed run records and the scripts that recompute the reported numbers are public and archived with a DOI.
