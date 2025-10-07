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
