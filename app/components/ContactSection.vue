<script setup lang="ts">
import { siteData } from '~/data/site'
</script>

<template>
  <section id="kontak" class="bg-motif-diagonal border-t border-gold/20 bg-obsidian py-20 sm:py-24">
    <div class="container-site">
      <SectionHeading
        eyebrow="Hubungi Kami"
        title="Kontak & Lokasi Kantor"
        subtitle="Silakan menghubungi salah satu kantor kami di Pontianak atau Bekasi, atau kirim ringkasan keperluan Anda melalui formulir konsultasi."
      />

      <!-- Dua Kartu Kantor -->
      <div class="grid gap-6 lg:grid-cols-2">
        <article
          v-for="office in siteData.offices"
          :key="office.id"
          class="reveal gold-frame overflow-hidden rounded-sm bg-obsidian-card"
        >
          <div class="aspect-[16/9] w-full bg-obsidian-soft">
            <iframe
              :src="office.mapsEmbedUrl"
              :title="`Peta lokasi ${office.label}`"
              class="h-full w-full border-0"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen
            />
          </div>
          <div class="p-6">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="font-display text-lg font-semibold tracking-wide text-gold-light">
                {{ office.label }}
              </h3>
              <a
                :href="office.mapsUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="text-xs font-medium text-ivory-muted underline decoration-gold/60 underline-offset-4 hover:text-gold-light"
              >
                Buka Google Maps
              </a>
            </div>
            <p class="mt-3 text-sm leading-relaxed text-ivory-muted">
              {{ office.address }}
            </p>
            <p class="mt-2.5 text-xs text-ivory-muted/75">
              Jam layanan: {{ office.hours }}
            </p>
          </div>
        </article>
      </div>

      <!-- Informasi Kontak Langsung & Formulir -->
      <div class="mt-10 grid gap-8 lg:grid-cols-12">
        <div class="reveal gold-frame flex flex-col justify-between rounded-sm bg-obsidian-card p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 class="font-display text-xl font-semibold tracking-wide text-ivory">
              Kontak Langsung
            </h3>
            <div class="my-3 h-px w-14 bg-gold" aria-hidden="true" />

            <dl class="mt-5 space-y-5 text-sm">
              <div>
                <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                  Telepon
                </dt>
                <dd class="mt-2 space-y-1.5 text-ivory-muted">
                  <div v-for="phone in siteData.phones" :key="phone.raw" class="flex items-center gap-2">
                    <a :href="`tel:${phone.raw}`" class="hover:text-gold-light">
                      {{ phone.display }}
                    </a>
                    <span
                      v-if="phone.isPrimary"
                      class="rounded-sm border border-gold/40 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-gold-light"
                    >
                      WhatsApp
                    </span>
                  </div>
                </dd>
              </div>

              <div>
                <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                  Email
                </dt>
                <dd class="mt-1.5 text-ivory-muted">
                  <a :href="`mailto:${siteData.email}`" class="hover:text-gold-light">
                    {{ siteData.email }}
                  </a>
                </dd>
              </div>

              <div>
                <dt class="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">
                  Instagram
                </dt>
                <dd class="mt-1.5 text-ivory-muted">
                  <a
                    :href="siteData.instagram.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hover:text-gold-light"
                  >
                    @{{ siteData.instagram.handle }}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <p class="mt-8 border-t border-gold/15 pt-4 text-xs leading-relaxed text-ivory-muted/70">
            Seluruh komunikasi konsultasi dijaga kerahasiaannya. Mohon tidak mengirimkan dokumen rahasia sebelum jadwal konsultasi dikonfirmasi.
          </p>
        </div>

        <div class="reveal lg:col-span-7">
          <ConsultationForm />
        </div>
      </div>
    </div>
  </section>
</template>
