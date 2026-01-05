<script setup>
import { ExternalLink, Code } from 'lucide-vue-next';

const projects = [
  {
    title: 'E-Commerce Platform',
    description: 'Plateforme de vente en ligne complète avec gestion des stocks, paiement sécurisé et dashboard administrateur.',
    image: 'https://images.pexels.com/photos/34577/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Vue 3', 'Node.js', 'PostgreSQL'],
    category: 'Web Development'
  },
  {
    title: 'Mobile Banking App',
    description: 'Application mobile bancaire avec transferts instantanés, gestion de comptes et notifications en temps réel.',
    image: 'https://images.pexels.com/photos/4968630/pexels-photo-4968630.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['React Native', 'Firebase', 'Stripe'],
    category: 'Mobile App'
  },
  {
    title: 'Restaurant Management',
    description: 'Système de gestion complet pour restaurants à Douala : commandes en ligne, réservations et analytics.',
    image: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Vue.js', 'Express', 'MongoDB'],
    category: 'Web Development'
  },
  {
    title: 'Fitness Tracking App',
    description: 'Application de suivi fitness avec programmes d\'entraînement personnalisés et tracking des progrès.',
    image: 'https://images.pexels.com/photos/4162438/pexels-photo-4162438.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Capacitor', 'TypeScript', 'AWS'],
    category: 'Mobile App'
  },
  {
    title: 'Real Estate Portal',
    description: 'Portail immobilier avec recherche avancée, visites virtuelles et système de matching intelligent.',
    image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Vue.js', 'Python', 'PostgreSQL'],
    category: 'Web Development'
  },
  {
    title: 'Educational Platform',
    description: 'Plateforme d\'apprentissage en ligne avec cours vidéo, quizz interactifs et certification.',
    image: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800',
    tech: ['Nuxt.js', 'Node.js', 'Redis'],
    category: 'Web Development'
  }
];

const scrollToContact = () => {
  const element = document.getElementById('contact');
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <section id="projets" class="py-20 bg-white">
    <div class="container mx-auto px-4">

      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-[#4FC3F7] text-6xl font-bold opacity-20">忍</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4 font-sans">
          MES PROJETS ACCOMPLIS
        </h2>
        <div class="w-24 h-1 bg-[#4FC3F7] mx-auto mb-6"></div>
        <p class="text-lg text-[#3E2723] opacity-80 max-w-2xl mx-auto font-medium">
          Une sélection de réalisations qui démontrent mon expertise et ma passion pour le code.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
            v-for="(project, index) in projects"
            :key="index"
            class="group bg-[#F5F5DC] rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
        >
          <div class="relative overflow-hidden h-56">
            <img
                :src="project.image"
                :alt="project.title"
                class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-[#1A1A1B] via-transparent to-transparent opacity-60"></div>
            <div class="absolute top-4 right-4">
              <span class="bg-[#4FC3F7] text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {{ project.category }}
              </span>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-2xl font-bold text-[#3E2723] mb-3 font-sans">
              {{ project.title }}
            </h3>

            <p class="text-[#3E2723] opacity-80 mb-4 leading-relaxed text-sm">
              {{ project.description }}
            </p>

            <div class="flex flex-wrap gap-2 mb-4">
              <span
                  v-for="(tech, techIndex) in project.tech"
                  :key="techIndex"
                  class="px-3 py-1 bg-white text-[#3E2723] text-xs rounded-full border border-[#4FC3F7] font-mono font-semibold"
              >
                {{ tech }}
              </span>
            </div>

            <div class="flex gap-4 pt-4 border-t border-[#3E2723] border-opacity-20">
              <button class="flex items-center gap-2 text-[#4FC3F7] hover:text-[#3DB8E8] transition-colors font-bold text-sm">
                <ExternalLink class="w-4 h-4" />
                Voir le projet
              </button>
              <button class="flex items-center gap-2 text-[#3E2723] hover:text-[#4FC3F7] transition-colors font-bold text-sm">
                <Code class="w-4 h-4" />
                Détails
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="text-center mt-12">
        <p class="text-[#3E2723] text-lg mb-6 font-medium">
          Envie de voir plus de réalisations ?
        </p>
        <button
            @click="scrollToContact"
            class="bg-[#3E2723] text-white px-8 py-4 rounded-lg hover:bg-[#1A1A1B] transition-all transform hover:scale-105 font-bold text-lg shadow-lg"
        >
          Discutons de Votre Projet
        </button>
      </div>
    </div>
  </section>
</template>