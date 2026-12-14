import express from 'express'
import helmet from 'helmet'
import { rateLimit } from 'express-rate-limit'
import { fileURLToPath } from 'node:url'
import { validate } from '../shared/validate.js'

const dist = fileURLToPath(new URL('../dist', import.meta.url))

async function sendToWebhook(lead) {
  const url = process.env.CONTACT_WEBHOOK_URL
  if (!url?.startsWith('https://')) throw new Error('CONTACT_WEBHOOK_URL no está configurada (https)')
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(process.env.CONTACT_WEBHOOK_TOKEN && { Authorization: `Bearer ${process.env.CONTACT_WEBHOOK_TOKEN}` })
    },
    body: JSON.stringify(lead),
    redirect: 'error',
    signal: AbortSignal.timeout(8000)
  })
  if (!res.ok) throw new Error(`El destino respondió ${res.status}`)
}

export function createApp({ deliver = sendToWebhook } = {}) {
  const app = express()
  // Detrás de un proxy (Nginx, Cloudflare...) define TRUST_PROXY=1 para limitar por IP real.
  if (process.env.TRUST_PROXY) app.set('trust proxy', Number(process.env.TRUST_PROXY))

  app.use(helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", 'data:'],
        fontSrc: ["'self'"],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"]
      }
    },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
  }))

  app.post(
    '/api/contacto',
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 5,
      standardHeaders: 'draft-7',
      legacyHeaders: false,
      message: { error: 'Demasiados intentos. Intenta más tarde.' }
    }),
    (req, res, next) => {
      // Exigir JSON impide que un formulario de otro sitio envíe datos aquí.
      if (!req.is('application/json')) return res.status(415).json({ error: 'Formato no permitido.' })
      next()
    },
    express.json({ limit: '5kb' }),
    async (req, res) => {
      // Campo trampa: las personas no lo ven; si viene lleno, es un bot.
      if (req.body?.empresa_web) return res.status(202).json({ ok: true })
      const { data, errors, ok } = validate(req.body)
      if (!ok) return res.status(400).json({ error: 'Revisa los campos.', errors })
      try {
        await deliver({ ...data, fecha: new Date().toISOString() })
        res.status(202).json({ ok: true })
      } catch (err) {
        console.error('No se pudo entregar el contacto:', err.message) // sin datos personales
        res.status(502).json({ error: 'No pudimos enviar tu solicitud. Intenta más tarde.' })
      }
    }
  )

  app.use(express.static(dist, { dotfiles: 'ignore' }))

  // Errores sin detalles internos.
  app.use((err, req, res, _next) => {
    res.status(err.status || 500).json({ error: 'Solicitud no válida.' })
  })
  return app
}
