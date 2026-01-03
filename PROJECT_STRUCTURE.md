# Nexus Prep - Complete Project Structure

```
nexus-prep/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies and scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── tsconfig.node.json        # TypeScript for Vite config
│   ├── vite.config.ts            # Vite bundler configuration
│   ├── tailwind.config.js        # Tailwind CSS theme (Nexus colors)
│   ├── postcss.config.js         # PostCSS with Tailwind & Autoprefixer
│   ├── .gitignore                # Git ignore rules
│   └── .env.example              # Environment variables template
│
├── 📖 Documentation
│   ├── README.md                 # Complete project documentation
│   ├── QUICKSTART.md             # 3-minute setup guide
│   └── PROJECT_STRUCTURE.md      # This file
│
├── 🌐 Entry Point
│   └── index.html                # HTML entry with Inter font
│
└── 📁 src/                       # Source code
    │
    ├── 🎯 Core
    │   ├── main.tsx              # React entry point
    │   ├── App.tsx               # Router configuration
    │   ├── index.css             # Global styles, animations, glass effects
    │   └── vite-env.d.ts         # Vite TypeScript declarations
    │
    ├── 📄 Pages
    │   ├── LandingPage.tsx       # Marketing homepage with features
    │   └── Dashboard.tsx         # Main app: upload, gauge, map, guide
    │
    ├── 🧩 Components
    │   ├── NeuralBackground.tsx  # Animated canvas neural network
    │   ├── ReadinessGauge.tsx    # Circular progress gauge (0-100%)
    │   ├── KnowledgeMap.tsx      # Topic cards (Strong/Gap/Weak)
    │   ├── FileIngestor.tsx      # Drag-and-drop file upload
    │   └── StudyGuide.tsx        # Markdown guide + practice quiz
    │
    └── 🛠️ Utils
        └── diagnosticEngine.ts   # Mock AI: analysis, guides, quizzes
```

## File Purposes

### Configuration

| File | Purpose |
|------|---------|
| `package.json` | npm dependencies (React, TypeScript, Tailwind, etc.) |
| `vite.config.ts` | Vite dev server and build settings |
| `tailwind.config.js` | Nexus theme: navy, neon colors, glassmorphism |
| `tsconfig.json` | TypeScript strict mode, JSX settings |

### Pages

| File | Route | Description |
|------|-------|-------------|
| `LandingPage.tsx` | `/` | Hero, features, stats, CTA buttons |
| `Dashboard.tsx` | `/dashboard` | Upload → Analyze → Study |

### Components

| Component | Used In | Purpose |
|-----------|---------|---------|
| `NeuralBackground` | Both pages | Animated neural network canvas |
| `ReadinessGauge` | Dashboard | SVG circular progress (0-100%) |
| `KnowledgeMap` | Dashboard | 3 Nexus Points with mastery colors |
| `FileIngestor` | Dashboard | Drag-and-drop PDF/PNG/JPG upload |
| `StudyGuide` | Dashboard | Tabs: Study Guide + Practice Quiz |

### Utils

| File | Purpose |
|------|---------|
| `diagnosticEngine.ts` | Mock AI logic for analysis, study guides, quizzes |

## Data Flow

```
1. User uploads file
   └─> FileIngestor.tsx

2. File sent to diagnostic engine
   └─> diagnosticEngine.ts → analyzeMaterial()

3. Results returned
   ├─> ReadinessGauge (score)
   └─> KnowledgeMap (nexusPoints)

4. User clicks "Generate Study Guide"
   └─> diagnosticEngine.ts → generateStudyGuide()
   └─> diagnosticEngine.ts → generatePracticeQuiz()

5. Results displayed
   └─> StudyGuide.tsx
```

## Key Features by File

### NeuralBackground.tsx
- Canvas API neural network
- 50 animated nodes
- Connection lines fade by distance
- Responds to window resize

### ReadinessGauge.tsx
- SVG circle with stroke-dasharray animation
- Color changes: Red (0-59) → Amber (60-79) → Green (80+)
- Animated number count-up
- Pulse ring at 80+

### KnowledgeMap.tsx
- 3 topic cards with mastery badges
- Slide-in animation (staggered)
- Progress bars for confidence
- Stats summary (Strong/Gap/Weak counts)

### FileIngestor.tsx
- React Dropzone integration
- Drag-and-drop zone
- File type validation (PDF/PNG/JPG)
- 3 states: Empty → Analyzing → Uploaded

### StudyGuide.tsx
- Tab navigation (Guide / Quiz)
- Markdown parser (headers, lists, bold)
- Interactive 3-question quiz
- Score tracking and explanations

### diagnosticEngine.ts
- `analyzeMaterial()`: Generate mock Nexus Points
- `generateStudyGuide()`: Create markdown study plan
- `generatePracticeQuiz()`: Create 3 questions with explanations

## Styling System

### Tailwind Classes
- `glass-card`: Glassmorphism effect
- `neon-text`: Gradient text (cyan → purple → pink)
- `btn-primary`: Gradient button with glow
- `btn-secondary`: Glass button
- `neural-bg`: Navy gradient background

### Custom Animations
- `pulse-glow`: 3s pulsing opacity/scale
- `slideIn`: Fade + slide up
- `shimmer`: Loading state
- `float`: Subtle up/down motion

## Environment Variables

All Vite environment variables must be prefixed with `VITE_`:

```env
VITE_API_URL=http://localhost:3000
VITE_MAX_FILE_SIZE=10485760
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## Build Output

```bash
npm run build
```

Creates `dist/` folder:
```
dist/
├── index.html          # Minified HTML
├── assets/
│   ├── index-abc123.js  # Bundled JS (code-split)
│   └── index-xyz789.css # Minified CSS
└── vite.svg
```

Deploy the `dist/` folder to any static host.

---

**Total Files**: 20  
**Total Components**: 5 pages + 5 components  
**Lines of Code**: ~1,500  
**Bundle Size**: ~150KB (gzipped)

