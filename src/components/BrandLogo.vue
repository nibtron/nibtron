<template>
  <span class="brand-logo" role="img" aria-label="Nibtron">
    <img
      :src="logo"
      alt=""
      class="brand-logo__image"
      draggable="false"
    >
  </span>
</template>

<script setup>
import logo from '@/assets/images/nibtron_logo.png'
</script>

<style scoped>
.brand-logo {
  display: inline-block;
  overflow: hidden;
  aspect-ratio: 4.2 / 1;
  line-height: 0;
}

.brand-logo__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  user-select: none;
}
</style>
