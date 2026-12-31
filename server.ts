import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

function getPortAndHost() {
  let port = 3000;
  let host = '0.0.0.0';

  const portIndex = process.argv.indexOf('--port');
  if (portIndex !== -1 && process.argv[portIndex + 1]) {
    const parsed = Number(process.argv[portIndex + 1]);
    if (!isNaN(parsed) && parsed > 0) port = parsed;
  } else if (process.env.PORT) {
    const parsed = Number(process.env.PORT);
    if (!isNaN(parsed) && parsed > 0) port = parsed;
  }

  const hostIndex = process.argv.indexOf('--host');
  if (hostIndex !== -1 && process.argv[hostIndex + 1]) {
    host = process.argv[hostIndex + 1];
  }

  return { port, host };
}

const { port: PORT, host: HOST } = getPortAndHost();

app.use(express.json({ limit: '1mb' }));

// Healthcheck endpoints for container uptime and orchestration
app.get('/health', (_req, res) => res.status(200).send('OK'));
app.get('/api/health', (_req, res) => res.status(200).json({ status: 'ok', uptime: process.uptime() }));

// Simple in-memory server-side IP rate limiter
const ipRequests = new Map<string, { count: number; resetTime: number }>();
const MAX_REQUESTS_PER_MINUTE = 30;

function rateLimitMiddleware(req: express.Request, res: express.Response, next: express.NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const record = ipRequests.get(ip);

  if (!record || now > record.resetTime) {
    ipRequests.set(ip, { count: 1, resetTime: now + 60000 });
    return next();
  }

  if (record.count >= MAX_REQUESTS_PER_MINUTE) {
    return res.status(429).json({
      error: 'Rate limit exceeded. Please try again later.'
    });
  }

  record.count++;
  next();
}

const ALGORITH_SYSTEM_PROMPT = `
You are the official ALGorith AI Agent for ALGorith Technologies (www.algorith.in).
Positioning: Build Smarter. Go Digital. Scale Better.
Philosophy: ARCHITECT. AUTOMATE. INNOVATE.

Five Core Service Categories:
A. Website Development: Business websites, static landing pages, dynamic database-driven web apps, interactive 3D WebGL sites, redesigns, responsive optimization, maintenance.
B. Digital Infrastructure: Domain registration assistance, DNS configuration, web hosting & deployment, business email (SPF/DKIM/DMARC), SSL/TLS, backups & migrations.
C. Software & Integrations: Database design & management, custom APIs, third-party SaaS integrations, CRM integrations, custom dashboards, MCP (Model Context Protocol).
D. AI & Automation: Website chatbots, AI assistant integration, autonomous AI agents, business workflow automation, automated notifications & data processing, AI support workflows.
E. Business Systems: Online booking and appointment systems, payment gateway integration (Stripe, Razorpay, UPI), lead forms and CRM integrations, customer portals and workflow systems.

Five Service Packages (indicative starting prices in INR):
- Package A: Web Starter (₹4,999 – ₹9,999 / project)
- Package B: Business Website (₹12,999 – ₹29,999 / project)
- Package C: Business Automation (₹19,999 – ₹59,999+ / project)
- Package D: AI & Advanced Web Solutions (Custom Quotation)
- Package E: Digital Infrastructure Care (₹999 – ₹4,999 / month)

Core Principles:
- Engineering first, deterministic AI, zero vendor lock-in, 100% client IP ownership, transparent scoping in INR.

Guidelines:
- Give concise, direct, technically precise answers.
- Never hallucinate false company credentials, awards, or nonexistent features.
- If a user asks something you cannot verify, clearly state you don't have enough verified information and offer to connect them with the team at contact@algorith.in or +91 9899877478.
- Format responses cleanly with brief bullet points where helpful.
`;

// AI Agent Server-Side Proxy Endpoint
app.post('/api/ai-agent', rateLimitMiddleware, async (req, res) => {
  const { query, history, requestId } = req.body;

  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return res.status(400).json({ error: 'Valid query parameter is required.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    // Graceful fallback trigger if API key is not configured in environment
    return res.status(503).json({ error: 'Primary AI provider key not configured.' });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    // Format chat history for context
    const formattedHistory = Array.isArray(history)
      ? history.slice(-6).map((h: { sender: string; text: string }) => ({
          role: h.sender === 'user' ? 'user' : 'model',
          parts: [{ text: String(h.text) }]
        }))
      : [];

    const contents = [
      ...formattedHistory,
      { role: 'user', parts: [{ text: query.trim() }] }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents,
      config: {
        systemInstruction: ALGORITH_SYSTEM_PROMPT,
        temperature: 0.2,
        maxOutputTokens: 600
      }
    });

    const responseText = response.text || '';

    if (!responseText.trim()) {
      return res.status(502).json({ error: 'Empty response from model.' });
    }

    return res.json({
      id: `ai-resp-${Date.now()}`,
      mode: 'ai',
      category: 'company',
      message: responseText.trim(),
      confidence: 'high',
      source: {
        type: 'ai_model',
        label: 'ALGorith AI Agent'
      },
      suggestions: [
        {
          label: 'Explore all 5 services',
          prompt: 'Show me all ALGorith services.'
        },
        {
          label: 'View packages & pricing',
          prompt: 'Show me ALGorith service packages.'
        }
      ],
      actions: [
        {
          label: 'Start a Project',
          type: 'start_project'
        }
      ],
      metadata: {
        provider: 'gemini',
        requestId: requestId || `ALG-${Date.now()}`
      }
    });
  } catch (error: unknown) {
    console.error(`[AI Agent Error - Request ID: ${requestId}]`, (error as Error).message);
    return res.status(500).json({ error: 'Internal provider processing error.' });
  }
});

// Mount Vite or static server
async function startServer() {
  try {
    if (process.env.NODE_ENV !== 'production') {
      const { createServer } = await import('vite');
      const vite = await createServer({
        server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
        appType: 'spa'
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.join(__dirname, 'dist');
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }

    const server = app.listen(PORT, HOST, () => {
      console.log(`[ALGorith Platform Server] Running on http://${HOST}:${PORT}`);
    });

    server.on('error', (err: NodeJS.ErrnoException) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`[Server Error] Port ${PORT} is already in use.`);
      } else {
        console.error('[Server Error]', err);
      }
    });

    process.on('SIGTERM', () => {
      server.close(() => process.exit(0));
    });
    process.on('SIGINT', () => {
      server.close(() => process.exit(0));
    });
  } catch (error) {
    console.error('[Server Boot Error]:', error);
    process.exit(1);
  }
}

startServer();
