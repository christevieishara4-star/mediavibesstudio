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
  const confirmationDialog = document.querySelector("#confirmation-dialog");
  const confirmationForm = document.querySelector("#confirmation-form");
  document.querySelector("#open-payment-confirmation").addEventListener("click", () => confirmationDialog.showModal());
  document.querySelector("#close-confirmation").addEventListener("click", () => confirmationDialog.close());
  confirmationForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = new FormData(confirmationForm);
    const subject = "MEDIA VIBES STUDIO ONE payment reference";
    const body = [
      "Please verify my Pesapal payment.",
      "Name: " + String(fields.get("name") || "").trim(),
      "Email: " + String(fields.get("email") || "").trim(),
      "Confirmation reference: " + String(fields.get("reference") || "").trim(),
      "Amount: UGX " + String(fields.get("amount") || "")
    ].join("\n");
    document.querySelector("#confirmation-status").textContent = "Your email app should open. Send the message there to request verification.";
    window.location.href = "mailto:mediavibesstudio1@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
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
    phoneRow.hidden = true;
    phone.required = false;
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
      const guidance = {
        mtn: "For MTN Mobile Money, choose it on Pesapal if available and follow the phone prompt there.",
        airtel: "For Airtel Money, choose it on Pesapal if available and follow the phone prompt there.",
        visa: "For Visa, enter your card details only on Pesapal if Visa is offered.",
        mastercard: "For Mastercard, enter your card details only on Pesapal if Mastercard is offered.",
        equity: "For Equity Bank, check the bank options offered by Pesapal. Availability depends on the provider.",
        bank: "For a bank payment, check the transfer options offered by Pesapal."
      };
      note.textContent = (guidance[key] || "") + " Enter the final amount and currency on Pesapal. The values here are not transferred. After payment, return to send your reference for the studio to check.";
      action.textContent = "Continue to provider ↗";
    } else {
      note.textContent = mobile
        ? "Mobile Money checkout is not connected yet. No PIN request will be sent. Studio contact: " + mobileNumber + "."
        : "Online " + methods[key] + " checkout is not connected yet. Ask the studio for a payment link.";
      action.textContent = "Request payment on WhatsApp ↗";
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
    const purpose = String(form.elements.purpose.value || "").trim();
    const message = "Hello MEDIA VIBES STUDIO ONE, I would like to pay using " + methods[method.value] +
      ". Amount: " + currency.value + " " + Number(amount.value).toLocaleString("en-US") +
      (purpose ? ". For: " + purpose : "") + ". Please confirm the payment details.";
    window.open("https://wa.me/" + contactDigits + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  });
  enquiry.addEventListener("click", () => {
    const message = "Hello MEDIA VIBES STUDIO ONE, I would like to pay UGX " +
      Number(amount.value).toLocaleString("en-US") + " using " + methods[method.value] +
      ". Please confirm how to pay.";
    window.open("https://wa.me/" + contactDigits + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  });
})();
