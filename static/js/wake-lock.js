// Keeps the screen on while the confession page is shown. The browser releases the lock whenever the page is hidden,
// so it is requested again each time the page comes back into view.

async function keepScreenOn() {
  if (!("wakeLock" in navigator) || document.hidden) {
    return;
  }
  try {
    await navigator.wakeLock.request("screen");
  } catch {
    // Refused by the browser; the screen then turns off as usual.
  }
}

keepScreenOn();
document.addEventListener("visibilitychange", keepScreenOn);
