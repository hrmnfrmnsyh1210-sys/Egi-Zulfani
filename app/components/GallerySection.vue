<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { galleryItems, type GalleryItem } from '~/data/gallery'

const selectedCategory = ref('Semua')
const activeIndex = ref<number | null>(null)
const hasFiltered = ref(false)

const categories = computed(() => {
  const unique = Array.from(new Set(galleryItems.map((item) => item.category)))
  return ['Semua', ...unique]
})

const filteredItems = computed(() => {
  if (selectedCategory.value === 'Semua') return galleryItems
  return galleryItems.filter((item) => item.category === selectedCategory.value)
})

const activeItem = computed<GalleryItem | null>(() => {
  if (activeIndex.value === null) return null
  return filteredItems.value[activeIndex.value] ?? null
})

function openLightbox(idx: number) {
  activeIndex.value = idx
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

function closeLightbox() {
  activeIndex.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}

function showPrev() {
  if (activeIndex.value === null || !filteredItems.value.length) return
  activeIndex.value =
    (activeIndex.value - 1 + filteredItems.value.length) % filteredItems.value.length
}

function showNext() {
  if (activeIndex.value === null || !filteredItems.value.length) return
  activeIndex.value = (activeIndex.value + 1) % filteredItems.value.length
}

function handleKeydown(e: KeyboardEvent) {
  if (activeIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  else if (e.key === 'ArrowLeft') showPrev()
  else if (e.key === 'ArrowRight') showNext()
}

function selectCategory(cat: string) {
  selectedCategory.value = cat
  hasFiltered.value = true
  activeIndex.value = null
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
})
</script>

<template>
  <section id="galeri" class="bg-ivory bg-motif-diagonal-light py-20 text-obsidian sm:py-24">
    <div class="container-site">
      <SectionHeading
        eyebrow="Dokumentasi"
        title="Galeri"
        theme="light"
      />

      <!-- Category filter pills -->
      <div class="reveal mb-10 flex flex-wrap justify-center gap-2">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-300"
          :class="
            selectedCategory === cat
              ? 'border-crimson bg-crimson text-ivory shadow-sm'
              : 'border-obsidian/20 bg-white/80 text-obsidian/80 hover:border-gold hover:bg-white hover:text-obsidian'
          "
          @click="selectCategory(cat)"
        >
          {{ cat }}
        </button>
      </div>

      <!-- Pure Photo Gallery Grid -->
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <button
          v-for="(item, idx) in filteredItems"
          :key="item.id"
          type="button"
          class="group relative block aspect-[4/3] w-full overflow-hidden rounded-md border border-gold/35 bg-obsidian-soft shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg focus-visible:outline-gold"
          :class="hasFiltered ? '' : ['reveal', `reveal-delay-${(idx % 3) + 1}`]"
          :aria-label="`Perbesar foto ${idx + 1}`"
          @click="openLightbox(idx)"
        >
          <img
            :src="item.image"
            :alt="item.alt"
            class="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
            decoding="async"
            width="800"
            height="600"
          >
          <div class="absolute inset-0 flex items-center justify-center bg-obsidian/0 transition-colors duration-300 group-hover:bg-obsidian/35">
            <span class="flex h-11 w-11 scale-90 items-center justify-center rounded-full border border-gold-light/80 bg-obsidian/80 text-gold-light opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15zM10.5 7.5v6m-3-3h6" />
              </svg>
            </span>
          </div>
        </button>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition duration-250 ease-out"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="activeItem"
          role="dialog"
          aria-modal="true"
          aria-label="Pratinjau foto galeri"
          class="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-6"
          @click.self="closeLightbox"
        >
          <div class="relative w-full max-w-4xl overflow-hidden rounded-md border border-gold/45 bg-obsidian shadow-2xl">
            <button
              type="button"
              aria-label="Tutup pratinjau foto"
              class="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-obsidian/85 text-gold-light transition-colors hover:border-gold-light hover:bg-obsidian"
              @click="closeLightbox"
            >
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <img
              :src="activeItem.image"
              :alt="activeItem.alt"
              class="max-h-[82vh] w-full object-contain"
            >

            <button
              v-if="filteredItems.length > 1"
              type="button"
              aria-label="Foto sebelumnya"
              class="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/85 text-gold-light transition-colors hover:border-gold-light hover:bg-obsidian"
              @click="showPrev"
            >
              ←
            </button>
            <button
              v-if="filteredItems.length > 1"
              type="button"
              aria-label="Foto berikutnya"
              class="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-obsidian/85 text-gold-light transition-colors hover:border-gold-light hover:bg-obsidian"
              @click="showNext"
            >
              →
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>
