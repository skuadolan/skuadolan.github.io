<script setup lang="ts">
import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel
} from '@headlessui/vue'

const faqs = [
  {
    q: 'Apakah bergabung dengan komunitas Skuad Production dipungut biaya?',
    a: 'Tidak sama sekali. Skuad Production adalah inisiatif nirlaba dan terbuka 100% gratis untuk siapa saja yang ingin belajar, berbagi, dan berkolaborasi di bidang teknologi, game development, dan creative media.'
  },
  {
    q: 'Bagaimana cara mengajukan karya atau game saya ke Showcase?',
    a: 'Anggota yang telah bergabung di Discord dapat membagikan karyanya di kanal #showcase. Tim kurator akan mereview proyek yang telah memiliki demo publik atau repositori untuk ditampilkan di Hall of Fame landing page.'
  },
  {
    q: 'Saya pemula yang baru belajar koding / Blender, apakah boleh bergabung?',
    a: 'Sangat diperbolehkan! Kami memiliki ruang belajar bertahap, sesi mentoring komunitas, dan forum tanya jawab santai di mana rekan-rekan senior siap membantu mengurai kesulitan teknis Anda.'
  },
  {
    q: 'Di mana dan kapan jadwal workshop atau meetup biasanya diadakan?',
    a: 'Sebagian besar meetup diadakan secara online via Discord Stage atau Google Meet pada akhir pekan (Jumat malam atau Sabtu). Kami juga mengadakan Game Jam dan offline gathering berkala di kota-kota tertentu.'
  },
  {
    q: 'Apakah rekaman workshop sebelumnya dapat ditonton ulang?',
    a: 'Ya, seluruh rekaman sesi webinar dan workshop teknis kami dokumentasikan dan dapat diakses bebas di YouTube resmi Skuad Production atau melalui tab "Dokumentasi & Rekaman" pada halaman ini.'
  }
]
</script>

<template>
  <section id="faq-section" class="py-10 space-y-6">
    <!-- Header -->
    <div class="text-center max-w-2xl mx-auto space-y-2">
      <div class="inline-flex items-center gap-1.5 text-xs font-semibold text-primary uppercase tracking-wider">
        <Icon name="heroicons:question-mark-circle-20-solid" class="w-4 h-4" />
        <span>Pertanyaan Umum</span>
      </div>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
        Frequently Asked Questions
      </h2>
      <p class="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
        Informasi penting seputar cara kerja, partisipasi, dan ekosistem komunitas Skuad.
      </p>
    </div>

    <!-- Accordion List -->
    <div class="max-w-3xl mx-auto space-y-3 pt-4">
      <Disclosure
        v-for="(faq, idx) in faqs"
        :key="idx"
        v-slot="{ open }"
        as="div"
        class="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-800/60 overflow-hidden shadow-xs"
      >
        <DisclosureButton
          class="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-slate-900 dark:text-white hover:text-primary transition-colors focus:outline-hidden"
        >
          <span>{{ faq.q }}</span>
          <Icon
            name="heroicons:chevron-down-20-solid"
            :class="[
              'w-5 h-5 text-slate-400 transition-transform duration-200 flex-shrink-0 ml-2',
              open ? 'transform rotate-180 text-primary' : ''
            ]"
          />
        </DisclosureButton>

        <transition
          enter-active-class="transition duration-100 ease-out"
          enter-from-class="transform scale-95 opacity-0"
          enter-to-class="transform scale-100 opacity-100"
          leave-active-class="transition duration-75 ease-out"
          leave-from-class="transform scale-100 opacity-100"
          leave-to-class="transform scale-95 opacity-0"
        >
          <DisclosurePanel class="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-700/60">
            {{ faq.a }}
          </DisclosurePanel>
        </transition>
      </Disclosure>
    </div>
  </section>
</template>
