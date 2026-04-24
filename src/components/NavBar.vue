<template>
  <nav class="w-full bg-block-bg border-x border-b rounded-b-[24px] border-block-stroke py-3 lg:h-[110px] lg:py-0 relative z-50">
    <div class="w-full max-w-[var(--width-content)] h-full mx-auto flex flex-row items-center justify-between px-3 md:px-4 lg:px-0">
      
      <!-- Logo -->
      <div class="shrink-0 flex-none mr-0 md:mr-2">
        <RouterLink to="/">
          <div class="flex items-center gap-1.5 md:gap-2">
            <img src="/src/assets/image/bird-logo.png" alt="Bird logo" class="logo-bird h-10 md:h-14 w-auto lg:h-20" />
            <img src="/src/assets/image/bird-logo-text.png" alt="Bird logo text" class="h-5 md:h-8 w-auto mt-[8px] md:mt-[14px] lg:h-10 lg:mt-[25px]" />
          </div>
        </RouterLink>
      </div>

      <!-- Desktop Links -->
      <div class="hidden md:flex flex-nowrap items-center justify-end md:gap-5 lg:gap-10 text-[16px] lg:text-[18px]">
        <RouterLink to="/about">About me</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/experience">Experience</RouterLink>
        <RouterLink to="/contacts">Contacts</RouterLink>
      </div>

      <!-- Mobile Hamburger Button -->
      <button @click="toggleMenu" class="md:hidden flex flex-col gap-[5px] p-2 focus:outline-none">
        <span class="block w-6 h-[2px] bg-white transition-all" :class="{ 'rotate-45 translate-y-[7px]': isMenuOpen }"></span>
        <span class="block w-6 h-[2px] bg-white transition-all" :class="{ 'opacity-0': isMenuOpen }"></span>
        <span class="block w-6 h-[2px] bg-white transition-all" :class="{ '-rotate-45 -translate-y-[7px]': isMenuOpen }"></span>
      </button>

    </div>

    <!-- Mobile Dropdown Menu -->
    <div v-show="isMenuOpen" class="md:hidden absolute top-full left-0 w-full bg-[#001A4D]/95 backdrop-blur-md border-b border-x border-[#00B8DB4D] rounded-b-[24px] py-6 flex flex-col items-center gap-6 shadow-[0_10px_20px_rgba(0,0,0,0.5)] z-40">
      <RouterLink to="/about" @click="isMenuOpen = false" class="text-white text-lg font-medium tracking-wide">About me</RouterLink>
      <RouterLink to="/projects" @click="isMenuOpen = false" class="text-white text-lg font-medium tracking-wide">Projects</RouterLink>
      <RouterLink to="/experience" @click="isMenuOpen = false" class="text-white text-lg font-medium tracking-wide">Experience</RouterLink>
      <RouterLink to="/contacts" @click="isMenuOpen = false" class="text-white text-lg font-medium tracking-wide">Contacts</RouterLink>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const isMenuOpen = ref(false)
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<style scoped>

  .logo-bird {
    transform-origin: center center;
    will-change: transform, filter;
    animation: bird-float 2.8s ease-in-out infinite;
    transition: transform 220ms ease, filter 220ms ease;
  }

  /* .logo-bird:hover {
    animation: bird-hover-flight 700ms ease-in-out infinite alternate;
    filter: drop-shadow(0 8px 16px rgb(0 0 0 / 0.16));
  } */

  @keyframes bird-float {
    0% {
      transform: translateY(0) rotate(-1.5deg) scale(1);
    }

    50% {
      transform: translateY(-6px) rotate(1.5deg) scale(1.02);
    }

    100% {
      transform: translateY(0) rotate(-1.5deg) scale(1);
    }
  }

  @keyframes bird-hover-flight {
    0% {
      transform: translateY(0) rotate(-3deg) scale(1.02);
    }

    100% {
      transform: translateY(-10px) rotate(3deg) scale(1.07);
    }
  }
</style>