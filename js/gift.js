// ─── Gift page (gift/index.html) ────────────────────────────────────
// Lynn's stepped layout, lined up on actual letters:
//   "is someone in your life" starts under the r in "give care,"
//   the list ("holding it all together"...) starts under the n in "someone"

function alignGiftBlock() {
  const block = document.getElementById("gift-benefit");
  const careR = document.getElementById("gift-care-r");
  const someoneN = document.getElementById("gift-someone-n");
  if (!block || !careR || !someoneN) return;

  const offsetFrom = (el) =>
    `${Math.max(0, el.getBoundingClientRect().left - block.getBoundingClientRect().left)}px`;

  // Intro first: moving it moves the n, so the list is measured afterwards.
  block.style.setProperty("--intro-offset", offsetFrom(careR));
  block.style.setProperty("--list-offset", offsetFrom(someoneN));
}

alignGiftBlock();
document.fonts.ready.then(alignGiftBlock); // re-measure once the Eina font has loaded
window.addEventListener("resize", alignGiftBlock);
