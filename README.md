# User Profile Card Generator

A simple full-stack app: fill a form (name, bio, profile image) → data is sent to an Express backend via POST → backend formats it → frontend displays it as an ID card.

## Run locally

```bash
npm install
node server.js
```

Then open http://localhost:3000

## Tech

- Backend: Node.js + Express (`server.js`)
- Frontend: Plain HTML/CSS/JS (`public/` folder)
- POST endpoint: `/api/profile`
