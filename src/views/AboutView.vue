<template>
  <Navbar />

  <main class="min-h-screen bg-brand-paper text-brand-navy">
    <section class="container mx-auto px-6 pb-24 pt-36 text-center">
      <p class="text-sm uppercase tracking-[0.35em] text-brand-purple">About Nibtron</p>
      <h1 class="mt-6 text-5xl font-semibold tracking-tight">Software engineering, one thoughtful nibble at a time</h1>
      <p class="mx-auto mt-6 max-w-3xl text-lg text-brand-navy/75">This is my corner of the web for sharing the software I build, the problems I explore, and the small technical lessons I pick up along the way.</p>
    </section>

    <section class="bg-white px-6 py-20">
      <div class="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div class="rounded-[2rem] bg-brand-purple p-10 text-white shadow-2xl shadow-brand-navy/10">
          <h2 class="mb-4 text-3xl font-semibold">What I do</h2>
          <p class="leading-8 text-white/85">I build and maintain software with a focus on clarity, reliability, and real-world usefulness. I enjoy understanding a problem deeply, shaping a practical solution, and improving it over time.</p>
        </div>

        <div class="space-y-6">
          <div class="rounded-[2rem] border border-brand-purple/15 bg-brand-paper p-10 shadow-xl shadow-brand-navy/5">
            <h3 class="mb-3 text-2xl font-semibold">Engineering systems</h3>
            <p class="leading-7 text-brand-navy/70">Designing software that is understandable, testable, and ready to evolve as requirements and teams grow.</p>
          </div>
          <div class="rounded-[2rem] border border-brand-purple/15 bg-brand-paper p-10 shadow-xl shadow-brand-navy/5">
            <h3 class="mb-3 text-2xl font-semibold">From idea to production</h3>
            <p class="leading-7 text-brand-navy/70">Turning ambiguous ideas into working products through prototyping, thoughtful trade-offs, and steady delivery.</p>
          </div>
          <div class="rounded-[2rem] border border-brand-purple/15 bg-brand-paper p-10 shadow-xl shadow-brand-navy/5">
            <h3 class="mb-3 text-2xl font-semibold">Learning in nibbles</h3>
            <p class="leading-7 text-brand-navy/70">Exploring new tools in small, focused pieces and sharing the useful discoveries, patterns, and mistakes along the way.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="container mx-auto px-6 py-24 text-center">
      <p class="text-sm uppercase tracking-[0.35em] text-brand-purple">Keep exploring</p>
      <h2 class="mt-6 text-4xl font-semibold">Big systems are built from small, deliberate decisions.</h2>
      <p class="mx-auto mt-6 max-w-3xl text-brand-navy/75">I’m always interested in useful software, difficult engineering problems, and the next idea worth taking a nibble out of.</p>
      <RouterLink to="/" class="mt-10 inline-flex rounded-full bg-brand-purple px-8 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple focus-visible:ring-offset-2">Back to home</RouterLink>
    </section>
  </main>

  <Footer />
</template>

<script setup>
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
</script>
