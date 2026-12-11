<script setup>
// A word whose letters each repaint the page on hover: every letter carries a soft, mid-tone
// colour, emitted as `color` when the pointer enters it. Letters wiggle on hover, and until the
// visitor's first hover a random letter wiggles every few seconds to invite one.
// Used by the homepage wordmark and the contact page title.
const PALETTE = [
  "#f7c5bb", // blush
  "#f3dc9c", // butter
  "#c6dfc1", // sage
  "#c3d6ea", // powder blue
  "#dccbe8", // lilac
  "#b8e0d6", // mint
  "#f2c4d6", // rose
  "#e6d3b3", // oat
  "#f6c9a4", // apricot
]

const props = defineProps({
  text: { type: String, required: true },
  label: { type: String, default: "" }, // accessible name; defaults to the text
  tag: { type: String, default: "span" },
})
const emit = defineEmits(["color"])

const letters = computed(() =>
  [...props.text].map((c, i) => ({ c, bg: PALETTE[i % PALETTE.length] })),
)

// --- Idle nudge, until the visitor has found the effect
const nudged = ref(-1)
const interacted = ref(false)
let nudgeTimer = 0
let nudgeResetTimer = 0
function scheduleNudge() {
  nudgeTimer = setTimeout(() => {
    if (interacted.value) return
    let i
    do i = Math.floor(Math.random() * letters.value.length)
    while (i === nudged.value && letters.value.length > 1)
    nudged.value = i
    nudgeResetTimer = setTimeout(() => (nudged.value = -1), 500)
    scheduleNudge()
  }, 2500 + Math.random() * 3000)
}
function onLetterEnter(l) {
  emit("color", l.bg)
  interacted.value = true
  nudged.value = -1
}
onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  scheduleNudge()
})
onBeforeUnmount(() => {
  clearTimeout(nudgeTimer)
  clearTimeout(nudgeResetTimer)
})
</script>

<template>
  <component :is="tag" :aria-label="label || text">
    <span
      v-for="(l, i) in letters"
      :key="i"
      class="wiggle__letter"
      :class="{ 'is-nudged': nudged === i }"
      aria-hidden="true"
      @pointerenter="onLetterEnter(l)"
    >{{ l.c }}</span>
  </component>
</template>

<style scoped>
/* Each letter wiggles a little on hover to hint that it does something */
.wiggle__letter {
  display: inline-block;
  cursor: default;
  transform-origin: 50% 80%;
}

.wiggle__letter:hover,
.wiggle__letter.is-nudged {
  animation: wiggle 0.45s ease-in-out;
}

@keyframes wiggle {
  0%,
  100% {
    transform: rotate(0) translateY(0);
  }
  20% {
    transform: rotate(-4deg) translateY(-1%);
  }
  40% {
    transform: rotate(3deg);
  }
  60% {
    transform: rotate(-2deg);
  }
  80% {
    transform: rotate(1deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wiggle__letter:hover,
  .wiggle__letter.is-nudged {
    animation: none;
  }
}
</style>
