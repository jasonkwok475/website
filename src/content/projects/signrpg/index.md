---
title: SignRPG
summary: A fantasy game you control by signing letters in American Sign Language.
place: Hack the Coast 2026
award: Best Game Design, Hack the Coast
start: "2026-02"
end: "2026-02"
type: prototype
topics: [Computer vision, Machine learning, Software]
keywords: [MediaPipe, OpenCV, TensorFlow, Python, Flask, React, WebSocket, ASL]
role: Solo project
links:
  - label: Devpost
    url: https://devpost.com/software/signrpg
  - label: Source code
    url: https://github.com/jasonkwok475/SignRPG
draft: true
---

## Idea

Learning to sign takes repetition. SignRPG turns that practice into a game: you play a wizard, and signing letters to your webcam moves you around and casts spells.

## How it works

A Python backend tracks both hands with MediaPipe and classifies the signed letter. It streams video frames and predictions to a React game over WebSockets. When your recent letters match a spell, the spell is cast.

## Hardest part

The TensorFlow model was slow enough to hurt the frame rate. Loading it without its training components and tightening the prediction step fixed that.
