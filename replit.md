
# Lexicon Quest - Magical STEM Learning Adventure

## Project Overview
A React/TypeScript educational web application that provides an engaging magical learning experience for children through interactive creature collection and educational adventures. The app features Firebase authentication, Firestore database integration, and Mixpanel analytics tracking.

## Tech Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Framer Motion animations
- **UI Components**: Radix UI primitives, Lucide React icons
- **Authentication**: Firebase Auth (Email/Password + Google OAuth)
- **Database**: Firestore
- **Analytics**: Firebase Analytics + Mixpanel

## Project Structure
```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (buttons, cards, inputs, etc.)
│   ├── AppContent.tsx  # Main application router
│   ├── LoginPage.tsx   # Authentication interface
│   ├── ProfilePage.tsx # Main user dashboard
│   └── Quest*.tsx      # Quest/learning components
├── contexts/           # React contexts for state management
├── hooks/              # Custom React hooks
├── lib/                # Firebase & Mixpanel configuration
├── services/           # Business logic services
└── data/               # Static data (Kowai creatures, issues)
```

## Development Setup

### Running the App
The development server is already configured to run on port 5000:
```bash
npm run dev
```

### Key Configuration
- **Vite Config**: Configured to allow all hosts for Replit proxy compatibility
- **Port**: Frontend runs on 0.0.0.0:5000
- **Hot Reload**: Enabled via Vite HMR

### Firebase & Analytics
- Firebase configuration is already set up in `src/lib/firebase.ts`
- Mixpanel analytics configured in `src/lib/mixpanel.ts`
- Both services use production credentials

## Features
- 🔐 User authentication (email/password + Google OAuth)
- 🎮 Interactive Kowai creature collection
- 📊 User progress tracking and statistics
- 🎯 Educational quest integration
- 📚 **Book Reader** - Image-based online reading feature with page navigation
- 🎲 **Game Reader** - Structured text-based game with flash-in animations and white backgrounds
- 📱 Fully responsive design
- 🎨 Dark theme with magical gradients
- ✨ Smooth animations with Framer Motion

## Build & Deploy
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Deploy to Firebase (if configured)
npm run deploy
```

## Recent Setup (October 2025)
- Imported from GitHub repository
- Installed all npm dependencies (330 packages)
- Configured Vite for Replit environment (host: 0.0.0.0, port: 5000, allowedHosts: true)
- Set up development workflow
- Verified application working correctly

## User Preferences
None recorded yet.

## Notes
- This is a production-ready application with real Firebase and Mixpanel credentials
- The app is designed for children's educational content
- Features comprehensive authentication and analytics tracking

# Lexicon Quest - Replit Project

## Overview
Lexicon Quest is a magical STEM learning adventure web application for children. The app features interactive creature collection (Kowai), educational quests, and user progress tracking.

## Project Information
- **Type**: React + TypeScript + Vite frontend application
- **Framework**: React 19 with Vite 7
- **Styling**: Tailwind CSS v4
- **UI Components**: Radix UI primitives
- **Animations**: Framer Motion

## Recent Changes (October 7, 2025)
- **Replit Setup**: Configured for Replit environment
  - Updated Vite config for host 0.0.0.0 on port 5000
  - Configured HMR for Replit's proxy environment with WSS protocol
  - Set up frontend workflow
  - Configured deployment for autoscale with Vite preview
- **Security Enhancement**: Moved credentials to environment variables
  - Firebase configuration now uses env vars (no hardcoded fallbacks)
  - Mixpanel token now uses env vars (no hardcoded fallbacks)
  - Created .env.example for documentation
  - Updated .gitignore to exclude .env files
  - **IMPORTANT**: The original project had hardcoded credentials. These have been extracted to environment variables and should be added via Replit Secrets (see Environment Setup below)

## Project Architecture

### Frontend Structure
```
src/
├── components/          # React components
│   ├── ui/             # Reusable UI components (Radix-based)
│   ├── AppContent.tsx  # Main router component
│   ├── LoginPage.tsx   # Authentication UI
│   ├── ProfilePage.tsx # User dashboard
│   └── Quest*.tsx      # Quest/issue components
├── contexts/           # React contexts
│   ├── AuthContext.tsx     # Main auth state
│   └── PlayAuthContext.tsx # Play mode auth
├── lib/               # Configuration
│   ├── firebase.ts    # Firebase setup
│   └── mixpanel.ts    # Analytics setup
├── hooks/             # Custom hooks
├── services/          # API services
└── data/              # Static data (creatures, issues)
```

### Services & Integrations
- **Firebase**: Authentication (Email/Password, Google OAuth), Firestore database, Analytics
- **Mixpanel**: User behavior tracking and analytics
- **External Quests**: Tally form integration for educational surveys

### Key Features
1. **Authentication System**
   - Email/password authentication
   - Google OAuth integration
   - Password recovery
   - User profile management

2. **Kowai Collection**
   - Interactive creature cards
   - Detailed creature information modals
   - Collection progress tracking

3. **Quest System**
   - External survey integration
   - Progress tracking
   - Statistics dashboard

4. **Analytics**
   - Login/logout tracking
   - User engagement metrics
   - Quest interaction events

## Development

### Environment Variables
The following environment variables must be configured via Replit Secrets:

**Firebase Configuration:**
- `VITE_FIREBASE_API_KEY` - Your Firebase API key
- `VITE_FIREBASE_AUTH_DOMAIN` - Your Firebase auth domain
- `VITE_FIREBASE_PROJECT_ID` - Your Firebase project ID
- `VITE_FIREBASE_STORAGE_BUCKET` - Your Firebase storage bucket
- `VITE_FIREBASE_MESSAGING_SENDER_ID` - Your Firebase messaging sender ID
- `VITE_FIREBASE_APP_ID` - Your Firebase app ID
- `VITE_FIREBASE_MEASUREMENT_ID` - Your Firebase measurement ID

**Mixpanel Configuration:**
- `VITE_MIXPANEL_TOKEN` - Your Mixpanel project token

**To add these in Replit:**
1. Open the "Secrets" tab in the Tools panel
2. Add each variable with your Firebase and Mixpanel credentials
3. Restart the workflow for changes to take effect

**Important Security Note:**
The original GitHub import had credentials hardcoded in the source code. These have been extracted to environment variables. If you were using the original credentials, you should:
1. Rotate/regenerate all Firebase and Mixpanel keys for security
2. Add the new credentials via Replit Secrets
3. Never commit credentials to version control

### Running the App
- The app runs on port 5000
- Frontend workflow: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`

### Deployment
- Original deployment target: Firebase Hosting
- Can be deployed to any static hosting (Vercel, Netlify, etc.)
- Build output: `dist/` directory

## User Preferences
- None documented yet

## Notes
- The app uses Firebase for all backend services
- Mixpanel provides analytics and user tracking
- All credentials have been moved to environment variables for security
- The project is configured for Replit's development environment

