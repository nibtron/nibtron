<!-- src/components/Navbar.vue -->
<template>
  <nav class="bg-transparent fixed w-full z-50 text-white font-montserrat">
    <div class="container mx-auto px-6 py-4 flex justify-between items-center">
      <div class="text-2xl font-semibold tracking-wide uppercase">
        <RouterLink to="/" class="hover:text-blue-300 transition-colors duration-200">Nibtron</RouterLink>
      </div>
      <ul class="flex space-x-10 text-nav font-medium tracking-wide">
        <li>
          <RouterLink
            to="/"
            class="hover:text-blue-300 transition-colors duration-200"
          >
            Home
          </RouterLink>
        </li>
      </ul>
    </div>
  </nav>
</template>
