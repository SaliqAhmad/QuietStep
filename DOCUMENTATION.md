# QuietStep - Complete Project Documentation

> **A calm, privacy-first mobile companion for people with social anxiety.**

This document contains everything about the QuietStep app — from concept to implementation. Use this to onboard new team members, resume work in a new session, or provide context to another AI assistant.

---

## Table of Contents

1. [Product Overview](#product-overview)
2. [Original Specification](#original-specification)
3. [Technical Architecture](#technical-architecture)
4. [File Structure](#file-structure)
5. [Implementation Details](#implementation-details)
6. [Data Models](#data-models)
7. [Content Library](#content-library)
8. [Monetization & Paywall Logic](#monetization--paywall-logic)
9. [AI Behavior Rules](#ai-behavior-rules)
10. [Running the App](#running-the-app)
11. [What's Been Built](#whats-been-built)
12. [Future Enhancements](#future-enhancements)

---

## Product Overview

### Identity
- **App Name:** QuietStep
- **Tagline:** "Small steps. At your pace."
- **Platform:** React Native (Expo) — works on iOS, Android, and Web

### Core Philosophy (Non-Negotiable)
| Principle | Implementation |
|-----------|----------------|
| Skip = success | All screens have "Not right now" or "Skip" options |
| No punishment | No streak counters, no "you missed a day" guilt |
| No urgency | No timers, no countdowns, no flashing alerts |
| No shame language | All copy is permission-giving and gentle |
| Core relief is free | First daily challenge is always free |

### What This App Is NOT
- ❌ NOT a therapy app
- ❌ NOT a productivity app
- ❌ NOT a gamified habit tracker
- ❌ NOT a social network

---

## Original Specification

<details>
<summary>Click to expand the full original prompt</summary>

```
Build a mobile app MVP called QuietStep — a calm, privacy-first companion for people with social anxiety.

1. PRODUCT IDENTITY
App Name: QuietStep
Tagline: Small steps. At your pace.

Core philosophy (non-negotiable):
- Skip = success
- No punishment
- No urgency
- No shame language
- Core anxiety relief is always free

2. TARGET PLATFORM & STACK
- Platform: Mobile (React Native / Expo preferred)
- Storage: Local-first (AsyncStorage / equivalent)
- Auth: Anonymous / guest only
- Backend: Optional (design so it can be added later)
- AI: Prompt-based responses (no diagnosis, no medical advice)

3. USER TIERS
🆓 Free Tier (default)
- Anxiety check-in
- 1 micro-challenge per day
- Reflection
- Basic AI support
- Basic progress (last 7 days)

⭐ QuietStep Plus (subscription)
- Unlimited micro-challenges
- Unlimited "give me something easier"
- Anxiety pattern insights
- Guided social practice
- Calm Mode
- Private journal + AI reflection
- Extended progress history

4. PAYWALL RULES (CRITICAL)
❌ No paywall on first launch
❌ No forced trial
❌ No blocking core features

Paywall may appear ONLY when:
- User tries to generate a second challenge in the same day
- User opens advanced progress insights
- User selects guided practice
- User enables Calm Mode

Paywall copy (exact tone):
Title: QuietStep Plus
Text: "If this has been helping, Plus gives you more space to practice — gently."
Buttons: "Try Plus" and "Stay Free" (always visible)

5. CORE SCREENS (MUST BUILD)
- Screen 0: Welcome ("This is a safe place")
- Screen 1: Onboarding (multi-select struggles)
- Screen 2: Home (anxiety check-in, slider 1-10)
- Screen 3: Optional Situation
- Screen 4: Micro Challenge (CORE)
- Screen 5: Reflection
- Screen 6: AI Support Response
- Screen 7: Progress

6. AI BEHAVIOR (STRICT)
Global AI Personality: Calm, Human, Non-judgmental, Permission-giving, Never clinical

AI must NEVER:
- Diagnose
- Say "you should"
- Promise outcomes
- Use urgency
- Shame or pressure

AI should OFTEN say:
- "It's okay"
- "If you want"
- "You can stop"
- "This counts"

7. CHALLENGE DIFFICULTY LOGIC
- Anxiety 1–3 → Low challenge
- Anxiety 4–6 → Medium challenge
- Anxiety 7–10 → Grounding / observation only

8. DATA MODELS (MINIMAL)
Store locally:
- User (anonymous)
- Anxiety entries
- Challenge sessions (completed / skipped)
- Reflections
- Subscription status

9. VIRALITY (QUIET BY DESIGN)
Allow: Sharing anonymous quotes, saving reflection moments as images
Disallow: Public profiles, leaderboards, streak sharing

10. BUILD SCOPE (DO NOT EXCEED)
Must Build: Core flow, Free vs Plus gating, Soft paywall, Basic sharing, Calm UI
Must NOT Build: Community, Therapist content, Pushy notifications, Social feeds
```

</details>

---

## Technical Architecture

### Stack
| Layer | Technology | Version |
|-------|------------|---------|
| Framework | React Native (Expo) | SDK 54 |
| UI | React / React DOM | v19.1 |
| Engine | React Native | v0.81 |
| Navigation | Expo Router | v6.0 |
| Storage | AsyncStorage | v2.2 |
| Styling | NativeWind (Tailwind) | v4.1 |
| Animation | Reanimated | v3.16 |
| Worklets | Worklets Core | v1.3 |
| Icons | Lucide React Native | v0.460 |
| State | React Context + Hooks | - |

### Design Decisions
1. **File-based routing** with Expo Router for clean navigation
2. **Local-first storage** — no backend required, all data stays on device
3. **NativeWind v4** with **Reanimated** for high-performance, modern styling
4. **No external AI calls** — pre-written calm responses (can add API later)
5. **Universal Support** — Optimized for iOS, Android, and Web using Metro config cjs.

---

## File Structure

```
QuietStep/
├── app/                          # Expo Router screens
│   ├── _layout.tsx               # Root layout with AppProvider
│   ├── index.tsx                 # Screen 0: Welcome
│   ├── onboarding.tsx            # Screen 1: Struggle selection
│   └── (main)/                   # Tab-based main flow
│       ├── _layout.tsx           # Tab navigator
│       ├── home.tsx              # Screen 2: Anxiety check-in
│       ├── situation.tsx         # Screen 3: Optional context
│       ├── challenge.tsx         # Screen 4: Micro-challenge
│       ├── reflection.tsx        # Screen 5: Before/after feelings
│       ├── support.tsx           # Screen 6: AI response
│       └── progress.tsx          # Screen 7: Weekly stats
│
├── src/
│   ├── components/
│   │   ├── Button.tsx            # Primary/secondary/ghost buttons
│   │   ├── AnxietySlider.tsx     # 1-10 anxiety level selector
│   │   ├── ChallengeCard.tsx     # Challenge display with permission
│   │   ├── OptionCard.tsx        # Multi-select cards
│   │   ├── FeelingSelector.tsx   # Before/after feelings
│   │   └── Paywall.tsx           # Soft paywall modal
│   │
│   ├── constants/
│   │   ├── theme.ts              # Colors, spacing, typography
│   │   └── content.ts            # Challenges, AI responses, struggles
│   │
│   ├── context/
│   │   └── AppContext.tsx        # Global state management
│   │
│   ├── services/
│   │   └── storage.ts            # AsyncStorage wrapper
│   │
│   └── types/
│       └── index.ts              # TypeScript interfaces
│
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
├── tailwind.config.js            # NativeWind theme
├── babel.config.js               # Babel + NativeWind
├── metro.config.cjs               # Metro bundler config (CommonJS)
├── global.css                    # Tailwind imports
└── nativewind-env.d.ts           # TypeScript support
```

---

## Implementation Details

### Screen Flow

```
┌─────────────┐
│   Welcome   │ ─── "Start gently" ───┐
└─────────────┘                        │
                                       ▼
                              ┌─────────────────┐
                              │   Onboarding    │
                              │ (select struggles)│
                              └────────┬────────┘
                                       │
                                       ▼
┌─────────────┐              ┌─────────────────┐
│   Progress  │◄────tab─────►│      Home       │
└─────────────┘              │ (anxiety slider)│
                              └────────┬────────┘
                                       │ "Help me take a step"
                                       ▼
                              ┌─────────────────┐
                              │   Situation     │
                              │   (optional)    │
                              └────────┬────────┘
                                       │
                                       ▼
                              ┌─────────────────┐
                              │   Challenge     │◄── Paywall (2nd daily)
                              └────────┬────────┘
                                       │
            ┌──────────────────────────┼──────────────────────────┐
            │ "I'll try"               │ "Not right now"          │
            ▼                          │                          │
    ┌─────────────┐                    │                          │
    │  Reflection │                    │                          │
    └──────┬──────┘                    │                          ▼
           │                           │                  ┌─────────────┐
           ▼                           │                  │   Support   │
    ┌─────────────┐                    │                  │ (AI message)│
    │   Support   │◄───────────────────┴──────────────────┘      │
    │ (AI message)│                                               │
    └──────┬──────┘                                               │
           │ "Return home"                                        │
           └─────────────────────────────►  Home                  │
```

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#FAFBFC` | Main app background |
| Surface | `#FFFFFF` | Cards, modals |
| Primary | `#7C9A92` | Buttons, accents |
| Secondary | `#B8C9C3` | Secondary buttons |
| Text | `#3A4A45` | Primary text |
| Muted | `#8B9A95` | Secondary text |
| Success/Calm | `#A8C5B5` | Positive states |
| Warning/Nervous | `#E8D5B5` | Medium anxiety |
| Anxious | `#D4A5A5` | High anxiety |
| Border | `#E5EBE8` | Dividers |

---

## Data Models

### TypeScript Interfaces

```typescript
interface UserPreferences {
  hasCompletedOnboarding: boolean;
  struggles: string[];
  createdAt: string;
}

interface AnxietyEntry {
  id: string;
  level: number; // 1-10
  situation?: string;
  timestamp: string;
}

interface ChallengeSession {
  id: string;
  challengeId: string;
  challengeText: string;
  difficulty: 'low' | 'medium' | 'grounding';
  outcome: 'completed' | 'skipped' | 'easier' | 'declined';
  anxietyLevel: number;
  timestamp: string;
}

interface Reflection {
  id: string;
  sessionId: string;
  feelingBefore: 'calm' | 'nervous' | 'very-anxious';
  feelingAfter: 'better' | 'same' | 'worse';
  timestamp: string;
}

interface SubscriptionStatus {
  isPremium: boolean;
  challengesToday: number;
  lastChallengeDate: string | null;
}
```

### Storage Keys (AsyncStorage)

| Key | Content |
|-----|---------|
| `@quietstep:user` | User preferences |
| `@quietstep:anxiety` | Anxiety entries array |
| `@quietstep:challenges` | Challenge sessions array |
| `@quietstep:reflections` | Reflections array |
| `@quietstep:subscription` | Subscription status |

---

## Content Library

### Struggles (Onboarding Options)
1. Talking to strangers
2. Phone calls
3. Public places
4. Group conversations
5. Eye contact
6. Work / class interactions

### Situation Options
1. Social interaction
2. Public place
3. Work / class
4. Phone / online
5. Something else

### Challenges (15 total)

**Low Difficulty (Anxiety 1-3)**
- Take three slow, deep breaths while noticing something around you.
- Look at someone nearby for just a moment, then look away.
- Smile briefly at someone — even if they don't see it.
- Say "thank you" to one person today.
- Notice one thing you like about your surroundings.

**Medium Difficulty (Anxiety 4-6)**
- Ask someone a simple question — like the time or directions.
- Hold eye contact for 2-3 seconds during a conversation.
- Order something at a counter without rehearsing first.
- Say "hi" or wave to someone you recognize.
- Sit in a public place for 5 minutes without your phone.

**Grounding (Anxiety 7-10)**
- Name 5 things you can see around you right now.
- Feel your feet on the ground. Notice the weight and pressure.
- Take 5 slow breaths. Count each one gently.
- Touch something nearby. Notice its texture.
- Listen to 3 different sounds in your environment.

### AI Responses

**On completion:**
- "You took a step. That's all that matters right now."
- "Whatever happened, you showed up. That takes courage."

**On skip:**
- "Skipping is okay. You're still here."
- "Knowing your limits is wisdom, not weakness."

**On feeling worse:**
- "Sometimes things feel harder after trying. That's okay."
- "Be gentle with yourself. Today was hard."

---

## Monetization & Paywall Logic

### Free Tier Includes
- ✅ Anxiety check-in (unlimited)
- ✅ 1 micro-challenge per day
- ✅ Reflection after each challenge
- ✅ Basic AI support
- ✅ Weekly progress stats

### Plus Tier Adds
- ⭐ Unlimited micro-challenges
- ⭐ Unlimited "give me something easier"
- ⭐ Anxiety pattern insights
- ⭐ Guided social practice
- ⭐ Calm Mode
- ⭐ Extended history

### Paywall Trigger Points

```typescript
// In challenge.tsx
if (!isPremium && challengesToday >= 1) {
  setShowPaywall(true);
  return;
}
```

**Paywall appears ONLY when:**
1. Free user tries 2nd daily challenge
2. Free user taps "Pattern insights" in Progress
3. (Future) Free user enables Calm Mode

**Paywall NEVER appears:**
- On first launch
- Before first challenge
- When checking anxiety level
- When viewing weekly stats

---

## AI Behavior Rules

### Personality
- Calm and slow-paced
- Human and relatable
- Non-judgmental
- Permission-giving
- Never clinical

### AI MUST NOT
- ❌ Diagnose anything
- ❌ Say "you should" or "you must"
- ❌ Promise specific outcomes
- ❌ Create urgency
- ❌ Shame or guilt the user

### AI OFTEN SAYS
- ✅ "It's okay"
- ✅ "If you want"
- ✅ "You can stop"
- ✅ "This counts"
- ✅ "Take your time"

---

## Running the App

### Prerequisites
- Node.js 20+
- Expo Go app (for mobile testing)

### Commands

```bash
# Navigate to project
cd QuietStep

# Install dependencies (if fresh clone)
npm install --legacy-peer-deps

# Start development server (Clear cache recommended for SDK 54)
npx expo start -c

# Platform-specific
npx expo start -c --web      # Web browser
npx expo start -c --android  # Android device/emulator
npx expo start -c --ios      # iOS simulator (macOS only)
```

### Testing on Device
1. Install Expo Go from App Store / Play Store
2. Run `npm start`
3. Scan QR code with Expo Go

---

## What's Been Built

### ✅ Completed Features
- [x] Welcome screen (no login)
- [x] Onboarding with 6 struggle options
- [x] Home with anxiety slider (1-10)
- [x] Optional situation selection
- [x] Micro-challenge with 3 actions
- [x] Reflection (before/after feelings)
- [x] AI support responses
- [x] Progress screen (weekly stats)
- [x] Tab navigation (Home + Progress)
- [x] Soft paywall with "Stay Free" option
- [x] Local storage (AsyncStorage)
- [x] 15 micro-challenges across 3 difficulties
- [x] Calm color palette and UI

### ✅ Core Philosophy Adherence
- [x] Skip = success (all screens have exit)
- [x] No streaks anywhere
- [x] No timers/countdowns
- [x] No shame language
- [x] Core features free

---

## Future Enhancements

### Not Yet Built (from spec)
- [ ] Calm Mode (Plus feature)
- [ ] Guided social practice (Plus)
- [ ] Private journal + AI reflection (Plus)
- [ ] Extended progress history (Plus)
- [ ] Quote sharing feature
- [ ] Reflection image export
- [ ] Actual payment integration

### Potential Improvements
- [ ] Backend integration for sync
- [ ] Push notifications (gentle only)
- [ ] More challenges per category
- [ ] Customizable themes
- [ ] Accessibility enhancements
- [ ] Localization/i18n

---

## Key Files to Review

| Purpose | File |
|---------|------|
| App entry | `app/_layout.tsx` |
| Core flow | `app/(main)/challenge.tsx` |
| State management | `src/context/AppContext.tsx` |
| Data persistence | `src/services/storage.ts` |
| Challenge content | `src/constants/content.ts` |
| Paywall UI | `src/components/Paywall.tsx` |
| Type definitions | `src/types/index.ts` |

---

## Contact & Context

**Created:** December 2024  
**Tech Lead:** AI-assisted development  
**Status:** MVP Complete, Ready for User Testing

This documentation should provide complete context to continue development, onboard new contributors, or explain the project to stakeholders.
