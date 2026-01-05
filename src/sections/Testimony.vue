<script setup>
import { ref } from 'vue';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-vue-next';

const testimonials = [
  {
    name: 'Marie Kouam',
    company: 'CEO, TechStart Douala',
    text: 'Ninja Codeur a transformé notre vision en une plateforme e-commerce exceptionnelle. Son professionnalisme et sa maîtrise technique sont remarquables. Le projet a été livré avant la deadline et dépasse nos attentes.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Jean-Pierre Nkolo',
    company: 'Fondateur, FinanceApp',
    text: 'Un vrai ninja du code ! Notre application mobile est fluide, sécurisée et nos utilisateurs l\'adorent. La communication était claire et le suivi impeccable tout au long du projet.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Aminata Diallo',
    company: 'Directrice, Restaurant Le Saveur',
    text: 'Le système de gestion développé a révolutionné notre restaurant. Les commandes en ligne fonctionnent parfaitement et l\'interface d\'administration est intuitive. Excellent travail !',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Paul Mbida',
    company: 'Manager, FitLife Gym',
    text: 'Notre application fitness est devenue un vrai succès grâce à Ninja Codeur. Les fonctionnalités sont innovantes et l\'expérience utilisateur est exceptionnelle. Je recommande vivement !',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Sarah Ekani',
    company: 'CEO, EduLearn Platform',
    text: 'Collaboration parfaite du début à la fin. Notre plateforme éducative est robuste, scalable et nos étudiants apprécient énormément l\'interface. Un développeur de talent !',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200'
  },
  {
    name: 'Thomas Bekolo',
    company: 'Directeur, ImmoPlus',
    text: 'Le portail immobilier développé a augmenté nos conversions de 40%. Les fonctionnalités de recherche sont puissantes et le design est moderne. Résultats au-delà de nos espérances.',
    rating: 5,
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200'
  }
];

const currentIndex = ref(0);

const nextTestimonial = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.length;
};

const prevTestimonial = () => {
  currentIndex.value = (currentIndex.value - 1 + testimonials.length) % testimonials.length;
};

const goToTestimonial = (index) => {
  currentIndex.value = index;
};
</script>

<template>
  <section id="temoignages" class="py-20 bg-[#F5F5DC] binary-pattern">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16">
        <div class="inline-block mb-4">
          <span class="text-[#4FC3F7] text-6xl font-bold opacity-20">忍</span>
        </div>
        <h2 class="text-4xl md:text-5xl font-bold text-[#3E2723] mb-4 font-sans uppercase">
          Ce que disent mes clients
        </h2>
        <div class="w-24 h-1 bg-[#4FC3F7] mx-auto mb-6"></div>
        <p class="text-lg text-[#3E2723] opacity-80 max-w-2xl mx-auto font-medium">
          La satisfaction client est ma priorité. Découvrez leurs témoignages à travers le Cameroun.
        </p>
      </div>

      <div class="max-w-4xl mx-auto relative">
        <div class="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden">
          <Quote class="absolute top-4 left-4 w-16 h-16 text-[#4FC3F7] opacity-10" />

          <div class="flex flex-col md:flex-row items-center gap-8 mb-8">
            <img
                :src="testimonials[currentIndex].avatar"
                :alt="testimonials[currentIndex].name"
                class="w-24 h-24 rounded-full object-cover border-4 border-[#4FC3F7] shadow-lg"
            />

            <div class="text-center md:text-left">
              <div class="flex justify-center md:justify-start gap-1 mb-2">
                <Star
                    v-for="i in testimonials[currentIndex].rating"
                    :key="i"
                    class="w-5 h-5 fill-[#4FC3F7] text-[#4FC3F7]"
                />
              </div>
              <h3 class="text-2xl font-bold text-[#3E2723] font-sans">
                {{ testimonials[currentIndex].name }}
              </h3>
              <p class="text-[#4FC3F7] font-semibold">
                {{ testimonials[currentIndex].company }}
              </p>
            </div>
          </div>

          <p class="text-[#3E2723] text-lg leading-relaxed italic mb-8">
            "{{ testimonials[currentIndex].text }}"
          </p>

          <div class="flex justify-between items-center">
            <button
                @click="prevTestimonial"
                class="bg-[#4FC3F7] text-white w-12 h-12 rounded-full hover:bg-[#3DB8E8] transition-colors flex items-center justify-center shadow-lg"
            >
              <ChevronLeft class="w-6 h-6" />
            </button>

            <div class="flex gap-2">
              <button
                  v-for="(_, index) in testimonials"
                  :key="index"
                  @click="goToTestimonial(index)"
                  :class="[
                  'h-3 rounded-full transition-all duration-300',
                  index === currentIndex ? 'bg-[#4FC3F7] w-8' : 'bg-[#3E2723] opacity-30 w-3'
                ]"
              />
            </div>

            <button
                @click="nextTestimonial"
                class="bg-[#4FC3F7] text-white w-12 h-12 rounded-full hover:bg-[#3DB8E8] transition-colors flex items-center justify-center shadow-lg"
            >
              <ChevronRight class="w-6 h-6" />
            </button>
          </div>
        </div>

        <div class="grid md:grid-cols-3 gap-6 mt-12">
          <div
              v-for="(testimonial, index) in testimonials.slice(0, 3)"
              :key="index"
              @click="goToTestimonial(index)"
              class="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all cursor-pointer border-t-4 border-transparent hover:border-[#4FC3F7]"
          >
            <div class="flex items-center gap-3 mb-4">
              <img
                  :src="testimonial.avatar"
                  :alt="testimonial.name"
                  class="w-12 h-12 rounded-full object-cover border-2 border-[#4FC3F7]"
              />
              <div>
                <h4 class="font-bold text-[#3E2723] text-sm">{{ testimonial.name }}</h4>
                <div class="flex gap-1">
                  <Star v-for="i in testimonial.rating" :key="i" class="w-3 h-3 fill-[#4FC3F7] text-[#4FC3F7]" />
                </div>
              </div>
            </div>
            <p class="text-[#3E2723] text-xs line-clamp-3 italic">
              "{{ testimonial.text }}"
            </p>
          </div>
        </div>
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