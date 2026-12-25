<script setup lang="ts">
import { teamMembers } from '~/data/team'
</script>

<template>
  <section id="tim" class="bg-ivory bg-motif-diagonal-light py-20 text-obsidian sm:py-24">
    <div class="container-site">
      <SectionHeading
        eyebrow="Advokat & Konsultan"
        title="Tim Kami"
        subtitle="Egi Zulfani dan rekan yang berfokus pada pendampingan hukum secara teliti dan bertanggung jawab."
        theme="light"
      />

      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="(member, idx) in teamMembers"
          :key="member.id"
          class="reveal group overflow-hidden rounded-md border border-gold/35 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-lg"
          :class="`reveal-delay-${idx + 1}`"
        >
          <div class="aspect-[4/4.4] overflow-hidden bg-obsidian">
            <img
              :src="member.photo"
              :alt="member.photoAlt"
              class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              loading="lazy"
              width="400"
              height="440"
            >
          </div>
          <div class="p-6">
            <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
              {{ member.role }}
            </p>
            <h3 class="mt-1.5 font-display text-lg font-semibold tracking-wide text-obsidian">
              {{ member.name }}
            </h3>
            <div class="my-3 h-px w-12 bg-gold" aria-hidden="true" />
            <p class="text-sm leading-relaxed text-obsidian/75">
              {{ member.bio }}
            </p>
            <div v-if="member.focus?.length" class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="tag in member.focus"
                :key="tag"
                class="rounded-sm border border-gold/40 bg-ivory px-2.5 py-1 text-[11px] font-medium text-obsidian/80"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
