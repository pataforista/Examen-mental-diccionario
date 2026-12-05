// El almacenamiento puede estar bloqueado (modo privado) o lleno: nunca debe
// interrumpir el arranque ni la apertura de fichas, que llaman a increment().
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* sin persistencia */ }
}

export const donation = {
  SHOW_AFTER: 5,
  SNOOZE_FOR: 20,
  getCount: function () {
    const n = parseInt(read("mse-usage-count") || "0", 10);
    return Number.isFinite(n) ? n : 0;
  },
  setCount: function (n) {
    write("mse-usage-count", String(n));
  },
  getDismissedAt: function () {
    const v = parseInt(read("mse-donation-dismissed-at"), 10);
    return Number.isFinite(v) ? v : null;
  },
  shouldShow: function (count) {
    if (count < this.SHOW_AFTER) return false;
    const dismissedAt = this.getDismissedAt();
    if (dismissedAt === null) return true;
    return count >= dismissedAt + this.SNOOZE_FOR;
  },
  show: function () {
    const widget = document.getElementById("donation-widget");
    if (widget) widget.classList.remove("hidden");
  },
  dismiss: function () {
    const widget = document.getElementById("donation-widget");
    if (widget) widget.classList.add("hidden");
    write("mse-donation-dismissed-at", String(this.getCount()));
  },
  increment: function () {
    const n = this.getCount() + 1;
    this.setCount(n);
    if (this.shouldShow(n)) this.show();
  },
  init: function () {
    const closeBtn = document.getElementById("donation-close");
    if (closeBtn) closeBtn.addEventListener("click", () => this.dismiss());
    if (this.shouldShow(this.getCount())) this.show();
  }
};
