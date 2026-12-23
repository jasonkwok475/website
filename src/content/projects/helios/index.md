---
title: Helios
summary: "Distributed telemetry and ground station: Go event broker, Python services, React mission control."
place: UBC Rocket
start: "2025-09"
type: engineering
topics: [Software]
keywords: [Go, Python, Docker, protobuf, FastAPI, React, WebSocket, three.js]
role: Software lead of a five-person team
cover: ./architecture.png
coverAlt: Helios system architecture diagram
links:
  - label: HeliosCore
    url: https://github.com/helios-data/helios-core
---

## What it does

Helios carries data from the rocket to the people watching it. It takes in telemetry from both student-built and commercial hardware and shows it live in mission control.

## How it works

Services run in Docker and exchange protobuf messages through an event broker written in Go. Python services process the data, and a shared SDK covers both kinds of telemetry source.

## Mission control

The interface uses FastAPI and React with live updates over WebSockets. It shows altitude, GPS position and 3D attitude, and its operator console has safety interlocks on the radio configuration.
