window.About = function () {
  const { about, person } = SITE;
  return `
  <section class="section about" id="about" aria-labelledby="about-h">
    <div class="wrap about__grid">
      <p class="eyebrow reveal">( About )</p>
      <h2 class="display about__title" id="about-h" data-split>${U.esc(about.heading)}</h2>
      <div class="about__text reveal">
        ${about.paragraphs.map((p) => `<p>${U.esc(p)}</p>`).join("")}
        <ul class="traits" aria-label="Personality">${person.traits.map((t) => `<li>${U.esc(t)}</li>`).join("")}</ul>
      </div>
      <ol class="about__cats">
        ${about.categories
          .map(
            (c, i) => `
          <li class="cat cat--${i + 1} reveal">
            <span class="cat__n">${U.esc(c.n)}</span>
            <h3>${U.esc(c.title)}</h3>
            <p>${U.esc(c.text)}</p>
          </li>`
          )
          .join("")}
      </ol>
    </div>
  </section>`;
};
