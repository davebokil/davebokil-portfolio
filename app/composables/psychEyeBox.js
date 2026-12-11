// Where the eye sits on /psych, in viewport px, for a viewport of vw × vh.
// Mirrors psych.vue's foreground <svg>: viewBox 0 0 1000 860, "meet", padding 4vh 16px 10vh;
// the eye occupies 230–770 × 270–670 of that viewBox (the box PsychEye documents).
// The homepage page-curl grows its eye into this box so the turn lands seamlessly.
export function psychEyeBox(vw, vh) {
  const padX = 16
  const padTop = vh * 0.04
  const w = vw - padX * 2
  const h = vh * 0.86
  const k = Math.min(w / 1000, h / 860)
  const ox = padX + (w - 1000 * k) / 2
  const oy = padTop + (h - 860 * k) / 2
  return { left: ox + 230 * k, top: oy + 270 * k, width: 540 * k, height: 400 * k }
}
