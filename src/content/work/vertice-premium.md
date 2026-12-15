---
title: Vértice Premium · Cinematic Construction Landing
publishDate: 2026-12-01 00:00:00
img: /assets/vertice-premium-image.webp
img_alt: Vértice Premium landing page showing the finished 42-storey glass tower on the Puerto Madero waterfront, with a construction progress HUD at 100%
description: |
  Bilingual landing page for a residential tower in Puerto Madero where the building rises as you scroll: a 361-frame timelapse tied to the scroll, built from AI-generated stage photos with Astro, GSAP, and HyperFrames.
tags:
  - Astro
  - GSAP
  - Scroll animation
platform: web
projectUrl: https://verticepremium.vercel.app
repoUrl: https://github.com/nhsiciliano/construction-app
---

## Project Overview

Vértice Premium is a landing page for a 42-storey residential tower on Dock 3 in Puerto Madero, Buenos Aires. As the visitor scrolls, the tower is built in front of them, from an empty lot to the finished building at night, while the waterfront, the sky, and the river reflection stay perfectly still. It is a portfolio project with fictional data, built with **Astro**, **GSAP ScrollTrigger**, and **Lenis**, in Spanish and English. Images and video were generated with AI.

## Role & Responsibilities

- Designed and built the full page: hero sequence, unit typologies, prices and payment plans, tower directory, location, FAQ, and contact.
- Built the scroll-driven sequence: a sticky canvas that plays 361 frames across seven construction stages, each with its own copy, progress HUD, and date, and fades in the full-resolution photo at every stage.
- Produced the timelapse with a **HyperFrames** composition that reveals each stage over the previous one, opening a band from the waterfront up (the building) and down (its reflection).
- Wrote the image pipeline with **sharp** and ffmpeg: AVIF frames for desktop with WebP fallback, 4:5 portrait crops for phones, responsive widths, and a manifest that drives `srcset`.

## Key Challenges

- Keeping seven AI-generated stage photos aligned to the pixel, with the same camera and surroundings, so only the tower changes and every frame stays as sharp as the stills.
- Making a 361-frame sequence load fast on phones: portrait crops, every other frame on mobile, and a stills-only lite mode for data saver and 2G connections.
- Keeping all figures in one data file and failing the build when a translation is missing or the English data doesn't match the Spanish one.

## Outcomes

- Live on Vercel in Spanish and English, with canonical URLs, Open Graph images, sitemap, and JSON-LD.
- Accessible unit tabs with keyboard and ARIA support, and reduced-motion support across the page.
- A `node:test` suite that drives the real GSAP timelines, checks every stage frame against its photo, and verifies SEO and project data.

## Stack

- **Site:** Astro, GSAP ScrollTrigger, Lenis, TypeScript.
- **Media:** HyperFrames, sharp, ffmpeg, AVIF and WebP.
- **Quality:** node:test, Vercel.
