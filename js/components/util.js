/* Small shared helpers */
window.U = {
  esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },
  byId(id) {
    return SITE.projects.find((p) => p.id === id);
  },
  mount(id, html) {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
    return el;
  },
};
