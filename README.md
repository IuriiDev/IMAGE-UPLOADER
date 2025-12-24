# FormaFit Backend

ImageKit authentication service for FormaFit iOS app.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check |
| GET | `/imagekit-auth` | Get ImageKit auth parameters |

## Deployment (Render)

1. Push to GitHub
2. Create Web Service on Render
3. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment Variable:** `IMAGEKIT_PRIVATE_KEY`

## Local Development

```bash
npm install
npm run dev
```

Server runs at `http://localhost:3000`
