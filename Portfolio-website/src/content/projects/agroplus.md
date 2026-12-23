---
title: "Agroplus: an app for tomato farmers"
summary: "A farming app that predicts tomato diseases from a leaf photo, gives AI farming advice and connects farmers to buyers."
context: "Final-year project, 2025"
category: "Mobile"
order: 3
featured: true
tech: ["Flutter", "Python", "ResNet50", "FastAPI", "GPT-4.1"]
repo: "https://github.com/Amoakoemma123/Agroplus_app"
screens: [{"src": "../../assets/apps/agroplus-categories.jpg", "alt": "Agroplus screen for choosing a category of produce to sell", "caption": "Choosing what to sell"}, {"src": "../../assets/apps/agroplus-sell.jpg", "alt": "Agroplus Sell Products screen with an illustrated market stall", "caption": "The marketplace for farmers"}]
---

## The problem

A tomato farmer who spots a sick plant needs a quick answer, and the nearest agricultural officer may be far away. Prices, weather and buyers are usually found in separate places, if at all.

## What I built

- **Disease prediction:** in Crop Doctor, a farmer photographs or uploads a leaf. The photo goes to my ResNet50 model, which covers 11 classes of tomato leaf and is deployed as an online service that I run on demand. Past results are saved on the phone.
- **Farming assistant:** a chat, powered by GPT-4.1, that answers questions about planting, pests, irrigation and harvesting.
- **Weather advice:** a Python service uses GPT-4.1 to turn temperature, humidity, wind and pressure into guidance, including whether it is a good time to spray.
- **Marketplace:** farmers can list produce, browse categories and contact sellers.

The app is built in Flutter, with the AI features served from Python and FastAPI.

## Where it led

Agroplus was my BSc final-year project. The same interest in farming runs through my rice disease app, which won 2nd place at the ITDS Hackathon in 2024, and AgroPulse, which took 3rd place in the ideation challenge at Ghana Digital Innovations Week, Bono East 2025.

I chose Applied Data Science for my MSc to take this work further.
