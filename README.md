# BugHunt Lab

A small, intentionally buggy web application for learning debugging and application security through hands-on investigation.

## Mission

Find, reproduce, explain, and fix bugs. Treat this as a local training target only.

## Run locally

No dependencies or build tools required.

1. Clone the repository.
2. Open `index.html` in a browser, or run a local static server:
   `python3 -m http.server 8000`
3. Visit `http://localhost:8000`.

## Rules

- Start in **black-box mode**: use the app as a user before reading source code.
- Keep notes: steps to reproduce, expected result, actual result, and evidence.
- Do not test this training app against unrelated systems.
- Do not publish a solution or modify the challenge until the investigation is complete.
- When you believe you found a bug, report the reproduction and your hypothesis. Hints will be given progressively.

## Challenge 01 — TinyCart

A deliberately imperfect mini storefront. Explore search, product availability, quantity controls, cart totals, and checkout validation.

**Goal:** Find the defects through observation and controlled testing. The challenge does not disclose how many bugs are present.

## Scope

This is a static browser-only exercise. It does not collect, transmit, or store personal information and has no real payment or order backend. Checkout is simulated.
