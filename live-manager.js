(() => {
  const { platforms, valid } = window.StudioVideoLinks;
  const config = window.MEDIA_VIBE_CONFIG || {};
  const fields = document.querySelector("#video-fields");
  const status = document.querySelector("#manager-status");
  const preview = document.querySelector("#manager-preview");
  const draftKey = "mvbs-video-links-draft";
  let draft = config.videos || {};
  try { draft = JSON.parse(localStorage.getItem(draftKey) || "null") || draft; } catch {}
  Object.entries(platforms).forEach(([key, platform]) => {
    const label = document.createElement("label");
    label.textContent = platform.name + " video or live link";
    const input = document.createElement("input");
    input.type = "url"; input.name = key; input.placeholder = "https://"; input.value = draft[key] || "";
    label.append(input); fields.append(label);
  });
  function collect() {
    const result = {};
    for (const key of Object.keys(platforms)) {
      const input = fields.querySelector('[name="' + key + '"]');
      const value = input.value.trim();
      result[key] = valid(key, value);
      if (value && !result[key]) {
        status.textContent = "Please enter a valid " + platforms[key].name + " link beginning with https://.";
        input.focus(); return null;
      }
    }
    return result;
  }
  function save() {
    const links = collect();
    if (!links) return null;
    try { localStorage.setItem(draftKey, JSON.stringify(links)); } catch {}
    return links;
  }
  document.querySelector("#video-manager").addEventListener("submit", e => {
    e.preventDefault(); if (save()) status.textContent = "Draft saved on this device. Download and upload it to publish.";
  });
  document.querySelector("#preview-links").addEventListener("click", () => {
    const links = save(); if (!links) return;
    preview.replaceChildren();
    Object.entries(links).forEach(([key, link]) => {
      if (!link) return;
      const a = document.createElement("a");
      a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = platforms[key].name + " ↗"; preview.append(a);
    });
    if (!preview.childElementCount) preview.textContent = "Add a link to preview it.";
    status.textContent = "Preview links are ready below the form.";
  });
  document.querySelector("#download-config").addEventListener("click", () => {
    const videos = save(); if (!videos) return;
    const social = window.StudioSocialEditor.getLinks();
    if (!social) return;
    const updated = { ...config, videos, social, classes: window.StudioClassEditor.getClasses() };
    const blob = new Blob(["window.MEDIA_VIBE_CONFIG = " + JSON.stringify(updated, null, 2) + ";\n"], { type: "text/javascript" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "site-config.js"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Settings downloaded. Upload site-config.js on GitHub to publish.";
  });
})();
