# AI Room Re-Designer (Windows Guide)

A simple web app to upload a room photo, choose an interior design style, and get back a redesigned image using OpenAI's image model.

## What it does
- **Upload**: Provide a photo of a room from your computer
- **Pick a style**: Modern, Scandinavian, Industrial, etc.
- **Generate**: The server sends your image and style to OpenAI and returns a redesigned image

## Prerequisites
- Windows 10/11
- Node.js 18+ and npm
- An OpenAI API key

## Project structure
- `server/` — Express server that proxies requests to OpenAI
- `client/public/` — Static frontend (HTML/CSS/JS)
- `run-dev.bat` — Windows helper script to start the server

## Quick start (Windows)
1) Clone or open this folder `interior-design`
2) Install dependencies (first time only)
   - Open PowerShell in the project root:
     - `cd server`
     - `npm install`
3) Set your OpenAI API key
   - Create `server/.env` (if it doesn’t exist) with:
     - `OPENAI_API_KEY=YOUR_REAL_KEY`
     - `PORT=3001`
   - Or run in PowerShell:
     - `$env:OPENAI_API_KEY="YOUR_REAL_KEY"; "OPENAI_API_KEY=$env:OPENAI_API_KEY`nPORT=3001" | Out-File -FilePath .env -Encoding ascii`
4) Start the server
   - Option A: Double‑click `run-dev.bat`
   - Option B: PowerShell
     - `cd server`
     - `npm run dev` (autorestart) or `node index.js`
5) Open the app
   - Go to `http://localhost:3001`
   - Upload an image, choose a style, click Generate

## Troubleshooting
- "The string is missing the terminator": Avoid complex one-liners; use the steps above. In PowerShell, prefer `$env:VAR="value";` over CMD-style `set VAR=value`.
- 401/403 from OpenAI: Check `OPENAI_API_KEY` in `server/.env`. Restart the server after changes.
- Long generation times: Image generation can take 10–20 seconds.
- Port in use: Change `PORT` in `server/.env` and restart.

## Notes
- Your API key is only used on the server. Do not embed it in client code.
- The server sends the image to OpenAI using the Images Edits REST endpoint (`gpt-image-1`). 