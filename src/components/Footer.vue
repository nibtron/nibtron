<template>
  <footer class="border-t border-brand-purple/15 bg-brand-paper px-8 py-10 text-brand-navy md:px-16">
    <div class="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 md:flex-row">
      <div>
        <BrandLogo class="mb-4 w-[150px]" />
        <p class="text-sm text-brand-navy/70">© 2026 Nibtron. All rights reserved.</p>
      </div>
      <div class="space-y-1 text-sm text-brand-navy/70">
        <p class="font-semibold text-brand-navy">EMAIL</p>
        <a class="transition-colors hover:text-brand-purple" href="mailto:hello@nibtron.com">hello@nibtron.com</a>
      </div>
    </div>
  </footer>
</template>

<script setup>
import BrandLogo from '@/components/BrandLogo.vue'
</script>
