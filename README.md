# MyLeakWatch

MyLeakWatch is a full-stack cybersecurity dashboard built with a Vite + React + TypeScript front-end and an Express + Node.js back-end. It provides breach monitoring, email leak checks, image reverse search, cyber news, live attack feeds, and a conversational security assistant.

## Project Structure

- `my-app/` - Front-end client
  - Built with React, TypeScript, Vite, Tailwind CSS
  - Contains pages for email breach checking, image search, breach monitoring, docs, and dashboard visualizations
- `server/` - Back-end API
  - Built with Express, MongoDB/Mongoose, and cron scheduling
  - Provides API routes for attacks, breach checks, chat assistant, image search, contact form, and cyber news

## Features

- Email breach checking using Have I Been Pwned (HIBP)
- Live attack feed aggregation from AbuseIPDB and ThreatFox
- Visual dashboard with maps, charts, and trend analysis
- Reverse image search using ImgBB + SerpApi (Google Lens)
- Contact form and support route
- Cyber news feed
- Chat assistant via GROQ API
- Cron-based breach monitoring service

## Requirements

- Node.js 18+ recommended
- npm
- MongoDB connection string
- API keys for third-party services

## Environment Variables

Create a `.env` file in `server/` with the following variables:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
ABUSEIPDB_API_KEY=your_abuseipdb_api_key
THREATFOX_API_KEY=your_threatfox_api_key
GROQ_API_KEY=your_groq_api_key
HIBP_API_KEY=your_hibp_api_key
IMGBB_API_KEY=your_imgbb_api_key
SERPAPI_KEY=your_serpapi_api_key
```

## Installation

Install dependencies for both the client and server.

```bash
cd server
npm install

cd ../my-app
npm install
```

## Running Locally

Start the back-end server first:

```bash
cd server
npm run dev
```

Then start the front-end client:

```bash
cd ../my-app
npm run dev
```

The front-end expects the API server at `http://localhost:4000` by default.

## Build

Build the front-end app for production:

```bash
cd my-app
npm run build
```

## API Endpoints

The server exposes the following HTTP routes:

- `GET /api/attacks` - Live attack feed
- `POST /api/chat` - Chat assistant using GROQ API
- `POST /api/check-email` - Email breach lookup via HIBP
- `POST /api/check-image` - Reverse image search via ImgBB and SerpApi
- `POST /api/contact` - Contact form submission
- `GET /api/cyber-news` - Cybersecurity news feed
- `GET /api/attack-trends` - Trend data for dashboard charts

Additional routes are mounted in `server/routes/` for breach monitoring, auth, and other services.

## Notes

- The front-end currently uses `http://localhost:4000` for API calls. Update this URL if your server runs on a different host or port.
- Keep API keys and credentials secure and do not commit `.env` files to source control.

## Contributing

Feel free to open issues or submit pull requests for improvements, new security feeds, or UI enhancements.
