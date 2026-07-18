<template>
  <Navbar />
  <HeroSection
    title="Hi, I’m Nibtron"
    subtitle="Building thoughtful digital experiences"
    :image="homeImage"
  />
  <AboutSection />
  <GuaranteeSection />
  <Footer />
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import HeroSection from '@/components/HeroSection.vue'
import AboutSection from '@/components/AboutSection.vue'
import GuaranteeSection from '@/components/GuaranteeSection.vue'
import Footer from '@/components/Footer.vue'

import homeImage from '@/assets/images/img-mali-kamen.jpg'
</script>