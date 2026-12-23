---
title: MelaNone
summary: A limb scanner for early melanoma detection.
place: nwHacks 2026
award: Telus Edge of Innovation, nwHacks
start: "2026-01"
end: "2026-01"
type: prototype
topics: [Computer vision, Machine learning, Biomedical]
keywords: [OpenCV, PyTorch, ESP32, C, Flask, React, SolidWorks, 3D printer]
collaborators: A team of three
links:
  - label: Devpost
    url: https://devpost.com/software/melanone
  - label: Source code
    url: https://github.com/jasonkwok475/MelaNone
draft: true
---

## Idea

MelaNone photographs an arm or leg from several angles, rebuilds it in 3D, and marks skin spots that may deserve a closer look.

## Hardware

We revived a scrapped 3D printer as the scanner's motion axis. An ESP32 drives its stepper motor and takes commands from the server over serial.

## Software

OpenCV turns the photos into a 3D mesh with a flattened surface map. A pretrained PyTorch model checks that map, and its predictions are drawn back onto the 3D view in a React app. The whole pipeline came together in 24 hours.

This was a hackathon prototype, not a medical device.
