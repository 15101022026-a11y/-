'use strict';

(() => {
  const picker = document.querySelector('.language-menu');
  const trigger = picker.querySelector('summary');

  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, event => {
      if (picker.open && !picker.contains(event.target)) picker.open = false;
    });
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && picker.open) {
      picker.open = false;
      trigger.focus();
    }
  });

  // Carry a linked section or itinerary across translations of the same page.
  function updateSection() {
    const fragment = location.hash;
    const target = fragment && document.getElementById(fragment.slice(1));
    for (const link of picker.querySelectorAll('[data-locale]')) {
      link.hash = target ? fragment : '';
    }
  }
  if (location.protocol !== 'about:') {
    updateSection();
    window.addEventListener('hashchange', updateSection);
  }
})();
