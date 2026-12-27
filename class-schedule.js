(() => {
  const list = document.querySelector('#class-schedule');
  const countdown = document.querySelector('#countdown');
  if (!list || !countdown) return;
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local time';
  document.querySelector('#timezone-label').textContent = zone;
  const format = new Intl.DateTimeFormat(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'
  });
  const classes = (window.MEDIA_VIBE_CONFIG?.classes || [])
    .filter(c => c && typeof c.topic === 'string' && Number.isFinite(Date.parse(c.when)))
    .sort((a, b) => Date.parse(a.when) - Date.parse(b.when));
  function render() {
    const now = Date.now();
    const upcoming = classes.filter(c => Date.parse(c.when) > now);
    list.replaceChildren();
    if (!upcoming.length) {
      countdown.textContent = 'No upcoming classes scheduled yet.';
      return;
    }
    const mins = Math.ceil((Date.parse(upcoming[0].when) - now) / 60000);
    countdown.textContent = 'Next class in ' + Math.floor(mins / 1440) + 'd ' +
      Math.floor((mins % 1440) / 60) + 'h ' + (mins % 60) + 'm';
    upcoming.forEach(c => {
      const article = document.createElement('article');
      article.className = 'schedule-item';
      const info = document.createElement('div');
      info.className = 'schedule-info';
      const time = document.createElement('span');
      time.className = 'schedule-type';
      time.textContent = format.format(new Date(c.when));
      const title = document.createElement('h3');
      title.textContent = c.topic;
      info.append(time, title);
      article.append(info);
      if (/^https:\/\//i.test(c.link || '')) {
        const a = document.createElement('a');
        a.className = 'join-live'; a.href = c.link;
        a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.textContent = 'Join live ↗'; article.append(a);
      }
      list.append(article);
    });
  }
  render();
  setInterval(render, 60000);
})();
