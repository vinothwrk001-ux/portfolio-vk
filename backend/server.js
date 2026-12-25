import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(helmet());
app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    methods: ['POST', 'GET'],
  })
);
app.use(express.json({ limit: '16kb' }));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again later.' },
});

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 120 },
    company: { type: String, maxlength: 120 },
    email: { type: String, required: true, maxlength: 160 },
    opportunity: { type: String, maxlength: 100 },
    message: { type: String, required: true, maxlength: 2000 },
  },
  { timestamps: true }
);

const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);

function sanitize(value) {
  return String(value || '')
    .replace(/[<>]/g, '')
    .trim();
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', dbConnected: mongoose.connection.readyState === 1 });
});

app.post('/api/contact', contactLimiter, async (req, res) => {
  const name = sanitize(req.body?.name);
  const company = sanitize(req.body?.company);
  const email = sanitize(req.body?.email);
  const opportunity = sanitize(req.body?.opportunity);
  const message = sanitize(req.body?.message);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Name must be at least 2 characters.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (message.length < 10) {
    return res.status(400).json({ error: 'Message must be at least 10 characters.' });
  }

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      error: 'Contact storage service is currently unavailable.',
    });
  }

  try {
    await Enquiry.create({ name, company, email, opportunity, message });
    return res.status(201).json({ ok: true, message: 'Enquiry saved.' });
  } catch {
    return res.status(500).json({ error: 'Failed to process enquiry.' });
  }
});

async function start() {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('Connected to MongoDB.');
    } catch (err) {
      console.warn('MongoDB unavailable at startup:', err.message);
    }
  }
  app.listen(PORT, () => {
    console.log(`Optional Contact API listening on port ${PORT}`);
  });
}

start();
