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

// --- Fit the wordmark exactly to the viewport width
const wordmark = ref(null)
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
}
// --- Where the page curl shows. Desktop: with the hero, tucked away once the visitor is
// reading the work list. Mobile: only at the very bottom of the page, below the work list,
// so it never sits over the intro (the corner is small and the intro needs the room).
const { trackEvent } = useTrackEvent()
const hero = ref(null)
const pageEnd = ref(null)
const heroInView = ref(true)
const atPageEnd = ref(false)
const isMobile = ref(false)
const curlAway = computed(() => (isMobile.value ? !atPageEnd.value : !heroInView.value))
let observer = null
let mobileQuery = null
const onMobileChange = () => (isMobile.value = mobileQuery.matches)
onMounted(() => {
  mobileQuery = window.matchMedia("(max-width: 52.99em)") // the site's nav breakpoint (53em)
  onMobileChange()
  mobileQuery.addEventListener("change", onMobileChange)
  observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.target === hero.value) heroInView.value = e.intersectionRatio >= 0.6
        else atPageEnd.value = e.isIntersecting
      }
    },
    { threshold: [0, 0.6, 1] },
  )
  observer.observe(hero.value)
  observer.observe(pageEnd.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  mobileQuery?.removeEventListener("change", onMobileChange)
})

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
      <p class="content__text">Formerly a Software Engineer. <br>Currently <i>Director of Digital Products</i> at the
        <a href="https://www.nbpa.com/" target="_blank" rel="noreferrer">National Basketball Players Association</a>.</p>
      <a class="content__cue" href="#work" @click="trackEvent('work_cue_click', 'home', 'Selected work', '#work')">Selected work <span aria-hidden="true">&darr;</span></a>
    </div>
    </section>
    <WorkList />
    <!-- Bottom of the page: on mobile the page curl appears once this is reached -->
    <div ref="pageEnd" class="page-end" aria-hidden="true" />
    <PageCurl to="/psych" :bg="bg" :landing="psychEyeBox" :away="curlAway" :breathe-delay="6000" />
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
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
}

/* Mobile: no full-screen hero. Pinning the intro to the bottom of a 100dvh screen hides it behind
   Safari's floating toolbar and leaves a big gap under the nav, so let it flow right after the nav. */
@media screen and (max-width: 52.99em) {
  .hero {
    min-height: 0;
  }
  .wordmark-wrap {
    margin-top: 2.5rem;
  }
}

/* Room at the very bottom for the page curl, which shows there on mobile */
.page-end {
  height: 1px;
}

@media screen and (max-width: 52.99em) {
  .page-end {
    height: 120px;
  }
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
   tracked -0.015em. Two steps: wordmark (shout) > bio (31px heading).
   Spacing uses the 20px element gap. */
.content {
  flex: none;
  width: auto; /* main.css sets 100vw, which includes the scrollbar and overflows */
  justify-content: flex-start;
  min-height: 0;
  padding: 20px 0 40px;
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
