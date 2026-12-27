let chosen = null, media;
function setCalmFx(v) {
  chosen = v;
}
function calmFx() {
  if (chosen !== null) return chosen;
  if (media === void 0) media = typeof window !== "undefined" && typeof window.matchMedia === "function" ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  return media?.matches === true;
}
export {
  calmFx as c,
  setCalmFx as s
};
