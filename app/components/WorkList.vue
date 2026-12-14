<script setup>
// Homepage "Selected Work": an editorial list of the case studies (big type rows with a
// one-line summary, role, tags and one headline metric), then Recognition and Side Projects.
import { projectsIn } from "~/data/projects"

const work = projectsIn("work")
const recognition = projectsIn("recognition")
const side = projectsIn("side")

const { trackEvent } = useTrackEvent()
const track = (p) => trackEvent("work_list_click", "work_list", p.title, p.href)

</script>

<template>
  <section id="work" class="work" aria-labelledby="work-title">
    <h2 id="work-title" class="work__heading">Selected recent work</h2>
    <ul class="work__list">
      <li v-for="p in work" :key="p.href" class="work__item">
        <a
          class="work__row"
          :href="p.href"
          @click="track(p)"
        >
          <span class="work__title">
            {{ p.title }}<span class="work__arrow" aria-hidden="true">&rarr;</span>
          </span>
          <span class="work__body">
            <span class="work__summary">{{ p.summary }}</span>
            <span class="work__metric">{{ p.metric }}</span>
            <span class="work__meta">
              {{ p.role }} &middot; {{ p.year }}
            </span>
            <span class="work__tags">
              <span v-for="t in p.tags" :key="t" class="work__tag">{{ t }}</span>
            </span>
          </span>
        </a>
      </li>
    </ul>

    <div class="work__minor">
      <div class="work__group">
        <h2 class="work__heading">Recognition</h2>
        <ul class="work__list">
          <li v-for="p in recognition" :key="p.href" class="work__item">
            <a class="work__row work__row--small" :href="p.href" target="_blank" rel="noreferrer" @click="track(p)">
              <span class="work__small-title">
                {{ p.title }}<span class="work__arrow" aria-hidden="true">&nearr;</span>
                <span class="sr-only">(opens in a new tab)</span>
              </span>
              <span class="work__meta">{{ p.summary }} &middot; {{ p.year }}</span>
            </a>
          </li>
        </ul>
      </div>
      <div class="work__group">
        <h2 class="work__heading">Side projects</h2>
        <ul class="work__list">
          <li v-for="p in side" :key="p.href" class="work__item">
            <a class="work__row work__row--small" :href="p.href" target="_blank" rel="noreferrer" @click="track(p)">
              <span class="work__small-title">
                {{ p.title }}<span class="work__arrow" aria-hidden="true">&nearr;</span>
                <span class="sr-only">(opens in a new tab)</span>
              </span>
              <span class="work__meta">{{ p.summary }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <p class="work__contact">
      Hiring, collaborating, or just curious? <a href="/contact">Get in touch</a>.
    </p>

  </section>
</template>

<style scoped>
/* Black on the homepage canvas; same type system as the hero: 900 for titles, 400 elsewhere */
.work {
  color: #000;
  padding: 3rem 5vw 3rem;
}

@media screen and (min-width: 53em) {
  .work {
    padding: 8rem 3rem 10rem;
  }
}

.work__heading {
  font-family: var(--font-sans);
  font-weight: 400;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: -0.015em;
  margin: 0 0 1rem;
}

.work__list {
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid #000;
}

.work__item {
  border-bottom: 1px solid #000;
}

.work__row {
  display: grid;
  gap: 0.75rem;
  padding: 1.5rem 0;
  color: #000;
  text-decoration: none;
}

@media screen and (min-width: 53em) {
  .work__row {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: 3rem;
    align-items: start;
    padding: 2rem 0;
  }
}

.work__title {
  font-family: var(--font-sans);
  font-weight: 900;
  font-size: clamp(2.25rem, 5.5vw, 5rem);
  line-height: 0.95;
  letter-spacing: -0.015em;
}

.work__arrow {
  display: inline-block;
  margin-left: 0.25em;
  font-weight: 400;
  opacity: 0;
  transform: translateX(-0.3em);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.work__row:hover .work__arrow,
.work__row:focus-visible .work__arrow {
  opacity: 1;
  transform: none;
}

.work__body {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  font-size: clamp(1rem, 1.3vw, 1.2rem);
  line-height: 1.3;
}

.work__metric {
  font-size: clamp(1.15rem, 1.6vw, 1.5rem);
  line-height: 1.2;
}

.work__meta {
  font-size: 0.9rem;
  opacity: 0.7;
}

.work__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.work__tag {
  font-size: 0.8rem;
  padding: 0.15rem 0.6rem;
  border: 1px solid #000;
  border-radius: 999px;
}

/* --- Recognition + side projects: smaller rows, side by side on desktop */
.work__minor {
  display: grid;
  gap: 3rem;
  margin-top: 5rem;
}

@media screen and (min-width: 53em) {
  .work__minor {
    grid-template-columns: 1fr 1fr;
  }
}

.work__row--small {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  padding: 1rem 0;
}

.work__small-title {
  font-size: clamp(1.1rem, 1.6vw, 1.5rem);
  line-height: 1.2;
}

.work__contact {
  margin: 5rem 0 0;
  font-size: clamp(19px, 2.15vw, 31px);
  line-height: 1.2;
}

.work__contact a {
  color: #000;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.12em;
}

.work__contact a:hover {
  color: #555;
}

.work__row:focus-visible {
  outline: 2px solid #000;
  outline-offset: 4px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
</style>
