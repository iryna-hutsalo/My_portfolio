<template>
  <section class="max-w-[1200px] mx-auto p-4 md:p-8">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
      
      <div class="md:col-span-1 p-0 md:p-8">
        
        <div class="flex flex-row md:flex-col items-center md:items-start gap-4 sm:gap-8 mb-5 md:mb-0">
          
          <div class="w-1/2 md:w-64 aspect-square rounded-xl overflow-hidden border-2 border-[#00D3F2] shadow-[0_0_15px_rgba(0,211,242,0.4)] flex-shrink-0">
            <a href="https://www.linkedin.com/in/iryna-hutsalo/" target="_blank" rel="noopener noreferrer" class="block w-full h-full cursor-pointer hover:opacity-90 transition-opacity">
              <img src="@/assets/image/qr-code.png" alt="QR Code" class="w-full h-full object-cover bg-white" />
            </a>
          </div>

          <ul class="w-1/2 md:w-full flex flex-col gap-4 text-white">
  
  <li class="flex flex-row items-center gap-2 transition-colors hover:text-[#00D3F2]">
    <span class="font-bold text-[#00D3F2] text-sm md:text-lg">Phone:</span>
    <a href="tel:+4527519620" class="hover:underline text-xs sm:text-sm md:text-lg whitespace-nowrap">
      +45 27 51 96 20
    </a>
  </li>
  
  <li class="flex flex-row items-center gap-2 transition-colors hover:text-[#00D3F2]">
    <span class="font-bold text-[#00D3F2] text-sm md:text-lg">Email:</span>
    <a href="mailto:hutsalo.i@gmail.com" class="hover:underline text-[10px] sm:text-sm md:text-lg truncate">
      hutsalo.i@gmail.com
    </a>
  </li>
  
  <li class="flex flex-row items-center gap-2 transition-colors hover:text-[#00D3F2]">
    <span class="font-bold text-[#00D3F2] text-sm md:text-lg shrink-0">GitHub:</span>
    <a href="https://github.com/iryna-hutsalo" target="_blank" rel="noopener noreferrer" class="hover:underline flex items-center gap-1 text-xs sm:text-sm md:text-lg whitespace-nowrap">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-github shrink-0"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
      irynahutsalo
    </a>
  </li>
</ul>
        </div>
      </div>

      <div class="md:col-start-2 md:col-span-2 w-full p-6 sm:p-10 rounded-2xl bg-white/5 border border-[#00B8DB4D] backdrop-blur-md">
        <h2 class="text-2xl sm:text-3xl font-bold text-white mb-6">Let's create something together</h2>
        
        <form @submit.prevent="sendMessage" class="flex flex-col gap-4">
          <div class="flex flex-col gap-2">
            <label for="name" class="font-medium text-gray-200">Name</label>
            <input 
              v-model="formData.name" 
              type="text" 
              id="name" 
              :class="['px-4 py-2.5 rounded-lg border border-[#00B8DB4D] placeholder-gray-400 focus:outline-none focus:border-[#00D3F2] focus:shadow-[0_0_10px_rgba(0,211,242,0.3)] transition-all', formData.name ? 'bg-white text-gray-900' : 'bg-white/10 text-white']"
              placeholder="Your name"
              required 
            />
          </div>

          <div class="flex flex-col gap-2">
            <label for="email" class="font-medium text-gray-200">Email</label>
            <input 
              v-model="formData.email" 
              type="email" 
              id="email" 
              :class="['px-4 py-2.5 rounded-lg border border-[#00B8DB4D] placeholder-gray-400 focus:outline-none focus:border-[#00D3F2] focus:shadow-[0_0_10px_rgba(0,211,242,0.3)] transition-all', formData.email ? 'bg-white text-gray-900' : 'bg-white/10 text-white']"
              placeholder="Your email"
              required 
            />
          </div>

          <div class="flex flex-col gap-2">
            <label for="message" class="font-medium text-gray-200">Message</label>
            <textarea 
              v-model="formData.message" 
              id="message" 
              rows="3" 
              :class="['px-4 py-2.5 rounded-lg border border-[#00B8DB4D] placeholder-gray-400 focus:outline-none focus:border-[#00D3F2] focus:shadow-[0_0_10px_rgba(0,211,242,0.3)] transition-all resize-none', formData.message ? 'bg-white text-gray-900' : 'bg-white/10 text-white']"
              placeholder="Your message"
              required
            ></textarea>
          </div>

          <button 
            type="submit" 
            :disabled="isSubmitting"
            class="
              inline-flex h-10 mt-2 px-6 cursor-pointer items-center justify-center 
              rounded-full border border-[var(--color-button-purple)] bg-[#001A4D73] 
              text-[var(--color-button-purple)] backdrop-blur-[10px] transition-all 
              duration-300 ease-in hover:-translate-y-1 hover:bg-[#001A4DA6] 
              hover:shadow-[0_0_15px_3px_rgba(168,85,247,0.35)] text-sm font-semibold
              self-end disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            {{ isSubmitting ? 'Sending...' : 'Send Message' }}
          </button>
          
          <p v-if="submitStatus === 'success'" class="text-[#00D3F2] font-medium text-right mt-2">
            Message sent successfully!
          </p>
          <p v-if="submitStatus === 'error'" class="text-red-400 font-medium text-right mt-2">
            Oops! There was a problem sending your message.
          </p>
        </form>
      </div>

    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue';

const formData = reactive({
  name: '',
  email: '',
  message: ''
});

const isSubmitting = ref(false);
const submitStatus = ref(null);

const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/hutsalo.i@gmail.com';

const sendMessage = async () => {
  isSubmitting.value = true;
  submitStatus.value = null;

  try {
    const response = await fetch(FORMSUBMIT_URL, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      submitStatus.value = 'success';
      formData.name = '';
      formData.email = '';
      formData.message = '';
    } else {
      submitStatus.value = 'error';
    }
  } catch (error) {
    submitStatus.value = 'error';
  } finally {
    isSubmitting.value = false;
    setTimeout(() => {
      submitStatus.value = null;
    }, 5000);
  }
};
</script>

<style scoped>
</style>