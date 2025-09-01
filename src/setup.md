# Quick Setup Commands

Copy and paste these commands in your VS Code terminal:

## For Windows (Command Prompt or PowerShell):

```cmd
# Install dependencies
npm install

# Start the development server
npm run dev
```

## For Mac/Linux (Terminal):

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

## Alternative using Yarn:

```bash
# Install yarn globally (if you don't have it)
npm install -g yarn

# Install dependencies
yarn install

# Start the development server
yarn dev
```

## Quick Verification:

After running `npm run dev`, you should see output similar to:

```
  VITE v6.0.1  ready in 500ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

Your browser should automatically open to `http://localhost:3000` and display the case study.

## If you encounter any errors:

1. **Check Node.js version**: `node --version` (should be 18+)
2. **Clear npm cache**: `npm cache clean --force`
3. **Delete and reinstall**: 
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```