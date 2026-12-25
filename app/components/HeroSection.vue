<script setup lang="ts">
import { siteData, buildWhatsAppUrl } from '~/data/site'

const waUrl = buildWhatsAppUrl()
</script>

<template>
  <section
    id="beranda"
    class="bg-motif-diagonal relative flex min-h-[85vh] items-center overflow-hidden border-b border-gold/20 py-20 sm:py-24"
  >
    <!-- Soft Ambient Gold Glow Behind Hero -->
    <div
      class="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-3xl sm:h-[580px] sm:w-[580px]"
      aria-hidden="true"
    />

    <!-- Watermark Timbangan Transparan with gentle drift -->
    <div
      class="watermark-scales animate-drift-slow pointer-events-none absolute -right-28 top-1/2 h-[440px] w-[440px] opacity-90 sm:h-[580px] sm:w-[580px]"
      aria-hidden="true"
    />

    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-obsidian to-transparent"
      aria-hidden="true"
    />

    <div class="container-site relative z-10 text-center">
      <div class="mx-auto flex max-w-3xl flex-col items-center">
        <!-- Floating Logo with Golden Aura -->
        <div class="hero-stagger hero-delay-1 animate-float-slow">
          <BrandLogo size="xl" :glow="true" />
        </div>

        <p class="hero-stagger hero-delay-2 mt-7 text-xs font-semibold uppercase tracking-[0.26em] text-gold-light sm:text-sm">
          {{ siteData.type }}
        </p>
        <p class="hero-stagger hero-delay-2 mt-1 text-[11px] uppercase tracking-[0.2em] text-ivory-muted/75">
          {{ siteData.typeEn }}
        </p>

        <h1 class="hero-stagger hero-delay-3 mt-4 font-display text-3xl font-bold leading-tight tracking-wide text-crimson sm:text-5xl lg:text-[3.4rem]">
          {{ siteData.name }}
        </h1>

        <div class="hero-stagger hero-delay-4 gold-line-shimmer mx-auto mt-6 w-44" aria-hidden="true" />

        <p class="hero-stagger hero-delay-4 mt-6 max-w-2xl text-sm leading-relaxed text-ivory-muted sm:text-base lg:text-lg">
          {{ siteData.tagline }}
        </p>

        <div class="hero-stagger hero-delay-5 mt-9 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
          <a
            :href="waUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            Konsultasi via WhatsApp
          </a>
          <NuxtLink to="/#layanan" class="btn-outline-gold">
            Lihat Layanan
          </NuxtLink>
        </div>

        <div class="hero-stagger hero-delay-6 mt-10 flex items-center gap-3 text-xs tracking-[0.2em] text-ivory-muted/70">
          <span>PONTIANAK</span>
          <span class="h-1 w-1 rounded-full bg-gold-light" aria-hidden="true" />
          <span>BEKASI</span>
        </div>
      </div>
    </div>
  </section>
</template>
