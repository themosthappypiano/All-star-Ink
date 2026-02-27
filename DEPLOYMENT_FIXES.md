# Render Deployment Troubleshooting Guide

## Project: All-star Ink
## Date Started: February 27, 2026

This document tracks all changes made to fix deployment issues on Render. Use this as a reference for future projects.

---

## Initial Setup
- ✅ Created `render.yaml` configuration file
- ✅ Set up Git repository and pushed to GitHub
- ✅ Created basic README.md

---

## Deployment Fixes Applied

### Issue #1: Application Crashes on Startup (Exit Status 1)
**Error:** 
```
==> Running 'npm run start'
> rest-express@1.0.0 start
> NODE_ENV=production node dist/index.cjs
/opt/render/project/src/dist/index.cjs:86
==> Exited with status 1
```

**Root Cause:** Missing `DATABASE_URL` environment variable causing the application to crash during database initialization.

**Solution:** 
1. Modified `server/db.ts` to provide a default SQLite database path when `DATABASE_URL` is not set
2. Updated `render.yaml` to explicitly set `DATABASE_URL=file:./dev.db`
3. Application now falls back gracefully to SQLite when no database URL is provided

**Files Changed:**
- `server/db.ts` - Added fallback DATABASE_URL logic
- `render.yaml` - Added DATABASE_URL environment variable

### Issue #2: Native Dependency Error (better-sqlite3)
**Error:** 
```
Error: libnode.so.109: cannot open shared object file: No such file or directory
    at Object..node (node:internal/modules/cjs/loader:1865:18)
    ...
  code: 'ERR_DLOPEN_FAILED'
```

**Root Cause:** `better-sqlite3` is a native dependency that needs to be compiled for the target platform, but it's being bundled into the server build.

**Solution:** 
1. Modified `script/build.ts` to ensure `better-sqlite3` is external and not bundled
2. Updated `render.yaml` build command to properly handle native dependencies
3. Changed build command to use `npm ci --production=false` to ensure all deps are installed

**Files Changed:**
- `script/build.ts` - Added explicit external handling for better-sqlite3
- `render.yaml` - Updated build command

### Issue #2b: Persistent Native Dependency Issues (Alternative Solution)
**Error:** Same `libnode.so.109: cannot open shared object file` error persisting despite external configuration.

**Root Cause:** Native dependencies like `better-sqlite3` are difficult to handle consistently in serverless environments, especially on free tiers.

**Solution:** 
1. Created `server/storage-adapter.ts` - JSON-based storage fallback system
2. Modified `server/db.ts` to gracefully fallback to JSON storage when SQLite fails
3. Added comprehensive error handling with dynamic imports to catch native dependency failures
4. Maintained database interface compatibility for existing code

**Files Changed:**
- `server/storage-adapter.ts` - New JSON storage adapter
- `server/db.ts` - Added fallback database initialization
- `script/build.ts` - Enhanced native dependency handling
- `render.yaml` - Updated build command with native compilation flags

---

## Summary of Changes Made

1. Initial render.yaml configuration
2. **Database Configuration Fix** - Added fallback DATABASE_URL handling in server/db.ts
3. **Environment Variables** - Added DATABASE_URL to render.yaml
4. **Native Dependencies Fix** - Ensured better-sqlite3 is external and properly compiled
5. **Build Command Update** - Changed to npm ci --production=false for proper dependency handling
6. **Fallback Storage System** - Created JSON-based storage adapter for serverless compatibility
7. **Graceful Error Handling** - Added comprehensive fallback system for database initialization

---

## Final Working Configuration
*(Will be updated once deployment succeeds)*

**render.yaml:**
```yaml
[Current configuration to be updated]
```

**Key Settings:**
- Node version: [To be determined]
- Build command: [To be updated]
- Start command: [To be updated]
- Environment variables: [To be listed]

---

## Lessons Learned
*(Will be filled as we resolve issues)*

1. [Key insights to be added]
2. [Common pitfalls to avoid]
3. [Best practices discovered]

---

## For Future Projects
*(Quick checklist based on this experience)*

- [ ] [Checklist items to be added as we learn]