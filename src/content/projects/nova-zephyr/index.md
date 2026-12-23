---
title: Nova & Zephyr
summary: A drone with PID stabilization, wireless ground control and a custom circuit board.
place: Personal project
start: "2024-11"
end: "2025-12"
type: prototype
topics: [Robotics, Controls]
keywords: [ESP32, PID, KiCad, PCB, MOSFET, C++, Python, MPU6050, RFCOMM]
cover: ./board-render.png
coverAlt: 3D render of the Zephyr v1.1 circuit board
coverCaption: 3D render of the Zephyr board, v1.1.
role: Solo project
links:
  - label: Nova, the ground station
    url: https://github.com/jasonkwok475/Nova
  - label: Zephyr, the flight controller
    url: https://github.com/jasonkwok475/Zephyr
---

## Overview

Nova is the ground station, written in Python. Zephyr is the flight controller, built around an ESP32. They talk over a wireless RFCOMM link, and PID control balances the drone across its four motors.

I started the project to put coursework into practice and to learn motor control, wireless protocols and circuit board design along the way.

## Driving the motors

My first motor driver, an L293D module, could not supply enough current. I replaced it with one small circuit per motor: an N-type MOSFET to switch it and a Schottky diode to give the motor's current a safe path when it turns off.

![Schematic of four identical motor driver circuits, each with a MOSFET, diode, capacitor and two resistors](./motor-schematic.png)
*Motor drivers, v1.1. A 22 Ω resistor limits ringing at each gate, and a 100 kΩ resistor holds the motor off when the ESP32 is silent.*

## Keeping the power clean

Four stalled motors could draw over 7 A, which can disturb the ESP32 on the same battery. The board keeps the motor and logic supplies apart, with ferrite beads, capacitor banks and a diode that clamps voltage spikes.

![Schematic of the power circuit from the battery through a voltage regulator to the ESP32 supply](./power-schematic.png)
*Power circuit, v1.1.*

The first design used a buck-boost regulator that was too small to solder by hand. For v1.1 I switched to a larger linear regulator, after checking that the ESP32 would still run on a nearly empty battery and that the part would stay cool enough.

## The board

![Circuit board layout with a central ESP32 and a motor driver near each corner](./pcb-layout.png)
*Layout, v1.1. Each motor driver sits beside its connector to keep the current loop short.*

I sized the traces for the current they carry, from 0.2 mm for sensor signals to 2 mm at the battery, and used separate ground planes for the two supplies.
