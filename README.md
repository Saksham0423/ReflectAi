# ReflectAI

ReflectAI is a psychology-informed journaling web application built with React, Vite, Firebase, and Gemini. It helps users write journal entries, analyze their thinking patterns, identify possible cognitive biases, and reframe thoughts in a calmer, more balanced way.

This project is designed as a polished end-term style React application with:

- authentication
- protected routing
- Firestore CRUD
- Gemini-powered analysis
- dashboard analytics
- responsive UI

Important: ReflectAI is a reflective writing tool. It is not a therapy app and does not provide diagnosis or medical advice.

## What The Website Does

ReflectAI gives users a structured place to:

- sign up and log in securely with Firebase Authentication
- write journal entries with a title, mood, tags, and detailed content
- send those entries to Gemini for structured reflection analysis
- view detected cognitive biases such as overgeneralization or catastrophizing
- receive a balanced reframe and follow-up reflection prompts
- review all saved journal entries in a history page
- open a detailed analysis page for any saved entry
- view analytics and pattern summaries on a dashboard and insights page
- use a quick reframing assistant for a single thought without writing a full journal

## Core User Flow

1. A user signs up or logs in.
2. The user creates a journal entry from the `New Entry` page.
3. The app sends the journal text to Gemini.
4. Gemini returns a structured analysis object.
5. The entry and its analysis are saved in Firestore.
6. The user can revisit the entry in History, open its full detail page, and review aggregated patterns in the Dashboard and Bias Insights pages.

## Main Pages

- `/` landing page
- `/login` login page
- `/signup` signup page
- `/app/dashboard` user dashboard
- `/app/new-entry` create new journal entry
- `/app/history` journal history
- `/app/history/:entryId` journal detail and analysis view
- `/app/insights` bias and mood insights
- `/app/reframe` quick reframing assistant
- `/app/settings` profile/settings page

## Tech Stack

- React 19
- Vite
- React Router
- Tailwind CSS
- Firebase Authentication
- Cloud Firestore
- Gemini API via `@google/generative-ai`
- Recharts

## Project Structure

```text
src/
  components/
  context/
  data/
  hooks/
  lib/
  pages/
  routes/
  services/
  utils/
```

Key folders:

- `src/pages` contains route-level pages
- `src/components` contains reusable UI and layout components
- `src/context` contains global auth, journal, and toast state
- `src/services` contains Firebase and Gemini integration logic
- `src/utils` contains analysis parsing, analytics helpers, and formatting utilities
- `src/lib/firebase.js` initializes Firebase

## Gemini Integration

ReflectAI uses Gemini to analyze journal content and single-thought reframing prompts.

Current setup:

- API key is loaded from `VITE_GEMINI_API_KEY`
- model used is `gemini-2.5-flash`
- analysis is normalized into a predictable app-friendly shape
- if Gemini fails or returns malformed JSON, the app falls back to a safe default reflective response

Gemini is used in:

- `src/services/geminiService.js`
- `src/utils/analysis.js`

## Firebase Integration

ReflectAI uses Firebase for:

- email/password authentication
- persistent user sessions
- storing journal entries in Firestore

Journal entries are stored in the `journalEntries` collection and linked to the currently authenticated user through `userId`.

Each entry stores:

- `id`
- `userId`
- `title`
- `content`
- `mood`
- `tags`
- `createdAt`
- `updatedAt`
- `analysis`

## Environment Variables

Create a `.env` file in the project root with:

```env
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
VITE_GEMINI_API_KEY=your_gemini_api_key
```

A sample template already exists in `.env.example`.

## How To Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Firebase Setup Guide

1. Create a Firebase project.
2. Enable Authentication.
3. Enable Email/Password sign-in.
4. Create a Firestore database in production or test mode.
5. Add a web app in Firebase project settings.
6. Copy the Firebase config values into your `.env`.
7. Add Firestore rules so users can only access their own entries.

Recommended Firestore rules:

```txt
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /journalEntries/{entryId} {
      allow create: if request.auth != null
        && request.resource.data.userId == request.auth.uid;

      allow read, delete: if request.auth != null
        && resource.data.userId == request.auth.uid;

      allow update: if request.auth != null
        && resource.data.userId == request.auth.uid
        && request.resource.data.userId == resource.data.userId;
    }
  }
}
```

## Firestore Index Note

Firestore may require a composite index for this query pattern:

```js
where('userId', '==', userId)
orderBy('createdAt', 'desc')
```

The app currently avoids that requirement by:

- querying by `userId`
- sorting results in the client

If you want the indexed Firestore query later, create a composite index with:

- `userId` ascending
- `createdAt` descending

Example `firestore.indexes.json`:

```json
{
  "indexes": [
    {
      "collectionGroup": "journalEntries",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "userId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    }
  ],
  "fieldOverrides": []
}
```

## Current App Behavior

- journal saves are stored in Firestore
- Gemini analysis runs during entry creation
- if Gemini is unavailable, ReflectAI still saves the entry with a fallback analysis
- protected routes redirect unauthenticated users to login
- authenticated users are redirected away from login and signup pages

## Suitable Project Talking Points

If you need to explain the project in a viva or presentation, these are the strongest points:

- separation of concerns with pages, components, context, services, and utilities
- Firebase Authentication for identity and route protection
- Firestore CRUD for user-specific journal entries
- Gemini integration through a dedicated service layer
- normalized fallback handling for unstable or malformed model responses
- React Context for shared auth and journal state
- chart-based pattern analysis using Recharts

## Future Improvements

- add Firestore indexes and deploy config files
- add richer validation for Gemini JSON responses
- add entry editing with optional analysis reruns in the UI
- add export/share options for journal history
- add unit tests for analysis parsing and analytics helpers

## Repository Notes

- `.env` is intentionally ignored and should never be committed
- `node_modules` and `dist` are ignored
- local development logs are ignored

