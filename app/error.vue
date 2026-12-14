<script setup>
const props = defineProps({
  error: Object,
})

const is404 = computed(() => props.error?.statusCode === 404)

useSeoMeta({
  title: () => (is404.value ? "Page Not Found — Dave Bokil" : "Error — Dave Bokil"),
  robots: "noindex",
})

// Hovering a title letter repaints the page, like the homepage wordmark and contact title (see WiggleWord)
const bg = usePageColor()

const handleError = () => clearError({ redirect: "/" })
</script>

<template>
  <main class="notfound" :style="{ backgroundColor: bg }">
    <SiteNav light />
    <div class="notfound__wrap">
      <WiggleWord
        tag="h1"
        class="notfound__code"
        :text="is404 ? '404' : String(error?.statusCode || 'ERROR')"
        :label="is404 ? '404' : 'Error'"
        @color="bg = $event"
      />
      <WiggleWord
        tag="p"
        class="notfound__title"
        :text="is404 ? 'PAGE NOT FOUND' : 'SOMETHING WENT WRONG'"
        @color="bg = $event"
      />
      <p class="notfound__text">
        {{ is404 ? "The page you're looking for doesn't exist or has moved." : "An unexpected error occurred." }}
        <a href="/" @click.prevent="handleError">Return home</a>.
      </p>
    </div>
    <SiteFooter class="notfound__footer" />
  </main>
</template>

<style scoped>
/* Palette canvas (recoloured by the title letters) with black type, like the homepage and contact page */
.notfound {
  min-height: 100vh;
  min-height: 100dvh;
  padding: 2rem 5vw 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: peachpuff;
  transition: background-color 0.5s ease;
  color: #000;
}

@media screen and (min-width: 53em) {
  .notfound {
    padding-top: 9rem; /* clear the nav, which overlays the top of the page */
  }
}

.notfound__wrap {
  width: 100%;
  max-width: 42rem;
  line-height: 1.6;
}

.notfound__code {
  display: block;
  font-family: var(--font-sans);
  font-weight: 900;
  font-size: min(36vw, 15rem);
  line-height: 0.85;
  letter-spacing: -0.015em;
  white-space: nowrap;
  margin: 0 0 1rem;
}

.notfound__title {
  display: block;
  font-family: var(--font-sans);
  font-weight: 900;
  font-size: min(9.5vw, 4.4rem); /* PAGE NOT FOUND spans the 42rem column */
  line-height: 0.9;
  letter-spacing: -0.015em;
  white-space: nowrap;
  margin: 0 0 2rem;
}

.notfound__text {
  margin: 0;
}

.notfound__wrap a {
  color: #000;
  text-decoration: underline;
}

.notfound__wrap a:hover {
  color: #555;
}

/* Footer spans the page edge to edge, lining up with the nav (cancels the side padding) */
.notfound__footer {
  align-self: stretch;
  margin: auto -5vw 0;
  padding-top: 6rem;
}
</style>
