(() => {
  const methods = {
    visa: "Visa", mastercard: "Mastercard", mtn: "MTN Mobile Money",
    airtel: "Airtel Money", equity: "Equity Bank", bank: "Bank transfer"
  };
  const config = window.MEDIA_VIBE_CONFIG || {};
  const mobileNumber = config.payments?.mobileNumber || "+256769142297";
  const contactDigits = mobileNumber.replace(/\D/g, "").replace(/^0/, "256");
  document.querySelector("#mobile-payment-contact").textContent = mobileNumber;
  const dialog = document.querySelector("#payment-dialog");
  const form = document.querySelector("#payment-form");
  const method = form.elements.method;
  const currency = form.elements.currency;
  const amount = form.elements.amount;
  const note = document.querySelector("#payment-next-note");
  const estimate = document.querySelector("#payment-estimate");
  const action = document.querySelector("#payment-next");
  const phoneRow = document.querySelector("#payer-phone-row");
  const phone = form.elements.payerPhone;
  const result = document.querySelector("#payment-result");
  const enquiry = document.querySelector("#payment-enquiry");
  const rate = 3800;
  let previousMethod = "";
  function checkoutLink(key) {
    try {
      const url = new URL(config.payments?.links?.[key] || config.payments?.checkoutUrl || "");
      return url.protocol === "https:" ? url.href : "";
    } catch { return ""; }
  }
  function update() {
    const key = method.value, link = checkoutLink(key);
    const mobile = key === "mtn" || key === "airtel";
    phoneRow.hidden = !mobile;
    phone.required = mobile;
    if (mobile) {
      currency.value = "UGX";
      currency.disabled = true;
      amount.min = "500"; amount.step = "1";
      if (key !== previousMethod && (!amount.value || Number(amount.value) < 500)) amount.value = "500";
    } else {
      currency.disabled = false;
      amount.min = currency.value === "UGX" ? "500" : "0.01";
      amount.step = currency.value === "UGX" ? "1" : "0.01";
    }
    previousMethod = key;
    result.textContent = "";
    enquiry.hidden = true;
    const value = Number(amount.value);
    estimate.textContent = value > 0
      ? (currency.value === "USD"
        ? "Estimated equivalent: UGX " + (value * rate).toLocaleString("en-US", {maximumFractionDigits: 0})
        : "Estimated equivalent: USD " + (value / rate).toFixed(2)) + " · indicative rate only."
      : "Enter an amount to see an estimated conversion.";
    if (link) {
      note.textContent = mobile
        ? "Continue to the provider’s checkout. Enter your number and amount there if requested. Approve any PIN prompt on your own phone."
        : "Continue to the studio’s payment provider. Confirm the final amount and currency on its checkout page.";
      action.textContent = "Continue to provider ↗";
    } else {
      note.textContent = mobile
        ? "Mobile Money checkout is not connected yet. No PIN request will be sent. Studio contact: " + mobileNumber + "."
        : "Online " + methods[key] + " checkout is not connected yet. Ask the studio for a payment link.";
      action.textContent = mobile ? "Pay with Mobile Money" : "Request payment on WhatsApp ↗";
    }
  }
  function open(key) {
    if (methods[key]) method.value = key;
    update(); dialog.showModal();
  }
  document.querySelectorAll("[data-payment-method]").forEach(button => {
    button.addEventListener("click", () => open(button.dataset.paymentMethod));
  });
  document.querySelector("#open-payment").addEventListener("click", () => open(method.value));
  document.querySelector("#close-payment").addEventListener("click", () => dialog.close());
  form.addEventListener("input", update);
  form.addEventListener("change", update);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const link = checkoutLink(method.value);
    if (link) { window.open(link, "_blank", "noopener,noreferrer"); return; }
    if (method.value === "mtn" || method.value === "airtel") {
      result.textContent = "Payment could not start because the studio’s Mobile Money provider is not connected. No money has been charged.";
      enquiry.hidden = false;
      return;
    }
    const purpose = String(form.elements.purpose.value || "").trim();
    const message = "Hello MEDIA VIBE BESSTUDIO, I would like to pay using " + methods[method.value] +
      ". Amount: " + currency.value + " " + Number(amount.value).toLocaleString("en-US") +
      (purpose ? ". For: " + purpose : "") + ". Please confirm the payment details.";
    window.open("https://wa.me/" + contactDigits + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  });
  enquiry.addEventListener("click", () => {
    const message = "Hello MEDIA VIBE BESSTUDIO, I would like to pay UGX " +
      Number(amount.value).toLocaleString("en-US") + " using " + methods[method.value] +
      ". Please confirm how to pay.";
    window.open("https://wa.me/" + contactDigits + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  });
})();
