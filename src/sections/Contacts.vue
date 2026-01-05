<script setup>
import { reactive, ref } from 'vue';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Github } from 'lucide-vue-next';
import { useWhatsApp } from '../composables/useWhatsApp'; // On utilise le composable créé précédemment

const { sendToWhatsApp } = useWhatsApp();

const formData = reactive({
  name: '',
  email: '',
  subject: '',
  message: ''
});

const isSubmitting = ref(false);
const showSuccess = ref(false);

const handleSubmit = async () => {
  isSubmitting.value = true;

  // On envoie vers WhatsApp
  sendToWhatsApp(formData);

  await new Promise(resolve => setTimeout(resolve, 800));

  isSubmitting.value = false;
  showSuccess.value = true;

  // Reset
  Object.assign(formData, { name: '', email: '', subject: '', message: '' });
  setTimeout(() => showSuccess.value = false, 5000);
};
</script>

<template>
  <section id="contact" class="py-20 bg-white">
    <div class="container mx-auto px-4">

      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-[#3E2723] mb-4 font-sans uppercase tracking-tight">
          Entrons en Contact
        </h2>
        <div class="w-20 h-1 bg-[#4FC3F7] mx-auto"></div>
      </div>

      <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">

        <div class="space-y-8">
          <div>
            <h3 class="text-2xl font-bold text-[#3E2723] mb-4">Mes Coordonnées</h3>
            <p class="text-gray-600 mb-8">
              Disponible pour de nouvelles opportunités en freelance à Douala ou en remote.
            </p>
          </div>

          <div class="space-y-6">
            <div class="flex items-center gap-4 p-4 bg-[#F5F5DC] rounded-xl border border-transparent hover:border-[#4FC3F7] transition-all">
              <div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#4FC3F7] shadow-sm">
                <Mail class="w-6 h-6" />
              </div>
              <div>
                <p class="text-xs text-gray-500 font-bold uppercase">Email</p>
                <a href="mailto:contact@ninjacodeur.cm" class="text-[#3E2723] font-semibold hover:text-[#4FC3F7]">
                  contact@ninjacodeur.cm
                </a>
              </div>
            </div>

            <div class="flex items-center gap-4 p-4 bg-[#F5F5DC] rounded-xl border border-transparent hover:border-[#4FC3F7] transition-all">
              <div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#4FC3F7] shadow-sm">
                <Phone class="w-6 h-6" />
              </div>
              <div>
                <p class="text-xs text-gray-500 font-bold uppercase">Téléphone / WhatsApp</p>
                <a href="tel:+237670000000" class="text-[#3E2723] font-semibold hover:text-[#4FC3F7]">
                  +237 6 70 00 00 00
                </a>
              </div>
            </div>

            <div class="flex items-center gap-4 p-4 bg-[#F5F5DC] rounded-xl">
              <div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[#4FC3F7] shadow-sm">
                <MapPin class="w-6 h-6" />
              </div>
              <div>
                <p class="text-xs text-gray-500 font-bold uppercase">Localisation</p>
                <p class="text-[#3E2723] font-semibold">Douala, Cameroun</p>
              </div>
            </div>
          </div>

          <div class="flex gap-4 pt-4">
            <a href="#" class="p-3 bg-[#3E2723] text-white rounded-full hover:bg-[#4FC3F7] transition-colors">
              <Linkedin class="w-5 h-5" />
            </a>
            <a href="#" class="p-3 bg-[#3E2723] text-white rounded-full hover:bg-[#4FC3F7] transition-colors">
              <Github class="w-5 h-5" />
            </a>
          </div>
        </div>

        <div class="bg-white p-8 rounded-2xl shadow-2xl border border-gray-100">
          <form @submit.prevent="handleSubmit" class="space-y-4">
            <div>
              <label class="block text-sm font-bold text-[#3E2723] mb-1">Nom complet</label>
              <input
                  v-model="formData.name"
                  type="text"
                  required
                  placeholder="Ex: Jean Douala"
                  class="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4FC3F7] focus:bg-white outline-none transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-bold text-[#3E2723] mb-1">Email</label>
              <input
                  v-model="formData.email"
                  type="email"
                  required
                  placeholder="votre@email.com"
                  class="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4FC3F7] focus:bg-white outline-none transition-all"
              />
            </div>

            <div>
              <label class="block text-sm font-bold text-[#3E2723] mb-1">Sujet</label>
              <select
                  v-model="formData.subject"
                  class="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4FC3F7] outline-none"
              >
                <option value="Projet Web">Projet Web</option>
                <option value="Application Mobile">Application Mobile</option>
                <option value="Maintenance">Maintenance / Audit</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-bold text-[#3E2723] mb-1">Message</label>
              <textarea
                  v-model="formData.message"
                  rows="4"
                  required
                  placeholder="Décrivez brièvement votre besoin..."
                  class="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-[#4FC3F7] focus:bg-white outline-none transition-all resize-none"
              ></textarea>
            </div>

            <button
                type="submit"
                :disabled="isSubmitting"
                class="w-full py-4 bg-[#25D366] text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-all shadow-lg active:scale-95 disabled:opacity-50"
            >
              <MessageSquare v-if="!isSubmitting" class="w-5 h-5" />
              <div v-else class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              {{ isSubmitting ? 'Ouverture de WhatsApp...' : 'ENVOYER SUR WHATSAPP' }}
            </button>

            <p v-if="showSuccess" class="text-center text-sm text-green-600 font-bold animate-pulse">
              Redirection vers WhatsApp en cours...
            </p>
          </form>
        </div>

      </div>
    </div>
  </section>
</template>