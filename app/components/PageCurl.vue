<script setup>
// Bottom-right page curl. The corner of the page is folded back at 45°, revealing the
// /psych page (red + the eye) underneath. Hover lifts it a bit more; dragging the corner
// peels it back, and letting go past a threshold (or a plain click) turns the page and
// navigates to `to`.
const props = defineProps({
  to: { type: String, default: "/psych" },
  bg: { type: String, default: "peachpuff" }, // colour of the page being turned
  revealBg: { type: String, default: "#e1262c" }, // colour of the page underneath
  // Optional (vw, vh) => { left, top, width, height }: where the revealed content sits on the
  // destination page. While turning, the content grows into that box so the swap is seamless.
  landing: { type: Function, default: null },
  // Tuck the corner away (e.g. until the visitor reaches the bottom of the page)
  away: { type: Boolean, default: false },
  // Hold off the idle breathing (ms) so the corner doesn't compete for the first glance
  breatheDelay: { type: Number, default: 0 },
})

const route = useRoute()
const { trackEvent } = useTrackEvent()

const IDLE = 72
const HOVER = 150
const size = ref(IDLE) // side of the folded square, in px
const vw = ref(1200)
const vh = ref(800)
const hovering = ref(false)
const dragging = ref(false)
const turning = ref(false)

// --- Idle "breathing": the corner gently lifts and settles to read as peelable. Driven from
// JS (not a CSS animation) so hover/drag always grow smoothly from the current size; removing
// a CSS animation makes the size snap instead of transitioning.
const BREATHE = 20 // extra px at the top of a breath
const BREATHE_MS = 3200
const breathing = ref(false)
let breatheRaf = 0
let breatheStart = 0
let breatheTimer = 0
function breatheTick(now) {
  const t = ((now - breatheStart) % BREATHE_MS) / BREATHE_MS
  size.value = IDLE + (BREATHE * (1 - Math.cos(t * 2 * Math.PI))) / 2
  breatheRaf = requestAnimationFrame(breatheTick)
}
function stopBreathing() {
  clearTimeout(breatheTimer)
  cancelAnimationFrame(breatheRaf)
  breathing.value = false
}
// Start once the corner has settled back at its idle size (after the 0.6s transition)
function scheduleBreathing(delay = 600) {
  stopBreathing()
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  breatheTimer = setTimeout(() => {
    breathing.value = true
    breatheStart = performance.now()
    breatheRaf = requestAnimationFrame(breatheTick)
  }, delay)
}

// Eye sits in the middle of the revealed triangle, but never drifts past the screen centre.
// Anchored by right/bottom (like the curl itself) so it stays put while the box resizes;
// while turning it moves into the destination page's own layout, if `landing` gives one.
const eyeStyle = computed(() => {
  const s = size.value
  let box
  if (turning.value && props.landing) {
    box = props.landing(vw.value, vh.value)
  } else {
    const w = Math.min(s * 0.72, Math.min(vw.value, vh.value) * 0.6)
    const h = w * (400 / 540)
    const x = Math.max(vw.value / 2, vw.value - s * 0.33)
    const y = Math.max(vh.value / 2, vh.value - s * 0.31)
    box = { left: x - w / 2, top: y - h / 2, width: w, height: h }
  }
  return {
    width: `${box.width}px`,
    height: `${box.height}px`,
    right: `${vw.value - box.left - box.width}px`,
    bottom: `${vh.value - box.top - box.height}px`,
  }
})

// Use the visual viewport where available: on phones it tracks the browser bar showing/hiding
function onResize() {
  const v = window.visualViewport
  vw.value = v ? v.width : window.innerWidth
  vh.value = v ? v.height : window.innerHeight
}

// Freeze page scrolling (and iOS rubber-banding) while the corner is being peeled or turned,
// so the page underneath doesn't slide around beneath the fold
function lockScroll(on) {
  const root = document.documentElement
  root.style.overflow = on ? "hidden" : ""
  root.style.overscrollBehavior = on ? "none" : ""
  document.body.style.overscrollBehavior = on ? "none" : ""
}

// --- Drag: the fold follows the pointer (the folded corner tip lands under the cursor)
let startX = 0
let startY = 0
let moved = false
function onDown(e) {
  if (turning.value) return
  stopBreathing()
  dragging.value = true
  lockScroll(true)
  moved = false
  startX = e.clientX
  startY = e.clientY
  e.currentTarget.setPointerCapture(e.pointerId)
}
function onMove(e) {
  if (!dragging.value) return
  if (Math.abs(e.clientX - startX) + Math.abs(e.clientY - startY) > 6) moved = true
  const s = ((vw.value - e.clientX) + (vh.value - e.clientY)) / 2
  size.value = Math.max(IDLE, s)
}
function onUp() {
  if (!dragging.value) return
  dragging.value = false
  const threshold = Math.min(vw.value, vh.value) * 0.35
  if (!moved || size.value > threshold) turnPage()
  else {
    lockScroll(false)
    size.value = hovering.value ? HOVER : IDLE
    if (!hovering.value) scheduleBreathing()
  }
}

// --- Turn: sweep the fold across the whole screen, then go
let turnTimer = 0
function turnPage() {
  if (turning.value) return
  stopBreathing()
  turning.value = true
  trackEvent("page_curl_turn", "page_curl", route.path, props.to)
  lockScroll(true)
  size.value = (vw.value + vh.value) * 1.05
  turnTimer = setTimeout(() => navigateTo(props.to), 650)
}

function onEnter() {
  hovering.value = true
  stopBreathing()
  if (!dragging.value && !turning.value) size.value = HOVER
}
function onLeave() {
  hovering.value = false
  if (!dragging.value && !turning.value) {
    size.value = IDLE
    scheduleBreathing()
  }
}

onMounted(() => {
  onResize()
  window.addEventListener("resize", onResize, { passive: true })
  window.visualViewport?.addEventListener("resize", onResize, { passive: true })
  scheduleBreathing(props.breatheDelay)
  // Fetch the destination page's code now, so the turn doesn't stall on a network request
  preloadRouteComponents(props.to)
})
onBeforeUnmount(() => {
  window.removeEventListener("resize", onResize)
  window.visualViewport?.removeEventListener("resize", onResize)
  clearTimeout(turnTimer)
  stopBreathing()
  lockScroll(false)
})
</script>

<template>
  <button
    type="button"
    class="curl"
    :class="{ 'is-breathing': breathing, 'is-dragging': dragging, 'is-away': away && !turning }"
    :tabindex="away && !turning ? -1 : undefined"
    :aria-hidden="away && !turning ? 'true' : undefined"
    :style="{ '--s': `${size}px`, '--page': bg, '--reveal': revealBg }"
    aria-label="Turn the page"
    @pointerenter="onEnter"
    @pointerleave="onLeave"
    @pointerdown="onDown"
    @pointermove="onMove"
    @pointerup="onUp"
    @pointercancel="onUp"
    @keydown.enter.prevent="turnPage"
    @keydown.space.prevent="turnPage"
  >
    <!-- What's under the page -->
    <span class="curl__reveal" aria-hidden="true">
      <!-- Slot gets the positioned box style; defaults to the psych eye -->
      <slot :box-style="eyeStyle">
        <svg class="curl__eye" :style="eyeStyle" viewBox="230 270 540 400">
          <PsychEye />
        </svg>
      </slot>
    </span>
    <!-- The back of the folded-over corner -->
    <span class="curl__flap-shadow" aria-hidden="true">
      <span class="curl__flap" />
    </span>
  </button>
</template>

<style scoped>
.curl {
  position: fixed;
  right: 0;
  bottom: 0;
  z-index: 50;
  width: var(--s);
  height: var(--s);
  padding: 0;
  border: 0;
  background: none;
  cursor: grab;
  touch-action: none;
  overscroll-behavior: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    width 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),
    height 0.6s cubic-bezier(0.3, 0.7, 0.2, 1),
    transform 0.4s ease;
  /* only the folded square is interactive, not the empty box around it */
  clip-path: polygon(100% 0, 100% 100%, 0 100%, 0 0);
}

.curl.is-dragging {
  cursor: grabbing;
  transition: none;
}

/* Idle breathing is set every frame from JS, so no size transition while it runs */
.curl.is-breathing {
  transition: transform 0.4s ease;
}

/* Slid off past the corner while it isn't wanted */
.curl.is-away {
  transform: translate(100%, 100%);
  pointer-events: none;
}

.curl:focus-visible {
  outline: 2px solid #000;
  outline-offset: -4px;
}

/* Lower-right triangle: the page underneath */
.curl__reveal {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background:
    linear-gradient(135deg, transparent 50%, rgba(0, 0, 0, 0.35) 50%, transparent 62%),
    var(--reveal);
  clip-path: polygon(100% 0, 100% 100%, 0 100%);
}

.curl__eye {
  position: absolute;
  overflow: visible;
}

/* Revealed content (default eye or slot) eases with the curl, except while it's set per frame */
.curl__reveal > :deep(*) {
  transition-property: width, height, right, bottom;
  transition-duration: 0.6s;
  transition-timing-function: cubic-bezier(0.3, 0.7, 0.2, 1);
}
.curl.is-dragging .curl__reveal > :deep(*),
.curl.is-breathing .curl__reveal > :deep(*) {
  transition: none;
}

/* Upper-left triangle: the back of the page, folded over */
.curl__flap-shadow {
  position: absolute;
  inset: 0;
  filter: drop-shadow(-3px -3px 6px rgba(0, 0, 0, 0.25));
}

.curl__flap {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(135deg, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.2) 35%, rgba(0, 0, 0, 0.12) 50%),
    var(--page);
  clip-path: polygon(0 0, 100% 0, 0 100%);
  transition: background-color 0.5s ease;
}
</style>
