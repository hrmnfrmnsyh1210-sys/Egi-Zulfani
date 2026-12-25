<script setup lang="ts">
interface Props {
  eyebrow?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  theme?: 'dark' | 'light'
}

withDefaults(defineProps<Props>(), {
  eyebrow: '',
  subtitle: '',
  align: 'center',
  theme: 'dark',
})
</script>

<template>
  <div
    :class="[
      'reveal mb-12 max-w-2xl',
      align === 'center' ? 'mx-auto text-center' : 'text-left',
    ]"
  >
    <p
      v-if="eyebrow"
      class="mb-2.5 text-xs font-semibold uppercase tracking-[0.22em]"
      :class="theme === 'dark' ? 'text-gold-light' : 'text-gold-dark'"
    >
      {{ eyebrow }}
    </p>
    <h2
      class="font-display text-2xl font-semibold tracking-wide sm:text-3xl lg:text-4xl"
      :class="theme === 'dark' ? 'text-ivory' : 'text-obsidian'"
    >
      {{ title }}
    </h2>
    <div
      class="gold-line-shimmer mt-4"
      :class="align === 'center' ? 'mx-auto w-28' : 'w-28'"
      aria-hidden="true"
    />
    <p
      v-if="subtitle"
      class="mt-4 text-sm leading-relaxed sm:text-base"
      :class="theme === 'dark' ? 'text-ivory-muted' : 'text-obsidian/75'"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
