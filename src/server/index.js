import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: join(dirname(fileURLToPath(import.meta.url)), '../../.env') });

const app = express();
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Configuração de webhooks por time
const WEBHOOKS = {
  dev: process.env.WEBHOOK_URL_DEV || process.env.WEBHOOK_URL,
  support: process.env.WEBHOOK_URL_SUPPORT || process.env.WEBHOOK_URL
};

// Backward compatibility
const WEBHOOK_URL = WEBHOOKS.dev;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: false, // Disable for development
  crossOriginEmbedderPolicy: false
}));

// CORS configuration
// Permite todas as origens (necessário para túneis Cloudflare temporários)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST'],
  credentials: false  // Deve ser false quando origin: '*'
}));

// Body parser with increased limits for large responses
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

/**
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: NODE_ENV
  });
});

/**
 * Chat endpoint - Proxy to n8n webhook
 */
app.post('/api/chat', async (req, res) => {
  const { chatInput, sessionId, team = 'dev' } = req.body;

  // Validation
  if (!chatInput || typeof chatInput !== 'string') {
    return res.status(400).json({
      error: 'chatInput é obrigatório e deve ser uma string'
    });
  }

  if (!sessionId || typeof sessionId !== 'string') {
    return res.status(400).json({
      error: 'sessionId é obrigatório e deve ser uma string'
    });
  }

  // Validar team
  if (team && !['dev', 'support'].includes(team)) {
    return res.status(400).json({
      error: 'team deve ser "dev" ou "support"'
    });
  }

  // Selecionar webhook baseado no team
  const webhookUrl = WEBHOOKS[team] || WEBHOOKS.dev;

  if (!webhookUrl) {
    console.error(`WEBHOOK_URL para team "${team}" não configurada no .env`);
    return res.status(500).json({
      error: 'Servidor não configurado corretamente. Entre em contato com o administrador.'
    });
  }

  try {
    console.log(`[CHAT] Session: ${sessionId.substring(0, 8)}... | Team: ${team} | Message: ${chatInput.substring(0, 50)}...`);
    console.log(`[CHAT] Using webhook: ${webhookUrl}`);

    // Forward to n8n webhook
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        chatInput,
        sessionId
      }),
      signal: AbortSignal.timeout(180000) // 180 second timeout (3 minutos para queries muito complexas)
    });

    if (!response.ok) {
      throw new Error(`n8n webhook returned ${response.status}`);
    }

    const data = await response.json();

    // DEBUG: Log completo da resposta do n8n
    console.log('[CHAT DEBUG] Resposta completa do n8n:', JSON.stringify(data).substring(0, 500));
    console.log('[CHAT DEBUG] Tipo da resposta:', Array.isArray(data) ? 'Array' : typeof data);

    // n8n pode retornar array [{ output: "..." }] ou objeto { output: "..." }
    let output;
    if (Array.isArray(data) && data.length > 0 && data[0].output) {
      output = data[0].output;
      console.log('[CHAT DEBUG] Extraído do array[0].output');
    } else if (data.output) {
      output = data.output;
      console.log('[CHAT DEBUG] Extraído do objeto.output');
    } else {
      console.error('[CHAT DEBUG] Estrutura da resposta:', JSON.stringify(data, null, 2));
      throw new Error('Invalid response format from n8n - campo output não encontrado');
    }

    console.log(`[CHAT] Response (${output.length} chars): ${output.substring(0, 100)}...`);

    res.json({
      output: output,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('[CHAT ERROR]', error);

    if (error.name === 'TimeoutError') {
      return res.status(504).json({
        error: 'A requisição ao n8n demorou muito. Tente novamente.'
      });
    }

    if (error.message.includes('fetch')) {
      return res.status(503).json({
        error: 'Não foi possível conectar ao n8n. Verifique se o webhook está ativo.'
      });
    }

    res.status(500).json({
      error: 'Erro ao processar sua mensagem. Tente novamente.'
    });
  }
});

// Serve static files in production
if (NODE_ENV === 'production') {
  const staticPath = join(dirname(fileURLToPath(import.meta.url)), 'public');
  app.use(express.static(staticPath));

  // SPA fallback - serve index.html for all non-API routes
  app.get('*', (req, res) => {
    res.sendFile(join(staticPath, 'index.html'));
  });
}

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('[ERROR]', err);
  res.status(500).json({
    error: 'Erro interno do servidor'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════╗
║                                                ║
║    🏭 Sprint Chat Minerion - Server Running   ║
║                                                ║
║    Port:        ${PORT}                           ║
║    Environment: ${NODE_ENV}                  ║
║                                                ║
║    Webhooks Configurados:                      ║
║    🚀 Dev:      ${WEBHOOKS.dev ? '✓' : '✗'}                           ║
║    🛠️  Support:  ${WEBHOOKS.support ? '✓' : '✗'}                           ║
║                                                ║
╚════════════════════════════════════════════════╝
  `);

  if (!WEBHOOKS.dev && !WEBHOOKS.support) {
    console.warn('\n⚠️  WARNING: Nenhum webhook configurado!');
    console.warn('Configure WEBHOOK_URL_DEV e WEBHOOK_URL_SUPPORT no arquivo .env\n');
  } else {
    console.log('📋 Webhooks:');
    if (WEBHOOKS.dev) console.log(`   🚀 Dev:     ${WEBHOOKS.dev}`);
    if (WEBHOOKS.support) console.log(`   🛠️  Support: ${WEBHOOKS.support}`);
    console.log('');
  }
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\nSIGINT received. Shutting down gracefully...');
  process.exit(0);
});
