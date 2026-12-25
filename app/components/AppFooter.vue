<script setup lang="ts">
import { siteData } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-gold/25 bg-obsidian-soft text-ivory">
    <div class="container-site py-14">
      <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <!-- Brand Column -->
        <div class="lg:col-span-2">
          <div class="flex items-center gap-3.5">
            <BrandLogo size="md" />
            <div>
              <p class="font-display text-base font-semibold tracking-wide text-crimson sm:text-lg">
                {{ siteData.name }}
              </p>
              <p class="text-xs uppercase tracking-[0.16em] text-gold-light/90">
                {{ siteData.type }}
              </p>
            </div>
          </div>
          <p class="mt-4 max-w-md text-sm leading-relaxed text-ivory-muted">
            {{ siteData.typeEn }}. {{ siteData.tagline }}
          </p>
          <p class="mt-3 text-xs text-ivory-muted/80">
            Email:
            <a :href="`mailto:${siteData.email}`" class="text-gold-light hover:underline">
              {{ siteData.email }}
            </a>
            · Instagram:
            <a
              :href="siteData.instagram.url"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gold-light hover:underline"
            >
              @{{ siteData.instagram.handle }}
            </a>
          </p>
        </div>

        <!-- Offices -->
        <div>
          <h3 class="font-display text-sm font-semibold uppercase tracking-[0.18em] text-gold-light">
            Kantor
          </h3>
          <div class="mt-4 space-y-4 text-xs leading-relaxed text-ivory-muted">
            <div v-for="office in siteData.offices" :key="office.id">
              <p class="font-semibold text-ivory">{{ office.city }}</p>
              <p>{{ office.address }}</p>
            </div>
          </div>
        </div>

        <!-- Quick Links & Phones -->
        <div>
          <h3 class="font-display text-sm font-semibold uppercase tracking-[0.18em] text-gold-light">
            Kontak &amp; Tautan
          </h3>
          <ul class="mt-4 space-y-2 text-xs text-ivory-muted">
            <li v-for="phone in siteData.phones" :key="phone.raw">
              <a :href="`tel:${phone.raw}`" class="hover:text-gold-light">
                {{ phone.display }}
              </a>
            </li>
          </ul>
          <div class="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-ivory-muted">
            <NuxtLink to="/#tentang" class="hover:text-gold-light">Tentang</NuxtLink>
            <NuxtLink to="/#layanan" class="hover:text-gold-light">Layanan</NuxtLink>
            <NuxtLink to="/#galeri" class="hover:text-gold-light">Galeri</NuxtLink>
            <NuxtLink to="/#kontak" class="hover:text-gold-light">Kontak</NuxtLink>
          </div>
        </div>
      </div>

      <div class="gold-line-shimmer my-8 opacity-60" aria-hidden="true" />

      <div class="flex flex-col items-center justify-between gap-2 text-center text-xs text-ivory-muted/70 sm:flex-row sm:text-left">
        <p>© {{ year }} {{ siteData.name }}. Hak cipta dilindungi.</p>
        <p>{{ siteData.disclaimer }}</p>
      </div>
    </div>
  </footer>
</template>
