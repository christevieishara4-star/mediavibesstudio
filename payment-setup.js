(() => {
  const config = window.MEDIA_VIBE_CONFIG || {};
  const form = document.querySelector("#payment-setup-form");
  const status = document.querySelector("#setup-status");
  const keys = ["visa", "mastercard", "mtn", "airtel", "equity"];
  form.elements.mobileNumber.value = config.payments?.mobileNumber || "+256769142297";
  keys.forEach(key => { form.elements[key].value = config.payments?.links?.[key] || ""; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const mobileNumber = form.elements.mobileNumber.value.trim();
    if (!/^\+?[\d\s-]{9,18}$/.test(mobileNumber)) {
      status.textContent = "Enter a valid mobile number with its country code.";
      return;
    }
    const links = {};
    for (const key of keys) {
      const value = form.elements[key].value.trim();
      if (value && !value.startsWith("https://")) {
        status.textContent = "Checkout links must begin with https://.";
        return;
      }
      links[key] = value;
    }
    const updated = { ...config, payments: { ...config.payments, mobileNumber, links } };
    const blob = new Blob(["window.MEDIA_VIBE_CONFIG = " + JSON.stringify(updated, null, 2) + ";\n"], {type:"text/javascript"});
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = "site-config.js"; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = "Settings downloaded. Upload the file to GitHub to publish.";
  });
})();
