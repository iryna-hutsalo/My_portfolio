<template>
  <div class="min-h-screen p-8 text-white">
    <div class="mx-auto w-full" style="max-width: var(--width-content, 1200px);">
      <h1 class="text-[48px] sm:text-[64px] font-medium tracking-tight leading-tight mb-12 text-center text-white">My projects</h1>

      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div 
          v-for="project in paginatedProjects"
          :key="project.id"
          class="bg-[rgba(255,255,255,0.05)] backdrop-blur-[16px] h-[400px] relative border border-[#00B8DB4D] rounded-[24px] overflow-hidden hover:border-[#00D3F2] hover:-translate-y-2 hover:shadow-[0_0_20px_rgba(0,211,242,0.2)] transition-all duration-300 group"
        >
        <!-- Зображення на всю картку -->
        <div class="absolute inset-0 w-full h-full bg-black/20">
          <img :src="project.image" :alt="project.title" class="w-full h-full object-cover" />
        </div>

        <!-- Позначка категорії (Graphic design) -->
        <div class="absolute top-4 left-4 z-20">
          <span class="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[#00B8DB4D] bg-[#001A4D]/80 text-[#00D3F2] text-[10px] font-bold uppercase tracking-widest backdrop-blur-md shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
            {{ project.category || 'Graphic design' }}
          </span>
        </div>

        <!-- Темний градієнт знизу для чіткості тексту -->
        <div class="absolute inset-0 bg-gradient-to-t from-[#001A4F] via-[#001A4F]/50 to-transparent opacity-100 pointer-events-none"></div>
        
        <!-- Текст, що лежить поверх картинки знизу -->
        <div class="absolute bottom-0 left-0 w-full p-6 z-10 flex flex-col justify-end">
          <h3 class="text-2xl font-bold text-white line-clamp-2 drop-shadow-lg mb-2" title="project.title">
            {{ project.title }}
          </h3>
          
          <div class="flex justify-between items-center group/btn">
            <p class="text-sm text-white/80 drop-shadow-md">{{ project.date }}</p>
            
            <button 
              @click="openPopup(project)"
              class="
                inline-flex h-10 px-6 cursor-pointer items-center justify-center 
                rounded-full border border-[var(--color-button-purple)] bg-[#001A4D73] 
                text-[var(--color-button-purple)] backdrop-blur-[10px] transition-all 
                duration-300 ease-in hover:-translate-y-1 hover:bg-[#001A4DA6] 
                hover:shadow-[0_0_15px_3px_rgba(168,85,247,0.35)] text-sm font-semibold
              "
            >
              Read more
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Pagination Controls -->
    <div v-if="totalPages > 1" class="flex justify-center items-center gap-3 mt-12 mb-8">
      <button 
        @click="goToPage(currentPage - 1)" 
        :disabled="currentPage === 1"
        class="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--color-block-stroke)] bg-[rgba(255,255,255,0.05)] text-[#00D3F2] backdrop-blur-[10px] transition-all hover:-translate-y-1 hover:bg-[#00D3F2] hover:text-[#001A4D] hover:shadow-[0_0_15px_rgba(0,211,242,0.5)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:-translate-y-0 disabled:hover:bg-[rgba(255,255,255,0.05)] disabled:hover:text-[#00D3F2] disabled:hover:shadow-none"
      >
        &#8592;
      </button>
      
      <button 
        v-for="page in totalPages" 
        :key="page"
        @click="goToPage(page)"
        :class="[
          'w-10 h-10 rounded-full flex items-center justify-center border transition-all text-sm font-bold backdrop-blur-[10px] hover:-translate-y-1',
          currentPage === page 
            ? 'bg-[#00D3F2] border-[#00D3F2] text-[#001A4D] shadow-[0_0_15px_rgba(0,211,242,0.5)] hover:-translate-y-0' 
            : 'border-[var(--color-block-stroke)] bg-[rgba(255,255,255,0.05)] text-[#00D3F2] hover:bg-[#00D3F2] hover:text-[#001A4D] hover:shadow-[0_0_15px_rgba(0,211,242,0.5)]'
        ]"
      >
        {{ page }}
      </button>

      <button 
        @click="goToPage(currentPage + 1)" 
        :disabled="currentPage === totalPages"
        class="w-10 h-10 rounded-full flex items-center justify-center border border-[var(--color-block-stroke)] bg-[rgba(255,255,255,0.05)] text-[#00D3F2] backdrop-blur-[10px] transition-all hover:-translate-y-1 hover:bg-[#00D3F2] hover:text-[#001A4D] hover:shadow-[0_0_15px_rgba(0,211,242,0.5)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:-translate-y-0 disabled:hover:bg-[rgba(255,255,255,0.05)] disabled:hover:text-[#00D3F2] disabled:hover:shadow-none"
      >
        &#8594;
      </button>
    </div>
    </div>

    <div v-if="selectedProject" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#001A4D]/80 backdrop-blur-md" @click.self="closePopup">
      <div class="bg-[#001A4D] max-w-5xl w-full max-h-[90vh] rounded-[24px] sm:rounded-[32px] overflow-y-auto overflow-x-hidden md:overflow-hidden flex flex-col md:flex-row shadow-[0_0_40px_rgba(0,211,242,0.2)] border-2 border-[#00B8DB4D] relative">
        
        <!-- Change the position of the close button: absolute and on top for all devices like on the desktop, plus it is guaranteed to be round -->
        <button @click="closePopup" class="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 flex shrink-0 items-center justify-center rounded-full border border-[#00B8DB4D] bg-[rgba(255,255,255,0.05)] text-[#00D3F2] backdrop-blur-[10px] hover:-translate-y-1 hover:bg-[#00D3F2] hover:text-[#001A4D] hover:shadow-[0_0_15px_rgba(0,211,242,0.5)] transition-all duration-300 z-[60] leading-none pb-1 box-border shadow-md">
          ✕
        </button>

        <!-- Top padding for mobile version (10px) so it doesn't overlap the button, min-h-0 to prevent unnecessary scrolling on the imageі -->
        <div class="w-full md:w-5/12 h-[45vh] md:h-auto min-h-[300px] pt-[10px] md:pt-0 relative bg-transparent flex flex-col items-center justify-center shrink-0 mt-0">
          <template v-if="Array.isArray(selectedProject.fullImage)">
            <div class="absolute inset-0 w-full h-full flex flex-col gap-4 p-4 md:p-6 md:pr-2 overflow-hidden items-center justify-center">
              <img 
                v-for="(img, idx) in selectedProject.fullImage"
                :key="idx"
                :src="img" 
                :class="[
                  'w-full z-0 drop-shadow-2xl cursor-zoom-in transition-transform duration-300 hover:scale-[1.03] mx-auto',
                  idx === 0 ? 'h-[35%] object-cover object-center' : 'flex-1 min-h-0 object-cover object-center'
                ]" 
                @click="openZoom(img)"
                alt="Click to zoom"
              />
            </div>
          </template>
          <template v-else>
            <div class="relative w-full h-full p-4 md:p-6 md:pr-2 flex flex-col items-center justify-center">
              <img 
                :src="selectedProject.fullImage" 
                :class="[
                  'w-full object-contain z-0 drop-shadow-2xl cursor-zoom-in transition-transform duration-300 hover:scale-[1.03]',
                  selectedProject.id === 5 ? 'max-h-[82%]' : (selectedProject.websiteLink ? 'max-h-[75%]' : 'max-h-[95%]')
                ]" 
                @click="openZoom(selectedProject.fullImage)"
                alt="Click to zoom"
              />
              <div v-if="selectedProject.websiteLink" class="mt-8 z-20 w-full text-left pl-2">
                <p class="text-white/90 text-base bg-[#001A4D]/80 backdrop-blur-md px-5 py-2.5 rounded-full border border-[var(--color-button-purple)] inline-block">
                  Link to the website page <a :href="selectedProject.websiteLink" target="_blank" rel="noopener noreferrer" class="text-[#00D3F2] font-semibold underline hover:text-[var(--color-button-purple)] transition-colors">here</a>
                </p>
              </div>
            </div>
          </template>
        </div>

        <div class="w-full md:w-7/12 p-6 md:py-12 md:pr-12 md:pl-2 flex flex-col justify-center relative bg-transparent">
          
          <h2 class="text-2xl md:text-3xl font-bold text-white mb-4 md:mb-6 drop-shadow-lg pr-8 md:pr-0">
            <span class="text-lg md:text-xl font-bold text-[#00D3F2]">Name:</span> {{ selectedProject.title }}
          </h2>
          <h3 class="text-lg md:text-xl font-bold text-[#00D3F2] mb-2">Aim:</h3>
          <p class="text-white/90 text-sm md:text-base text-justify mb-6 md:mb-8 leading-relaxed">{{ selectedProject.description }}</p>
          
          <div class="border-t border-[#00B8DB4D] pt-5 md:pt-6 flex flex-col sm:flex-row justify-between gap-4 md:items-center">
            
            <div class="flex flex-row items-center gap-2 md:gap-3 w-full md:w-auto overflow-hidden">
              <span class="text-lg md:text-xl font-bold text-[#00D3F2] shrink-0">Tools:</span>
                <div class="flex items-center gap-2 flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible w-full whitespace-nowrap" style="scrollbar-width: none; -ms-overflow-style: none;">
                <span 
                  v-for="(tool, index) in selectedProject.software" 
                  :key="index"
                  class="inline-flex h-8 md:h-10 px-4 md:px-6 items-center justify-center rounded-full border border-[#00D3F2B3] bg-[#001A4D73] text-[#00D3F2] text-xs md:text-sm font-semibold shadow-[0_0_10px_rgba(0,211,242,0.15)] flex-grow-0 shrink-0"
                >
                  {{ tool }}
                </span>
              </div>
            </div>

            <span class="text-white/80 text-sm font-medium tracking-wide shrink-0">{{ selectedProject.date }}</span>
          </div>
        </div>
      </div>
    </div>
    <div v-if="isZoomed && zoomedImage" class="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm cursor-zoom-out p-4" @click="isZoomed = false; zoomedImage = null">
      <img :src="zoomedImage" class="max-w-full max-h-full object-contain" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { projects } from '../../../modules/projects.js';

const selectedProject = ref(null);
const isZoomed = ref(false);
const zoomedImage = ref(null);

const currentPage = ref(1);
const itemsPerPage = 6;

const paginatedProjects = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  return projects.slice(start, end);
});

const totalPages = computed(() => {
  return Math.ceil(projects.length / itemsPerPage);
});

const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

const openPopup = (project) => {
  selectedProject.value = project;
  document.body.style.overflow = 'hidden'; // Заборонити прокрутку сторінки
};

const openZoom = (imgSrc) => {
  zoomedImage.value = imgSrc;
  isZoomed.value = true;
};

const closePopup = () => {
  selectedProject.value = null;
  isZoomed.value = false;
  zoomedImage.value = null;
  document.body.style.overflow = 'auto';
};
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.1); 
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(0, 211, 242, 0.3); 
  border-radius: 10px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 211, 242, 0.6); 
}
</style>