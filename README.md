# AI Client Onboarding Form

A smart multi-step onboarding form for a freelancer or agency taking on a new client. Fill in four short steps and get a generated onboarding brief with an estimated monthly total — ready to send.

## How to open

Just open `index.html` in any modern browser. No build step, no server, no frameworks — plain HTML, CSS and JavaScript.

## Features

- **4-step wizard** — Business info → Services → Budget & timeline → Review & submit
- **Step validation** — you can't advance with empty required fields; inline error messages explain what's missing
- **Live progress bar** — shows where you are in the flow
- **Live summary panel** — selected services with an estimated monthly total, budget, start date and urgency, updated as you type
- **Generated onboarding brief** — a plain-text brief is built from your answers and previewed live; on submit you get a client reference code (e.g. `OB-2026-XXXX`) and a **Copy brief** button
- **Draft saving** — your progress is saved automatically to `localStorage` and restored on your next visit
- **Load sample client** — one click fills the form with realistic sample data (Oma Retta Store)

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure: wizard, summary sidebar, success screen |
| `styles.css` | Modern minimalist styling (Inter, restrained blue/grey palette) |
| `data.js` | All data in one `DATA` object: services + prices, industries, budgets, sample client |
| `app.js` | Wizard logic, validation, live summary, brief generator, draft save/load |

## Built by

[@frenkiofficial](https://github.com/frenkiofficial)
