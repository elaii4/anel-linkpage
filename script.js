// Tracking clicks en plataformas
document.querySelectorAll('.icon').forEach(icon => {
  icon.addEventListener('click', () => {
    const label = icon.getAttribute('data-label');

    if (typeof gtag === 'function') {
      gtag('event', 'click_platform', {
        'event_category': 'engagement',
        'event_label': label
      });
    }
  });
});