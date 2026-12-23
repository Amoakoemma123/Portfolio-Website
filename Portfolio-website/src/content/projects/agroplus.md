---
title: "Agroplus: an app for tomato farmers"
summary: "A farming app that brings tomato disease detection, weather-based advice and a marketplace together."
context: "Final-year project, 2025"
category: "Mobile"
order: 3
featured: true
tech: ["Flutter", "Python", "ResNet50", "FastAPI"]
repo: "https://github.com/Amoakoemma123/Agroplus_app"
screens: [{"src": "../../assets/apps/agroplus-categories.jpg", "alt": "Agroplus screen for choosing a category of produce to sell", "caption": "Choosing what to sell"}, {"src": "../../assets/apps/agroplus-sell.jpg", "alt": "Agroplus Sell Products screen with an illustrated market stall", "caption": "The marketplace for farmers"}]
---

## The problem

A tomato farmer who spots a sick plant needs a quick answer, and the nearest agricultural officer may be far away. Prices, weather and buyers are usually found in separate places, if at all.

## What I built

- **Disease detection:** a ResNet50 image model covering 11 classes of tomato leaf, so a farmer can scan a plant and see what is wrong.
- **Advice:** a Python service that answers farming questions and turns temperature, humidity, wind and pressure into guidance, including whether it is a good time to spray.
- **Marketplace:** farmers can list produce, browse categories and contact sellers.

The app is built in Flutter, with the models and advice served from Python.

## Where it led

Agroplus was my BSc final-year project. The same interest in farming runs through my rice disease app, which won 2nd place at the ITDS Hackathon in 2024, and AgroPulse, which took 3rd place in the ideation challenge at Ghana Digital Innovations Week, Bono East 2025.

I chose Applied Data Science for my MSc to take this work further.
