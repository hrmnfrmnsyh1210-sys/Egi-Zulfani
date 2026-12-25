<script setup lang="ts">
import { siteData } from '~/data/site'
</script>

<template>
  <section id="alur" class="bg-motif-diagonal border-y border-gold/20 bg-obsidian py-20 sm:py-24">
    <div class="container-site">
      <SectionHeading
        eyebrow="Langkah Awal"
        title="Alur Konsultasi"
        subtitle="Proses sederhana dan terarah sejak kontak pertama hingga pendampingan hukum."
      />

      <div class="relative">
        <!-- Subtle horizontal connector shimmer on desktop -->
        <div
          class="gold-line-shimmer pointer-events-none absolute left-10 right-10 top-11 hidden opacity-45 lg:block"
          aria-hidden="true"
        />

        <div class="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="(item, idx) in siteData.process"
            :key="item.step"
            class="reveal card-sheen gold-frame-hover group rounded-md bg-obsidian-card p-6"
            :class="`reveal-delay-${idx + 1}`"
          >
            <div class="flex items-center justify-between">
              <span class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-obsidian font-display text-sm font-bold text-gold-light transition-all duration-300 group-hover:scale-105 group-hover:border-gold-light group-hover:bg-gold/10">
                {{ item.step }}
              </span>
              <span
                v-if="idx < siteData.process.length - 1"
                class="hidden text-gold/55 transition-transform duration-300 group-hover:translate-x-1 lg:inline"
                aria-hidden="true"
              >
                →
              </span>
            </div>
            <h3 class="mt-5 font-display text-lg font-semibold tracking-wide text-ivory">
              {{ item.title }}
            </h3>
            <div class="my-2.5 h-px w-10 bg-gold/60 transition-all duration-300 group-hover:w-16" aria-hidden="true" />
            <p class="text-sm leading-relaxed text-ivory-muted">
              {{ item.description }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
