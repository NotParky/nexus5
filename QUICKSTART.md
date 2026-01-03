# 🚀 Nexus Prep - Quick Start Guide

Get your Nexus Prep platform running in 3 minutes!

## Prerequisites

You need **Node.js** installed. Check if you have it:

```bash
node --version
# Should show v18.x.x or higher
```

If not installed, download from [nodejs.org](https://nodejs.org/)

## Installation & Setup

### Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages (~1-2 minutes).

### Step 2: Start Development Server

```bash
npm run dev
```

You should see:
```
  VITE v5.0.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 3: Open in Browser

Navigate to **http://localhost:5173**

You're done! 🎉

## What to Try First

1. **Landing Page**: You'll see the futuristic Nexus Prep homepage with animated neural network background

2. **Click "Get Started"**: Navigate to the dashboard

3. **Upload a File**:
   - Drag and drop any PDF, PNG, or JPG file
   - Watch the AI analyze it (2-second simulation)
   - See your Readiness Score gauge fill up

4. **View Knowledge Map**: See your personalized Nexus Points with mastery levels

5. **Generate Study Guide**: Click the button to create:
   - Custom study plan
   - 3-question practice quiz

## Keyboard Shortcuts

- **Esc**: (when implemented) Close modals
- **Tab**: Navigate through form elements
- **Enter**: Submit quiz answers

## File Upload Tips

- **Supported formats**: PDF, PNG, JPG
- **Max size**: 10MB (configurable)
- **For best demo**: Try different file names to see varied results

## Troubleshooting

### Port 5173 already in use?

```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9

# Then restart
npm run dev
```

### Module not found errors?

```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### TypeScript errors?

```bash
# Clear cache and rebuild
rm -rf node_modules/.vite
npm run dev
```

## Build for Production

When you're ready to deploy:

```bash
npm run build
```

This creates optimized files in the `dist/` folder.

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Customize colors in `tailwind.config.js`
- Add real AI integration in `src/utils/diagnosticEngine.ts`
- Deploy to Vercel, Netlify, or your preferred host

## Project Structure Quick Reference

```
src/
├── pages/
│   ├── LandingPage.tsx    ← Marketing page
│   └── Dashboard.tsx       ← Main app
├── components/
│   ├── NeuralBackground.tsx
│   ├── ReadinessGauge.tsx
│   ├── KnowledgeMap.tsx
│   ├── FileIngestor.tsx
│   └── StudyGuide.tsx
└── utils/
    └── diagnosticEngine.ts ← Mock AI logic (replace with real API)
```

## Development Tips

- **Hot Reload**: Changes auto-refresh in browser
- **Component Dev**: Edit components in `src/components/`
- **Styling**: Use Tailwind classes or edit `src/index.css`
- **Mock Data**: Modify `diagnosticEngine.ts` for different results

## Support

Having issues? Check:
1. Node.js version (must be v18+)
2. All dependencies installed (`node_modules` exists)
3. Port 5173 is free
4. No TypeScript errors in terminal

---

**Happy building! 🚀**

*Nexus Prep - Your Digital Tutor*
