// Smooth scrolling is skipped when the operating system asks for reduced
// motion; the stylesheet's reduced-motion rule does not cover scrolling.
export function scrollToTop(): void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
}
