// The soft, mid-tone colours the wordmark letters repaint the page with (see WiggleWord).
export const PALETTE = [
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

// The page background, shared across pages for the visit. Each fresh load starts on a random
// palette colour; useState picks it on the server and hands it to the client, so hydration matches.
export function usePageColor() {
  return useState("page-bg", () => PALETTE[Math.floor(Math.random() * PALETTE.length)])
}
