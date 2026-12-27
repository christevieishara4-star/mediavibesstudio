(() => {
  const area = document.querySelector("#video-stage");
  if (!area) return;
  const { platforms, valid, embed } = window.StudioVideoLinks;
  const config = window.MEDIA_VIBE_CONFIG || {};
  const links = Object.fromEntries(Object.keys(platforms).map(key => [key, valid(key, config.videos?.[key] || "")]));
  if (!links.youtube && /^[\w-]{11}$/.test(config.youtubeLiveId || "")) links.youtube = "https://www.youtube.com/watch?v=" + config.youtubeLiveId;
  const tabs = document.querySelector("#video-platforms"), caption = document.querySelector("#video-caption");
  function show(key) {
    area.replaceChildren();
    tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.platform === key)));
    const link = links[key], src = embed(key, link);
    if (src) {
      const frame = document.createElement("iframe");
      frame.src = src; frame.title = platforms[key].name + " video";
      frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      frame.allowFullscreen = true; frame.loading = "lazy";
      area.append(frame);
    } else {
      const message = document.createElement("p");
      message.textContent = link ? "This video opens on " + platforms[key].name + "." : "No video link has been added yet. Choose Manage video links to prepare one.";
      area.append(message);
    }
    caption.replaceChildren();
    if (link) {
      const a = document.createElement("a");
      a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = "Open on " + platforms[key].name + " ↗"; caption.append(a);
    }
  }
  Object.entries(platforms).forEach(([key, p]) => {
    const b = document.createElement("button"); b.type = "button"; b.dataset.platform = key;
    b.textContent = p.name; b.addEventListener("click", () => show(key)); tabs.append(b);
  });
  show(Object.keys(links).find(k => links[k]) || "youtube");
})();
