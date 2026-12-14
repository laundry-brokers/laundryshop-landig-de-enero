<script setup>
import asesoria from '../assets/img/icono-asesoria.webp'
import proyeccion from '../assets/img/icono-proyeccion.webp'
import tecnico from '../assets/img/icono-tecnico.webp'
import postventa from '../assets/img/icono-postventa.webp'
import atencion from '../assets/img/icono-atencion.webp'

const cards = [
  { icon: asesoria, title: 'Asesoramiento integral', text: 'Orientación para definir la solución adecuada a tu proyecto.' },
  { icon: proyeccion, title: 'Proyección Financiera', text: 'Elementos para planear y evaluar tu inversión con mayor claridad.' },
  { icon: tecnico, title: 'Asesoramiento técnico', text: 'Recomendaciones según espacio, equipos y operación.' },
  { icon: postventa, title: 'Servicio posventa', text: 'Respaldo y seguimiento después de instalar tus equipos.', wide: true },
  { icon: atencion, title: 'Atención continua', text: 'Acompañamiento para atender necesidades a lo largo del tiempo.', wide: true }
]
</script>

<template>
  <section id="soluciones" class="value text-center section-anchor">
    <div class="container">
      <p class="eyebrow text-brand">VALOR AGREGADO</p>
      <h2 class="title-dark">El respaldo que tu proyecto necesita.</h2>
      <p class="lead muted mx-auto narrow">Desde la planeación hasta la operación, reunimos servicios que ayudan a tomar mejores decisiones para tu lavandería.</p>
      <div class="row justify-content-center g-4 mt-3">
        <div v-for="card in cards" :key="card.title" :class="card.wide ? 'col-md-6 col-xl-5' : 'col-md-6 col-lg-4 col-xl-3'">
          <article class="value-card h-100" :class="{ wide: card.wide }">
            <img :src="card.icon" alt="" width="130" height="130" loading="lazy" />
            <div>
              <h3 class="h5 fw-black">{{ card.title }}</h3>
              <p class="muted mb-0">{{ card.text }}</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
