# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Vite, React and TypeScript. The assignment asked for a modern component frontend that does not depend on the Python backend or PostgreSQL. The previous site was FastAPI, Jinja, Bootstrap and jQuery.

## Users

[Inferred from the public page and the rebuild brief] Clients who need a Python backend, a Telegram bot, or an admin panel, and who open the portfolio to decide whether to write to Artem Kolpakov.

## Product Purpose

Show Artem Kolpakov's existing work and make contact possible without the old database-backed site. Success is a visitor who can see the person, the services, all 15 current projects, and a working Telegram or email link.

## Positioning

The public portfolio of one freelancer: backend on Python, Telegram bots, and admin panels. The claims on the page come from the previous site, not from new marketing copy.

## Operating Context

Read on a laptop or a phone. The previous page was a single Jinja template. Project text and covers lived in PostgreSQL. The new site keeps that content in the frontend.

## Capabilities and Constraints

- Keep the same person, contacts, and the current 15 project cards.
- Carry existing copy and images into the frontend.
- Do not depend on the Python backend or the database.
- Leave `app/` in the repository, unused.
- Contacts confirmed on the previous page: Telegram `t.me/artem_kolpakov`, email `temakolpakov@gmail.com`.
- Live about copy on the previous page: 6 years of experience and more than 50 projects. A longer unused draft in `app/messages/ru_messages.py` says "more than five years". The live page wording is the public one.
- Dreamers had no cover row in the database; `dreamers_title.jpeg` is on disk and is used.
- Volleyball screenshots `volleyball_1.PNG` and `volleyball_2.PNG` are on disk and shown on that project page.
- No public project URLs, prices, or testimonials were on the previous site. Do not invent them.

## Brand Commitments

Name: Артём Колпаков. Role line from the previous page: Backend Python Программист. Language of the public site: Russian.

## Evidence on Hand

- Previous template: `app/templates/home.html`
- Longer about draft: `app/messages/ru_messages.py`
- Project records read from the local `portfolio` database for this rebuild
- Covers and logos under `app/static/images/`

## Product Principles

- Keep the existing facts and wording.
- Let the project covers carry the page.
- Contact stays one action away.
