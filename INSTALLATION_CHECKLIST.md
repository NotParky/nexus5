# Installation & Verification Checklist

Use this checklist to verify your Nexus Prep installation is complete and working.

## ✅ Pre-Installation

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm/yarn/pnpm available (`npm --version`)
- [ ] Terminal/command prompt open
- [ ] Navigated to project directory

## ✅ Installation Steps

- [ ] Ran `npm install` successfully
- [ ] No error messages during installation
- [ ] `node_modules/` folder created
- [ ] All dependencies downloaded (should see ~200+ packages)

## ✅ Development Server

- [ ] Ran `npm run dev`
- [ ] Server started without errors
- [ ] Saw "VITE ready" message
- [ ] Local URL displayed: http://localhost:5173
- [ ] Browser auto-opened (or manually navigated)

## ✅ Landing Page Verification

Navigate to http://localhost:5173

- [ ] Page loads without errors
- [ ] Neural network background visible
- [ ] Animated nodes moving across screen
- [ ] "Nexus Prep" logo in header
- [ ] Hero text displays "Your Digital Tutor"
- [ ] 3 feature cards visible
- [ ] Stats section shows "98%", "10K+", "500+"
- [ ] "Get Started" button visible
- [ ] Inter font loaded (text looks clean)
- [ ] No console errors (check browser DevTools)

## ✅ Navigation Test

- [ ] Click "Get Started" button
- [ ] Navigates to `/dashboard` route
- [ ] URL changes to http://localhost:5173/dashboard
- [ ] Dashboard loads successfully

## ✅ Dashboard Verification

On the Dashboard page:

- [ ] Header shows "Nexus Prep" logo
- [ ] "Welcome to Your Nexus" heading visible
- [ ] Readiness gauge card displays
- [ ] Gauge shows 0% initially
- [ ] Material Ingestor card displays
- [ ] Upload zone visible with dotted border
- [ ] File type badges (PDF, PNG, JPG) show
- [ ] Empty state message visible

## ✅ File Upload Test

- [ ] Drag any file over upload zone
- [ ] Border changes color (neon cyan)
- [ ] Background changes slightly
- [ ] Drop a test file (any PDF/PNG/JPG)
- [ ] "Analyzing Material..." message appears
- [ ] Loading spinner visible
- [ ] Progress dots animating
- [ ] After ~2 seconds, analysis completes

## ✅ Results Display

After file upload:

- [ ] Readiness gauge animates from 0% to score
- [ ] Score number counts up
- [ ] Gauge color matches score (red/amber/green)
- [ ] Status text shows (READY/PROGRESSING/BUILDING)
- [ ] Knowledge Map section appears below
- [ ] 3 Nexus Point cards display
- [ ] Each card shows topic name
- [ ] Mastery badges visible (Strong/Gap/Weak)
- [ ] Color coding correct (green/amber/red)
- [ ] Confidence progress bars display
- [ ] Summary stats show at bottom

## ✅ Study Guide Generation

- [ ] "Generate Study Guide" button appears
- [ ] Button has gradient background
- [ ] Click button
- [ ] Study Guide section appears
- [ ] Two tabs visible: "Study Guide" and "Practice Quiz"
- [ ] Study Guide tab active by default

## ✅ Study Guide Content

- [ ] Markdown content renders properly
- [ ] Headers have different sizes
- [ ] Bold text displays correctly
- [ ] Bullet lists formatted
- [ ] Checkboxes appear for tasks
- [ ] Text is readable (gray on dark background)
- [ ] Neon gradient on main heading

## ✅ Practice Quiz Test

- [ ] Click "Practice Quiz" tab
- [ ] Tab becomes active (neon border)
- [ ] Question 1 displays
- [ ] 4 answer options visible
- [ ] Progress bar shows "Question 1 of 3"
- [ ] Question indicators (1, 2, 3) at bottom
- [ ] Click an answer
- [ ] Answer highlights in neon
- [ ] "Next" button enabled
- [ ] Click "Next"
- [ ] Question 2 displays
- [ ] Answer all 3 questions
- [ ] "Submit Quiz" button appears on question 3
- [ ] Click "Submit Quiz"

## ✅ Quiz Results

- [ ] Score displays (e.g., "2/3")
- [ ] Percentage shown (e.g., "67%")
- [ ] Correct answers highlighted green
- [ ] Incorrect answers highlighted red
- [ ] Explanations appear below each question
- [ ] Results summary card shows
- [ ] Completion message displays

## ✅ Responsive Design

Test different screen sizes:

- [ ] Desktop (1920px+): All elements visible
- [ ] Laptop (1280px): Grid adjusts properly
- [ ] Tablet (768px): Single column layout
- [ ] Mobile (375px): Stacked layout, readable text

## ✅ Animations & Effects

- [ ] Neural network nodes move smoothly
- [ ] Gauge animates when score changes
- [ ] Cards slide in with delay
- [ ] Buttons have hover effects
- [ ] File upload has drag-over effect
- [ ] Loading spinner rotates
- [ ] Quiz progress bar animates
- [ ] No janky or broken animations

## ✅ Browser Compatibility

Test in multiple browsers:

- [ ] Chrome/Edge (Chromium)
- [ ] Firefox
- [ ] Safari (if on Mac)
- [ ] No console errors in any browser
- [ ] Animations work in all browsers

## ✅ Build Test

- [ ] Run `npm run build`
- [ ] Build completes successfully
- [ ] `dist/` folder created
- [ ] Files in `dist/assets/` folder
- [ ] No TypeScript errors
- [ ] Run `npm run preview`
- [ ] Preview server starts
- [ ] Navigate to preview URL
- [ ] Production build works identically

## ✅ Code Quality

- [ ] No TypeScript errors in terminal
- [ ] No ESLint warnings (run `npm run lint`)
- [ ] All imports resolve correctly
- [ ] No unused variables
- [ ] Proper type definitions

## 🐛 Common Issues & Fixes

### Issue: Port 5173 already in use
```bash
# Kill process and restart
lsof -ti:5173 | xargs kill -9
npm run dev
```

### Issue: Module not found errors
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Issue: Vite cache problems
```bash
# Clear Vite cache
rm -rf node_modules/.vite
npm run dev
```

### Issue: TypeScript errors
```bash
# Ensure TypeScript is installed
npm install -D typescript
```

### Issue: Tailwind styles not loading
- Check `tailwind.config.js` exists
- Verify `@tailwind` directives in `src/index.css`
- Restart dev server

## 📊 Success Criteria

All checkboxes above should be checked ✅

If any step fails:
1. Check browser console for errors
2. Check terminal for error messages
3. Verify Node.js version (v18+)
4. Try clearing cache and reinstalling
5. Refer to QUICKSTART.md or README.md

## 🎉 Installation Complete!

If all items are checked, your Nexus Prep platform is fully functional and ready for development or deployment.

**Next Steps:**
- Customize theme colors in `tailwind.config.js`
- Add real AI integration in `src/utils/diagnosticEngine.ts`
- Deploy to Vercel, Netlify, or your preferred host
- Start building additional features from FEATURES.md

---

**Need Help?** Check the documentation:
- [README.md](README.md) - Complete documentation
- [QUICKSTART.md](QUICKSTART.md) - Quick setup guide
- [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) - Code organization
- [FEATURES.md](FEATURES.md) - Feature list and roadmap
