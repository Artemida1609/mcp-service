# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies

```bash
cd mcp-service
npm install
```

### Step 2: Set Environment Variables

**Linux/macOS:**
```bash
export API_TOKEN="your-api-token"
export API_BASE_URL="https://api.yourplatform.com/v1"
```

**Windows (PowerShell):**
```powershell
$env:API_TOKEN="your-api-token"
$env:API_BASE_URL="https://api.yourplatform.com/v1"
```

### Step 3: Test Locally

```bash
# Run local tests
npm test

# Start the MCP server
npm start
```

## 🧪 Testing Without API

The service includes a local test script that verifies:
- ✅ Configuration loading
- ✅ Module imports
- ✅ Handler functions
- ✅ Error handling

Run: `npm test`

## 📦 Deploy to GitHub

1. **Initialize Git:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create GitHub Repository:**
   - Go to GitHub and create a new repository
   - Name it `mcp-service`

3. **Push to GitHub:**
   ```bash
   git remote add origin https://github.com/Artemida1609/mcp-service.git
   git push -u origin main
   ```

4. **Test via npx:**
   ```bash
   npx github:Artemida1609/mcp-service
   ```

## 🔧 Customize for Your Platform

1. **Update API Endpoints** in `handlers.js`
2. **Adjust Entity Types** in `schemas.js`
3. **Modify Reference Types** in `get_reference` handler
4. **Update README** with your platform details

## 📚 Next Steps

- Read [README.md](./README.md) for full documentation
- Check [DEPLOYMENT.md](./DEPLOYMENT.md) for deployment details
- Review [PROJECT_REVIEW.md](./PROJECT_REVIEW.md) for architecture overview

## ⚠️ Troubleshooting

**Module not found?**
- Run `npm install`
- Check Node.js version: `node --version` (needs 18+)

**Authentication errors?**
- Set `API_TOKEN` or use `login` tool
- Verify `API_BASE_URL` is correct

**Service won't start?**
- Check `index.js` has shebang: `#!/usr/bin/env node`
- Verify all dependencies installed

