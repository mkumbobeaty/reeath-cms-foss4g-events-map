# FOSS4G Global Conference Map

An interactive world map to browse, add, and delete FOSS4G global conferences. Built with React + Leaflet on the frontend and Express on the backend, backed by a Re:Earth CMS instance.

## Features

- Interactive Leaflet map with clickable conference markers
- Sidebar with search and conference list
- Conference detail drawer (location, date, attendees, website)
- Add new conferences with map location picking
- Delete conferences
- Data stored and retrieved via Re:Earth CMS

## Tech Stack

| Layer    | Technology                              |
|----------|-----------------------------------------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Map      | Leaflet, react-leaflet                  |
| Backend  | Express, TypeScript, ts-node-dev        |
| CMS      | Re:Earth CMS (REST API)                 |
| HTTP     | Axios                                   |

## Project Structure

```
.
├── client/          # React + Vite frontend
│   └── src/
│       ├── components/
│       │   ├── ConferenceMap.tsx
│       │   ├── ConferenceCard.tsx
│       │   ├── ConferenceDetailDrawer.tsx
│       │   ├── AddConferenceModal.tsx
│       │   └── Navbar.tsx
│       ├── services/
│       │   └── api.ts       # API calls + useConferences hook
│       └── index.tsx        # Main page
└── server/          # Express backend
    └── src/
        └── index.ts         # API routes + CMS integration
```

## Getting Started

### Prerequisites

- Node.js 18+
- A Re:Earth CMS project with a model containing these fields:
  `title`, `about`, `date`, `country`, `city`, `attendees`, `website`, `location` (GeoJSON Point)

### Environment Variables

Create `server/.env`:

```env
MS_BASE_URL=https://api.cms.reearth.io
CMS_WORKSPACE_ID=your_workspace_id
CMS_PROJECT_ID=your_project_id
CMS_MODEL_ID=your_model_id
CMS_INTEGRATION_TOKEN=your_token
```

### Install Dependencies

```bash
npm run install:all
```

### Run in Development

```bash
npm run dev
```

This starts both the server (port 3000) and client (port 5173) concurrently.

> To start only the client: `cd client && npm run dev`
> To start only the server: `cd server && npm run dev`

- Client: http://localhost:5173
- Server: http://localhost:3000

### Build for Production

```bash
# Build server
cd server && npm run build

# Build client
cd client && npm run build
```

## API Endpoints

| Method | Path                        | Description              |
|--------|-----------------------------|--------------------------|
| GET    | `/api/conferences`          | List all conferences     |
| POST   | `/api/conferences`          | Create a new conference  |
| DELETE | `/api/conferences/:id`      | Delete a conference      |
| GET    | `/api/health`               | Health check             |
