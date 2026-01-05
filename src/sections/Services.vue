<script setup>
import {
  Code,
  Smartphone,
  Cog,
  Lightbulb,
  Database,
  Palette,
  Terminal
} from 'lucide-vue-next';

const services = [
  {
    icon: Code,
    title: 'Expertise Frontend Vue.js',
    description: 'Développement d\'interfaces ultra-réactives avec Vue 3 (Composition API). Performance optimisée, Pinia pour le state management, et intégration fluide de Vite.',
    tech: ['Vue 3', 'Vite', 'Pinia', 'Tailwind']
  },
  {
    icon: Smartphone,
    title: 'Applications Mobiles',
    description: 'Création d\'applications mobiles hybrides performantes. Une seule base de code pour iOS et Android avec une expérience utilisateur fluide.',
    tech: ['Capacitor', 'Ionic', 'Mobile UI']
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Conception d\'interfaces intuitives sur Figma. Prototypage rapide et création de Design Systems cohérents pour vos projets web et mobiles.',
    tech: ['Figma', 'Prototypage', 'UX Research']
  },
  {
    icon: Database,
    title: 'Intégration Backend & API',
    description: 'Consommation et intégration d\'APIs REST ou GraphQL. Gestion de données complexes et authentification sécurisée pour vos applications.',
    tech: ['Axios', 'REST API', 'Supabase']
  },
  {
    icon: Terminal,
    title: 'Développement Web CMS',
    description: 'Mise en place de sites web administrables et sur mesure, optimisés pour le SEO et la vitesse de chargement à Douala et ailleurs.',
    tech: ['WordPress', 'Headless CMS', 'SEO']
  },
  {
    icon: Lightbulb,
    title: 'Consulting & Audit',
    description: 'Audit de performance de vos sites existants, conseil en architecture logicielle et accompagnement technique pour vos startups.',
    tech: ['Audit Tech', 'Stratégie', 'Agilité']
  }
];
</script>

<template>
  <section id="missions" class="py-20 bg-white">
    <div class="container mx-auto px-4">

      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-[#4FC3F7] text-6xl font-bold opacity-20">忍</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4 font-sans">
          MES MISSIONS DE DÉVELOPPEMENT
        </h2>
        <div class="w-24 h-1 bg-[#4FC3F7] mx-auto mb-6"></div>
        <p class="text-lg text-[#3E2723] opacity-80 max-w-2xl mx-auto font-medium">
          Du pixel-perfect au code robuste, des solutions pour propulser votre présence digitale.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
            v-for="(service, index) in services"
            :key="index"
            class="bg-[#F5F5DC] p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-transparent hover:border-[#4FC3F7] group"
        >
          <div class="mb-6">
            <div class="w-16 h-16 bg-[#4FC3F7] bg-opacity-10 rounded-lg flex items-center justify-center group-hover:bg-[#4FC3F7] transition-colors">
              <component
                  :is="service.icon"
                  class="w-8 h-8 text-[#3E2723] group-hover:text-white transition-colors"
                  :stroke-width="2"
              />
            </div>
          </div>

          <h3 class="text-2xl font-bold text-[#3E2723] mb-4 font-sans">
            {{ service.title }}
          </h3>

          <p class="text-[#3E2723] opacity-80 mb-6 leading-relaxed">
            {{ service.description }}
          </p>

          <div class="flex flex-wrap gap-2">
            <span
                v-for="(tech, techIndex) in service.tech"
                :key="techIndex"
                class="px-3 py-1 bg-white text-[#3E2723] text-xs rounded-full border border-[#4FC3F7] font-mono font-semibold"
            >
              {{ tech }}
            </span>
          </div>

          <div class="mt-6 pt-6 border-t border-[#3E2723] border-opacity-20">
            <button class="text-[#4FC3F7] font-bold hover:text-[#3DB8E8] transition-all flex items-center group-hover:translate-x-2">
              En savoir plus
              <span class="ml-2">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Ajoute ici ta classe coffee-stain si tu souhaites un effet de tache de café en fond */
</style>