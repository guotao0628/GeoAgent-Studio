// Content is always readable, including before this script loads and in print.
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
if (motion.matches && 'IntersectionObserver' in window) {
  const targets = document.querySelectorAll([
    '.home-section .overview-layout > :first-child',
    '.home-section .book-notice',
    '.value-card',
    '.scenario-card',
    '.milestones li',
    '.inner-content .content-card',
    '.inner-content .screen-card',
    '.inner-content .resource-link-card',
    '.inner-content .doc-step',
    '.inner-content .faq-list details',
    '.architecture-check-grid article',
  ].join(','));

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (motion.matches && !entry.target.matches(':focus-within')) {
        const element = entry.target;
        element.classList.add('entered-view');
        element.addEventListener('animationend', () => element.classList.remove('entered-view'), { once: true });
      }
    }
  }, { rootMargin: '0px 0px 24px' });

  // Leave the initial viewport alone, including restored scroll positions.
  for (const target of targets) {
    if (target.getBoundingClientRect().top >= window.innerHeight) observer.observe(target);
  }
}
