/* ==========================================================================
   EcoCart — Contact Form Validation & FAQ Accordion
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const { showToast } = window.EcoCartUI;

  // FAQ Accordion
  document.querySelectorAll('.faq-item .faq-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.faq-item').forEach(el => {
        el.classList.remove('is-open');
        el.querySelector('.faq-trigger')?.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Contact form validation
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('contactFormStatus');
  if (!form) return;

  function setError(id, hasError, msg) {
    const group = document.getElementById(id)?.closest('.form-group');
    if (!group) return;
    group.classList.toggle('has-error', hasError);
    const input = group.querySelector('.form-control');
    input?.classList.toggle('is-invalid', hasError);
    const errEl = group.querySelector('.form-error');
    if (errEl && msg) errEl.textContent = msg;
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();

    let valid = true;
    if (name.length < 2) { setError('contactName', true, 'Please enter your full name.'); valid = false; } else { setError('contactName', false); }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('contactEmail', true, 'Please enter a valid email address.'); valid = false; } else { setError('contactEmail', false); }
    if (subject.length < 3) { setError('contactSubject', true, 'Please enter a short subject.'); valid = false; } else { setError('contactSubject', false); }
    if (message.length < 12) { setError('contactMessage', true, 'Please write at least 12 characters.'); valid = false; } else { setError('contactMessage', false); }

    if (!valid) return;

    if (statusEl) {
      statusEl.innerHTML = `<div class="demo-notice" style="margin-top:1rem;background:var(--success-bg);border-color:#B7D4BF;color:var(--forest);"><div><strong>Message Validated (Demo):</strong> Thanks, ${window.EcoCartUI.escapeHTML(name)}! This frontend preview does not send emails yet—connect it to WordPress/WPForms or an API endpoint in production.</div></div>`;
    }
    form.reset();
    showToast('Message validated (demo mode)');
  });
});
