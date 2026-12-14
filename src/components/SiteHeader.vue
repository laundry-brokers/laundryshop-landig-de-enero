<script setup>
import { ref } from 'vue'
import logo from '../assets/img/logo.webp'

const open = ref(false)
const links = [
  ['#beneficios', 'Beneficios'],
  ['#soluciones', 'Soluciones'],
  ['#contacto', 'Contacto']
]
</script>

<template>
  <header class="site-header sticky-top">
    <nav class="navbar navbar-expand-lg" aria-label="Principal">
      <div class="container">
        <a class="navbar-brand" href="#inicio">
          <img :src="logo" alt="The Laundry Shop, inicio" class="logo" width="150" height="60" />
        </a>
        <button class="navbar-toggler" type="button" aria-controls="menu" :aria-expanded="open"
                aria-label="Abrir menú" @click="open = !open">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="menu" class="collapse navbar-collapse justify-content-end" :class="{ show: open }">
          <ul class="navbar-nav align-items-lg-center gap-lg-4">
            <li v-for="[href, text] in links" :key="href" class="nav-item">
              <a class="nav-link" :href="href" @click="open = false">{{ text }}</a>
            </li>
            <li class="nav-item ms-lg-3 my-2 my-lg-0">
              <a class="btn btn-brand rounded-pill px-4 py-3" href="#contacto" @click="open = false">SOLICITAR ASESORÍA</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>
</template>
