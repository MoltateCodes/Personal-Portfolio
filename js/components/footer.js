window.Footer = function () {
  const { person } = SITE;
  return `
  <footer class="footer">
    <div class="footer__word" aria-hidden="true">${U.esc(person.brand)}</div>
    <div class="wrap footer__row">
      <p>© ${new Date().getFullYear()} ${U.esc(person.name)} · ${U.esc(person.handle)}</p>
      <a href="#home">Back to top ↑</a>
    </div>
  </footer>`;
};
