(() => {
  const courses = {
    "Photography, from the ground up": {
      category: "Photography", price: "UGX 80,000",
      topics: ["Understand exposure and camera settings", "Practice composition and working with light", "Plan and edit a simple portrait series"]
    },
    "Make videos people finish": {
      category: "Videography", price: "UGX 120,000",
      topics: ["Plan a short video and make a shot list", "Practice framing, movement and clean audio", "Edit a story with a clear beginning and ending"]
    },
    "Design a brand that feels like you": {
      category: "Graphic design", price: "UGX 150,000",
      topics: ["Explore brand identity and visual references", "Choose typography and a color palette", "Build a simple set of brand materials"]
    }
  };
  const dialog = document.querySelector("#course-guide");
  const title = dialog.querySelector("[data-guide-title]");
  const list = dialog.querySelector("[data-guide-topics]");
  const request = dialog.querySelector("[data-guide-request]");
  let selected = "";
  function openCourse(name) {
    const course = courses[name];
    if (!course) return;
    selected = name;
    dialog.querySelector("[data-guide-category]").textContent = course.category + " · " + course.price;
    title.textContent = name;
    list.replaceChildren(...course.topics.map(topic => {
      const li = document.createElement("li"); li.textContent = topic; return li;
    }));
    dialog.showModal();
  }
  document.addEventListener("click", e => {
    const button = e.target.closest("[data-enroll]");
    if (!button) return;
    e.preventDefault(); e.stopImmediatePropagation();
    openCourse(button.dataset.enroll);
  }, true);
  dialog.querySelector("[data-guide-close]").addEventListener("click", () => dialog.close());
  request.addEventListener("click", () => {
    dialog.close();
    const message = document.querySelector("#booking-form textarea");
    if (message) message.value = "I would like to join " + selected + ". Please share enrollment and payment instructions.";
    document.querySelector("#booking").scrollIntoView({ behavior: "smooth" });
    if (message) message.focus({ preventScroll: true });
  });

  const panel = document.querySelector("#student-help");
  const toggle = document.querySelector("#help-toggle");
  const log = document.querySelector("#help-log");
  const input = document.querySelector("#help-input");
  const answers = [
    { match: /pay|payment|price|cost|money|card|mtn|airtel|visa|bank|usd|ugx/, text: "Choose a payment method in Studio Payments, then enter the amount and currency. If checkout is connected, continue to the provider. Otherwise you can request payment instructions on WhatsApp. Confirm the recipient and amount before paying.", link: "#payments", label: "Open studio payments" },
    { match: /photo|camera|portrait|light/, text: "Start with Photography, from the ground up (UGX 80,000). Explore camera settings, composition and light. Open the course guide for the learning topics.", link: "#courses", label: "Explore photography" },
    { match: /video|film|editing|cinema/, text: "The video course (UGX 120,000) covers planning, shooting and editing short stories. Open the course guide to see the suggested learning path.", link: "#courses", label: "Explore video courses" },
    { match: /design|graphic|brand|logo/, text: "Design a brand that feels like you is a live design cohort (UGX 150,000). Explore its guide for the topics and enrollment options.", link: "#courses", label: "Explore design" },
    { match: /live|class time|schedule|stream|recording/, text: "Visit Live for the upcoming session schedule and available video platforms. Times shown in the schedule should be confirmed with the studio.", link: "#live", label: "View live sessions" },
    { match: /sign|login|log in|account|password|enrol|register|join/, text: "You can request student access from the studio. The current website opens an email draft for review. Send it to complete your request.", link: "#academy", label: "Go to the academy" },
    { match: /contact|whatsapp|phone|email|help|human/, text: "Contact MEDIA VIBES STUDIO ONE at mediavibesstudio1@gmail.com or WhatsApp +256 769 142 297.", link: "#contact", label: "Contact the studio" }
  ];
  function addMessage(text, who, link, label) {
    const row = document.createElement("div"); row.className = "help-message " + who;
    const p = document.createElement("p"); p.textContent = text; row.append(p);
    if (link) {
      const a = document.createElement("a"); a.href = link; a.textContent = label + " ↗";
      a.addEventListener("click", () => setOpen(false)); row.append(a);
    }
    log.append(row); log.scrollTop = log.scrollHeight;
  }
  function setOpen(open) {
    panel.hidden = !open; toggle.setAttribute("aria-expanded", String(open));
    if (open) input.focus(); else toggle.focus();
  }
  toggle.addEventListener("click", () => setOpen(panel.hidden));
  document.querySelector("#help-close").addEventListener("click", () => setOpen(false));
  panel.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
  function ask(question) {
    const q = question.trim().slice(0, 400);
    if (!q) return;
    addMessage(q, "student");
    const answer = answers.find(a => a.match.test(q.toLowerCase()));
    if (answer) addMessage(answer.text, "guide", answer.link, answer.label);
    else addMessage("I can help with photography, video, design, classes, enrollment and payment enquiries. For anything else, contact the studio.", "guide", "#contact", "Contact the studio");
    input.value = "";
  }
  document.querySelector("#help-form").addEventListener("submit", e => { e.preventDefault(); ask(input.value); });
  document.querySelectorAll("[data-help-question]").forEach(b => b.addEventListener("click", () => ask(b.dataset.helpQuestion)));
  addMessage("Hello! I’m the studio’s automated learning guide. Ask me about courses, live classes or payment enquiries.", "guide");
})();
