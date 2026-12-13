window.Services = function () {
  const { services } = SITE;
  return `
  <section class="section services" id="services" aria-labelledby="services-h">
    <div class="wrap">
      <p class="eyebrow reveal">( Services )</p>
      <h2 class="display" id="services-h" data-split>${U.esc(services.heading)}</h2>
      <div class="services__grid">
        ${services.items
          .map(
            (s) => `
          <article class="service reveal" tabindex="0">
            <span class="service__n">${U.esc(s.n)}</span>
            <h3>${U.esc(s.title)}</h3>
            <p>${U.esc(s.text)}</p>
            <span class="service__arrow" aria-hidden="true">↗</span>
          </article>`
          )
          .join("")}
      </div>
    </div>
  </section>`;
};
