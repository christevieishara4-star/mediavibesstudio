(() => {
  const form = document.querySelector('#class-form');
  const list = document.querySelector('#class-list');
  if (!form || !list) return;
  const key = 'mvbs-class-draft';
  let classes = window.MEDIA_VIBE_CONFIG?.classes || [];
  try { classes = JSON.parse(localStorage.getItem(key) || 'null') || classes; } catch {}
  function draw() {
    list.replaceChildren();
    classes.forEach((c, index) => {
      const row = document.createElement('p');
      const date = new Intl.DateTimeFormat(undefined, {
        timeZone: 'Africa/Kampala', dateStyle: 'medium', timeStyle: 'short'
      }).format(new Date(c.when));
      row.append(document.createTextNode(c.topic + ' · ' + date + ' EAT '));
      const remove = document.createElement('button');
      remove.type = 'button'; remove.textContent = 'Remove';
      remove.addEventListener('click', () => { classes.splice(index, 1); save(); draw(); });
      row.append(remove); list.append(row);
    });
  }
  function save() { try { localStorage.setItem(key, JSON.stringify(classes)); } catch {} }
  form.addEventListener('submit', e => {
    e.preventDefault();
    const topic = form.elements.topic.value.trim();
    const when = form.elements.when.value;
    const link = form.elements.link.value.trim();
    if (!topic || !when || (link && !/^https:\/\//i.test(link))) {
      form.reportValidity();
      if (link && !/^https:\/\//i.test(link)) {
        form.elements.link.setCustomValidity('Enter an https:// link.');
        form.elements.link.reportValidity();
      }
      return;
    }
    const date = new Date(when + ':00+03:00');
    if (!Number.isFinite(date.getTime())) return;
    classes.push({ topic, when: date.toISOString(), link });
    save(); draw(); form.reset();
  });
  form.elements.link.addEventListener('input', () => form.elements.link.setCustomValidity(''));
  window.StudioClassEditor = { getClasses: () => classes };
  draw();
})();
