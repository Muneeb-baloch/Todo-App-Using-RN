# Todo App — React Native + Convex

A real-time todo app built with **React Native (Expo)** and **Convex** as the backend. Todos sync live across devices with no extra setup.

---

## Screenshots

| Home | Settings (Dark) | Settings (Light) |
|------|-----------------|------------------|
| ![Home Screen](assets/images/ScreenShots/HomeScreen.jfif) | ![Settings Dark](assets/images/ScreenShots/SettingBlack.jfif) | ![Settings Light](assets/images/ScreenShots/SettingWhite.jfif) |

---

## Features

- Add, edit, complete, and delete todos
- Real-time sync powered by Convex
- Dark mode toggle
- Progress stats (total / completed / active)
- Danger zone — clear all todos at once
- Clean gradient UI with smooth interactions

## Tech Stack

- [React Native](https://reactnative.dev/) + [Expo](https://expo.dev/)
- [Expo Router](https://expo.github.io/router/) — file-based navigation
- [Convex](https://convex.dev/) — real-time backend & database
- [expo-linear-gradient](https://docs.expo.dev/versions/latest/sdk/linear-gradient/) — UI styling

## Getting Started

### Prerequisites

- Node.js 18+
- Expo CLI (`npm install -g expo-cli`)
- A [Convex](https://convex.dev/) account

### Installation

```bash
# Clone the repo
git clone https://github.com/Muneeb-baloch/Todo-App-Using-RN.git
cd Todo-App-Using-RN

# Install dependencies
npm install

# Set up Convex
npx convex dev
```

Create a `.env.local` file in the root with your Convex URL:

```env
EXPO_PUBLIC_CONVEX_URL=https://<your-deployment>.convex.cloud
```

### Run the app

```bash
# Start Expo dev server
npm start

# iOS
npm run ios

# Android
npm run android
```

## Project Structure

```
app/
  (tabs)/
    index.tsx       # Main todo list screen
    settings.tsx    # Settings screen
  hooks/
    useTheme.ts     # Dark/light mode context
  _layout.tsx       # Root layout with Convex + Theme providers
components/
  ToDoInput.tsx     # Add todo input
  Header.tsx        # App header
  ProgressStats.tsx # Stats cards
  Prefrences.tsx    # Dark mode, notifications, auto-sync toggles
  DangerZone.tsx    # Clear all todos
  EmptyState.tsx    # Empty list UI
convex/
  schema.ts         # Database schema
  todos.ts          # Queries & mutations
```

## License

MIT
