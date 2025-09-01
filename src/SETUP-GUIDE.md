# 🚀 Complete Setup Guide - Mutual Fund Case Study

## 📋 Prerequisites Checklist

Before starting, make sure you have:

- [ ] **Node.js** (version 18.0 or higher) - [Download here](https://nodejs.org/)
- [ ] **VS Code** - [Download here](https://code.visualstudio.com/)
- [ ] **Git** (optional) - [Download here](https://git-scm.com/)

### ✅ Check Node.js Version
Open your terminal/command prompt and run:
```bash
node --version
```
You should see something like `v18.17.0` or higher.

## 🔧 Step-by-Step Setup

### Step 1: Download/Clone the Project
- If you have the project files, extract them to a folder
- If using Git: `git clone [repository-url]`

### Step 2: Open in VS Code
1. Open VS Code
2. Click `File` → `Open Folder...` (or press `Ctrl+K, Ctrl+O`)
3. Select your project folder
4. Click `Select Folder`

### Step 3: Open Terminal in VS Code
- Press `Ctrl+`` (backtick) or go to `View` → `Terminal`
- The terminal will open at the bottom of VS Code

### Step 4: Install Dependencies
Copy and paste this command in the terminal:

```bash
npm install
```

**Expected output:**
```
npm WARN deprecated ...
added 234 packages, and audited 235 packages in 45s
```

### Step 5: Start Development Server
```bash
npm run dev
```

**Expected output:**
```
  VITE v6.0.1  ready in 500ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 6: View Your Case Study
- Your browser should automatically open
- If not, manually go to: `http://localhost:3000`
- You should see the case study homepage

## 🎯 Success Indicators

✅ **You're successful if you see:**
- The case study loads in your browser
- Hero section with "Reducing Mutual Fund Folio Creation Time by 85%"
- Images load properly (or show placeholder icons if internet is slow)
- Responsive design works on different screen sizes

## 🚨 Troubleshooting Guide

### Problem: "npm: command not found"
**Solution:** Install Node.js from [nodejs.org](https://nodejs.org/)

### Problem: "Port 3000 already in use"
**Solutions:**
1. Stop other applications using port 3000
2. Or modify `vite.config.ts` to use a different port:
   ```typescript
   server: {
     port: 3001, // Change to any available port
     open: true
   }
   ```

### Problem: Dependencies won't install
**Solutions:**
1. Clear npm cache: `npm cache clean --force`
2. Delete node_modules: `rm -rf node_modules package-lock.json`
3. Reinstall: `npm install`

### Problem: TypeScript errors
**Solutions:**
1. Make sure you're using Node.js 18+
2. Try: `npx tsc --noEmit` to see detailed errors
3. Restart VS Code: `Ctrl+Shift+P` → "Developer: Reload Window"

### Problem: Images not loading
**Solution:** This is normal! Images are loaded from Unsplash and have fallback placeholders.

## 📱 Mobile Testing

To test on mobile devices:

1. Make sure your computer and phone are on the same WiFi
2. Look for the "Network" URL in your terminal (usually shows your IP)
3. On your phone, open browser and go to: `http://[YOUR-IP]:3000`

## 🔄 Making Changes

- Edit any `.tsx` file in the `components` folder
- Changes will automatically reload in your browser
- If something breaks, check the terminal for error messages

## 📂 File Structure Overview

```
mutual-fund-case-study/
├── components/                 # All React components
│   ├── ui/                    # Reusable UI components (buttons, cards, etc.)
│   ├── figma/                 # Image components
│   ├── CaseStudyHero.tsx      # Top hero section
│   ├── ProblemStatement.tsx   # Problem analysis section
│   ├── SolutionApproach.tsx   # Solution details section
│   ├── BeforeAfterComparison.tsx # Comparison charts
│   └── ResultsImpact.tsx      # Results and testimonials
├── styles/globals.css         # All styling and colors
├── App.tsx                    # Main app that combines all sections
├── main.tsx                   # App startup file
├── index.html                 # HTML template
├── package.json               # Dependencies list
└── README.md                  # Documentation
```

## 🎨 Customization Tips

### Change Colors
Edit `/styles/globals.css` - look for the `:root` section with color variables.

### Modify Content
- Edit the `.tsx` files in `/components/`
- Change text, add new sections, modify statistics

### Add New Sections
1. Create a new `.tsx` file in `/components/`
2. Import and add it to `App.tsx`

## 🚀 Production Build

When ready to deploy:

```bash
npm run build
```

This creates a `dist` folder with optimized files ready for any web hosting service.

## 🆘 Still Having Issues?

1. **Check Node.js version**: `node --version` (must be 18+)
2. **Restart everything**: Close VS Code, reopen, run `npm install` again
3. **Check internet connection**: Some images load from external sources
4. **Try a different browser**: Sometimes browser cache causes issues

## 📞 Quick Commands Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linting
npm run lint

# Check Node.js version
node --version

# Clear npm cache
npm cache clean --force
```

---

**🎉 Congratulations!** Once you see the case study running in your browser, you're all set! The case study showcases a professional UX improvement project with real metrics and beautiful visualizations.