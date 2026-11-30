import express from 'express';
import cors from 'cors';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const CONSULTATIONS_FILE = path.join(DATA_DIR, 'consultations.json');
const PORT = Number(process.env.PORT) || 5000;

const app = express();
app.use(cors());
app.use(express.json({ limit: '64kb' }));

async function readConsultations() {
  try {
    const raw = await fs.readFile(CONSULTATIONS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeConsultations(records) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(CONSULTATIONS_FILE, JSON.stringify(records, null, 2), 'utf8');
}

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    firm: 'Dipak Jadhav & Associates',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/consultations', async (_req, res) => {
  try {
    const consultations = await readConsultations();
    res.json({ count: consultations.length, consultations });
  } catch {
    res.status(500).json({ error: 'Unable to load consultation records.' });
  }
});

app.post('/api/consultations', async (req, res) => {
  const { fullName, email, phone, company = '', service, message } = req.body ?? {};

  if (!fullName || String(fullName).trim().length < 2) {
    return res.status(400).json({ error: 'Full name must be at least 2 characters.' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (!phone || String(phone).trim().length < 10) {
    return res.status(400).json({ error: 'Please provide a valid phone number.' });
  }
  if (!service || String(service).trim().length < 2) {
    return res.status(400).json({ error: 'Please select a practice area.' });
  }
  if (!message || String(message).trim().length < 10) {
    return res.status(400).json({ error: 'Please include at least 10 characters in your requirement.' });
  }

  try {
    const records = await readConsultations();
    const referenceId = `DJA-${String(Date.now()).slice(-6)}`;
    const entry = {
      referenceId,
      fullName: String(fullName).trim(),
      email: String(email).trim(),
      phone: String(phone).trim(),
      company: String(company).trim(),
      service: String(service).trim(),
      message: String(message).trim(),
      createdAt: new Date().toISOString(),
    };

    records.unshift(entry);
    await writeConsultations(records);

    return res.status(201).json({
      message: 'Consultation request recorded.',
      referenceId,
      entry,
    });
  } catch {
    return res.status(500).json({ error: 'Failed to save consultation request.' });
  }
});

app.listen(PORT, () => {
  console.log(`Dipak Jadhav & Associates API listening on http://localhost:${PORT}`);
});
