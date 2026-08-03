<template>
  <section class="flex min-h-[82vh] items-center justify-center bg-brand-paper px-6 pb-24 pt-36 text-brand-navy">
    <div class="max-w-4xl text-center">
      <h1 class="mb-6 font-montserrat text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] sm:text-[56px] md:text-[72px]">
        {{ title }}
      </h1>
      <p class="font-montserrat text-[18px] font-medium leading-relaxed text-brand-navy/70 sm:text-[20px] md:text-[22px]">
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
