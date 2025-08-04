import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Serve static files from dist directory for Module Federation
app.use(express.static(join(__dirname, '..')));

// Local route
app.get('/', (req, res) => {
  res.json({ 
    message: 'Host App Running', 
    service: 'host',
    port: PORT 
  });
});

// Route that uses remote service
app.get('/remote-data', async (req, res) => {
  try {
    // Dynamic import from remote app
    const { getRemoteData } = await import('remote/dataService');
    const data = await getRemoteData();
    
    res.json({
      message: 'Data from remote service',
      data,
      processedBy: 'host'
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Failed to load remote service',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`Host app running on port ${PORT}`);
});