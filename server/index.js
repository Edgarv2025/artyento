require('dotenv').config();
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const path = require('path');

// Inicializar base de datos
require('./database');

const marketingRoutes = require('./routes/marketingRoutes');
const { generateWhatsAppReply } = require('./services/aiService');
const { generateSitemapXml, generateRobotsTxt, runAutonomousSeoCycle } = require('./services/seoService');

const app = express();
const PORT = process.env.PORT || 3000;
// La vista local debe coincidir con lo que Cloudflare publica (carpeta public/).
const publicPath = path.resolve(__dirname, '..', 'public');

// Middlewares
app.use(cors());
app.use(compression({ level: 9, threshold: 0 }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  const isHtml = req.path.endsWith('.html') || req.path === '/';
  res.setHeader('Cache-Control', isHtml ? 'no-cache' : 'public, max-age=31536000, immutable');
  next();
});

// --- Rutas SEO Dinámicas para Google Search Console ---
app.get('/sitemap.xml', (req, res) => {
  res.header('Content-Type', 'application/xml');
  res.send(generateSitemapXml());
});

app.get('/robots.txt', (req, res) => {
  res.header('Content-Type', 'text/plain');
  res.send(generateRobotsTxt());
});

app.get('/manifest.json', (req, res) => {
  res.sendFile(path.join(publicPath, 'manifest.json'));
});

app.get('/schema/local-business.json', (req, res) => {
  res.sendFile(path.join(publicPath, 'schema', 'local-business.json'));
});

const seoPages = [
  ['/', 'index.html'],
  ['/dj-bogota', 'dj-bogota.html'],
  ['/sonido-eventos-bogota', 'sonido-eventos-bogota.html'],
  ['/iluminacion-eventos-bogota', 'iluminacion-eventos-bogota.html'],
  ['/dj-bodas-bogota', 'dj-bodas-bogota.html'],
  ['/eventos-empresariales-bogota', 'eventos-empresariales-bogota.html']
];

seoPages.forEach(([route, file]) => {
  app.get(route, (req, res) => {
    res.sendFile(path.join(publicPath, file));
  });
});

// Chat público independiente de las rutas administrativas.
const chatRateLimit = new Map();
app.post('/api/arty-chat', async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const history = Array.isArray(req.body?.history) ? req.body.history.slice(-10) : [];
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowStart = now - 60 * 1000;
  const requests = (chatRateLimit.get(ip) || []).filter(timestamp => timestamp > windowStart);

  if (requests.length >= 20) {
    chatRateLimit.set(ip, requests);
    return res.status(429).json({
      success: false,
      error: 'Demasiados mensajes. Espera un momento antes de continuar.'
    });
  }

  if (!message) {
    return res.status(400).json({ success: false, error: 'Escribe un mensaje.' });
  }
  if (message.length > 600) {
    return res.status(413).json({ success: false, error: 'El mensaje excede los 600 caracteres.' });
  }

  const cleanHistory = history
    .filter(entry => entry && typeof entry.text === 'string')
    .slice(-10)
    .map(entry => ({
      role: entry.role === 'user' ? 'user' : 'arty',
      text: entry.text.slice(0, 600)
    }));

  requests.push(now);
  chatRateLimit.set(ip, requests);

  try {
    const result = await generateWhatsAppReply({ message, history: cleanHistory });
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      success: true,
      data: {
        text: result.text,
        provider: result.provider
      }
    });
  } catch (error) {
    console.error('[Arty Chat] Error al generar respuesta:', error.message);
    res.status(502).json({
      success: false,
      error: 'Arty no pudo responder en este momento. Puedes continuar por WhatsApp.'
    });
  }
});

// Endpoints de administración del catálogo y contenido del sitio.
app.use('/api/marketing', marketingRoutes);

app.use(express.static(publicPath, {
  maxAge: '1y',
  etag: true,
  lastModified: true,
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// Rutas no encontradas: 404 real, igual que en Cloudflare.
app.use((req, res) => {
  res.status(404).sendFile(path.join(publicPath, '404.html'));
});

app.listen(PORT, () => {
  // Revisión de preparación de contenido al iniciar (no es un puntaje de Google).
  const seoStatus = runAutonomousSeoCycle();

  // La generación SEO real ocurre en el build; aquí solo se reporta el estado.
  setInterval(() => {
    try {
      runAutonomousSeoCycle();
    } catch (e) {
      console.error('[SEO Engine] Error en ciclo continuo:', e.message);
    }
  }, 86400000);

  console.log('====================================================');
  console.log(' ✨ ARTES & ENTRETENIMIENTO - PLATAFORMA INTEGRAL');
  console.log(` 🌐 Sitio Web Público:       http://localhost:${PORT}/`);
  console.log(` 🛠️ Panel Administrativo:   http://localhost:${PORT}/admin.html`);
  console.log(` 🔍 Sitemap Google (SEO):    http://localhost:${PORT}/sitemap.xml`);
  console.log(` 🤖 Robots.txt (SEO):        http://localhost:${PORT}/robots.txt`);
  console.log(` 📈 Salud SEO Actual:        ${seoStatus.score}/100 (${seoStatus.currentSeason})`);
  console.log('====================================================');
});
