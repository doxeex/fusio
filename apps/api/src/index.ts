import express from 'express';
import { version } from '@fusio/core';

const app = express();

app.get('/health', (req, res) => {
  res.json({ status: 'ok', coreVersion: version });
});

app.listen(3000, () => console.log('API en http://localhost:3000'));