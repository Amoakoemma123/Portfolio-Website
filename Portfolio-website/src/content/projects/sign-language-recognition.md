---
title: "Sign language recognition on a phone"
summary: "An app that recognises the healthcare topic of a signed Ghanaian Sign Language sentence, running entirely on the phone."
context: "Group research project, 2025 – 2026"
category: "Machine learning"
order: 1
featured: true
tech: ["MediaPipe", "PyTorch", "CNN and LSTM", "Flutter"]
screens: [{"src": "../../assets/apps/slrs-home.jpg", "alt": "App home screen offering Ghanaian Sign Language, American Sign Language and history", "caption": "Two languages, recognised on the device"}, {"src": "../../assets/apps/slrs-about.jpg", "alt": "App screen explaining the accuracy of each model and what has not been tested", "caption": "The app states its own accuracy and limits"}]
chart: {"title": "Same model, same images, two ways of testing", "note": "Accuracy on the 29-class ASL Alphabet dataset. Its images are consecutive video frames, so a random split places near-identical pictures in both training and test sets.", "bars": [{"label": "Random split, the usual method", "value": 99.96}, {"label": "Split by time, the fair method", "value": 22.36, "highlight": true}]}
---

## The problem

Sign language recognition is mostly built for American Sign Language, on clean datasets, with accuracy figures close to 100%. We wanted something that works for Ghanaian Sign Language, and figures that mean something outside the lab.

## What we built

MediaPipe finds the position of the hands and body in each video frame. A neural network then reads the sequence of movements. We trained a CNN and an LSTM under identical conditions, so the comparison reflects the architecture and not the tuning.

The app runs the trained models on the phone. No video leaves the device.

## The result

On 9,878 videos of Ghanaian Sign Language, the CNN identified which of 26 healthcare topics a sentence was about **86.0% of the time**. Guessing would score 3.85%. On 100 American Sign Language words it reached 44.1%, with the right word among its top five suggestions 79% of the time.

## What I learned

A popular alphabet dataset gave us 99.96% accuracy with the usual random split. When we split the same images by recording time, the same model scored 22.36%. Most of the first figure was the model recognising near-duplicate frames.

That lesson now shapes [my research](/research/): I check how a model was tested before I trust its score.

## Limits

The test videos were recorded in the same conditions as the training videos. Accuracy with a new signer in a new place may be much lower, and the app tells its users so.
