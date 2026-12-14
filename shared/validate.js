// Reglas del formulario. Las usan el navegador (experiencia) y el servidor (seguridad).
export const LIMITS = { nombre: 80, telefono: 20, correo: 120, mensaje: 1000 }

export function validate(input) {
  const data = {}
  const errors = {}
  for (const [key, max] of Object.entries(LIMITS)) {
    const raw = typeof input?.[key] === 'string' ? input[key] : ''
    // Quita caracteres de control; el mensaje conserva los saltos de línea.
    const clean = key === 'mensaje'
      ? raw.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, ' ')
      : raw.replace(/[\u0000-\u001F\u007F]/g, ' ')
    data[key] = clean.trim()
    if (data[key].length > max) errors[key] = `Máximo ${max} caracteres.`
  }
  if (data.nombre.length < 2) errors.nombre = 'Escribe tu nombre completo.'
  const digits = data.telefono.replace(/\D/g, '')
  if (!/^\+?[\d\s()-]+$/.test(data.telefono) || digits.length < 10 || digits.length > 15)
    errors.telefono = 'Escribe un teléfono de 10 dígitos o más.'
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]{2,}$/.test(data.correo))
    errors.correo = 'Escribe un correo válido.'
  if (data.mensaje.length < 10) errors.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).'
  return { data, errors, ok: Object.keys(errors).length === 0 }
}
