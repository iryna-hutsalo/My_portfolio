<template>
  <section id="blocks-section" class="w-full pt-4 pb-10 md:py-20 overflow-hidden">
    <div class="grid grid-cols-1 md:grid-cols-[repeat(2,532px)] gap-y-4 gap-x-8 justify-center mx-auto px-4 md:px-0 max-w-[532px] md:max-w-none">
      
      <router-link to="/about" class="card-glass block h-[150px] md:h-[200px] hidden-left cursor-pointer hover:scale-[1.02] transition-transform duration-300">
        <div class="flex justify-between items-start mb-2 md:mb-6">
          <h3 class="text-[#00D3F2] text-xl md:text-3xl font-bold tracking-tight">About me</h3>
          <img src="@/assets/image/about-me-icon.svg" alt="icon" class="w-7 h-7 md:w-10 md:h-10" />
        </div>
        <p class="text-white/80 text-sm md:text-xl leading-relaxed max-w-[340px]">
          My journey, values, and what drives me
        </p>
      </router-link>

      <router-link to="/projects" class="card-glass block h-[150px] md:h-[200px] hidden-right cursor-pointer hover:scale-[1.02] transition-transform duration-300">
        <div class="flex justify-between items-start mb-2 md:mb-6">
          <h3 class="text-[#00D3F2] text-xl md:text-3xl font-bold tracking-tight">Projects</h3>
          <img src="@/assets/image/projects-icon.svg" alt="icon" class="w-7 h-7 md:w-10 md:h-10" />
        </div>
        <p class="text-white/80 text-sm md:text-xl leading-relaxed max-w-[340px]">
          Ideas, design, and code — my SEA creative works
        </p>
      </router-link>

      <router-link to="/experience" class="card-glass block h-[150px] md:h-[200px] hidden-left cursor-pointer hover:scale-[1.02] transition-transform duration-300">
        <div class="flex justify-between items-start mb-2 md:mb-6">
          <h3 class="text-[#00D3F2] text-xl md:text-3xl font-bold tracking-tight">Experience</h3>
          <img src="@/assets/image/experience-icon.svg" alt="icon" class="w-7 h-7 md:w-10 md:h-10" />
        </div>
        <p class="text-white/80 text-sm md:text-xl leading-relaxed max-w-[340px]">
          Expertise, projects, and 10 years of business foundation
        </p>
      </router-link>

      <router-link to="/contacts" class="card-glass block h-[150px] md:h-[200px] hidden-right cursor-pointer hover:scale-[1.02] transition-transform duration-300">
        <div class="flex justify-between items-start mb-2 md:mb-6">
          <h3 class="text-[#00D3F2] text-xl md:text-3xl font-bold tracking-tight">Contacts</h3>
          <img src="@/assets/image/contact-icon.svg" alt="icon" class="w-7 h-7 md:w-10 md:h-10" />
        </div>
        <p class="text-white/80 text-sm md:text-xl leading-relaxed max-w-[340px]">
          Opportunities and new collaborations
        </p>
      </router-link>

    </div>

    

    <div class="mt-16 relative w-full max-w-[1100px] mx-auto px-4 md:px-0 flex items-end justify-center">
      <div 
        class="relative w-full max-w-[800px] aspect-video rounded-[32px] border-2 border-block-stroke bg-[#001A4D] overflow-hidden shadow-2xl group cursor-pointer mx-auto" 
        @click="toggleVideo"
      >
        <video 
          ref="videoPlayer" 
          class="w-full h-full object-cover" 
          @play="isPlaying = true" 
          @pause="isPlaying = false" 
          @ended="isPlaying = false"
        >
          <source :src="cvVideo" type="video/mp4">
          Ваш браузер не підтримує відео.
        </video>
        
        <!-- Video Overlay (Poster & Play Button) -->
        <div v-show="!isPlaying" class="absolute inset-0 z-10 flex items-center justify-center bg-black/20">
          <img :src="illustrationBlue" alt="Video poster" class="absolute inset-0 w-full h-full object-cover -z-10" />
          <div class="w-20 h-20 bg-[var(--color-button-purple)] backdrop-blur-md rounded-full flex items-center justify-center border border-[var(--color-button-purple)] transition-transform duration-300 group-hover:scale-110 shadow-[0_0_15px_rgba(168,85,247,0.5)]">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-10 h-10 text-white ml-1" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </div>
      </div>

      <div class="absolute bottom-0 right-4 md:right-0 pb-2">
        <button
          type="button"
          class="
            inline-flex h-14 w-14 cursor-pointer items-center justify-center 
            rounded-full border border-[#00D3F2B3] bg-[#001A4D73] 
            text-[#00D3F2] backdrop-blur-[10px] transition-all 
            duration-300 ease-in hover:-translate-y-1 hover:bg-[#001A4DA6] 
            hover:shadow-[0_0_22px_3px_rgba(0,211,242,0.35)]
          "
          @click="scrollToHero"
        >
          <span class="text-[1.6rem] leading-none">↑</span>
        </button>
      </div>
    </div>

  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { setupBlocksObserver } from '../../modules/app.js'

let stopObserver = () => {}

const scrollToHero = () => {
  const heroSection = document.getElementById('hero-section')

  if (!heroSection) return

  heroSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const videoPlayer = ref(null)
const isPlaying = ref(false)

const toggleVideo = () => {
  if (!videoPlayer.value) return
  if (videoPlayer.value.paused) {
    videoPlayer.value.play()
    videoPlayer.value.controls = true // Show native controls once played
  } else {
    videoPlayer.value.pause()
  }
}

onMounted(() => {
  stopObserver = setupBlocksObserver()
})

onBeforeUnmount(() => {
  stopObserver()
})

//video
import cvVideo from '@/assets/video/my-cv.mp4' // Імпортуємо як посилання
import illustrationBlue from '@/assets/image/illustration_blue.png' // Зображення-постер

</script>

<style scoped>
@import "tailwindcss";

.card-glass {
  position: relative;
  padding: 1.5rem;
  border-radius: 32px;
  overflow: hidden;
  
  background: var(--color-block-bg); 
  border: 1px solid var(--color-block-stroke);
  
  backdrop-filter: blur(16px); 
  -webkit-backdrop-filter: blur(16px);
  
  /* will-change підказує браузеру оптимізувати анімацію */
  will-change: transform, opacity;
  
  /* transition має бути однаковим для всіх станів */
  transition: 
    opacity 1.1s cubic-bezier(0.22, 1, 0.36, 1),
    transform 1.1s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease,
    background-color 0.3s ease;
}

/* --- Початкові стани (приховано) --- */
.hidden-left {
  opacity: 0; /* Краще ставити 0, щоб картки повністю зникали */
  transform: translateX(-160px);
}

.hidden-right {
  opacity: 0;
  /* Якщо є md:mt-16, нам треба зберегти це зміщення в анімації */
  transform: translateX(160px);
}

/* --- Стан появи (show) --- */
.card-glass.show {
  opacity: 1;
  transform: translateX(0);
}

/* ВАЖЛИВО: Якщо для правої колонки ви використовуєте md:mt-16 (margin), 
  то translateX(0) спрацює добре. 
  Але якщо ви використовуєте зміщення через translate, додайте це:
*/
.hidden-right.show {
  transform: translateX(0); 
}

/* --- Ховер --- */
.card-glass:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(0, 211, 242, 0.4);
}

.hidden-left:hover {
  transform: translateX(-160px) translateY(-10px) !important;
}

.hidden-right:hover {
  transform: translateX(160px) translateY(-10px) !important;
}

.card-glass.show:hover {
  transform: translateX(0) translateY(-10px) !important;
}
</style>