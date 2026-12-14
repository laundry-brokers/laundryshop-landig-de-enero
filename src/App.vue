<script setup>
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AdvisorySection from './components/AdvisorySection.vue'
import ValueSection from './components/ValueSection.vue'
import CtaSection from './components/CtaSection.vue'
import ContactSection from './components/ContactSection.vue'
import logo from './assets/img/logo.webp'

const year = new Date().getFullYear()
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <AdvisorySection />
    <ValueSection />
    <CtaSection />
    <ContactSection />
  </main>
  <footer class="site-footer">
    <div class="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3 py-3">
      <img :src="logo" alt="The Laundry Shop" class="logo" width="130" height="52" />
      <p class="mb-0 fw-bold">© {{ year }} • The Laundry Shop México</p>
    </div>
  </footer>
</template>
