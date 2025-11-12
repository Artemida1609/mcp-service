# Deployment Guide

This guide walks you through deploying the MCP Platform Service to GitHub for `npx` usage.

## Prerequisites

- GitHub account
- Git installed locally
- Node.js 18+ installed
- npm installed

## Step 1: Initialize Git Repository

```bash
cd mcp-service
git init
git add .
git commit -m "Initial commit: MCP Platform Service"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and create a new repository
2. Name it `mcp-service` (or your preferred name)
3. **Do NOT** initialize with README, .gitignore, or license (we already have these)
4. Copy the repository URL (e.g., `https://github.com/Artemida1609/mcp-service.git`)

## Step 3: Push to GitHub

```bash
git remote add origin https://github.com/Artemida1609/mcp-service.git
git branch -M main
git push -u origin main
```

## Step 4: Verify Package Configuration

Ensure your `package.json` has:
- ✅ Correct `name` field (e.g., `@Artemida1609-org/mcp-platform-service`)
- ✅ `bin` field pointing to `index.js`
- ✅ `type: "module"` for ES modules
- ✅ All dependencies listed

## Step 5: Test Local Installation

Before deploying, test locally:

```bash
# Install dependencies
npm install

# Run local tests
npm test

# Test the service starts
npm start
```

## Step 6: Test npx Execution

Test that the service can be run via npx:

```bash
# From a different directory, test npx execution
cd ..
npx github:Artemida1609/mcp-service
```

**Note:** For npx to work with GitHub, the repository must be public or you need to authenticate.

## Step 7: Tag a Release (Optional but Recommended)

For versioning and stability:

```bash
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```

Users can then use:
```bash
npx github:Artemida1609/mcp-service@v1.0.0
```

## Step 8: Update README

Update the README with:
- ✅ Your actual GitHub username
- ✅ Correct repository URL
- ✅ Any platform-specific instructions

## Troubleshooting

### npx Can't Find Package

**Issue:** `npx github:Artemida1609/mcp-service` fails

**Solutions:**
1. Ensure repository is public (or authenticate)
2. Verify `package.json` has correct `name` and `bin` fields
3. Check that `index.js` has shebang (`#!/usr/bin/env node`)
4. Ensure `index.js` is executable: `chmod +x index.js`

### Module Not Found Errors

**Issue:** Import errors when running via npx

**Solutions:**
1. Ensure `package.json` has `"type": "module"` for ES modules
2. Verify all dependencies are in `dependencies` (not `devDependencies`)
3. Check import paths use `.js` extension

### Authentication Issues

**Issue:** Service can't authenticate

**Solutions:**
1. Set `API_TOKEN` environment variable
2. Or use `login` tool (ensure `ALLOW_LOGIN=true`)
3. Verify `API_BASE_URL` is correct

## Security Considerations

1. **Never commit sensitive data:**
   - Add `.env` to `.gitignore` ✅ (already done)
   - Don't commit API tokens
   - Use environment variables

2. **Repository visibility:**
   - Public: Anyone can use via npx
   - Private: Requires authentication

3. **Token management:**
   - Users should set `API_TOKEN` in their environment
   - Or use the `login` tool for authentication

## Continuous Deployment

For automated deployments, consider:

1. **GitHub Actions** for testing on push
2. **Automated versioning** with semantic-release
3. **Automated npm publish** (if publishing to npm registry)

## Next Steps

After deployment:

1. ✅ Test with actual MCP client (Claude Desktop)
2. ✅ Document any platform-specific requirements
3. ✅ Create example configurations
4. ✅ Set up issue templates for bug reports

## Verification Checklist

- [ ] Repository is on GitHub
- [ ] `package.json` is correct
- [ ] `index.js` has shebang and is executable
- [ ] All dependencies are listed
- [ ] README is updated
- [ ] `.gitignore` excludes sensitive files
- [ ] Local tests pass (`npm test`)
- [ ] Service starts without errors (`npm start`)
- [ ] npx execution works (`npx github:Artemida1609/mcp-service`)

## Support

If you encounter issues:
1. Check GitHub Issues
2. Review MCP SDK documentation
3. Verify Node.js version (18+)
4. Check environment variables

