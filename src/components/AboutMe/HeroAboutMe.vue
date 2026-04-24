<template>
  <section class="w-full flex flex-col items-center justify-center pt-8 pb-10 lg:pt-0 lg:pb-0 min-h-fit lg:min-h-[80vh] px-4 overflow-hidden">
    
    <!-- Mobile Header Group (Photo + Overlapping Title) -->
    <div class="w-full lg:hidden flex flex-row items-center justify-start relative mb-8 px-2">
      
      <!-- Mobile Photo -->
      <div class="relative group shrink-0 mr-auto w-[220px] h-[280px] sm:w-[300px] sm:h-[400px]">
        <div class="animated-border relative w-full h-full rounded-[60px] sm:rounded-[80px] p-[1px] overflow-hidden flex items-center justify-center shadow-[0_0_15px_4px_#00D3F24D]">
          <div class="relative w-full h-full rounded-[60px] sm:rounded-[80px] bg-[#001A4D] overflow-hidden z-10 flex items-center justify-center">
            <img 
              src="@/assets/image/photo-about.png" 
              alt="About Me" 
              class="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </div>

      <!-- Mobile Title (Two lines, overlapping photo from the right) -->
      <div class="absolute right-[-5px] sm:right-4 top-1/2 mt-12 sm:mt-16 -translate-y-1/2 z-20 flex flex-col items-start text-left text-text-accent font-medium leading-[1.1] text-[48px] sm:text-[64px] drop-shadow-[0_4px_4px_rgba(0,0,0,0.6)]">
        <span>What I</span>
        <span>believe in</span>
      </div>
      
    </div>

    <!-- Mobile Text (Hidden on desktop) -->
    <div class="w-full lg:hidden flex flex-col justify-center text-justify px-2">
      <div class="space-y-4 w-full">
        <p class="text-text-primary text-sm sm:text-lg leading-relaxed">
          I believe in building a future through resilience and growth. Four years ago, my family and I started a new chapter in Denmark, a country we have come to truly love. Embracing local traditions and the Danish language is not just a necessity for us, but a way to deeply connect with and contribute to the society we now call home.
        </p>
        <p class="text-text-primary text-sm sm:text-lg leading-relaxed">
          As a Multimedia Design student at SEA, I thrive on life-long learning and the joy of discovery. Whether I’m mastering IT development, refining my design skills, or finding balance in nature, I am driven by a commitment to growth. I believe that professional excellence and a curious mind are the keys to making a meaningful impact.
        </p>
      </div>
    </div>

    <!-- Desktop Layout (Hidden on mobile) -->
    <div class="hidden lg:grid lg:grid-cols-12 gap-0 w-full max-w-[1200px] mx-auto items-center">
      
      <!-- Photo Container (Desktop) -->
      <div class="w-auto shrink-0 lg:col-span-4 flex justify-start">
        <div class="relative group w-full">
          
          <div class="animated-border relative w-[352px] h-[457px] rounded-[100px] p-[1px] overflow-hidden flex items-center justify-center">
            
            <div class="relative w-full h-full rounded-[100px] bg-[#001A4D] overflow-hidden z-10 flex items-center justify-center">
              <img 
                src="@/assets/image/photo-about.png" 
                alt="About Me" 
                class="w-full h-full object-cover object-center scale-[1.15] translate-x-9"
              />
            </div>
          </div>

          <div class="absolute -inset-1 bg-[--color-text-accent] opacity-25 blur-2xl -z-10 rounded-[80px]"></div>
        </div>
      </div>

      <!-- Text Container (Desktop) -->
      <div class="flex flex-col justify-center text-left flex-1 lg:col-start-5 lg:col-span-8 pl-4">
        <h1 class="text-text-accent font-medium tracking-tight text-[64px] leading-tight mb-4">
          What I believe in
        </h1>
        
        <div class="space-y-4 w-full">
          <p class="text-[--color-text-primary] text-[22px] leading-relaxed font-light opacity-90 text-justify">
            I believe in building a future through resilience and growth. Four years ago, my family and I started a new chapter in Denmark, a country we have come to truly love. Embracing local traditions and the Danish language is not just a necessity for us, but a way to deeply connect with and contribute to the society we now call home.
          </p>
          <p class="text-[--color-text-primary] text-[22px] leading-relaxed font-light opacity-90 text-justify">
            As a Multimedia Design student at SEA, I thrive on life-long learning and the joy of discovery. Whether I’m mastering IT development, refining my design skills, or finding balance in nature, I am driven by a commitment to growth. I believe that professional excellence and a curious mind are the keys to making a meaningful impact.
          </p>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>

</script>

<style scoped>
.animated-border {
  /* Тло рамки, коли промінь не проходить (напівпрозоре) */
  background: rgba(0, 184, 219, 0.2); 
}

.animated-border::before {
  content: "";
  position: absolute;
  width: 150%;
  height: 150%;
  /* transparent 0% -> 0% (початок)
    #00D3F2 25% -> тут колір у піку
    transparent 50% -> тут він повністю зникає. 
    Різниця між 0% та 50% створює довгий плавний градієнт (хвіст).
  */
  background: conic-gradient(
    from 0deg,
    #00D3F2 0%,      /* Початок лінії */
    transparent 50%,  /* Довжина хвоста (чим більше %, тим довша лінія) */
    transparent 100%
  );
  animation: rotate 4s linear infinite;
  z-index: 1;
}

@keyframes rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* При наведенні робимо рух швидшим */
.group:hover .animated-border::before {
  animation-duration: 2s;
}

/* Твої стандартні стилі */
h1 {
  color: var(--color-text-accent);
}
</style>