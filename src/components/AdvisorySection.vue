<script setup>
import check from '../assets/img/check.webp'
import foto from '../assets/img/asesoria.webp'

const items = [
  ['ASESORÍA ESPECIALIZADA', 'Acompañamiento para decidir'],
  ['SOLUCIONES INTEGRALES', 'Más que solo un equipo'],
  ['TU NEGOCIO EN BUENAS MANOS', 'Atención durante el proceso']
]
</script>

<template>
  <section id="beneficios" class="py-5 section-anchor">
    <div class="container py-lg-4">
      <div class="row align-items-center gy-5 gx-lg-5">
        <div class="col-lg-6">
          <h2 class="title-green">Un proyecto claro empieza con una buena asesoría.</h2>
          <ul class="list-unstyled mt-5 mb-0">
            <li v-for="[title, text] in items" :key="title" class="d-flex gap-3 align-items-center mb-4">
              <img :src="check" alt="" width="64" height="64" />
              <div>
                <h3 class="h5 fw-black mb-1">{{ title }}</h3>
                <p class="muted mb-0">{{ text }}</p>
              </div>
            </li>
          </ul>
        </div>
        <div class="col-lg-6">
          <div class="framed">
            <img :src="foto" class="img-fluid" width="1200" height="982" loading="lazy"
                 alt="Asesores revisando la maqueta de una lavandería" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
