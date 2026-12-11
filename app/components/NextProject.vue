<script setup>
// "Next case study" link for the foot of a case study, so a visit doesn't end at one study.
import { nextCaseStudy } from "~/data/projects"

const props = defineProps({
  current: { type: String, required: true }, // this page's href, e.g. "/poeltl"
})

const next = computed(() => nextCaseStudy(props.current))
const { trackEvent } = useTrackEvent()
</script>

<template>
  <a
    v-if="next && next.href !== current"
    class="next"
    :href="next.href"
    @click="trackEvent('next_case_study_click', 'case_study', current, next.href)"
  >
    <span class="next__label">Next case study</span>
    <span class="next__title">{{ next.title }} <span aria-hidden="true">&rarr;</span></span>
    <span class="next__summary">{{ next.summary }}</span>
  </a>
</template>

<style scoped>
.next {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
  margin: 1rem 0 0;
  padding: 2rem 0;
  border-top: 1px solid currentColor;
  border-bottom: 1px solid currentColor;
  color: inherit;
  text-decoration: none;
}

.next__label {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: -0.015em;
  opacity: 0.7;
}

.next__title {
  font-family: var(--font-sans);
  font-weight: 900;
  font-size: clamp(2rem, 5vw, 4rem);
  line-height: 1;
  text-transform: uppercase; /* matches the case-study page titles */
  letter-spacing: -0.015em;
}

.next__summary {
  max-width: 42rem;
  opacity: 0.8;
}

.next:hover .next__title {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.1em;
}
</style>
