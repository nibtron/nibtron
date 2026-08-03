<!-- src/components/Navbar.vue -->
<template>
  <nav class="fixed z-50 w-full border-b border-brand-purple/10 bg-brand-paper/95 font-montserrat text-brand-navy shadow-sm backdrop-blur-md">
    <div class="container mx-auto flex items-center justify-between px-6 py-3">
      <RouterLink to="/" class="rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple" aria-label="Nibtron home">
        <BrandLogo class="w-[148px] sm:w-[176px]" />
      </RouterLink>
      <ul class="flex space-x-5 text-sm font-semibold tracking-wide sm:space-x-8 sm:text-nav">
        <li>
          <RouterLink
            to="/"
            class="transition-colors duration-200 hover:text-brand-purple focus:outline-none focus-visible:text-brand-purple"
            active-class="text-brand-purple"
          >
            Home
          </RouterLink>
        </li>
        <li>
          <RouterLink
            to="/about"
            class="transition-colors duration-200 hover:text-brand-purple focus:outline-none focus-visible:text-brand-purple"
            active-class="text-brand-purple"
          >
            About
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import BrandLogo from '@/components/BrandLogo.vue'
</script>
