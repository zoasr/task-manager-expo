# Task Manager (Expo + NativeWind + Drizzle(SQLite))

Simple task manager built with Expo Router, React Native, Drizzle(SQLite), and NativeWind (Tailwind v3)

## Features

- Add a task with a description
- Mark task as complete/incomplete with visual feedback
- Delete a task
- List shows both complete and incomplete tasks

## Tech Stack

- Expo + Expo Router
- React Native
- NativeWind (Tailwind CSS v3 for RN)
- TypeScript
- Drizzle + expo-sqlite

## Setup

1. Install dependencies (use pnpm)

```bash
pnpm install
```

2. Start the app

```bash
pnpm start
```

Then choose to open in Expo Go, an Android emulator, iOS simulator, or web.

## Usage

- Navigate to the Home tab (`app/(tabs)/index.tsx`).
- Type a task description in the input and press Add or submit from the keyboard.
- Tap a task row to toggle complete/incomplete.
- Press Delete to remove a task.

## Project Scripts

- `pnpm start` — start the dev server
- `pnpm android` — start on Android
- `pnpm ios` — start on iOS
- `pnpm web` — start on web
- `pnpm run reset-project` — reset the example app scaffolding
- `pnpm run db:generate` / `pnpm run db:migrate` — Drizzle

> [!WARNING]
> This app is only tested on android and doesn't work on the web due to sqlite not being supported on web. ios is not tested

## File Structure

- `app/(tabs)/index.tsx` — Task list screen (local state for tasks)
- `db/schema.ts` — Drizzle schema

## Notes

- State is reatined in a local embedded sqlite database
- NativeWind classes are used for styling and interaction feedback.
