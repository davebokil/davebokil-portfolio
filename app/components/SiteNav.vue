<script setup>
import { projectsIn } from "~/data/projects"

defineProps({
  solid: { type: Boolean, default: false },
  light: { type: Boolean, default: false }, // black links, for pages on a light background
})

// Case studies first, then the award write-ups; side projects get their own menu
const portfolio = [...projectsIn("work"), ...projectsIn("recognition")]
const side = projectsIn("side")

const { trackEvent } = useTrackEvent()

function trackMenuClick(label, destination) {
  trackEvent("menu_click", "navigation", label, destination)
}
</script>

<template>
  <div class="frame" :class="{ 'frame--solid': solid, 'frame--light': light }">
    <div class="frame__links">
      <div class="frame__links__dropdown">
        <button type="button" class="frame__links__dropdown-trigger" aria-haspopup="true" @click="trackMenuClick('Portfolio (menu open)', null)">
          Portfolio
        </button>
        <div class="frame__links__submenu">
          <a
            v-for="p in portfolio"
            :key="p.href"
            class="frame__links__submenu-item"
            :href="p.href"
            :target="p.external ? '_blank' : undefined"
            :rel="p.external ? 'noreferrer' : undefined"
            @click="trackMenuClick(p.trackLabel, p.href)"
          >{{ p.navLabel || p.title }}</a>
        </div>
      </div>
      <div class="frame__links__dropdown">
        <button type="button" class="frame__links__dropdown-trigger" aria-haspopup="true" @click="trackMenuClick('Side Projects (menu open)', null)">
         Fun Stuff 🎹
        </button>
        <div class="frame__links__submenu">
          <a
            v-for="p in side"
            :key="p.href"
            class="frame__links__submenu-item"
            :href="p.href"
            target="_blank"
            rel="noreferrer"
            @click="trackMenuClick(p.trackLabel, p.href)"
          >{{ p.title }}</a>
        </div>
      </div>
      <a href="https://www.linkedin.com/in/davebokil/" target="_blank" rel="noreferrer" @click="trackMenuClick('LinkedIn', 'https://www.linkedin.com/in/davebokil/')">LinkedIn</a>
      <a href="https://github.com/davebokil" target="_blank" rel="noreferrer" @click="trackMenuClick('GitHub', 'https://github.com/davebokil')">GitHub</a>
      <a href="/contact" @click="trackMenuClick('Contact', '/contact')">Contact</a>
    </div>
  </div>
</template>

<style scoped>
.frame--solid {
  background: #000;
}

/* Black links on light pages (homepage, contact) */
.frame--light a,
.frame--light .frame__links__dropdown-trigger {
  color: #000;
}

.frame--light a:hover,
.frame--light .frame__links__dropdown-trigger:hover {
  color: #555;
}

.frame--light .frame__links__submenu::before,
.frame--light .frame__links__submenu-item::after,
.frame--light .frame__links__submenu-item::before {
  background: rgba(0, 0, 0, 0.5);
}

@media screen and (min-width: 53em) {
  .frame--solid {
    position: static;
    height: auto;
  }
}
</style>
