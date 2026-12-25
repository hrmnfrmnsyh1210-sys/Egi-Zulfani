<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { siteData } from '~/data/site'

const menuOpen = ref(false)
const scrolled = ref(false)
const scrollProgress = ref(0)

const handleScroll = () => {
  const scrollTop = window.scrollY
  scrolled.value = scrollTop > 24

  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  scrollProgress.value = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-40 w-full transition-all duration-300',
      scrolled
        ? 'border-b border-gold/25 bg-obsidian/95 shadow-[0_8px_30px_-15px_rgba(0,0,0,0.8)] backdrop-blur-md'
        : 'border-b border-gold/10 bg-obsidian/80 backdrop-blur-sm',
    ]"
  >
    <!-- Thin metallic gold scroll progress indicator -->
    <div
      class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gold-gradient transition-transform duration-100 ease-out"
      :style="{ transform: `scaleX(${scrollProgress / 100})` }"
      aria-hidden="true"
    />

    <div class="container-site flex items-center justify-between gap-4 py-3">
      <!-- Brand -->
      <NuxtLink to="/" class="group flex items-center gap-3 focus-visible:rounded-sm">
        <BrandLogo size="sm" />
        <div class="leading-tight">
          <span class="block font-display text-sm font-semibold tracking-wider text-crimson transition-colors group-hover:text-crimson-soft sm:text-base">
            {{ siteData.shortName }}
          </span>
          <span class="block text-[10px] uppercase tracking-[0.18em] text-gold-light/85 sm:text-[11px]">
            Advokat &amp; Konsultan Hukum
          </span>
        </div>
      </NuxtLink>

      <!-- Desktop Navigation -->
      <nav aria-label="Navigasi utama" class="hidden items-center gap-6 lg:flex">
        <NuxtLink
          v-for="item in siteData.navItems"
          :key="item.to"
          :to="item.to"
          class="nav-link-animated text-xs font-medium uppercase tracking-[0.14em] text-ivory-muted transition-colors hover:text-gold-light"
        >
          {{ item.label }}
        </NuxtLink>
        <NuxtLink to="/#kontak" class="btn-primary !px-4 !py-2.5 !text-xs uppercase tracking-wider">
          Konsultasi
        </NuxtLink>
      </nav>

      <!-- Mobile Menu Toggle -->
      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-md border border-gold/30 text-gold-light transition-colors hover:border-gold-light lg:hidden"
        :aria-expanded="menuOpen"
        aria-controls="mobile-nav"
        aria-label="Buka menu navigasi"
        @click="menuOpen = !menuOpen"
      >
        <svg v-if="!menuOpen" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <svg v-else class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>

    <!-- Mobile Navigation Drawer with smooth transition -->
    <Transition
      enter-active-class="transition duration-250 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <nav
        v-if="menuOpen"
        id="mobile-nav"
        aria-label="Navigasi mobile"
        class="border-t border-gold/20 bg-obsidian-soft/98 px-5 pb-6 pt-4 backdrop-blur-md lg:hidden"
      >
        <ul class="flex flex-col gap-1">
          <li v-for="item in siteData.navItems" :key="item.to">
            <NuxtLink
              :to="item.to"
              class="block rounded-md px-3 py-2.5 text-sm font-medium tracking-wide text-ivory-muted transition-colors hover:bg-gold/10 hover:text-gold-light"
              @click="menuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>
        <div class="mt-4 border-t border-gold/15 pt-4">
          <NuxtLink
            to="/#kontak"
            class="btn-primary w-full text-center text-xs uppercase tracking-wider"
            @click="menuOpen = false"
          >
            Konsultasi
          </NuxtLink>
        </div>
      </nav>
    </Transition>
  </header>
</template>
