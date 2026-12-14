<script setup>
import { nextTick, reactive, ref } from 'vue'
import { LIMITS, validate } from '../../shared/validate.js'

const empty = () => ({ nombre: '', telefono: '', correo: '', mensaje: '', empresa_web: '' })
const form = reactive(empty())
const errors = ref({})
const status = ref('idle') // idle | sending | ok | error
const message = ref('')
const formEl = ref(null)

// Solo se aceptan enlaces https para el aviso de privacidad.
const privacy = import.meta.env.VITE_PRIVACY_URL
const privacyUrl = privacy?.startsWith('https://') ? privacy : null

const fields = [
  { name: 'nombre', label: 'Nombre completo', type: 'text', auto: 'name', col: 'col-sm-6' },
  { name: 'telefono', label: 'Teléfono', type: 'tel', auto: 'tel', col: 'col-sm-6' },
  { name: 'correo', label: 'Correo electrónico', type: 'email', auto: 'email', col: 'col-12' },
  { name: 'mensaje', label: 'Cuéntanos sobre tu proyecto', col: 'col-12', area: true }
]

async function submit() {
  if (status.value === 'sending') return
  const result = validate(form)
  errors.value = result.errors
  message.value = ''
  if (!result.ok) {
    status.value = 'idle'
    await nextTick()
    formEl.value.querySelector('.is-invalid')?.focus()
    return
  }
  status.value = 'sending'
  try {
    const res = await fetch('/api/contacto', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...result.data, empresa_web: form.empresa_web }),
      signal: AbortSignal.timeout(12000)
    })
    const body = await res.json().catch(() => ({}))
    if (!res.ok || !body.ok) {
      errors.value = body.errors || {}
      throw new Error(body.error)
    }
    Object.assign(form, empty())
    status.value = 'ok'
    message.value = '¡Gracias! Recibimos tu solicitud.'
  } catch (err) {
    status.value = 'error'
    message.value = (err.name === 'Error' && err.message) || 'No pudimos enviar tu solicitud. Intenta más tarde.'
  }
}
</script>

<template>
  <section id="contacto" class="contact section-anchor">
    <div class="container">
      <div class="row align-items-center gy-5 gx-lg-5">
        <div class="col-lg-6">
          <p class="eyebrow text-brand">EL SIGUIENTE PASO</p>
          <h2 class="contact-title">Hablemos de<br /><span class="text-brand">tu proyecto.</span></h2>
          <p class="fs-5 muted mt-4">¿Estás por emprender, renovar o ampliar tu lavandería? Cuéntanos qué necesitas y recibe orientación para evaluar las opciones de tu negocio.</p>
        </div>
        <div class="col-lg-6">
          <form ref="formEl" class="form-card" novalidate @submit.prevent="submit">
            <h3 class="h2 fw-black">Solicita asesoría</h3>
            <p class="muted">Queremos conocer tu idea.</p>
            <div class="row g-3">
              <div v-for="f in fields" :key="f.name" :class="f.col">
                <label :for="f.name" class="visually-hidden">{{ f.label }}</label>
                <textarea v-if="f.area" :id="f.name" v-model="form[f.name]" :name="f.name" :placeholder="f.label" :maxlength="LIMITS[f.name]"
                          required class="form-control" :class="{ 'is-invalid': errors[f.name] }"
                          :aria-invalid="!!errors[f.name]" :aria-describedby="errors[f.name] ? `${f.name}-error` : undefined" rows="3"></textarea>
                <input v-else :id="f.name" v-model="form[f.name]" :name="f.name" :placeholder="f.label" :maxlength="LIMITS[f.name]"
                          required class="form-control" :class="{ 'is-invalid': errors[f.name] }"
                          :aria-invalid="!!errors[f.name]" :aria-describedby="errors[f.name] ? `${f.name}-error` : undefined" :type="f.type" :autocomplete="f.auto" />
                <div v-if="errors[f.name]" :id="`${f.name}-error`" class="invalid-feedback">{{ errors[f.name] }}</div>
              </div>
            </div>
            <div class="trap" aria-hidden="true">
              <label for="empresa_web">No llenar</label>
              <input id="empresa_web" v-model="form.empresa_web" name="empresa_web" tabindex="-1" autocomplete="off" />
            </div>
            <button type="submit" class="btn btn-brand rounded-pill w-100 py-3 mt-3" :disabled="status === 'sending'">
              {{ status === 'sending' ? 'ENVIANDO…' : 'QUIERO ASESORÍA' }}
            </button>
            <p v-if="privacyUrl" class="small muted mt-2 mb-0">
              Al enviar aceptas nuestro <a :href="privacyUrl" target="_blank" rel="noopener noreferrer">aviso de privacidad</a>.
            </p>
            <div role="status" aria-live="polite">
              <p v-if="message" class="alert mt-3 mb-0" :class="status === 'ok' ? 'alert-success' : 'alert-danger'">{{ message }}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
