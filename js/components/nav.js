window.Nav = function () {
  const { person } = SITE;
  const links = [
    ["home", "Home"],
    ["services", "Services"],
    ["work", "Work"],
    ["about", "About"],
    ["background", "Background"],
    ["socials", "Socials"],
    ["contact", "Contact"],
  ];
  return `
  <header class="nav" id="nav">
    <a class="nav__brand" href="#home" aria-label="${U.esc(person.brand)} home">
  <img class="nav__profile" src="assets/images/profile.jpeg" alt="">
  <span>${U.esc(person.handle.toUpperCase())}</span>
</a><nav class="nav__links" aria-label="Primary">
      <span class="nav__pill" aria-hidden="true"></span>
      ${links.map(([id, label]) => `<a href="#${id}" data-nav="${id}">${label}</a>`).join("")}
    </nav>
    <a class="btn btn--red nav__cta" href="#contact">Hire Me <span aria-hidden="true">→</span></a>
    <button class="nav__toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span></button>
  </header>
  <div class="mobile-menu" id="mobile-menu" hidden>
    ${links.map(([id, label], i) => `<a href="#${id}" data-nav="${id}"><small>0${i + 1}</small>${label}</a>`).join("")}
    <a class="btn btn--red" href="#contact">Hire Me →</a>
  </div>`;
};
