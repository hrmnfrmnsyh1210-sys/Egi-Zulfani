<script setup lang="ts">
import { ref } from 'vue'
import { practiceAreas } from '~/data/practiceAreas'
import { siteData, buildWhatsAppUrl } from '~/data/site'

const name = ref('')
const topic = ref('')
const message = ref('')
const errorText = ref('')
const sentNotice = ref(false)

const topicOptions = [
  ...practiceAreas.map((a) => a.title),
  'Konsultasi Umum / Lainnya',
]

function handleSubmit() {
  errorText.value = ''
  sentNotice.value = false

  if (!name.value.trim() || !topic.value.trim() || !message.value.trim()) {
    errorText.value = 'Mohon lengkapi nama, keperluan, dan pesan Anda terlebih dahulu.'
    return
  }

  const composed = [
    `Halo ${siteData.name},`,
    '',
    `Nama: ${name.value.trim()}`,
    `Keperluan: ${topic.value.trim()}`,
    `Pesan: ${message.value.trim()}`,
  ].join('\n')

  const url = buildWhatsAppUrl(composed)
  sentNotice.value = true
  window.open(url, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <form
    class="gold-frame rounded-sm bg-obsidian-card p-6 sm:p-8"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <h3 class="font-display text-xl font-semibold tracking-wide text-ivory">
      Formulir Konsultasi
    </h3>
    <div class="my-3 h-px w-14 bg-gold" aria-hidden="true" />
    <p class="text-xs leading-relaxed text-ivory-muted">
      Data yang Anda isi <strong class="text-ivory">tidak disimpan</strong> di situs ini. Saat tombol kirim ditekan, pesan akan dibuka langsung di <strong class="text-gold-light">WhatsApp ({{ siteData.whatsapp.display }})</strong>.
    </p>

    <div class="mt-6 space-y-4">
      <div>
        <label for="consult-name" class="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-muted">
          Nama Lengkap
        </label>
        <input
          id="consult-name"
          v-model="name"
          type="text"
          autocomplete="name"
          required
          placeholder="Masukkan nama Anda"
          class="w-full rounded-sm border border-gold/30 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold-light focus:outline-none"
        >
      </div>

      <div>
        <label for="consult-topic" class="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-muted">
          Keperluan
        </label>
        <select
          id="consult-topic"
          v-model="topic"
          required
          class="w-full rounded-sm border border-gold/30 bg-obsidian px-4 py-3 text-sm text-ivory focus:border-gold-light focus:outline-none"
        >
          <option value="" disabled>Pilih bidang konsultasi</option>
          <option v-for="option in topicOptions" :key="option" :value="option">
            {{ option }}
          </option>
        </select>
      </div>

      <div>
        <label for="consult-message" class="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-muted">
          Ringkasan Pesan
        </label>
        <textarea
          id="consult-message"
          v-model="message"
          rows="4"
          required
          placeholder="Tuliskan gambaran singkat keperluan Anda (hindari mencantumkan data rahasia)..."
          class="w-full resize-y rounded-sm border border-gold/30 bg-obsidian px-4 py-3 text-sm text-ivory placeholder:text-ivory-muted/45 focus:border-gold-light focus:outline-none"
        />
      </div>
    </div>

    <p v-if="errorText" role="alert" class="mt-4 text-xs text-crimson-soft">
      {{ errorText }}
    </p>

    <p v-if="sentNotice" role="status" class="mt-4 text-xs text-gold-light">
      WhatsApp sedang dibuka di tab baru dengan pesan yang sudah terisi. Jika tidak terbuka otomatis, pastikan pop-up tidak diblokir.
    </p>

    <button type="submit" class="btn-primary mt-6 w-full sm:w-auto">
      Kirim via WhatsApp
    </button>
  </form>
</template>
