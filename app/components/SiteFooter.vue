<script setup>
// Minimal footer: one line, same label style as the nav. Colour follows the page (inherit),
// so it reads black on the palette pages and white on the dark case studies.
defineProps({
  solid: { type: Boolean, default: false }, // black bar, for pages outside a coloured <main>
})
const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer" :class="{ 'site-footer--solid': solid }">
    <small>&copy; Dave Bokil {{ year }}</small>
  </footer>
</template>

<style scoped>
.site-footer {
  padding: 1.5rem 5vw;
  font-size: 0.85rem;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: -0.015em;
}

.site-footer small {
  font-size: inherit;
}

.site-footer--solid {
  background: #000;
  color: #fff;
}

@media screen and (min-width: 53em) {
  .site-footer {
    padding: 2rem 3rem;
  }
}
</style>
