<template>
  <section class="max-w-[1200px] mx-auto pt-5 pb-4 sm:py-2 px-4 overflow-hidden" ref="sectionRef">
    <div :class="['transition-all duration-1000', isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10']">
      
      <!-- Title -->
      <div class="flex justify-center mb-2 sm:mb-10 relative z-10 w-full px-4 sm:px-0">
        <img src="@/assets/image/experience/title.png" alt="Experience Title" class="h-20 sm:h-40 w-auto object-contain drop-shadow-[0_0_15px_rgba(0,211,242,0.3)]" />
      </div>

      <!-- Timeline Container -->
      <div class="relative w-full max-w-[1200px] mx-auto">
        
        <!-- Center Line (starts right under text and ends exactly at "down" image on mobile) -->
        <div class="absolute left-1/2 top-[-20px] sm:-top-20 bottom-2 sm:bottom-0 w-[2px] bg-[#A855F7] -translate-x-1/2 z-0"
             :class="['transition-all duration-[2000ms] ease-out origin-top', isVisible ? 'scale-y-100' : 'scale-y-0']">
        </div>

        <!-- Rows -->
        <div class="relative z-10 flex flex-col gap-1 sm:gap-2">
          
          <!-- Row 1 -->
          <div class="flex items-center justify-between w-full">
            <div class="w-1/2 pr-2 md:pr-4 flex justify-end">
              <img src="@/assets/image/experience/scheme-1-left.png" alt="Scheme 1 Left" 
                   :class="['w-full max-w-[500px] object-contain transition-all duration-[1200ms] ease-out delay-[500ms]', 
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-[300px] scale-[0.6]']" />
            </div>
            <div class="w-1/2 pl-2 md:pl-4 flex justify-start">
              <img src="@/assets/image/experience/scheme-1-right.png" alt="Scheme 1 Right" 
                   :class="['w-full max-w-[500px] object-contain transition-all duration-[1200ms] ease-out delay-[500ms]', 
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-[300px] scale-[0.6]']" />
            </div>
          </div>

          <!-- Row 2 -->
          <div class="flex items-center justify-between w-full">
            <div class="w-1/2 pr-2 md:pr-4 flex justify-end">
              <img src="@/assets/image/experience/scheme-2-left.png.png" alt="Scheme 2 Left" 
                   :class="['w-full max-w-[500px] object-contain transition-all duration-[1200ms] ease-out delay-[1000ms]', 
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-[300px] scale-[0.6]']" />
            </div>
            <div class="w-1/2 pl-2 md:pl-4 flex justify-start">
              <img src="@/assets/image/experience/scheme-2-right.png" alt="Scheme 2 Right" 
                   :class="['w-full max-w-[500px] object-contain transition-all duration-[1200ms] ease-out delay-[1000ms]', 
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-[300px] scale-[0.6]']" />
            </div>
          </div>

          <!-- Row 3 -->
          <div class="flex items-center justify-between w-full">
            <div class="w-1/2 pr-2 md:pr-4 flex justify-end">
              <img src="@/assets/image/experience/scheme-3-left.png.png" alt="Scheme 3 Left" 
                   :class="['w-full max-w-[500px] object-contain transition-all duration-[1200ms] ease-out delay-[1500ms]', 
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 -translate-x-[300px] scale-[0.6]']" />
            </div>
            <div class="w-1/2 pl-2 md:pl-4 flex justify-start">
              <img src="@/assets/image/experience/scheme-3-right.png" alt="Scheme 3 Right" 
                   :class="['w-full max-w-[500px] object-contain transition-all duration-[1200ms] ease-out delay-[1500ms]', 
                            isVisible ? 'opacity-100 translate-x-0 scale-100' : 'opacity-0 translate-x-[300px] scale-[0.6]']" />
            </div>
          </div>

        </div>
      </div>

      <!-- Bottom Down Image -->
      <div class="flex justify-center mt-1 relative z-10 w-full max-w-[1200px] mx-auto">
        <img src="@/assets/image/experience/scheme-down.png" alt="Scheme Down" 
             :class="['w-full max-w-[300px] sm:max-w-[700px] object-contain transition-all duration-[1000ms] ease-out delay-[2000ms]', 
                      isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95']" />
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isVisible = ref(false);
const sectionRef = ref(null);

let observer;

onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      isVisible.value = true;
      observer.disconnect();
    }
  }, {
    threshold: 0.2 // Спрацьовує, коли 20% блоку з'являється на екрані
  });

  if (sectionRef.value) {
    observer.observe(sectionRef.value);
  }
});

onUnmounted(() => {
  if (observer) {
    observer.disconnect();
  }
});
</script>

<style scoped>
/* Усі анімації реалізовані через класи Tailwind (transition-all, scale, duration, translate) 
   але якщо потрібно додати унікальні стилі при наведенні, можна викорістовувати block: */

img {
  filter: drop-shadow(0 5px 15px rgba(0,0,0,0.3));
}
img:hover {
  filter: drop-shadow(0 10px 25px rgba(0, 211, 242, 0.4));
  transform: scale(1.02);
  transition: all 0.3s ease;
}
</style>
