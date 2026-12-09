// ─── Gift card by post (gift/post/index.html) ───────────────────────
// Saves the delivery details to the same Google Sheet as the contact form
// (same Apps Script as js/contact_form.js), then sends the buyer on to Fresha
// to pay (FRESHA_GIFT_URL comes from js/base.js). The script only stores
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
    "POSTED GIFT CARD - paying on Fresha",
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
  button.textContent = "saving…";

  try {
    // no-cors: Apps Script doesn't send CORS headers, but the request still lands.
    await fetch(`${GIFT_SCRIPT_URL}?${params}`, { method: "GET", mode: "no-cors" });
    giftStatus.textContent = "thank you! taking you to fresha to pay…";
    window.location.href = FRESHA_GIFT_URL;
  } catch (err) {
    giftStatus.textContent =
      "sorry, something went wrong. please try again or message us on instagram.";
    button.disabled = false;
    button.textContent = "continue to payment";
  }
});
