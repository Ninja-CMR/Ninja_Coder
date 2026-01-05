<script setup>
import {
  Coffee,
  Code2,
  MapPin,
  Award,
  Rocket,
  Heart
} from 'lucide-vue-next';

const skills = [
  '忍 JavaScript / TypeScript',
  '忍 Vue.js 3 / Pinia',
  '忍 Vite / Tailwind CSS',
  '忍 Mobile Dev (Capacitor)',
  '忍 UI/UX Design (Figma)',
  '忍 Architecture Frontend'
];

const stats = [
  { icon: Award, value: '50+', label: 'Projets Réalisés' },
  { icon: Coffee, value: '1000+', label: 'Cafés Consommés' },
  { icon: Code2, value: '100K+', label: 'Lignes de Code' },
  { icon: Heart, value: '100%', label: 'Satisfaction Client' }
];

const scrollToContact = () => {
  const element = document.getElementById('contact');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <section id="ninja" class="py-20 bg-[#F5F5DC] binary-pattern">
    <div class="container mx-auto px-4">

      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-[#4FC3F7] text-6xl font-bold opacity-20">忍</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4 font-sans">
          QUI EST LE NINJA CODEUR ?
        </h2>
        <div class="w-24 h-1 bg-[#4FC3F7] mx-auto"></div>
      </div>

      <div class="grid md:grid-cols-2 gap-12 items-center mb-16">
        <div class="relative">
          <div class="bg-gradient-to-br from-[#3E2723] to-[#4FC3F7] rounded-2xl p-8 shadow-2xl">
            <div class="bg-[#1A1A1B] rounded-lg aspect-square flex items-center justify-center relative overflow-hidden">
              <div class="absolute inset-0 bg-gradient-to-br from-[#4FC3F7] to-[#3E2723] opacity-20"></div>
              <div class="relative z-10 text-center">
                <Coffee class="w-32 h-32 text-[#4FC3F7] mb-4 mx-auto" :stroke-width="1.5" />
                <Code2 class="w-32 h-32 text-white mb-4 mx-auto" :stroke-width="1.5" />
                <div class="text-6xl font-bold text-white font-sans">忍</div>
              </div>
            </div>
          </div>
          <div class="absolute -bottom-4 -right-4 w-24 h-24 bg-[#4FC3F7] rounded-full opacity-30 animate-pulse"></div>
          <div class="absolute -top-4 -left-4 w-32 h-32 bg-[#3E2723] rounded-full opacity-10 animate-pulse" style="animation-delay: 1s"></div>
        </div>

        <div class="space-y-6">
          <div class="flex items-center gap-3 text-[#4FC3F7]">
            <MapPin class="w-6 h-6" />
            <span class="text-lg font-semibold">Basé à Douala, Cameroun</span>
          </div>

          <p class="text-lg text-[#3E2723] leading-relaxed font-medium">
            Passionné par le <span class="font-bold text-[#4FC3F7]">code</span> et le <span class="font-bold text-[#4FC3F7]">café</span>,
            je suis un développeur freelance qui combine la précision d'un ninja avec la créativité d'un artiste digital.
            Chaque ligne de code est écrite avec soin, chaque projet est une nouvelle aventure.
          </p>

          <p class="text-lg text-[#3E2723] leading-relaxed">
            Mon approche unique allie <span class="font-bold">efficacité</span>, <span class="font-bold">innovation</span> et
            <span class="font-bold">attention aux détails</span>. Je ne me contente pas de développer des applications,
            je crée des expériences digitales qui transforment vos idées en succès mesurables.
          </p>

          <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-[#4FC3F7]">
            <p class="text-[#3E2723] italic text-lg">
              "Coffee & Code n'est pas seulement ma philosophie de travail, c'est ma vision d'un espace où
              développeurs et entrepreneurs se rencontrent autour d'un café pour créer l'avenir digital de l'Afrique."
            </p>
          </div>

          <div class="space-y-3 pt-4">
            <h3 class="text-2xl font-bold text-[#3E2723] mb-4 font-sans">
              Compétences Clés
            </h3>
            <div class="grid grid-cols-2 gap-3">
              <div v-for="(skill, index) in skills" :key="index" class="flex items-center gap-2 text-[#3E2723]">
                <span class="text-lg font-medium">{{ skill }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div v-for="(stat, index) in stats" :key="index" class="bg-white p-6 rounded-xl shadow-lg text-center hover:shadow-2xl transition-all">
          <component :is="stat.icon" class="w-12 h-12 text-[#4FC3F7] mx-auto mb-3" />
          <div class="text-4xl font-bold text-[#3E2723] mb-2 font-sans">{{ stat.value }}</div>
          <div class="text-[#3E2723] opacity-80 font-semibold">{{ stat.label }}</div>
        </div>
      </div>

      <div class="text-center mt-12">
        <button
            @click="scrollToContact"
            class="bg-[#4FC3F7] text-white px-8 py-4 rounded-lg hover:bg-[#3DB8E8] transition-all transform hover:scale-105 font-bold text-lg shadow-lg inline-flex items-center gap-2"
        >
          <Rocket class="w-5 h-5" />
          Collaborons Ensemble
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.binary-pattern {
  background-image: radial-gradient(#3e272311 1px, transparent 1px);
  background-size: 20px 20px;
}
</style>