<script setup lang="ts">
import { siteData } from '~/data/site'
</script>

<template>
  <section id="tentang" class="bg-ivory bg-motif-diagonal-light py-20 text-obsidian sm:py-24">
    <div class="container-site">
      <SectionHeading
        :eyebrow="siteData.about.eyebrow"
        :title="siteData.about.title"
        subtitle="Komitmen pelayanan hukum yang objektif, menjaga kerahasiaan, dan sesuai ketentuan hukum yang berlaku."
        theme="light"
      />

      <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Profil singkat -->
        <div class="reveal reveal-left lg:col-span-7">
          <div class="border-l-2 border-gold pl-5 sm:pl-6">
            <p
              v-for="(paragraph, idx) in siteData.about.profile"
              :key="idx"
              class="text-sm leading-relaxed text-obsidian/85 sm:text-base"
              :class="idx > 0 ? 'mt-4' : ''"
            >
              {{ paragraph }}
            </p>
          </div>
        </div>

        <!-- Visi & Misi -->
        <div class="reveal reveal-right reveal-delay-1 space-y-6 lg:col-span-5">
          <div class="rounded-md border border-gold/40 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-md">
            <h3 class="font-display text-lg font-semibold tracking-wide text-obsidian">
              Visi
            </h3>
            <div class="my-2.5 h-px w-14 bg-gold" aria-hidden="true" />
            <p class="text-sm leading-relaxed text-obsidian/80">
              {{ siteData.about.vision }}
            </p>
          </div>

          <div class="rounded-md border border-gold/40 bg-white/90 p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:shadow-md">
            <h3 class="font-display text-lg font-semibold tracking-wide text-obsidian">
              Misi
            </h3>
            <div class="my-2.5 h-px w-14 bg-gold" aria-hidden="true" />
            <ul class="space-y-2.5 text-sm leading-relaxed text-obsidian/80">
              <li
                v-for="(item, idx) in siteData.about.mission"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" aria-hidden="true" />
                <span>{{ item }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Nilai -->
      <div class="mt-14">
        <p class="reveal mb-6 text-center text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Nilai Utama
        </p>
        <div class="grid gap-5 md:grid-cols-3">
          <article
            v-for="(value, idx) in siteData.about.values"
            :key="value.title"
            class="reveal card-sheen gold-frame-hover rounded-md bg-obsidian p-6 text-ivory"
            :class="`reveal-delay-${idx + 1}`"
          >
            <span class="font-display text-xs tracking-[0.22em] text-gold-light">
              0{{ idx + 1 }}
            </span>
            <h3 class="mt-2 font-display text-lg font-semibold tracking-wide text-ivory">
              {{ value.title }}
            </h3>
            <div class="my-3 h-px w-12 bg-gold/70" aria-hidden="true" />
            <p class="text-sm leading-relaxed text-ivory-muted">
              {{ value.description }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
