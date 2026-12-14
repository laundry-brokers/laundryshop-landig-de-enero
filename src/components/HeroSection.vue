<script setup>
import lavadora from '../assets/img/hero-lavadora.webp'
</script>

<template>
  <section id="inicio" class="hero section-anchor">
    <div class="container">
      <div class="row align-items-center gy-5 gx-lg-5">
        <div class="col-lg-6 order-2 order-lg-1">
          <img :src="lavadora" class="img-fluid d-block mx-auto hero-img" width="1250" height="1520"
               alt="Lavadora industrial Dexter. Tecnología para tu negocio: soluciones comerciales e industriales." />
        </div>
        <div class="col-lg-6 order-1 order-lg-2">
          <h1 class="hero-title">
            <span class="tag">TU PROYECTO</span>
            <span class="big">NUESTRA<br />PRIORIDAD.</span>
          </h1>
          <h2 class="h3 fw-bold mt-5">Asesórate con los mejores</h2>
          <p class="fs-5">Equipos comerciales e industriales para emprender, renovar o hacer crecer tu negocio.</p>
          <p class="muted">Soluciones integrales, beneficios interactivos y drops mensuales.</p>
          <a class="btn btn-brand btn-lg mt-4 px-4" href="#contacto">COTIZA HOY <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </div>
  </section>
</template>
