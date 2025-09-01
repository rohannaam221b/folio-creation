# Mutual Fund Case Study

A comprehensive case study showcasing how we reduced mutual fund folio creation time from 20 minutes to 3-4 minutes (85% reduction).

## 🚀 Quick Start Guide

### Prerequisites

Before you begin, ensure you have the following installed on your machine:

- **Node.js** (version 18.0 or higher)
- **npm** or **yarn** package manager
- **VS Code** (recommended code editor)

### Step-by-Step Installation

#### 1. Clone or Download the Project

If you have the project files, ensure they're in a folder on your computer. If not, create a new folder called `mutual-fund-case-study`.

#### 2. Open in VS Code

1. Open VS Code
2. Go to `File` → `Open Folder...`
3. Select your project folder
4. VS Code will open with your project

#### 3. Open Terminal in VS Code

1. In VS Code, go to `View` → `Terminal` (or press `Ctrl+`` on Windows/Linux or `Cmd+`` on Mac)
2. This will open a terminal at the bottom of VS Code

#### 4. Install Dependencies

In the terminal, run one of the following commands:

```bash
# Using npm (recommended)
npm install

# OR using yarn
yarn install
```

Wait for all dependencies to install. This may take a few minutes.

#### 5. Start the Development Server

Once installation is complete, run:

```bash
# Using npm
npm run dev

# OR using yarn
yarn dev
```

#### 6. View Your Case Study

1. The terminal will show a message like: `Local: http://localhost:3000`
2. Your browser should automatically open to this URL
3. If not, manually open your browser and go to `http://localhost:3000`

## 📁 Project Structure

```
mutual-fund-case-study/
├── components/                 # React components
│   ├── ui/                    # Reusable UI components
│   ├── figma/                 # Image components
│   ├── CaseStudyHero.tsx      # Hero section
│   ├── ProblemStatement.tsx   # Problem analysis
│   ├── SolutionApproach.tsx   # Solution details
│   ├── BeforeAfterComparison.tsx # Comparison section
│   └── ResultsImpact.tsx      # Results and impact
├── styles/
│   └── globals.css            # Global styles and Tailwind config
├── App.tsx                    # Main application component
├── main.tsx                   # Application entry point
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
└── tsconfig.json              # TypeScript configuration
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run linting

## 🎨 Features

- **Responsive Design** - Works on desktop, tablet, and mobile
- **Modern UI** - Built with Tailwind CSS and shadcn/ui components
- **TypeScript** - Type-safe development
- **Fast Loading** - Optimized images and performance
- **Accessible** - Built with accessibility in mind

## 🔧 Troubleshooting

### Common Issues

1. **Port 3000 already in use**
   - Change the port in `vite.config.ts` or stop other applications using port 3000

2. **Dependencies not installing**
   - Delete `node_modules` folder and `package-lock.json`
   - Run `npm install` again

3. **TypeScript errors**
   - Make sure you're using Node.js version 18 or higher
   - Try `npm run build` to see detailed error messages

4. **Images not loading**
   - Check your internet connection (images are loaded from Unsplash)
   - Images have fallback placeholders if they fail to load

### Getting Help

If you encounter any issues:

1. Check the terminal for error messages
2. Make sure all dependencies are installed correctly
3. Verify you're using the correct Node.js version
4. Try deleting `node_modules` and reinstalling

## 📱 Viewing on Mobile

To view the case study on your mobile device:

1. Make sure your computer and mobile device are on the same WiFi network
2. Find your computer's IP address (usually shown in the terminal when you run `npm run dev`)
3. On your mobile device, open the browser and go to `http://[YOUR-IP]:3000`

## 🚀 Deployment

To build for production:

```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment to any static hosting service.

## 📄 License

This project is for educational and demonstration purposes.