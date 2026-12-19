import 'dotenv/config';
import express, {type Request, type Response} from 'express';
import fs from 'fs';
import net from 'net';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  receivedAt: string;
  forwarded: boolean;
}

const recentSubmissions: ContactSubmission[] = [];
const rateLimitMap = new Map<string, number[]>();

const ALLOWED_PROJECT_TYPES = new Set([
  'Business Website',
  'E-commerce Website',
  'Portfolio Website',
  'Landing Page',
  'WordPress Website',
  'Website Redesign & Optimization',
  'Responsive Website',
  'Maintenance & Support',
  'Other / Custom',
]);

const ALLOWED_BUDGETS = new Set([
  'Under ₹3,000',
  '₹2,999 – ₹5,999',
  '₹5,999 – ₹9,999',
  '₹10,000 – ₹25,000',
  '₹25,000+',
  'To Be Discussed',
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s\-()]{7,20}$/;

function isPrivateOrLoopbackHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  if (lower === 'localhost' || lower.endsWith('.local') || lower === '::1') {
    return true;
  }
  const ipVersion = net.isIP(lower);
  if (ipVersion === 4) {
    const parts = lower.split('.').map(Number);
    if (parts[0] === 127 || parts[0] === 10 || parts[0] === 0) return true;
    if (parts[0] === 169 && parts[1] === 254) return true;
    if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
    if (parts[0] === 192 && parts[1] === 168) return true;
  }
  if (ipVersion === 6) {
    if (lower.startsWith('fc') || lower.startsWith('fd') || lower.startsWith('fe80:')) {
      return true;
    }
  }
  return false;
}

function getSafeWebhookUrl(): string | null {
  const raw = (process.env.CONTACT_WEBHOOK_URL || '').trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return null;
    if (isPrivateOrLoopbackHost(parsed.hostname)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 10;
  const existing = (rateLimitMap.get(clientKey) || []).filter((ts) => now - ts < windowMs);
  if (existing.length >= maxRequests) {
    rateLimitMap.set(clientKey, existing);
    return false;
  }
  existing.push(now);
  rateLimitMap.set(clientKey, existing);
  return true;
}

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/\s+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeMultiline(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use(express.json({limit: '64kb'}));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      webhookConfigured: Boolean(getSafeWebhookUrl()),
      recipientConfigured: Boolean((process.env.CONTACT_RECIPIENT_EMAIL || '').trim()),
    });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        error: 'Too many submissions from this connection. Please wait a few minutes and try again.',
      });
      return;
    }

    const body = req.body && typeof req.body === 'object' ? (req.body as Record<string, unknown>) : {};
    const name = sanitizeText(body.name, 100);
    const email = sanitizeText(body.email, 160);
    const phone = sanitizeText(body.phone, 24);
    const projectType = sanitizeText(body.projectType, 60);
    const budget = sanitizeText(body.budget, 40);
    const message = sanitizeMultiline(body.message, 2500);
    const honeypot = sanitizeText(body.website, 100);

    // Silent accept for automated bot submissions hitting hidden field
    if (honeypot) {
      res.status(200).json({
        ok: true,
        referenceId: `KS-${Date.now().toString(36).toUpperCase()}`,
        deliveryMode: 'captured',
        message: 'Inquiry received successfully.',
      });
      return;
    }

    const fieldErrors: Record<string, string> = {};
    if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
    if (!EMAIL_REGEX.test(email)) fieldErrors.email = 'Please enter a valid email address.';
    if (phone && !PHONE_REGEX.test(phone)) fieldErrors.phone = 'Please enter a valid phone number.';
    if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
      fieldErrors.projectType = 'Please select a valid project type.';
    }
    if (!ALLOWED_BUDGETS.has(budget)) {
      fieldErrors.budget = 'Please select an estimated budget range.';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please share at least a short sentence about your project (10+ characters).';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors,
      });
      return;
    }

    const referenceId = `KS-${Date.now().toString(36).toUpperCase()}`;
    const receivedAt = new Date().toISOString();
    let forwarded = false;

    const webhookUrl = getSafeWebhookUrl();
    if (webhookUrl) {
      try {
        const forwardRes = await fetch(webhookUrl, {
          method: 'POST',
          headers: {'Content-Type': 'application/json', Accept: 'application/json'},
          body: JSON.stringify({
            referenceId,
            source: 'Kailash Sardar Portfolio',
            name,
            email,
            phone: phone || 'Not provided',
            projectType,
            budget,
            message,
            receivedAt,
          }),
          signal: AbortSignal.timeout(8000),
        });
        forwarded = forwardRes.ok;
      } catch {
        forwarded = false;
      }
    }

    // Keep bounded in-memory log only for current session diagnostics (max 100 entries)
    recentSubmissions.unshift({
      id: referenceId,
      name,
      email,
      phone,
      projectType,
      budget,
      message,
      receivedAt,
      forwarded,
    });
    if (recentSubmissions.length > 100) {
      recentSubmissions.length = 100;
    }

    res.status(200).json({
      ok: true,
      referenceId,
      deliveryMode: forwarded ? 'forwarded' : 'captured',
      message: forwarded
        ? 'Thank you! Your inquiry has been sent to Kailash Sardar.'
        : 'Thank you! Your inquiry has been recorded. Configure CONTACT_WEBHOOK_URL in deployment settings to also forward messages directly to your email or messaging tool.',
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.use((_req: Request, res: Response) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
