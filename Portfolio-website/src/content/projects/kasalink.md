---
title: "KasaLink: a voice for unclear speech"
summary: "An offline app for people whose speech is hard to understand. It learns how one person says a phrase, then says it aloud clearly."
context: "Prototype, 2026"
category: "Mobile"
order: 2
featured: true
tech: ["Flutter", "Dart", "MFCC", "Dynamic time warping"]
screens: [{"src": "../../assets/apps/kasalink-home.jpg", "alt": "KasaLink home screen with a large microphone button", "caption": "One large button to speak"}, {"src": "../../assets/apps/kasalink-phrasebook.jpg", "alt": "Phrasebook listing everyday needs in Twi and English", "caption": "Everyday phrases in Twi and English"}, {"src": "../../assets/apps/kasalink-voice-setup.jpg", "alt": "Voice setup screen asking the user to say a phrase in their own way", "caption": "Learning one person's voice"}, {"src": "../../assets/apps/kasalink-mobile-money.jpg", "alt": "Mobile Money screen with a notice that the app never enters a PIN or sends money", "caption": "Mobile Money, without giving up control"}]
---

## The problem

Speech recognition is trained on typical speech. For someone with dysarthria, a condition that makes speech slow or slurred, it often fails completely. In Ghana there is a second barrier: few speech tools support local languages.

## What I built

KasaLink does not try to understand everyone. It learns **one person's** voice from twelve phrases, each spoken twice. When that person speaks, the app finds the closest phrase and says it aloud.

It compares recordings with dynamic time warping, which matches the shape of a sound even when it is spoken faster or slower. That matters because the same person may take much longer over a phrase from one day to the next.

## Decisions I am proud of

- **It refuses to guess.** If no phrase is a clear match, the app says it did not catch it. A wrong guess would put words in someone's mouth.
- **It works offline.** The app has no internet permission, and each recording is deleted once it has been measured.
- **It never moves money.** It opens the Mobile Money menu after the user confirms, and leaves the PIN and every payment step to them.

## Limits

This is a prototype. It recognises only the phrases it has been taught, it has not been tested with patients, and its Twi wording still needs careful review before real use.
