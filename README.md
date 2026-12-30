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