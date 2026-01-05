<script setup>
import { Coffee, Code2, Zap } from 'lucide-vue-next';

const scrollToSection = (id) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};
</script>

<template>
  <section id="accueil" class="min-h-screen bg-[#F5F5DC] binary-pattern pt-24 flex items-center">
    <div class="container mx-auto px-4 py-20">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <div class="inline-block px-4 py-2 bg-[#4FC3F7] bg-opacity-10 rounded-lg mb-4">
            <span class="text-[#3E2723] font-mono text-sm">
              &lt;developer location="Douala, CM" /&gt;
            </span>
          </div>

          <h1 class="text-5xl md:text-6xl font-bold text-[#3E2723] leading-tight font-sans">
            NINJA CODEUR
            <span class="block text-3xl md:text-4xl mt-2 text-[#4FC3F7]">
              Votre Expert Dev à Douala
            </span>
          </h1>

          <p class="text-xl text-[#3E2723] font-semibold">
            Efficacité de Ninja, Précision de Code, Énergie de Café.
          </p>

          <p class="text-lg text-[#3E2723] opacity-90">
            Développement web moderne, applications mobiles performantes, et solutions logicielles sur mesure.
            Transformons vos idées en réalité digitale avec expertise et passion.
          </p>

          <div class="flex flex-wrap gap-4 pt-4">
            <button
                @click="scrollToSection('contact')"
                class="bg-[#4FC3F7] text-white px-8 py-4 rounded-lg hover:bg-[#3DB8E8] transition-all transform hover:scale-105 font-bold text-lg shadow-lg"
            >
              DÉMARREZ VOTRE PROJET
            </button>
            <button
                @click="scrollToSection('projets')"
                class="bg-white text-[#3E2723] border-2 border-[#3E2723] px-8 py-4 rounded-lg hover:bg-[#3E2723] hover:text-white transition-all transform hover:scale-105 font-bold text-lg"
            >
              Voir Mes Projets
            </button>
          </div>

          <div class="flex items-center gap-6 pt-6">
            <div class="flex items-center gap-2">
              <Code2 class="w-6 h-6 text-[#4FC3F7]" />
              <span class="text-[#3E2723] font-semibold">Clean Code</span>
            </div>
            <div class="flex items-center gap-2">
              <Coffee class="w-6 h-6 text-[#4FC3F7]" />
              <span class="text-[#3E2723] font-semibold">Coffee Powered</span>
            </div>
            <div class="flex items-center gap-2">
              <Zap class="w-6 h-6 text-[#4FC3F7]" />
              <span class="text-[#3E2723] font-semibold">Fast Delivery</span>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="bg-gradient-to-br from-[#4FC3F7] to-[#3E2723] rounded-2xl p-8 shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div class="bg-[#1A1A1B] rounded-lg p-6 text-[#4FC3F7] font-mono text-sm md:text-base overflow-x-auto">
              <div class="mb-4">
                <span class="text-gray-500">// Ninja Codeur Philosophy</span>
              </div>
              <div class="space-y-2">
                <div><span class="text-purple-400">const</span> developer = {</div>
                <div class="ml-4">name: <span class="text-green-400">"Ninja Codeur"</span>,</div>
                <div class="ml-4">location: <span class="text-green-400">"Douala, Cameroun"</span>,</div>
                <div class="ml-4">skills: [</div>
                <div class="ml-8"><span class="text-green-400">"Web Development"</span>,</div>
                <div class="ml-8"><span class="text-green-400">"Mobile Apps"</span>,</div>
                <div class="ml-8"><span class="text-green-400">"Software Solutions"</span></div>
                <div class="ml-4">],</div>
                <div class="ml-4">passion: <span class="text-green-400">"Coffee & Code"</span>,</div>
                <div class="ml-4">mission: <span class="text-green-400">"Excellence digitale"</span></div>
                <div>};</div>
              </div>
            </div>

            <div class="mt-6 flex items-center justify-center gap-4">
              <Coffee class="w-16 h-16 text-white animate-pulse" />
              <span class="text-4xl text-white font-bold">+</span>
              <Code2 class="w-16 h-16 text-white animate-pulse" style="animation-delay: 0.5s" />
            </div>
          </div>

          <div class="absolute -top-4 -right-4 w-24 h-24 bg-[#4FC3F7] rounded-full opacity-20 animate-pulse"></div>
          <div class="absolute -bottom-4 -left-4 w-32 h-32 bg-[#3E2723] rounded-full opacity-10 animate-pulse" style="animation-delay: 1s"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Tu peux ajouter ici ton animation binary-pattern si elle n'est pas dans ton CSS global */
.binary-pattern {
  background-image: radial-gradient(#3e272311 1px, transparent 1px);
  background-size: 20px 20px;
}
</style>