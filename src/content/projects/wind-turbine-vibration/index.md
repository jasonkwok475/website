---
title: Modal analysis of a wind turbine from video
shortTitle: Turbine vibration from video
headline: Reading a wind turbine's vibration from video
summary: Two camera-only methods, dense optical flow and sub-pixel edge tracking, that both recover the tower's fundamental bending mode near 0.33 Hz.
place: Earthquake Engineering Facility
start: "2026-05"
end: "2026-09"
type: research
topics: [Computer vision, Energy]
keywords: [SAM2, optical flow, Farneback, OpenCV, POD, FDD, SSI-COV, modal analysis]
featured: 2
coverCaption: Schematic. The curve is illustrative, not measured data.
role: Built the optical-flow pipeline, ran the benchmark and the ablation studies, co-authored the paper
collaborators: Mona Amer, Matheus De Oliveira, Mehrtash Motamedi and Dr. Carlos E. Ventura, in collaboration with the University of Chile
paper: Submitted to Experimental Techniques, under review
draft: true
---

## Question

How a turbine tower vibrates says a lot about its condition. Measuring that usually means mounting sensors on the structure. We asked whether a camera could do the job on an operating turbine in the field.

## Approach

**Dense optical flow.** SAM2 isolates the tower in each frame, Farneback flow measures its motion, and proper orthogonal decomposition compresses the result. Two identification techniques, FDD and SSI-COV, then extract the vibration modes.

**Edge tracking.** A second method follows the tower's edges at sub-pixel precision and serves as the benchmark.

## Result

Both methods place the fundamental bending mode near 0.33 Hz. Controlled ablation studies then isolate how each parameter affects the higher modes, which are harder to identify.
