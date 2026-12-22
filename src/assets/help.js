'use strict';

(() => {
  const menu = document.querySelector('.help-menu');
  const toggle = document.getElementById('help-toggle');
  const options = document.getElementById('help-options');
  const contact = options.querySelector('button');
  const faq = options.querySelector('a');
  const language = document.querySelector('.language-menu');
  const mobileNav = document.querySelector('.menu');
  const dialog = document.getElementById('contact-dialog');
  const form = document.getElementById('contact-form');
  const fields = [...form.querySelectorAll('input, textarea')];
  const title = document.getElementById('contact-title');
  const intro = document.getElementById('service-intro');
  const plan = document.getElementById('private-plan');
  const body = form.elements.contactBody;
  const defaultTitle = title.textContent;
  const defaultPrompt = body.placeholder;
  const preview = document.getElementById('contact-preview');
  const summary = document.getElementById('contact-summary');
  const copy = document.getElementById('contact-copy');
  const status = document.getElementById('contact-status');
  let timer;
  let hovering = false;

  function showOptions(open, hover = false) {
    clearTimeout(timer);
    hovering = open && hover;
    if (open) {
      language.open = false;
      if (mobileNav?.getAttribute('aria-expanded') === 'true') mobileNav.click();
    }
    toggle.setAttribute('aria-expanded', String(open));
    options.hidden = !open;
  }

  toggle.addEventListener('click', () => showOptions(options.hidden || hovering));
  menu.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(timer);
    if (options.hidden && !language.open && mobileNav?.getAttribute('aria-expanded') !== 'true') {
      timer = setTimeout(() => showOptions(true, true), 130);
    }
  });
  menu.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(timer);
    if (hovering && !options.contains(document.activeElement)) {
      timer = setTimeout(() => showOptions(false), 200);
    }
  });
  menu.addEventListener('keydown', event => {
    if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
    event.preventDefault();
    showOptions(true);
    const next = event.target === toggle ? (event.key === 'ArrowDown' ? contact : faq)
      : event.target === contact ? faq : contact;
    next.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || options.hidden) return;
    if (menu.contains(document.activeElement)) toggle.focus();
    showOptions(false);
  });
  for (const type of ['click', 'focusin']) {
    document.addEventListener(type, event => {
      if (!menu.contains(event.target)) showOptions(false);
    });
  }
  faq.addEventListener('click', () => showOptions(false));
  contact.addEventListener('click', () => {
    showOptions(false);
    toggle.focus({ preventScroll: true });
    dialog.showModal();
  });
  document.querySelectorAll('button[data-service]').forEach(button => {
    button.addEventListener('click', () => {
      const privateTrip = button.dataset.service === 'private';
      if (mobileNav?.getAttribute('aria-expanded') === 'true') mobileNav.focus({preventScroll:true});
      dialog.dataset.service = button.dataset.service;
      title.textContent = button.firstChild.textContent;
      intro.textContent = button.dataset.intro;
      intro.hidden = false;
      body.placeholder = button.dataset.prompt;
      plan.hidden = plan.disabled = !privateTrip;
      dialog.showModal();
    });
  });
  document.getElementById('contact-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    form.reset();
    delete dialog.dataset.service;
    title.textContent = defaultTitle;
    body.placeholder = defaultPrompt;
    if (plan) {
      intro.hidden = true;
      plan.hidden = plan.disabled = true;
    }
    fields.forEach(field => field.setCustomValidity(''));
    form.hidden = false;
    preview.hidden = true;
    summary.value = '';
    status.textContent = '';
  });

  // Build plain text in this dialog only. Nothing is posted or persisted.
  form.noValidate = true;
  for (const field of fields) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const active = fields.filter(field => !field.matches(':disabled'));
    for (const field of active) {
      field.setCustomValidity(field.required && !field.value.trim() ? form.dataset.empty :
        field.validity.typeMismatch ? form.dataset.invalid : '');
    }
    if (!form.reportValidity()) return;
    const separator = document.documentElement.lang.startsWith('zh') ? '：' : ': ';
    const lines = active.filter(field => field.value.trim()).map(field => {
      const label = field.labels[0].firstChild.textContent.trim();
      return label + separator + field.value.trim();
    });
    if (dialog.dataset.service) lines.unshift(title.textContent, '');
    summary.value = lines.join('\n');
    form.hidden = true;
    preview.hidden = false;
    summary.focus();
  });
  document.getElementById('contact-edit').addEventListener('click', () => {
    preview.hidden = true;
    status.textContent = '';
    form.hidden = false;
    form.elements.contactBody.focus();
  });
  copy.addEventListener('click', async () => {
    const text = summary.value;
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      // Offline or embedded pages can deny clipboard access. Keep the text selected.
      if (!dialog.open || preview.hidden || summary.value !== text) return;
      summary.focus();
      summary.select();
      try { copied = document.execCommand('copy'); } catch {}
    }
    if (dialog.open && !preview.hidden && summary.value === text) {
      status.textContent = copied ? copy.dataset.done : copy.dataset.manual;
    }
  });
})();
