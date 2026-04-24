<template>
  <section id="hero-section" class="w-full max-w-[var(--width-content)] mx-auto flex flex-col lg:grid lg:grid-cols-12 lg:items-center px-4 lg:px-0 pt-8 pb-4 lg:py-0">
    
    <!-- Mobile Welcome text (Hidden on desktop) -->
    <div class="w-full lg:hidden flex flex-col items-center text-center order-1">
      <p class="text-text-accent text-[28px] sm:text-[38px] font-medium mb-6">
        Welcome to my portfolio!
      </p>
    </div>

    <!-- Mobile Group: Photo + Text -->
    <div class="flex flex-col items-center justify-center gap-6 w-full lg:hidden order-2 mb-8 text-center">
      
      <!-- Photo -->
      <div class="hero-photo-shell h-[300px] w-[225px] sm:h-[400px] sm:w-[300px] object-contain 
          rounded-[70px] sm:rounded-[90px] border-[1.6px] border-border-image 
          overflow-hidden shadow-[0_0_15px_4px_#00D3F24D] shrink-0">
        <img 
          src="@/assets/image/main-photo.png" 
          alt="Iryna Hutsalo" 
          class="hero-photo h-full w-full object-cover"
        />
      </div>

      <!-- Text Area -->
      <div class="flex flex-col w-full max-w-[420px] sm:max-w-[500px] px-2 text-left">
        
        <!-- Top Row: Name & Role (Left), Button (Right) -->
        <div class="flex flex-row items-center justify-between gap-3 w-full mb-4">
          <div class="flex flex-col">
            <h1 class="text-[22px] sm:text-[34px] font-medium uppercase leading-tight mb-1">
              IRYNA HUTSALO
            </h1>
            <p class="text-text-accent text-[15px] sm:text-[22px] font-medium">
              Multimedia designer
            </p>
          </div>

          <!-- Mobile Button -->
          <a 
            href="/docs/cv-iryna-hutsalo.pdf" 
            download 
            class="
              inline-flex h-[45px] sm:h-[50px] px-5 sm:px-8 items-center justify-center 
              rounded-full border-2 border-[var(--color-button-purple)] bg-[#001A4D73] 
              text-[var(--color-button-purple)] backdrop-blur-[10px] transition-all 
              duration-300 ease-in hover:-translate-y-1 hover:bg-[#001A4DA6] 
              hover:shadow-[0_0_15px_3px_rgba(168,85,247,0.4)] text-[14px] sm:text-[16px] font-bold
              cursor-pointer w-fit whitespace-nowrap shrink-0
            "
          >
            Download CV
          </a>
        </div>

        <!-- Description -->
        <p class="text-[14px] sm:text-[16px] text-white/80 leading-snug">
          Currently I am a student SEA in Esbjerg and this portfolio about me as a person and specialist with experience
        </p>

      </div>
      
    </div>

    <!-- Desktop Left Column: All Text (Hidden on mobile) -->
    <div class="hidden lg:flex w-full lg:col-span-7 flex-col items-start text-left">
      
      <p class="text-text-accent text-[32px] font-medium mb-[52px]">
        Welcome to my portfolio!
      </p>
      
      <h1 class="text-[64px] font-medium uppercase leading-tight mb-0">
        IRYNA HUTSALO
      </h1>
      
      <p class="text-text-accent text-[48px] font-medium mb-[52px]">
        Multimedia designer
      </p>
      
      <p class="text-lg w-full max-w-[510px] text-text-secondary mb-[52px]">
        Currently I am a student SEA in Esbjerg and this portfolio about me as a person and specialist with experience
      </p>

      <a 
        href="/docs/cv-iryna-hutsalo.pdf" 
        download 
        class="
          inline-flex h-[80px] px-12 items-center justify-center 
          rounded-full border-2 border-[var(--color-button-purple)] bg-[#001A4D73] 
          text-[var(--color-button-purple)] backdrop-blur-[10px] transition-all 
          duration-300 ease-in hover:-translate-y-2 hover:bg-[#001A4DA6] 
          hover:shadow-[0_0_25px_5px_rgba(168,85,247,0.4)] text-2xl font-bold
          cursor-pointer w-fit
        "
      >
        Download CV
      </a>
      
    </div>

    <!-- Desktop Right Column: Photo (Hidden on mobile) -->
    <div class="hidden lg:flex w-full lg:col-span-5 justify-end items-center lg:mt-[35px]">
      <div class="hero-photo-shell h-[535px] w-[415px] object-contain 
          rounded-[100px] border-[1.6px] border-border-image 
          overflow-hidden shadow-[0_0_30px_10px_#00D3F24D] shrink-0">
        <img 
          src="@/assets/image/main-photo.png" 
          alt="Iryna Hutsalo" 
          class="hero-photo h-full w-full object-cover"
        />
      </div>
    </div>

  </section>
</template>

<script setup>
</script>

<style scoped>
.hero-photo-shell {
  animation: hero-photo-glow 2.8s ease-in-out infinite;
}

@keyframes hero-photo-glow {
  0%,
  100% {
    box-shadow: 0 0 22px 7px rgba(0, 211, 242, 0.22);
  }
  50% {
    box-shadow: 0 0 36px 12px rgba(0, 211, 242, 0.34);
  }
}

</style>