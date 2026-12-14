import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createApp } from './app.js'

const valid = { nombre: 'Ana Pérez', telefono: '55 1234 5678', correo: 'ana@ejemplo.com', mensaje: 'Quiero abrir una lavandería.' }

async function withServer(deliver, fn) {
  const server = createApp({ deliver }).listen(0)
  const url = `http://localhost:${server.address().port}/api/contacto`
  const post = (body, type = 'application/json') =>
    fetch(url, { method: 'POST', headers: { 'Content-Type': type }, body: typeof body === 'string' ? body : JSON.stringify(body) })
  try { await fn(post) } finally { server.close() }
}

test('entrega un contacto válido, solo con los campos esperados', async () => {
  const sent = []
  await withServer(async (l) => sent.push(l), async (post) => {
    const res = await post({ ...valid, admin: true })
    assert.equal(res.status, 202)
    assert.match(res.headers.get('content-security-policy'), /script-src 'self'/)
  })
  assert.equal(sent.length, 1)
  assert.equal('admin' in sent[0], false)
})

test('rechaza datos inválidos, otros formatos y cuerpos grandes; ignora bots', async () => {
  const sent = []
  await withServer(async (l) => sent.push(l), async (post) => {
    assert.equal((await post({ ...valid, correo: 'x' })).status, 400)
    assert.equal((await post('a=1', 'application/x-www-form-urlencoded')).status, 415)
    assert.equal((await post({ ...valid, mensaje: 'a'.repeat(9000) })).status, 413)
    assert.equal((await post({ ...valid, empresa_web: 'spam' })).status, 202)
  })
  assert.equal(sent.length, 0)
})

test('limita a 5 envíos por IP', async () => {
  await withServer(async () => {}, async (post) => {
    for (let i = 0; i < 5; i++) assert.equal((await post(valid)).status, 202)
    assert.equal((await post(valid)).status, 429)
  })
})

test('si el destino falla, no finge éxito ni muestra detalles', async () => {
  await withServer(async () => { throw new Error('secreto interno') }, async (post) => {
    const res = await post(valid)
    assert.equal(res.status, 502)
    assert.doesNotMatch(await res.text(), /secreto/)
  })
})
