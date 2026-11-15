---
title: NASA Exp · Native iOS App
publishDate: 2026-10-01 00:00:00
img: /assets/nasa-exp-image.webp
img_alt: Three iPhone screens of NASA Exp showing the Astronomy Picture of the Day, Earth images from EPIC, and Mars rover photos
description: |
  Native iPhone app in Swift and SwiftUI that brings NASA's Astronomy Picture of the Day, Mars rover photos, and EPIC Earth images together, with home screen widgets. Published on the App Store.
tags:
  - iOS
  - Swift / SwiftUI
  - App Store
platform: mobile
projectUrl: https://nhsiciliano.github.io/nasa-exp/
storeUrl: https://apps.apple.com/app/id6827700435
repoUrl: https://github.com/nhsiciliano/nasa-exp
screens:
  - /assets/nasa-exp-screen-1.webp
  - /assets/nasa-exp-screen-2.webp
  - /assets/nasa-exp-screen-3.webp
  - /assets/nasa-exp-screen-4.webp
---

## Project Overview

NASA Exp is a free iPhone app written in **Swift and SwiftUI** that brings three public NASA image sources into one place: the Astronomy Picture of the Day, raw photos from the Curiosity and Perseverance rovers, and images of the Earth from the EPIC camera. It is published on the **App Store**, has no third-party dependencies, and collects no data.

## Role & Responsibilities

- Built the app end to end: architecture, UI, networking, persistence, widgets, tests, App Store submission, and the marketing website.
- Designed a feature-per-folder structure (Today, Rovers, Earth, Favorites) on top of a shared core for networking, **SwiftData** persistence, imaging, and the design system.
- Shipped three **WidgetKit** widgets in small and medium sizes (picture of the day, latest Mars photo, Earth from EPIC).
- Localised the interface in English and Spanish and built the bilingual static site on GitHub Pages.

## Key Challenges

- Combining three very different sources (an RSS feed and WordPress REST API, raw rover feeds, and the EPIC API) behind one consistent model.
- Sharing data and images between the app and the widget extension so all three widgets stay up to date.
- Playing YouTube and Vimeo entries inline when the picture of the day is a video.

## Outcomes

- Live on the App Store for iPhone (iOS 17+).
- Zero third-party dependencies, no accounts, analytics, ads, or tracking; favourites are stored only on the device.
- Unit tests (XCTest) and UI tests, built in CI on every change.

## Stack

- **App:** Swift, SwiftUI, SwiftData, WidgetKit, UserNotifications, URLSession.
- **Testing:** XCTest unit and UI tests, CI builds with the latest stable Xcode.
- **Website:** Plain HTML, CSS, and JavaScript on GitHub Pages (English and Spanish).
