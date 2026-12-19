let observers: IntersectionObserver[] = [];

document.addEventListener('astro:before-swap', () => {
  observers.forEach((observer) => observer.disconnect());
  observers = [];
});

document.addEventListener('astro:page-load', () => {
  if (!('IntersectionObserver' in window)) return;

  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'));
  const sections = links.flatMap((link) => {
    const section = document.getElementById(link.hash.slice(1));
    return section ? [section] : [];
  });
  const visible = new Set<Element>();
  const navigation = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    const active = sections.find((section) => visible.has(section));
    links.forEach((link) => {
      if (active && link.hash === `#${active.id}`) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-15% 0px -45% 0px' });
  sections.forEach((section) => navigation.observe(section));
  observers.push(navigation);

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const reveal = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;
      (target as HTMLElement).dataset.visible = 'true';
      reveal.unobserve(target);
    }
  }, { threshold: .06 });
  document.querySelectorAll<HTMLElement>('[data-reveal], [data-scorer]').forEach((node) => reveal.observe(node));
  observers.push(reveal);
});
