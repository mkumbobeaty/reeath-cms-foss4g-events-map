import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Facilities endpoint
app.get('/api/facilities', (_req: Request, res: Response) => {
  res.json([
    { id: 1, name: 'Tokyo General Hospital', type: 'Hospital', address: '1-1 Chiyoda, Tokyo', lat: 35.6895, lng: 139.6917 },
    { id: 2, name: 'Shinjuku Medical Clinic', type: 'Clinic', address: '2-5 Shinjuku, Tokyo', lat: 35.6896, lng: 139.7006 },
    { id: 3, name: 'Shibuya Pharmacy', type: 'Pharmacy', address: '10-3 Shibuya, Tokyo', lat: 35.6580, lng: 139.7016 },
    { id: 4, name: 'Roppongi Dental', type: 'Dental Clinic', address: '6-1 Roppongi, Tokyo', lat: 35.6628, lng: 139.7314 },
    { id: 5, name: 'Akihabara Clinic', type: 'Clinic', address: '4-2 Akihabara, Tokyo', lat: 35.7023, lng: 139.7745 },
    { id: 6, name: 'Ueno Central Hospital', type: 'Hospital', address: '7-20 Ueno, Tokyo', lat: 35.7089, lng: 139.7741 },
  ]);
});

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
