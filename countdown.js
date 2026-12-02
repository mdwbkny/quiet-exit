// Midnight in New York immediately after December 31, 2026.
const yearEnd = Date.parse("2027-01-01T00:00:00-05:00");
const clock = document.querySelector("#year-end-clock");
const countdownTitle = document.querySelector("#countdown-title");
const countdownNote = document.querySelector("#year-end-note");
const units = [
  ["days", 86400],
  ["hours", 3600],
  ["minutes", 60],
  ["seconds", 1],
].map(([name, duration]) => [clock.querySelector(`[data-unit="${name}"]`), duration]);

function updateCountdown() {
  let remaining = Math.ceil((yearEnd - Date.now()) / 1000);
  if (remaining <= 0) {
    clock.hidden = true;
    countdownTitle.textContent = "2026 has ended";
    countdownNote.textContent = "You can still request early access to discuss your positions.";
    return;
  }

  for (const [element, duration] of units) {
    element.textContent = String(Math.floor(remaining / duration)).padStart(2, "0");
    remaining %= duration;
  }
  clock.hidden = false;
  window.setTimeout(updateCountdown, 250);
}

updateCountdown();
