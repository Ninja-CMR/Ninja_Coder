<script setup>
import { ref } from 'vue';
import { Coffee, Menu, X } from 'lucide-vue-next';

const isMenuOpen = ref(false);

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
    isMenuOpen.value = false;
  }
};
</script>

<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-[#F5F5DC] shadow-md transition-all duration-300">
    <nav class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center space-x-2">
          <Coffee class="w-8 h-8 text-[#3E2723]" :stroke-width="2" />
          <span class="text-2xl font-bold text-[#3E2723] font-['Montserrat']">
            NINJA CODEUR
          </span>
        </div>

        <div class="hidden md:flex items-center space-x-8">
          <button @click="scrollToSection('accueil')" class="text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold">
            Accueil
          </button>
          <button @click="scrollToSection('missions')" class="text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold">
            Services
          </button>
          <button @click="scrollToSection('ninja')" class="text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold">
            À Propos
          </button>
          <button @click="scrollToSection('projets')" class="text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold">
            Portfolio
          </button>
          <button @click="scrollToSection('temoignages')" class="text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold">
            Témoignages
          </button>
          <button
              @click="scrollToSection('contact')"
              class="bg-[#4FC3F7] text-white px-6 py-2 rounded-lg hover:bg-[#3DB8E8] transition-all transform hover:scale-105 font-bold"
          >
            Contact
          </button>
        </div>

        <button class="md:hidden text-[#3E2723]" @click="isMenuOpen = !isMenuOpen">
          <X v-if="isMenuOpen" :size="28" />
          <Menu v-else :size="28" />
        </button>
      </div>

      <div v-if="isMenuOpen" class="md:hidden mt-4 space-y-3 pb-4">
        <button @click="scrollToSection('accueil')" class="block w-full text-left text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold py-2">
          Accueil
        </button>
        <button @click="scrollToSection('missions')" class="block w-full text-left text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold py-2">
          Services
        </button>
        <button @click="scrollToSection('ninja')" class="block w-full text-left text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold py-2">
          À Propos
        </button>
        <button @click="scrollToSection('projets')" class="block w-full text-left text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold py-2">
          Portfolio
        </button>
        <button @click="scrollToSection('temoignages')" class="block w-full text-left text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-semibold py-2">
          Témoignages
        </button>
        <button
            @click="scrollToSection('contact')"
            class="block w-full bg-[#4FC3F7] text-white px-6 py-2 rounded-lg hover:bg-[#3DB8E8] transition-all font-bold text-center"
        >
          Contact
        </button>
      </div>
    </nav>
  </header>
</template>