<script setup>
const config = useRuntimeConfig()
const siteUrl = config.public.siteUrl
const pageUrl = `${siteUrl}/contact`

const title = "Contact — Dave Bokil"
const description = "Get in touch with Dave Bokil."

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogType: "website",
  ogUrl: pageUrl,
  twitterCard: "summary",
  twitterTitle: title,
  twitterDescription: description,
})

useHead({
  link: [{ rel: "canonical", href: pageUrl }],
})

// Hovering a title letter repaints the page, like the homepage wordmark (see WiggleWord)
const bg = usePageColor()

const form = reactive({ name: "", email: "", message: "" })
const status = ref("idle") // idle | sending | success | error
const errorMessage = ref("")

async function handleSubmit() {
  status.value = "sending"
  errorMessage.value = ""

  try {
    await $fetch("/api/contact", {
      method: "POST",
      body: { ...form },
    })
    status.value = "success"
    form.name = ""
    form.email = ""
    form.message = ""
  } catch (error) {
    status.value = "error"
    errorMessage.value = error?.data?.statusMessage || "Something went wrong. Please try again."
  }
}
</script>

<template>
  <main class="policy" :style="{ backgroundColor: bg }">
    <SiteNav light />
    <div class="policy__wrap">
      <WiggleWord tag="h1" class="policy__title" text="CONTACT" label="Contact" @color="bg = $event" />

      <p>
Got a question, a project in mind, or just want to say hello? Drop a message below and I'll get back to you soon.
      </p>

      <form class="policy__form" @submit.prevent="handleSubmit">
        <label class="policy__field">
          <span>Name</span>
          <input v-model="form.name" type="text" name="name" required :disabled="status === 'sending'" />
        </label>
        <label class="policy__field">
          <span>Email</span>
          <input v-model="form.email" type="email" name="email" required :disabled="status === 'sending'" />
        </label>
        <label class="policy__field">
          <span>Message</span>
          <textarea v-model="form.message" name="message" rows="5" required :disabled="status === 'sending'"></textarea>
        </label>

        <button type="submit" class="policy__submit" :disabled="status === 'sending'">
          {{ status === "sending" ? "Sending…" : "Send Message" }}
        </button>

        <p v-if="status === 'success'" class="policy__status policy__status--success">
          Thanks — your message has been sent. I'll get back to you soon.
        </p>
        <p v-if="status === 'error'" class="policy__status policy__status--error">
          {{ errorMessage }}
        </p>
      </form>
    </div>
    <SiteFooter class="contact-footer" />
  </main>
</template>

<style scoped>
/* Peachpuff canvas (recoloured by the title letters) with black type, like the homepage */
.policy {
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
  .policy {
    padding-top: 9rem; /* clear the nav, which overlays the top of the page */
  }
}

/* Footer spans the page edge to edge, lining up with the nav (cancels the side padding) */
.contact-footer {
  align-self: stretch;
  margin: auto -5vw 0;
  padding-top: 6rem;
}

.policy__wrap {
  width: 100%;
  max-width: 42rem;
  line-height: 1.6;
}

.policy__title {
  display: block;
  font-family: var(--font-sans);
  font-weight: 900;
  font-size: min(18vw, 8.9rem); /* CONTACT spans the 42rem column */
  line-height: 0.85;
  letter-spacing: -0.015em;
  white-space: nowrap;
  margin: 0 0 2rem;
}

.policy p {
  margin: 0 0 1.25rem;
}

.policy__wrap a {
  color: #000;
  text-decoration: underline;
}

.policy__wrap a:hover {
  color: #555;
}

.policy__form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin: 1.5rem 0 3rem;
}

.policy__field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: -0.015em;
  opacity: 0.85;
}

.policy__field input,
.policy__field textarea {
  font-family: inherit;
  font-size: 1rem;
  font-weight: 400;
  text-transform: none;
  letter-spacing: normal;
  color: #000;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.35);
  padding: 0.5rem 0;
  resize: vertical;
}

.policy__field input:focus,
.policy__field textarea:focus {
  outline: none;
  border-bottom-color: #000;
}

.policy__field input:disabled,
.policy__field textarea:disabled {
  opacity: 0.5;
}

.policy__submit {
  align-self: flex-start;
  font-family: inherit;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: -0.015em;
  color: #000;
  background: transparent;
  border: 1px solid rgba(0, 0, 0, 0.6);
  padding: 0.65rem 1.5rem;
  cursor: pointer;
}

.policy__submit:hover:not(:disabled) {
  color: #fff;
  background: #000;
  border-color: #000;
}

.policy__submit:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.policy__status {
  margin: 0.5rem 0 0;
  font-size: 0.9rem;
}

.policy__status--success {
  opacity: 0.85;
}

.policy__status--error {
  color: #a3141a;
}
</style>
