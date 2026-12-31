# CocoaSpace

CocoaSpace is a culturally sensitive mental wellness web platform
designed to provide wellness resources, community support,
event participation and membership services.

## Technology Stack

- Frontend: React.js, Vite, Tailwind CSS
- Backend: Node.js, Express.js
- Navigation: React Router DOM
- Icons: Lucide React

## Project Structure

```text
CocoaSpace/
├── client/    # React frontend
├── server/    # Express backend
└── README.md
```

## Getting Started

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs at: http://localhost:5173

### Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

Backend runs at: http://localhost:5000

## Current Progress

### Week 1 – Project Setup and Layout

- React and Express project initialization
- Tailwind CSS design system
- Responsive header and mobile navigation
- Responsive footer with crisis disclaimer
- Temporary HTTPS staging using Ngrok
- Mobile layout and manual performance testing

## Development Status

The project is currently under development.
## Temporary HTTPS staging

After installing dependencies in both directories, run from the repository root in PowerShell.

```powershell
npm.cmd --prefix client run build
$env:NODE_ENV = 'staging'
$env:PORT = '5189'
npm.cmd --prefix server start
```

In a second terminal, run `ngrok http http://127.0.0.1:5189` with a configured ngrok account. Keep both processes running. Check the printed HTTPS URL, refresh /crisis-support directly and confirm /api/health returns status ok. Free ngrok visitors may see a one-time warning.

### Verification on 31 December 2026

Chrome checked the production build over HTTPS at 320, 375, 390, 768, 1023, 1024 and 1440 CSS pixels. The home page had no horizontal overflow, the footer disclaimer was present and the mobile menu opened and closed on selection below 1024px. Direct crisis support navigation and API health passed.

Lighthouse 12 mobile simulation on the HTTPS home page with the ngrok warning skipped (request header `ngrok-skip-browser-warning: 1`) scored 98/100 performance and 100/100 accessibility. First and largest contentful paint were both 1.7 s, total blocking time was 60 ms and cumulative layout shift was 0. These are single-run lab results. Physical devices were not tested.
