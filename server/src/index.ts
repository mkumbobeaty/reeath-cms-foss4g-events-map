import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import axios from 'axios';


const app = express();
const PORT = process.env.PORT || 3000;

const CMS_CONFIG = {
  baseUrl: process.env.MS_BASE_URL,
  workspaceId: process.env.CMS_WORKSPACE_ID,
  projectId: process.env.CMS_PROJECT_ID,
  modelId: process.env.CMS_MODEL_ID,
  token: process.env.CMS_INTEGRATION_TOKEN,
};

const { workspaceId, projectId, modelId, token } = CMS_CONFIG;
if (!workspaceId || !projectId || !modelId || !token) {
  console.error('Missing required env vars: CMS_WORKSPACE_ID, CMS_PROJECT_ID, CMS_MODEL_ID, CMS_INTEGRATION_TOKEN');
  process.exit(1);
}

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

function cmsClient() {
  return axios.create({
    baseURL: `${CMS_CONFIG.baseUrl}/api/${workspaceId}/projects/${projectId}/models/${modelId}`,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  });
}

interface CmsField { key: string; value: unknown; }
interface CmsItem { id: string; fields: CmsField[]; }

function field<T>(fields: CmsField[], key: string): T | undefined {
  return fields.find((f) => f.key === key)?.value as T | undefined;
}

function transformItem(item: CmsItem) {
  const f = item.fields;
  const locationRaw = field<unknown>(f, 'location');
  let lat = 0, lng = 0;
  try {
    if (locationRaw) {
      const geo = typeof locationRaw === 'string' ? JSON.parse(locationRaw) : locationRaw;
      [lng, lat] = (geo as { coordinates: number[] }).coordinates;
    }
  } catch {
    console.warn(`[transformItem] Failed to parse location for item ${item.id}`);
  }
  return {
    id: item.id,
    title: field<string>(f, 'title') ?? '',
    about: field<string>(f, 'about'),
    date: field<string>(f, 'date'),
    country: field<string>(f, 'country'),
    city: field<string>(f, 'city'),
    attendees: field<number>(f, 'attendees'),
    website: field<string>(f, 'website'),
    lat,
    lng,
  };
}

function handleAxiosError(error: unknown, res: Response) {
  console.error('[handleAxiosError]', error);
  if (axios.isAxiosError(error) && error.response) {
    return res.status(error.response.status).json({
      error: 'CMS API error',
      status: error.response.status,
      message: error.response.data,
    });
  }
  return res.status(500).json({ error: 'Internal server error', message: (error as Error).message });
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/conferences', async (_req: Request, res: Response) => {
  try {
    const { data } = await cmsClient().get('/items');
    res.json((data.items ?? []).map(transformItem));
  } catch (error) {
    handleAxiosError(error, res);
  }
});

app.post('/api/conferences', async (req: Request, res: Response) => {
  const { fields } = req.body;
  console.log(fields)
  if (!fields) return res.status(400).json({ error: 'Bad request', message: 'fields is required' });

  const apiFields = Object.entries(fields as Record<string, unknown>)
    .filter(([, value]) => value !== undefined && value !== null && value !== '')
    .map(([key, value]) => ({ key, value }));

  console.log('[POST /api/conferences] fields:', JSON.stringify(apiFields, null, 2));

  try {
    const { data } = await cmsClient().post('/items', { fields: apiFields });
    res.status(201).json({ success: true, data: transformItem(data) });
  } catch (error) {
    handleAxiosError(error, res);
  }
});

app.delete('/api/conferences/:itemId', async (req: Request, res: Response) => {
  const { itemId } = req.params;
  try {
    await cmsClient().delete(`/items/${itemId}`);
    res.json({ success: true, id: itemId });
  } catch (error) {
    handleAxiosError(error, res);
  }
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
