(() => {
  const platforms = {
    youtube: { name: "YouTube", hosts: ["youtube.com", "youtu.be", "youtube-nocookie.com"] },
    tiktok: { name: "TikTok", hosts: ["tiktok.com"] },
    instagram: { name: "Instagram", hosts: ["instagram.com"] },
    facebook: { name: "Facebook", hosts: ["facebook.com", "fb.watch"] },
    linkedin: { name: "LinkedIn", hosts: ["linkedin.com"] }
  };
  function valid(key, value) {
    if (!platforms[key] || !value) return "";
    try {
      const u = new URL(value.trim());
      if (u.protocol !== "https:" || !platforms[key].hosts.some(h => u.hostname === h || u.hostname.endsWith("." + h))) return "";
      return u.href;
    } catch { return ""; }
  }
  function embed(key, link) {
    if (!link) return "";
    const u = new URL(link), parts = u.pathname.split("/").filter(Boolean);
    if (key === "youtube") {
      const id = u.hostname === "youtu.be" ? parts[0] : u.searchParams.get("v") || (["live","shorts","embed"].includes(parts[0]) ? parts[1] : "");
      return /^[\w-]{11}$/.test(id || "") ? "https://www.youtube-nocookie.com/embed/" + id : "";
    }
    if (key === "tiktok") {
      const i = parts.indexOf("video"), id = i >= 0 ? parts[i + 1] : "";
      return /^\d+$/.test(id || "") ? "https://www.tiktok.com/player/v1/" + id : "";
    }
    if (key === "instagram") {
      return ["p","reel","tv"].includes(parts[0]) && /^[\w-]+$/.test(parts[1] || "") ? "https://www.instagram.com/" + parts[0] + "/" + parts[1] + "/embed/" : "";
    }
    if (key === "facebook") return "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(link) + "&show_text=false";
    if (key === "linkedin") {
      const match = link.match(/(?:activity[:\-]|ugcPost[:\-]|share[:\-])(\d+)/i);
      return match ? "https://www.linkedin.com/embed/feed/update/urn:li:activity:" + match[1] : "";
    }
    return "";
  }
  window.StudioVideoLinks = { platforms, valid, embed };
})();
