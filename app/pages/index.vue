<script setup>
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl

const title = "Dave Bokil - Technical Product Growth, Innovation, and Strategy"
const description =
"Digital product and transformation leader with 10+ years of experience driving complex, multi-workstream initiatives across CRM, mobile, web, and enterprise platforms. I specialize in turning organizational needs into scalable digital systems, establishing delivery governance, and aligning cross-functional teams around shared outcomes."
const ogImage = `${siteUrl}/images/og-image.jpg`

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: siteUrl,
  ogImage,
  ogImageWidth: 1536,
  ogImageHeight: 1024,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
})

useHead({
  link: [
    { rel: "canonical", href: siteUrl },
  ],
})

// --- Hovering a wordmark letter repaints the page in a soft, mid-tone colour (see WiggleWord)
const bg = ref("peachpuff")

// --- Fit the wordmark and tagline exactly to the viewport width
const wordmark = ref(null)
const tagline = ref(null)
// Fonts leave a little empty space (side bearing) beside the first and last letters,
// so fitting the text box alone leaves visible gaps at the edges. Measure the actual
// ink of the first/last glyphs with a canvas and fit the ink to the width instead.
let measureCtx = null
function inkGaps(el) {
  const text = el.textContent.trim()
  if (!text) return { left: 0, right: 0 }
  const cs = getComputedStyle(el)
  measureCtx ||= document.createElement("canvas").getContext("2d")
  measureCtx.font = `${cs.fontStyle} ${cs.fontWeight} 100px ${cs.fontFamily}`
  const first = measureCtx.measureText(text[0])
  const last = measureCtx.measureText(text[text.length - 1])
  return {
    left: -first.actualBoundingBoxLeft, // empty space before the first glyph's ink
    right: last.width - last.actualBoundingBoxRight, // empty space after the last glyph's ink
  }
}
function fitToWidth(el, fill = 1) {
  if (!el) return
  el.style.marginLeft = "0px"
  el.style.fontSize = "100px"
  const gaps = inkGaps(el)
  const inkWidth = el.scrollWidth - gaps.left - gaps.right
  const scale = (el.parentElement.clientWidth * fill) / inkWidth
  el.style.fontSize = `${100 * scale}px`
  el.style.marginLeft = `${-gaps.left * scale}px` // pull the first glyph's ink flush left
}
function fitAll() {
  fitToWidth(wordmark.value?.$el)
  fitToWidth(tagline.value, 0.97) // italic: a touch narrower so the slant doesn't crowd the edge
}
// --- The page curl belongs to the hero: tuck it away once the visitor is reading the work list
const { trackEvent } = useTrackEvent()
const hero = ref(null)
const heroInView = ref(true)
let heroObserver = null
onMounted(() => {
  heroObserver = new IntersectionObserver(
    ([entry]) => (heroInView.value = entry.intersectionRatio >= 0.6),
    { threshold: [0, 0.6, 1] },
  )
  heroObserver.observe(hero.value)
})
onBeforeUnmount(() => heroObserver?.disconnect())

// --- Warm up /psych's display font after load, so its lettering doesn't swap in after the
// page turn. Added from JS rather than useHead so it never blocks this page's first render.
const PSYCH_FONT = "https://fonts.googleapis.com/css2?family=Shrikhand&display=swap"
onMounted(() => {
  if (document.querySelector(`link[href="${PSYCH_FONT}"]`)) return
  const link = Object.assign(document.createElement("link"), { rel: "stylesheet", href: PSYCH_FONT })
  link.onload = () => document.fonts?.load('1em "Shrikhand"')
  document.head.appendChild(link)
})

onMounted(async () => {
  fitAll()
  await document.fonts?.ready
  fitAll()
  window.addEventListener("resize", fitAll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener("resize", fitAll))
</script>

<template>
  <main class="home" :style="{ backgroundColor: bg }">
    <SiteNav light />
    <section ref="hero" class="hero">
    <div class="wordmark-wrap">
      <WiggleWord ref="wordmark" tag="h1" class="wordmark" text="DAVEBOKIL" label="Dave Bokil" @color="bg = $event" />
    </div>
    <div class="content">
      <!-- <h2 ref="tagline" class="content__title__em"><em>Technical Product Owner</em></h2> -->
      <!-- <p class="content__text">{{ description }}</p> -->
      <p class="content__text">Formerly a Software Engineer. <br>Currently <i>Director of Digital Products</i> at the
        <a href="https://www.nbpa.com/" target="_blank" rel="noreferrer">National Basketball Players Association</a>.</p>
      <a class="content__cue" href="#work" @click="trackEvent('work_cue_click', 'home', 'Selected work', '#work')">Selected work <span aria-hidden="true">&darr;</span></a>
    </div>
    </section>
    <WorkList />
    <PageCurl to="/psych" :bg="bg" :landing="psychEyeBox" :away="!heroInView" :breathe-delay="6000" />
  </main>
</template>

<style scoped>
/* Peachpuff canvas (recoloured by the wordmark letters), black type, one massive wordmark as the floor of the page */
.home {
  position: relative;
  overflow-x: clip; /* trailing side bearing of the last glyph may extend past the edge */
  background-color: peachpuff;
  transition: background-color 0.5s ease;
  color: #000;
}

/* The first screen: wordmark + bio pinned to the bottom of the viewport */
.hero {
  min-height: 100vh;
  min-height: 100dvh; /* mobile: match the visible screen so the page doesn't scroll under the browser bar */
  display: flex;
  flex-direction: column;
}

:global(html:has(.home)) {
  scroll-behavior: smooth;
}

@media (prefers-reduced-motion: reduce) {
  :global(html:has(.home)) {
    scroll-behavior: auto;
  }
}

.content__cue {
  display: inline-block;
  margin-top: 1.25rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: -0.015em;
}

/* --- Type hierarchy (per brief): 900 is reserved for the wordmark; everything below is 400,
   tracked -0.015em. Three steps: wordmark (shout) > tagline (full-width 400) > bio (31px heading).
   Spacing uses the 20px element gap. */
.content {
  flex: none;
  width: auto; /* main.css sets 100vw, which includes the scrollbar and overflows */
  justify-content: flex-start;
  min-height: 0;
  padding: 20px 0 40px;
}

.content__title__em {
  font-family: inherit;
  font-size: 3.3vw; /* pre-JS estimate; sized in JS to span the full width */
  line-height: 1;
  letter-spacing: -0.015em;
  text-transform: none;
  white-space: nowrap;
  max-width: none;
  margin: 0 0 20px;
}

.content__title__em,
.content__title__em em {
  font-style: italic;
  font-weight: 400;
}

.content__text {
  color: #000;
  font-weight: 400;
  font-size: clamp(19px, 2.15vw, 31px);
  line-height: 1.2;
  letter-spacing: -0.015em;
  margin: 0;
}

/* Keep the two-weight binary: no italics or bold in the body copy */
.content__text i {
  font-style: normal;
}

.content a {
  color: #000;
  font-style: normal;
  font-weight: 400;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.12em;
}

.content a:hover {
  color: #555;
}

/* Wordmark: Inter Black, sized in JS to span the full viewport width */
.wordmark-wrap {
  margin-top: auto; /* push wordmark + text to the bottom of the viewport */
  width: 100%;
  overflow: hidden;
}

.wordmark {
  display: inline-block;
  margin: 0;
  font-family: var(--font-sans);
  font-weight: 900;
  font-size: 14.5vw; /* pre-JS estimate */
  line-height: 0.8;
  letter-spacing: -0.015em;
  white-space: nowrap;
  color: #000;
  padding-bottom: 0.02em;
}

/* Nav: scrolls away with the hero instead of floating over the work list */
@media screen and (min-width: 53em) {
  .home :deep(.frame) {
    position: absolute;
    height: 100vh;
    height: 100dvh;
  }
}
</style>
