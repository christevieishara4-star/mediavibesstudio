(() => {
  const settings = window.MEDIA_VIBE_CONFIG?.emailjs || {};
  const ready = Boolean(settings.serviceId && settings.templateId && settings.publicKey);
  const endpoint = 'https://api.emailjs.com/api/v1.0/email/send';
  let sending = false;
  async function send(params, templateId = settings.templateId) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: settings.serviceId, template_id: templateId,
        user_id: settings.publicKey, template_params: params
      })
    });
    if (!response.ok) throw new Error('Delivery failed');
  }
  async function submit(form, status, params, acknowledge) {
    if (sending) return;
    sending = true;
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    status.textContent = 'Sending your message…';
    try {
      await send(params);
      status.textContent = 'Your message was sent to the studio.';
      form.reset();
      if (acknowledge && settings.receiptTemplateId) {
        // EmailJS permits one request per second.
        await new Promise(resolve => setTimeout(resolve, 1100));
        try { await send(params, settings.receiptTemplateId); }
        catch { status.textContent += ' The confirmation email could not be sent.'; }
      }
    } catch {
      status.textContent = 'The message could not be sent. Please try again or contact the studio on WhatsApp.';
    } finally {
      sending = false; button.disabled = false;
    }
  }
  const booking = document.querySelector('#booking-form');
  booking?.addEventListener('submit', event => {
    if (!ready) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const f = new FormData(booking);
    submit(booking, document.querySelector('#booking-message'), {
      name: String(f.get('name') || ''), email: String(f.get('email') || ''),
      service: String(f.get('service') || ''), budget: String(f.get('budget') || ''),
      message: String(f.get('message') || ''), request_type: 'Studio booking enquiry',
      date: new Date().toLocaleString()
    }, false);
  }, true);
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!ready || form.id !== 'auth-form' || !form.querySelector('#signup-fields:not(.hidden)')) return;
    event.preventDefault(); event.stopImmediatePropagation();
    const f = new FormData(form);
    submit(form, document.querySelector('#auth-message'), {
      name: String(f.get('fullName') || ''), email: String(f.get('email') || ''),
      country: String(f.get('country') || ''), phone: String(f.get('phone') || ''),
      request_type: 'Student access request', message: 'Please review this student access request.',
      date: new Date().toLocaleString()
    }, true);
  }, true);
})();
