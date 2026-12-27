(() => {
  const root = document.querySelector('#social-fields');
  if (!root) return;
  const platforms = {
    youtube: ['YouTube', ['youtube.com', 'youtu.be']],
    tiktok: ['TikTok', ['tiktok.com']],
    instagram: ['Instagram', ['instagram.com']],
    facebook: ['Facebook', ['facebook.com', 'fb.com']],
    x: ['X', ['x.com', 'twitter.com']],
    linkedin: ['LinkedIn', ['linkedin.com']]
  };
  const inputs = {};
  for (const [key, [name]] of Object.entries(platforms)) {
    const label = document.createElement('label');
    label.textContent = name + ' profile link';
    const input = document.createElement('input');
    input.type = 'url'; input.placeholder = 'https://';
    input.value = window.MEDIA_VIBE_CONFIG?.social?.[key] || '';
    input.addEventListener('input', () => input.setCustomValidity(''));
    label.append(input); root.append(label); inputs[key] = input;
  }
  window.StudioSocialEditor = {
    getLinks() {
      const links = {};
      for (const [key, [name, hosts]] of Object.entries(platforms)) {
        const input = inputs[key], value = input.value.trim();
        if (!value) { links[key] = ''; continue; }
        let url;
        try { url = new URL(value); } catch {}
        if (!url || url.protocol !== 'https:' ||
            !hosts.some(host => url.hostname === host || url.hostname.endsWith('.' + host))) {
          input.setCustomValidity('Enter a valid HTTPS ' + name + ' link.');
          input.reportValidity(); return null;
        }
        links[key] = url.href;
      }
      return links;
    }
  };
})();
