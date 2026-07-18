<template>
  <section class="min-h-[90vh] bg-green-950 text-white flex items-center justify-center px-6 py-24">
    <div class="max-w-4xl text-center">
      <h1 class="font-ameda text-[42px] sm:text-[64px] md:text-[90px] font-normal leading-tight mb-6">
        {{ title }}
      </h1>
      <p class="font-montserrat text-[18px] sm:text-[20px] md:text-[24px] leading-relaxed">
        {{ subtitle }}
      </p>
    </div>
  </section>
</template>

<script setup>
defineProps({
  title: String,
  subtitle: String,
})
</script>
