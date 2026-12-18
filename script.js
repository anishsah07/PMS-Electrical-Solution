// PMS Electrical Solution — update these details before publishing.
const SITE_CONFIG = {
  contactEmail: "pmselectrical07@gmail.com",
  whatsappNumber: "9779851232966",
  socialLinks: {
    facebook: "https://www.facebook.com/profile.php?id=61589942579179",
    instagram: "https://www.instagram.com/pmselectrical07/",
    tiktok: "https://www.tiktok.com/@pmselectricalsolution",
  },
};

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

document.getElementById('year').textContent = new Date().getFullYear();

// Activate social profile buttons only when the official URLs are supplied.
const socialNames = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok' };
document.querySelectorAll('[data-social]').forEach(link => {
  const platform = link.dataset.social;
  const url = SITE_CONFIG.socialLinks[platform];
  if (url && /^https:\/\//i.test(url)) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.removeAttribute('aria-disabled');
  } else {
    link.href = '#social-links';
    link.setAttribute('aria-disabled', 'true');
    link.addEventListener('click', event => event.preventDefault());
  }
});


document.getElementById('contactForm').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const service = String(data.get('service') || '').trim();
  const message = String(data.get('message') || '').trim();
  const enquiry = [
    'Hello PMS Electrical Solution, I would like to make an enquiry.',
    '',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Service required: ${service}`,
    `Project details: ${message || 'I would like to discuss this service.'}`
  ].join('\n');
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(enquiry)}`;
  const hint = document.getElementById('formHint');
  hint.textContent = 'Opening WhatsApp with your enquiry. Please review the message and tap Send in WhatsApp.';
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});


// Progressive scroll reveals: no content is hidden when JavaScript is unavailable.
const revealTargets = document.querySelectorAll(
  '.section-heading, .service-card, .about-art, .about-copy, .expertise-item, .why-list > div, .reviews-copy, .google-rating-card, .social-inner > div, .contact-copy, .contact-form, .map-panel'
);
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.body.classList.add('js-reveal');
  revealTargets.forEach((element) => element.classList.add('reveal'));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
  revealTargets.forEach((element) => revealObserver.observe(element));
}
