<script setup>
// Slim editorial bar: name (home) on the left, a few links on the right. Projects live in the
// homepage work list (/#work), so the nav doesn't repeat them.
defineProps({
  solid: { type: Boolean, default: false },
  light: { type: Boolean, default: false }, // black links, for pages on a light background
})

// The homepage wordmark already says the name, so the home link only shows elsewhere
const isHome = computed(() => useRoute().path === "/")

const { trackEvent } = useTrackEvent()

function trackMenuClick(label, destination) {
  trackEvent("menu_click", "navigation", label, destination)
}

const external = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/davebokil/" },
  { label: "GitHub", href: "https://github.com/davebokil" },
]
</script>

<template>
  <nav class="frame" :class="{ 'frame--solid': solid, 'frame--light': light }" aria-label="Main">
    <a v-if="!isHome" class="frame__home" href="/" @click="trackMenuClick('Home', '/')">Dave Bokil</a>
    <div class="frame__links">
      <a href="/#work" @click="trackMenuClick('Work', '/#work')">Work</a>
      <a href="/contact" @click="trackMenuClick('Contact', '/contact')">Contact</a>
      <a
        v-for="l in external"
        :key="l.href"
        :href="l.href"
        target="_blank"
        rel="noreferrer"
        @click="trackMenuClick(l.label, l.href)"
      >{{ l.label }}<span aria-hidden="true">&nbsp;&nearr;</span><span class="sr-only">(opens in a new tab)</span></a>
    </div>
  </nav>
</template>

<style scoped>
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
