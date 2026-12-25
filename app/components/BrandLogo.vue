<script setup lang="ts">
import { siteData } from '~/data/site'

interface Props {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  glow?: boolean
}

withDefaults(defineProps<Props>(), {
  size: 'md',
  glow: false,
})

const sizeClasses: Record<string, string> = {
  sm: 'h-10 w-10',
  md: 'h-12 w-12',
  lg: 'h-20 w-20',
  xl: 'h-32 w-32 sm:h-40 sm:w-40',
}
</script>

<template>
  <span class="relative inline-flex shrink-0 items-center justify-center">
    <span
      v-if="glow"
      class="animate-pulse-aura pointer-events-none absolute -inset-4 rounded-full bg-gold/20 blur-2xl"
      aria-hidden="true"
    />
    <img
      :src="siteData.logo.src"
      :alt="siteData.logo.alt"
      :class="[
        sizeClasses[size],
        glow ? 'drop-shadow-[0_0_24px_rgba(201,162,39,0.38)]' : '',
        'relative object-contain select-none transition-transform duration-500 ease-out hover:scale-105',
      ]"
      :fetchpriority="glow ? 'high' : 'auto'"
      decoding="async"
      width="160"
      height="160"
    >
  </span>
</template>
