<template>
  <div class="flex min-h-screen flex-col bg-obsidian text-ivory">
    <AppNavbar />
    <main class="flex-1">
      <slot />
    </main>
    <AppFooter />
    <FloatingWhatsApp />
  </div>
</template>
