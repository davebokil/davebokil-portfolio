<script setup>
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const pageUrl = `${siteUrl}/g-league-vote`

const title = "G-League Vote: Case Study | Dave Bokil"
const description =
  "How I designed and delivered a custom secure SMS voting platform that enabled the historic NBA G-League unionization vote, as Senior Full Stack Developer at the NBPA."

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: pageUrl,
  // TODO: replace with a dedicated G-League Vote OG image once available
  ogImage: `${siteUrl}/images/og-image.jpg`,
  ogImageWidth: 1536,
  ogImageHeight: 1024,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: `${siteUrl}/images/og-image.jpg`,
})

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
  // Not linked from the site (hidden in SiteNav / projects.js): keep it out of search results
  meta: [{ name: "robots", content: "noindex" }],
})

const { trackEvent } = useTrackEvent()

function trackCtaClick(label, destination) {
  trackEvent("case_study_cta_click", "g-league-vote", label, destination)
}
</script>

<template>
  <SiteNav solid />
  <main class="casestudy">
    <div class="casestudy__wrap">
      <a class="casestudy__back" href="/">&larr; davebokil.com</a>

      <!-- Hero -->
      <section class="casestudy__hero">
        <p class="casestudy__eyebrow">Case Study</p>
        <h1 class="casestudy__title">G-League Unionization Vote</h1>
        <p class="casestudy__dek">
          Secure SMS Voting Platform. Designed and delivered a custom secure
          voting platform that enabled the historic NBA G-League unionization
          vote, one of the most consequential digital products in NBPA history.
        </p>
        <p class="casestudy__meta">
          Role: Senior Full Stack Developer &middot; Company: NBPA &middot; 2022
        </p>

        <div class="casestudy__tags">
          <span class="casestudy__tag">Full Stack</span>
          <span class="casestudy__tag">Security</span>
          <span class="casestudy__tag">JavaScript</span>
          <span class="casestudy__tag">Twilio</span>
          <span class="casestudy__tag">Civic Tech</span>
        </div>

        <div class="casestudy__cta-row">
          <a
            class="casestudy__button"
            href="/contact"
            @click="trackCtaClick('Contact (hero)', '/contact')"
          >
            Contact
          </a>
        </div>
      </section>

      <!-- Overview -->
      <section class="casestudy__section">
        <h2>Overview</h2>
        <p>
          When G-League players moved to hold a unionization vote, the NBPA
          needed a secure, real-time digital voting system on a compressed
          timeline. Standard off-the-shelf tools couldn't meet the security or
          operational requirements. I built it from scratch.
        </p>
      </section>

      <PasswordGate page-id="g-league-vote">
      <!-- Technical Approach -->
      <section class="casestudy__section">
        <h2>Technical Approach</h2>
        <p>
          I designed and delivered a custom SMS-based secure voting platform
          using JavaScript and the Twilio API. The system enabled real-time
          voting for hundreds of G-League players across the country, with
          authentication, vote verification, and real-time tallying built to
          withstand the scrutiny of a union election.
        </p>
      </section>

      <!-- Impact -->
      <section class="casestudy__section">
        <h2>Impact</h2>
        <p>
          The platform facilitated the G-League's historic unionization vote
          successfully, a landmark moment for professional basketball labor
          rights. Described internally as one of the most consequential digital
          products in NBPA history.
        </p>
      </section>
      </PasswordGate>

      <!-- Footer CTA -->
      <section class="casestudy__footer">
        <div class="casestudy__cta-row">
          <a
            class="casestudy__button"
            href="/contact"
            @click="trackCtaClick('Contact (footer)', '/contact')"
          >
            Contact
          </a>
        </div>
        <a class="casestudy__back" href="/">&larr; davebokil.com</a>
      </section>
    </div>
  </main>
</template>

<style scoped src="../../assets/css/casestudy.css"></style>

<style scoped>
.casestudy__dek {
  font-size: 1.15rem;
  max-width: 42rem;
  margin: 0 0 1rem;
}

.casestudy__meta {
  opacity: 0.7;
  margin: 0 0 1.5rem;
}

.casestudy__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

</style>
