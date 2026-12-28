(() => {
  const form = document.querySelector('#message-setup-form');
  const config = window.MEDIA_VIBE_CONFIG || {};
  for (const key of ['serviceId', 'templateId', 'publicKey', 'receiptTemplateId']) {
    form.elements[key].value = config.emailjs?.[key] || '';
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const emailjs = Object.fromEntries(new FormData(form).entries());
    const updated = { ...config, emailjs };
    const blob = new Blob(['window.MEDIA_VIBE_CONFIG = ' + JSON.stringify(updated, null, 2) + ';\n'], { type: 'text/javascript' });
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'site-config.js'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    document.querySelector('#message-setup-status').textContent = 'Settings downloaded. Upload site-config.js to GitHub to publish.';
  });
})();
