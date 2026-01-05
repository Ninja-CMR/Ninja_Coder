<script setup>
import { Coffee, Code2, Heart } from 'lucide-vue-next';

const currentYear = new Date().getFullYear();

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <footer class="bg-[#3E2723] text-white py-12">
    <div class="container mx-auto px-4">
      <div class="grid md:grid-cols-3 gap-8 mb-8">

        <div>
          <div class="flex items-center gap-2 mb-4">
            <Coffee class="w-8 h-8 text-[#4FC3F7]" />
            <span class="text-2xl font-bold font-sans tracking-tight">NINJA CODEUR</span>
          </div>
          <p class="text-gray-300 leading-relaxed font-medium">
            Développeur freelance passionné, basé à Douala.
            Créant des solutions digitales avec l'efficacité d'un ninja et l'énergie du café.
          </p>
        </div>

        <div>
          <h3 class="text-xl font-bold mb-4 font-sans text-[#4FC3F7]">Navigation Rapide</h3>
          <ul class="space-y-2">
            <li>
              <button @click="scrollToSection('accueil')" class="text-gray-300 hover:text-[#4FC3F7] transition-colors font-medium">
                Accueil
              </button>
            </li>
            <li>
              <button @click="scrollToSection('missions')" class="text-gray-300 hover:text-[#4FC3F7] transition-colors font-medium">
                Services
              </button>
            </li>
            <li>
              <button @click="scrollToSection('projets')" class="text-gray-300 hover:text-[#4FC3F7] transition-colors font-medium">
                Portfolio
              </button>
            </li>
            <li>
              <button @click="scrollToSection('contact')" class="text-gray-300 hover:text-[#4FC3F7] transition-colors font-medium">
                Contact
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-xl font-bold mb-4 font-sans text-[#4FC3F7]">Coffee & Code</h3>
          <p class="text-gray-300 leading-relaxed mb-4">
            Plus qu'une philosophie, c'est une vision d'un espace où le code et le café
            se rencontrent pour créer l'excellence digitale au Cameroun.
          </p>
          <div class="flex items-center gap-2 text-[#4FC3F7]">
            <Coffee class="w-6 h-6" />
            <span class="text-2xl font-bold">+</span>
            <Code2 class="w-6 h-6" />
            <span class="text-2xl font-bold">=</span>
            <Heart class="w-6 h-6 fill-current" />
          </div>
        </div>
      </div>

      <div class="border-t border-gray-600 pt-8">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4">
          <p class="text-gray-400 text-center md:text-left text-sm font-medium">
            © {{ currentYear }} Ninja Codeur. Fait avec
            <Heart class="inline w-4 h-4 text-[#4FC3F7] fill-current mx-1" />
            et beaucoup de café à Douala.
          </p>
          <div class="flex items-center gap-2 text-gray-400 text-sm">
            <span class="font-mono text-[#4FC3F7] font-bold">&lt;/&gt;</span>
            <span>Propulsé par <strong class="text-white">Vue.js 3 & Vite</strong></span>
          </div>
        </div>

        <div class="text-center mt-6">
          <span class="text-[#4FC3F7] text-4xl opacity-20 font-bold select-none">忍</span>
        </div>
      </div>
    </div>
  </footer>
</template>