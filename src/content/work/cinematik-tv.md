---
title: Cinematik · Android TV Streaming Guide
publishDate: 2026-12-04 00:00:00
img: /assets/cinematik-tv-image.webp
img_alt: Two TV screens of Cinematik, the home screen with a featured series over a row of popular titles and a movie page listing the streaming platforms where it is available
description: |
  Movie and TV guide for Android TV and Google TV, built in Kotlin with Compose for TV: search by text or voice, see where a title streams in Argentina, and open that platform's app directly on the title.
tags:
  - Kotlin
  - Compose for TV
  - Android TV
platform: tv
projectUrl: https://cinematik-tv.pages.dev
repoUrl: https://github.com/nhsiciliano/cinematik-tvapp
screens:
  - /assets/cinematik-tv-screen-1.webp
  - /assets/cinematik-tv-screen-2.webp
  - /assets/cinematik-tv-screen-3.webp
  - /assets/cinematik-tv-screen-4.webp
---

## Project Overview

Cinematik is a movie and TV guide for **Android TV** and **Google TV**. You search for a title, see its full page, and the app tells you which platforms carry it in Argentina and opens that platform's app directly on the title. It doesn't play or host video: playback happens in each platform's official app, with the user's own account. The app is built with **Kotlin** and **Jetpack Compose for TV**, and it is distributed as an APK from GitHub Releases.

## Role & Responsibilities

- Designed and built the TV app, a **Cloudflare Workers** proxy that keeps the TMDB API key out of the installable, and an Astro landing page.
- Built a remote-first interface: a featured banner that follows the focused poster, rows per platform, search by text or by voice from the remote's microphone, browsing by genre, and pages for seasons and episodes.
- Joined three data sources: **TMDB** for titles and images, JustWatch availability through TMDB, and **Wikidata** for each title's ID inside each platform, which is what opens the app directly on the title.
- Wrote unit tests for response parsing, link building per platform, the genre catalog, home rows, and races between requests, including adversarial suites.

## Key Challenges

- TMDB says which platforms carry a title but not its ID on each of them. Cinematik looks it up in Wikidata with a six-second limit, then falls back to the platform's home screen, or to its Play Store page when the app isn't installed. It never opens a browser.
- Designing every screen for arrows, OK, and Back only, with predictable focus on a TV.
- Startup speed on real hardware: an optimised build showed the first screen in 0.9 seconds on a Philips Google TV, against 6.8 seconds for the debug build.

## Outcomes

- Direct opening on the title verified on a TV for Netflix, Prime Video, Disney+, HBO Max, and Apple TV.
- Availability split into subscription, free, free with ads, rent, and buy, plus rows with the most popular titles included in six subscriptions.
- Released as v0.1.0 under the MIT license, with the APK built against the proxy so no API key ships in it.

## Stack

- **App:** Kotlin, Jetpack Compose for TV (`androidx.tv.material3`), Ktor with OkHttp, kotlinx.serialization, Coil.
- **Data:** TMDB API, JustWatch availability via TMDB, Wikidata.
- **Edge & web:** Cloudflare Workers proxy in TypeScript, Astro landing on Cloudflare Pages.
- **Quality:** JUnit, Android Lint, Gradle.
