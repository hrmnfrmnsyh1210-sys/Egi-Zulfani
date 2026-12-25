<script setup lang="ts">
import { practiceAreas } from '~/data/practiceAreas'
</script>

<template>
  <section id="layanan" class="bg-motif-diagonal relative border-y border-gold/20 bg-obsidian py-20 sm:py-24">
    <div
      class="watermark-scales pointer-events-none absolute -left-32 bottom-8 h-[380px] w-[380px] opacity-55"
      aria-hidden="true"
    />
    <div class="container-site relative z-10">
      <SectionHeading
        eyebrow="Layanan Hukum"
        title="Bidang Praktik"
        subtitle="Lingkup layanan konsultasi, non-litigasi, dan pendampingan hukum yang ditangani oleh kantor kami."
      />

      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(area, idx) in practiceAreas"
          :key="area.id"
          class="reveal card-sheen gold-frame-hover group flex flex-col rounded-md bg-obsidian-card p-6"
          :class="[
            `reveal-delay-${(idx % 3) + 1}`,
            idx === practiceAreas.length - 1 ? 'sm:col-span-2 lg:col-span-1' : '',
          ]"
        >
          <div class="mb-4 flex items-center justify-between">
            <span class="flex h-11 w-11 items-center justify-center rounded-md border border-gold/35 bg-obsidian text-gold-light transition-all duration-300 group-hover:scale-105 group-hover:border-gold-light group-hover:bg-gold/10">
              <!-- Simple consistent inline SVG icons -->
              <svg v-if="area.icon === 'shield'" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" />
              </svg>
              <svg v-else-if="area.icon === 'scale'" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16M7 20h10M5 8h14M5 8l-2 5h4L5 8zm14 0l-2 5h4l-2-5z" />
              </svg>
              <svg v-else-if="area.icon === 'home'" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 10.5L12 3l9 7.5M5 9.5V20h14V9.5" />
              </svg>
              <svg v-else-if="area.icon === 'map'" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4zm0 0v13m6-10.5v13" />
              </svg>
              <svg v-else-if="area.icon === 'briefcase'" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M4 7h16a1 1 0 011 1v10a2 2 0 01-2 2H5a2 2 0 01-2-2V8a1 1 0 011-1zm0 5h16" />
              </svg>
              <svg v-else-if="area.icon === 'document'" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6M10 17h4" />
              </svg>
              <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M8 12l3 3 5-5M4 7l4-3 4 3 4-3 4 3v10l-4 3-4-3-4 3-4-3V7z" />
              </svg>
            </span>
            <span class="font-display text-xs tracking-[0.2em] text-gold/60">
              0{{ idx + 1 }}
            </span>
          </div>

          <h3 class="font-display text-lg font-semibold tracking-wide text-ivory">
            {{ area.title }}
          </h3>

          <p class="mt-2.5 flex-1 text-sm leading-relaxed text-ivory-muted">
            {{ area.shortDescription }}
          </p>

          <ul class="mt-4 space-y-1.5 border-t border-gold/15 pt-4 text-xs text-ivory-muted/90">
            <li v-for="point in area.scope" :key="point" class="flex items-start gap-2">
              <span class="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-light" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </article>
      </div>
    </div>
  </section>
</template>
