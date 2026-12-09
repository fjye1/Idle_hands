// ─── Gift page ──────────────────────────────────────────────────────

// TODO: swap for Lynn's Fresha gift card link once gift cards are set up in
// Fresha (Sales → Gift cards). Until then this goes to the normal booking page.
const FRESHA_GIFT_URL =
  "https://www.fresha.com/book-now/idle-hands-massage-therapy-b85279f0/all-offer?share=true&pId=2722338";

document.getElementById("fresha-gift-link").href = FRESHA_GIFT_URL;

// Posted gift card requests go to the same Google Sheet as the contact form
// (same Apps Script as js/contact_form.js). The script only stores
// name / email / phone / message, so the gift details are packed into message.
const GIFT_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyPjirrTOJAm3w0jT6uM8jYexIQfciE74wi1YRAidB8SxoiujZKwet0RxHOAhxOidiF7g/exec";

const giftForm = document.getElementById("giftForm");
const giftStatus = document.getElementById("giftFormStatus");

giftForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = new FormData(giftForm);
  const field = (key) => (data.get(key) || "").toString().trim();

  const message = [
    "POSTED GIFT CARD REQUEST",
    `Amount / treatment: ${field("amount")}`,
    `For: ${field("recipient")}`,
    `Address: ${field("address")}`,
    `Card message: ${field("card_message") || "-"}`,
    `Needed by: ${field("needed_by") || "-"}`,
  ].join("\n");

  const params = new URLSearchParams({
    name: field("name"),
    email: field("email"),
    phone: field("phone"),
    message,
  });

  const button = giftForm.querySelector("button[type=submit]");
  button.disabled = true;
  button.textContent = "sending…";

  try {
    // no-cors: Apps Script doesn't send CORS headers, but the request still lands.
    await fetch(`${GIFT_SCRIPT_URL}?${params}`, { method: "GET", mode: "no-cors" });
    giftForm.reset();
    giftStatus.textContent =
      "thank you! we've got your request and will be in touch soon to arrange payment.";
  } catch (err) {
    giftStatus.textContent =
      "sorry, something went wrong. please try again or message us on instagram.";
  } finally {
    button.disabled = false;
    button.textContent = "request gift card";
  }
});
