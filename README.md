# ShopIQ - Smarter Shopping Powered by AI
> A shopping assistant that knows your life. Built for the Google & AMD Hackathon.

## Overview
ShopIQ is a next-generation vertical e-commerce experience designed to automate the friction of shopping. From finding the perfect gift using your calendar, to visually searching that cool jacket you saw on the street, to checking out seamlessly with Google Pay.

### Hero Features
- **Occasion Planner**: Connects to Google Calendar to find upcoming birthdays and anniversaries, instantly asking Gemini for the best gift ideas tailored to that specific event.
- **Conversational Assistant (ShopSense)**: A bottom-right floating widget that uses Gemini 1.5 Flash via streaming to chat with you, parse context, and find exact matching products.

## The 7 Core Features
1. **Conversational Shopping Assistant**: Gemini streaming API chat interface.
2. **Visual Search**: Upload any image -> Cloud Vision API grabs labels -> Gemini parses the best product matches.
3. **Product Comparison AI**: Check multiple products. Gemini summarizes the spec sheet so you don't have to read it.
4. **Smart Reorder Reminders**: Firebase-backed notification tray logic.
5. **Occasion Planner**: Auto-fetches next 30 days from Google Calendar, pushing contextual gift prompts to Gemini.
6. **Gamified Loyalty System**: Firestore synced real-time leveling up and badge unlocking (with canvas-confetti!).
7. **Google Pay Checkout**: Instant, standard Google Pay integration.

## Architecture
ShopIQ is built on React 18, utilizing Vite for fast building and TailwindCSS for a highly polished, responsive UI. The directory is split into atomic components (`Assistant/`, `Checkout/`, `Loyalty/`), each strictly using a dedicated custom hook (`useGemini`, `useCalendar`) to interface with clean service wrappers (`services/gemini.js`).

State management leans heavily on React hooks and closures for speed of prototyping, paired with Firebase Realtime listeners for the Loyalty mechanism and global context for the Cart.

## Setup Instructions

1. **Clone and Install**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file referencing `.env.example`.
   ```
   VITE_GEMINI_API_KEY=your_key
   VITE_VISION_API_KEY=your_key
   VITE_GOOGLE_CALENDAR_CLIENT_ID=your_oauth_client
   ...
   ```

3. **Run Application**
   ```bash
   npm run dev
   ```

4. **Testing**
   ```bash
   npm run test
   ```

## Google Services Matrix

| Service | Feature | Purpose |
|---------|---------|---------|
| **Gemini 1.5 API** | Assistant, Compare, Gift | Streams chat responses, summarizes product specs, formats JSON search. |
| **Cloud Vision API** | Visual Search | Label & Web detection to match physical objects to database items. |
| **Google Calendar**| Occasion Planner | OAuth read-only fetch to proactively suggest gifts for upcoming events. |
| **Firebase Auth/Store** | Loyalty & Push | Realtime document sync for tiers/badges and Google Auth login. |
| **Google Pay API** | Checkout | Zero-friction, standardized payment flow. |

## Assumptions Made
1. Google Pay will inherently run in the `TEST` environment (returning success mock tokens).
2. Firebase Messaging requires service workers, which are stubbed lightly here for Hackathon scoping. Notification interactions strictly change local state.
3. OAuth requires localhost origin whitelisting in GCP console.

## Future Improvements
- **Translate Interceptor**: Adding a true language interceptor to translate all fetched product descriptions.
- **Backend Firebase Functions**: Adding secure Firebase Cloud Functions rather than invoking REST natively from frontend to protect API keys in production.
- **PWA functionality**: Enhance offline cart caching and push notifications.
