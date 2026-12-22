import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { validateEnquiryPayload, sanitizeEnquiryText } from './src/lib/validation.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT) || 5173;
const isProduction =
  process.env.NODE_ENV === 'production' || process.argv.includes('--production');

// In-memory store for verified enquiries (replace with database/email provider when configured)
const enquiries = [];

// Sliding-window rate limiter per IP (6 requests per 10 minutes)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 6;
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);

  if (rateBuckets.size > 500) {
    for (const [key, list] of rateBuckets.entries()) {
      const fresh = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (fresh.length === 0) {
        rateBuckets.delete(key);
      } else {
        rateBuckets.set(key, fresh);
      }
    }
  }
  return false;
}

function generateReferenceId() {
  const token = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getUTCFullYear();
  return `RKA-${year}-${token}`;
}

async function createApp() {
  const app = express();
  const httpServer = http.createServer(app);
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Security headers
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  // Malformed JSON error handler
  app.use((err, _req, res, next) => {
    if (err?.type === 'entity.parse.failed' || err?.status === 400) {
      res.status(400).json({ error: 'Request body must be valid JSON.' });
      return;
    }
    if (err?.type === 'entity.too.large') {
      res.status(413).json({ error: 'Request payload exceeds the allowed size limit.' });
      return;
    }
    next(err);
  });

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'rk-architect-api',
      outboundRelayConfigured: Boolean(process.env.ENQUIRY_WEBHOOK_URL),
    });
  });

  // Aggregate count only (no personal data exposed)
  app.get('/api/enquiry/stats', (_req, res) => {
    res.json({
      receivedCount: enquiries.length,
    });
  });

  // Validated enquiry submission endpoint
  app.post('/api/enquiry', async (req, res) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many enquiry attempts. Please wait a few minutes before submitting again.',
      });
      return;
    }

    const body = req.body;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Please complete the required enquiry fields.' });
      return;
    }

    // Honeypot spam trap
    const honeypot = typeof body.website === 'string' ? body.website.trim() : '';
    if (honeypot.length > 0) {
      res.status(400).json({ error: 'Submission could not be accepted.' });
      return;
    }

    const candidate = {
      fullName: typeof body.fullName === 'string' ? body.fullName : '',
      email: typeof body.email === 'string' ? body.email : '',
      phone: typeof body.phone === 'string' ? body.phone : '',
      category: typeof body.category === 'string' ? body.category : '',
      location: typeof body.location === 'string' ? body.location : '',
      budget: typeof body.budget === 'string' ? body.budget : '',
      approximateSize: typeof body.approximateSize === 'string' ? body.approximateSize : '',
      projectStage: typeof body.projectStage === 'string' ? body.projectStage : '',
      timeline: typeof body.timeline === 'string' ? body.timeline : '',
      projectReference: typeof body.projectReference === 'string' ? body.projectReference : '',
      requirements: typeof body.requirements === 'string' ? body.requirements : '',
      message: typeof body.message === 'string' ? body.message : '',
      website: '',
    };

    const validation = validateEnquiryPayload(candidate);
    if (!validation.isValid) {
      res.status(400).json({
        error: 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const record = {
      referenceId: generateReferenceId(),
      receivedAt: new Date().toISOString(),
      fullName: sanitizeEnquiryText(candidate.fullName, 120),
      email: sanitizeEnquiryText(candidate.email, 160),
      phone: sanitizeEnquiryText(candidate.phone, 40),
      category: sanitizeEnquiryText(candidate.category, 60),
      location: sanitizeEnquiryText(candidate.location, 160),
      budget: sanitizeEnquiryText(candidate.budget, 80),
      approximateSize: sanitizeEnquiryText(candidate.approximateSize, 80),
      projectStage: sanitizeEnquiryText(candidate.projectStage, 80),
      timeline: sanitizeEnquiryText(candidate.timeline, 80),
      projectReference: sanitizeEnquiryText(candidate.projectReference, 120),
      requirements: sanitizeEnquiryText(candidate.requirements, 1200),
      message: sanitizeEnquiryText(candidate.message, 2000),
    };

    // Guard against accidental identical double submissions within 30 seconds
    const recentDuplicate = enquiries.find(
      (item) =>
        item.email === record.email &&
        item.category === record.category &&
        item.requirements === record.requirements &&
        Date.now() - Date.parse(item.receivedAt) < 30_000,
    );
    if (recentDuplicate) {
      res.status(200).json({
        ok: true,
        duplicate: true,
        referenceId: recentDuplicate.referenceId,
        receivedAt: recentDuplicate.receivedAt,
        category: recentDuplicate.category,
        deliveryMode: 'server-recorded',
        note: 'This brief was already recorded moments ago under the reference ID shown.',
      });
      return;
    }

    // Keep memory bounded while retaining latest submissions
    if (enquiries.length >= 250) {
      enquiries.shift();
    }
    enquiries.push(record);

    console.info(`Enquiry recorded: ${record.referenceId} (${record.category})`);

    let deliveryMode = 'server-recorded';
    let note =
      'Your enquiry has been validated and recorded on the server. Outbound studio relay awaits ENQUIRY_WEBHOOK_URL production configuration.';

    const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      try {
        const relayResponse = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(4000),
        });
        if (relayResponse.ok) {
          deliveryMode = 'server-recorded-and-relayed';
          note = 'Your enquiry has been recorded and forwarded to the studio dispatch endpoint.';
        } else {
          console.warn(`Enquiry relay responded with HTTP ${relayResponse.status}`);
          note =
            'Your enquiry was recorded safely on the server, though the outbound dispatch webhook returned an error.';
        }
      } catch (relayError) {
        console.warn('Enquiry relay failed:', relayError?.message || relayError);
        note =
          'Your enquiry was recorded safely on the server, though outbound dispatch could not be reached.';
      }
    }

    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      receivedAt: record.receivedAt,
      category: record.category,
      deliveryMode,
      note,
    });
  });

  // Unknown API route guard
  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`) && /\.(js|css)$/.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(jpg|jpeg|webp|png|svg|ico)$/i.test(filePath)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      }),
    );

    const indexPath = path.resolve(distDir, 'index.html');
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (!fs.existsSync(indexPath)) {
        res.status(503).send('Production build not found. Run npm run build first.');
        return;
      }
      res.sendFile(indexPath);
    });
  }

  app.use((err, _req, res, _next) => {
    console.error('Unhandled server error:', err.message);
    res.status(500).json({ error: 'An internal server error occurred.' });
  });

  return httpServer;
}

createApp()
  .then((httpServer) => {
    httpServer.listen(PORT, '0.0.0.0', () => {
      console.info(`RK Architect server listening on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
