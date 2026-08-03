<template>
  <Navbar />
  <HeroSection
    title="Hi, I’m Nibtron."
    subtitle="Building the future, one nibble at a time."
  />

  <section class="bg-white px-6 py-24 text-brand-navy">
    <div class="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
      <div class="rounded-3xl border border-brand-purple/15 bg-brand-paper p-8 shadow-xl shadow-brand-navy/5">
        <h3 class="text-2xl font-semibold mb-4">Software engineering</h3>
        <p class="text-brand-navy/70">Building dependable applications and services with clean architecture, readable code, and long-term maintainability in mind.</p>
      </div>
      <div class="rounded-3xl border border-brand-purple/15 bg-brand-paper p-8 shadow-xl shadow-brand-navy/5">
        <h3 class="text-2xl font-semibold mb-4">Product development</h3>
        <p class="text-brand-navy/70">Taking ideas from an early prototype to production while balancing user needs, technical constraints, and delivery.</p>
      </div>
      <div class="rounded-3xl border border-brand-purple/15 bg-brand-paper p-8 shadow-xl shadow-brand-navy/5">
        <h3 class="text-2xl font-semibold mb-4">Code nibbles</h3>
        <p class="text-brand-navy/70">Small experiments, useful snippets, and lessons learned while exploring better ways to build software.</p>
      </div>
    </div>
  </section>

  <section class="bg-brand-purple px-6 py-24 text-white">
    <div class="max-w-4xl mx-auto text-center">
      <h2 class="mb-4 text-4xl font-semibold">Thoughtful engineering, useful outcomes.</h2>
      <p class="mb-8 text-lg text-white/85">Good software grows through curiosity, careful decisions, and many small improvements that add up.</p>
      <RouterLink to="/about" class="inline-flex rounded-full bg-brand-navy px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-white hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-white">More about me</RouterLink>
    </div>
  </section>

  <Footer />
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import HeroSection from '@/components/HeroSection.vue'
import Footer from '@/components/Footer.vue'
</script>
