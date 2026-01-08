gsap.registerPlugin(ScrollTrigger);

function initHeaderScroll() {
  const header = document.querySelector('header');
  if (!header) return;

  // If this is not a hero page (e.g., contact or gallery), keep header in scrolled state
  if (!document.querySelector('.hero')) {
    header.classList.add('scrolled');
  } else {
    if (window.scrollY > 50) header.classList.add('scrolled');
  }

  ScrollTrigger.create({
    trigger: "body",
    start: "top -80px",
    onEnter: () => header.classList.add("scrolled"),
    onLeaveBack: () => header.classList.remove("scrolled")
  });
}

document.addEventListener('DOMContentLoaded', initHeaderScroll);
