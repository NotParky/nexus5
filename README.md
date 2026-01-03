# Nexus Prep 🚀

**AI-Driven EdTech Platform for Personalized Exam Preparation**

A futuristic, neural network-inspired web application that provides students with personalized knowledge gap analysis and study guides.

![Nexus Prep](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎯 Core Functionality

- **Knowledge Gap Diagnosis**: Upload study materials and receive instant AI-powered analysis
- **Readiness Score**: Beautiful circular gauge showing your exam preparation level
- **Knowledge Map**: Visual breakdown of topics by mastery level (Strong, Gap, Weak)
- **Nexus Points**: AI-identified specific areas requiring focus
- **Smart Study Guides**: Personalized markdown-based study plans
- **Practice Quizzes**: Interactive 3-question assessments with explanations

### 🎨 Design Features

- **Futuristic UI**: Deep navy/neon color palette with glassmorphism effects
- **Neural Network Background**: Animated canvas with connected nodes
- **Smooth Animations**: Slide-ins, pulses, and transitions throughout
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode Native**: Built for comfortable extended study sessions

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2 with TypeScript
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.3
- **Routing**: React Router DOM 6.21
- **Icons**: Lucide React
- **File Upload**: React Dropzone
- **Deployment Ready**: Optimized production builds

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn** or **pnpm**

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Start the development server**
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**

Navigate to [http://localhost:5173](http://localhost:5173)

### Build for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

The optimized production files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
# or
yarn preview
# or
pnpm preview
```

## 📁 Project Structure

```
nexus-prep/
├── src/
│   ├── components/           # React components
│   │   ├── NeuralBackground.tsx    # Animated neural network canvas
│   │   ├── ReadinessGauge.tsx      # Circular progress gauge
│   │   ├── KnowledgeMap.tsx        # Topic mastery visualization
│   │   ├── FileIngestor.tsx        # Drag-and-drop upload
│   │   └── StudyGuide.tsx          # Study guide & quiz UI
│   ├── pages/                # Page components
│   │   ├── LandingPage.tsx         # Marketing/home page
│   │   └── Dashboard.tsx           # Main app dashboard
│   ├── utils/                # Utility functions
│   │   └── diagnosticEngine.ts     # Mock AI analysis logic
│   ├── App.tsx               # Main app with routing
│   ├── main.tsx              # React entry point
│   └── index.css             # Global styles & animations
├── public/                   # Static assets
├── index.html                # HTML entry point
├── tailwind.config.js        # Tailwind configuration
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies & scripts
```

## 🎨 Design System

### Color Palette

```css
Navy Background: #0A1128
Deep Navy: #001F54
Neon Cyan: #00F0FF
Neon Purple: #B24BF3
Neon Pink: #FF2E97
Success Green: #00FF88
Warning Amber: #FFB800
Danger Red: #FF3366
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700, 800

### Components

All components use glassmorphism design:
- Semi-transparent backgrounds (`bg-white/5`)
- Backdrop blur effects (`backdrop-blur-xl`)
- Subtle borders (`border-white/10`)
- Neon glow shadows on hover

## 🔮 How It Works

### 1. Landing Page
- Clean, futuristic marketing page
- Feature highlights with animated cards
- Neural network animated background
- Call-to-action buttons

### 2. Dashboard
- **Upload Materials**: Drag and drop PDF/PNG/JPG files
- **AI Analysis**: Mock diagnostic engine analyzes content (2-second simulation)
- **Readiness Score**: Displays 0-100% score with animated circular gauge
- **Knowledge Map**: Shows 3 Nexus Points with mastery levels

### 3. Study Generation
- Click "Generate Study Guide" to create personalized materials
- **Study Guide Tab**: Markdown-formatted study plan with focus areas
- **Practice Quiz Tab**: 3 interactive questions with instant feedback
- Score tracking and explanations

## 🧠 Mock AI Engine

The diagnostic engine (`src/utils/diagnosticEngine.ts`) currently uses deterministic mock data based on filename.

**To integrate real AI:**
1. Replace the `analyzeMaterial()` function with actual LLM API calls
2. Update `generateStudyGuide()` to use AI-generated content
3. Enhance `generatePracticeQuiz()` with dynamic question generation

### Suggested AI Integration Points

```typescript
// Example: Replace with OpenAI/Anthropic API
export async function analyzeMaterial(file: File): Promise<DiagnosticResult> {
  const text = await extractTextFromFile(file)
  const response = await llm.analyze(text)
  return response
}
```

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Framework Preset: Vite
4. Deploy

### Netlify

1. Build command: `npm run build`
2. Publish directory: `dist`
3. Deploy

### GitHub Pages

```bash
npm run build
# Deploy dist/ folder to gh-pages branch
```

## 🔧 Customization

### Change Theme Colors

Edit `tailwind.config.js`:
```js
colors: {
  nexus: {
    navy: '#YOUR_COLOR',
    neon: '#YOUR_COLOR',
    // ...
  }
}
```

### Add New Diagnostic Topics

Edit `src/utils/diagnosticEngine.ts` and add to `allTopics` array.

### Modify Study Guide Template

Edit the `generateStudyGuide()` function in `diagnosticEngine.ts`.

## 📝 Future Enhancements

- [ ] Real LLM integration (OpenAI/Anthropic)
- [ ] PDF text extraction
- [ ] User authentication & data persistence
- [ ] Study session scheduling
- [ ] Progress tracking over time
- [ ] Spaced repetition algorithm
- [ ] Collaborative study groups
- [ ] Mobile app (React Native)

## 🤝 Contributing

This is an MVP/prototype. Contributions welcome!

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 🙏 Acknowledgments

- Design inspiration: Neural networks, sci-fi interfaces
- Icons: Lucide React
- Font: Inter by Rasmus Andersson

---

Built with ❤️ for students everywhere. **Study smarter, not harder.**

*Nexus Prep - Your Digital Tutor, Analyzing Your Brain*
