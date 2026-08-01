# 🌽 Casa Maiz

> A production-oriented React Native application that renders a restaurant experience entirely from a Payload CMS backend.

![React Native](https://img.shields.io/badge/React%20Native-0.86-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)
![React Query](https://img.shields.io/badge/TanStack-React%20Query-red)
![License](https://img.shields.io/badge/license-MIT-green)

---

# Overview

Casa Maiz is a **CMS-driven mobile application** built with **React Native CLI** and **TypeScript**.

Instead of hardcoding screens, navigation, or promotional content, the application dynamically renders the user interface based on the Payload CMS responses.

The goal of this project is to demonstrate production-ready architecture, maintainability, scalability, resilience, and strong separation of concerns.

---

# Features

- Dynamic Home and Menu rendering
- CMS-driven UI
- Dynamic Block Registry
- Bootstrap-driven Navigation
- Dynamic Promotions
- Global Alerts
- Feature Flags
- Privacy Screen
- Offline Persistence
- React Query Cache
- Runtime Contract Validation
- Dynamic Destination Resolver
- Error Boundary
- Pull to Refresh
- Retry Support

---

# Technology Stack

| Technology | Purpose |
|------------|----------|
| React Native CLI | Native mobile application |
| React 19 | UI Framework |
| TypeScript | Static typing |
| React Navigation | Navigation |
| TanStack React Query | Server State Management |
| Axios | HTTP Client |
| MMKV | Local Persistence |
| Jest | Unit Testing |
| React Native Testing Library | Component Testing |

---

# Architecture Overview

The application follows a layered architecture that separates networking, business logic, navigation, state management, and presentation into independent modules.

Rather than building static screens, Casa Maiz is completely **CMS-driven**. Every page is dynamically composed using the content returned by the Payload CMS API, allowing editorial teams to modify layouts and content without requiring a new mobile release.

The architecture emphasizes:

- Separation of concerns
- Scalability
- Runtime resilience
- Testability
- Extensibility

## High-Level Architecture

```text
                    Payload CMS
                         │
                    Axios Client
                         │
                Runtime Validation
                         │
                 React Query Cache
                         │
               Bootstrap Provider
                         │
                  useCMSLayout
                         │
             DynamicBlockRenderer
                         │
                  Block Registry
                         │
     ┌──────────────┬───────────────┬──────────────┐
     │              │               │              │
 CardGrid      Carousel      PromoRail      ImageBlock
```

### Request Flow

```text
HomeScreen
     │
     ▼
useCMSLayout()
     │
     ▼
CMS Client
     │
     ▼
Payload API
     │
     ▼
DynamicBlockRenderer
     │
     ▼
Native Components
```

This architecture allows new CMS blocks to be introduced with minimal changes by simply registering a new component inside the Block Registry.

# Folder Responsibilities

## api

Contains the HTTP client responsible for communicating with the CMS.

No presentation logic exists in this layer.

---

## renderer

Responsible for transforming CMS blocks into React Native components.

The renderer is completely driven by the `blockType` returned by the API.

This allows adding new CMS blocks without modifying existing screens.

---

## navigation

Contains the application's navigation logic.

Every CMS destination is first resolved by the `DestinationResolver`, avoiding direct dependencies between CMS paths and React Navigation.

---

## hooks

Contains reusable business logic extracted from screens.

Screens remain lightweight and focused on composition.

---

## providers

Contains application-wide providers including:

- Bootstrap configuration
- React Query
- MMKV persistence

---

## errors

Defines custom domain errors that allow differentiating between:

- Network errors
- Unsupported contract versions
- Runtime rendering failures

---

# Dynamic Rendering

The application never hardcodes page layouts.

Instead, every page returned by the CMS contains a layout array.



Benefits:

- Request deduplication
- Automatic cache invalidation
- Background refetch
- Offline persistence
- Better perceived performance

---

# Error Handling

The application safely handles:

- Network failures
- Unknown CMS blocks
- Invalid destinations
- Unsupported contract versions
- Empty responses
- Missing optional content

An Error Boundary prevents rendering failures from crashing the application.

---

# Installation

Clone the repository

```bash
git clone https://github.com/JCarlosRom97/casa-maiz.git
```

Install dependencies

```bash
npm install
```

Install iOS pods

```bash
cd ios
pod install
```

Return to root

```bash
cd ..
```

---

# Running

iOS

```bash
npm run ios
```

Android

```bash
npm run android
```

---

# Environment Variables

Create a `.env` file.

```env
BASE_URL=https://payload-cms-poc-seven.vercel.app
CONTRACT_VERSION=1.1
MARKET=MX
AUDIENCE=guest
APP_VERSION=1.0.0
```

---

# Available Scripts

```bash
npm run start
```

Starts Metro.

```bash
npm run android
```

Runs Android.

```bash
npm run ios
```

Runs iOS.

```bash
npm run lint
```

Runs ESLint.

```bash
npm run type-check
```

Runs TypeScript.

```bash
npm run test
```

Runs Jest.

```bash
npm run test:coverage
```

Runs coverage report.

---

# Testing

The project includes automated tests covering:

- Destination Resolver
- Dynamic Block Rendering
- Unknown Block handling
- Navigation
- Component rendering

Additional tests can be added for:

- Bootstrap Provider
- CMS Client
- Cache persistence
- Offline mode

---

# Design Decisions

## Dynamic Block Registry

Instead of rendering blocks directly inside screens, a registry pattern was implemented.

Benefits:

- Open/Closed Principle
- Easy extensibility
- Better maintainability

---

## React Query

React Query was chosen because the application is primarily server-state driven.

Benefits:

- Request deduplication
- Automatic retries
- Cache invalidation
- Background synchronization

---

## MMKV

MMKV provides significantly better performance than AsyncStorage while keeping the implementation simple.

---

## Destination Resolver

The CMS never interacts directly with React Navigation.

This decouples backend paths from application routes.

---

# Trade-offs

Due to the assessment timebox, priority was given to:

- Clean architecture
- Separation of concerns
- Runtime resilience
- Scalability

instead of implementing every possible CMS feature.

Runtime validation focuses on the fields currently consumed by the application while remaining tolerant of future API additions.

---

# Future Improvements

Given additional time, the following improvements would be implemented:

- Zod runtime validation
- OpenAPI generated types
- Detox end-to-end testing
- Storybook
- Sentry crash reporting
- Firebase Analytics
- Image prefetching
- Performance profiling
- Deep Linking
- Visual regression testing

---

# Screenshots

| iOS | Android |
|------|----------|
| Add Screenshot | Add Screenshot |

---

# Author

**José Carlos Romero**

Senior React Native Engineer
