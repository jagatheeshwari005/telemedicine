# Troubleshooting Guide

## 1. Database Connection Error (`ECONNREFUSED`)
You mentioned "mongodb is not connected", but **this project uses PostgreSQL** (as per the requirements).
The error `ECONNREFUSED 127.0.0.1:5432` means your **PostgreSQL Server is NOT running**.

**Fix:**
1. Open your PostgreSQL tool (pgAdmin or Services).
2. Start the PostgreSQL service.
3. Verify your password in `server/.env`.
   - Update `DB_PASSWORD=your_password` to your actual PostgreSQL password.

## 2. Frontend Error (`tailwindcss`)
The error `It looks like you're trying to use tailwindcss directly...` combined with `ENOTEMPTY` suggests your `node_modules` folder is corrupted or locked by a running process.

**Fix:**
1. **Stop all running terminals** (Ctrl+C).
2. **Close VS Code** (or at least close the terminal panels) to release file locks.
3. Navigate to `client` folder and delete `node_modules` and `package-lock.json`.
4. Run:
   ```bash
   npm install
   npm run dev -- --force
   ```

## 3. Running the App
Once fixed:
1. Start DB.
2. `cd server` -> `npm run dev`
3. `cd client` -> `npm run dev`
