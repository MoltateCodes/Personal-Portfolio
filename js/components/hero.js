/* Hero — no portrait. A typographic scene: kinetic MOLTATE letters, a 3D grid floor
   and a stack of project cards. main.js wires the scroll + pointer behaviour.
   Convention: `.js-in` / `.ch > span` / `.hcard__in` animate on load; their parents animate on scroll. */
window.Hero = function () {
  const { person, heroCards } = SITE;
  const brand = person.brand;
  const n = brand.length;

  const letters = [...brand]
    .map(
      (c, i) =>
        `<span class="ch"><span style="background-size:${n * 100}% 100%;background-position:${n > 1 ? (i / (n - 1)) * 100 : 0}% 0">${U.esc(c)}</span></span>`
    )
    .join("");

  const cards = heroCards
    .map(U.byId)
    .filter(Boolean)
    .map(
      (p, i) => `
      <a class="hcard hcard--${i + 1}" href="#work" aria-label="View project: ${U.esc(p.title)}">
        <span class="hcard__in">
          <img src="${U.esc(p.image)}" alt="" loading="eager" decoding="async">
          <span class="hcard__meta"><b>${U.esc(p.title)}</b><small>${U.esc(p.category.split("/")[0].trim())}</small></span>
        </span>
      </a>`
    )
    .join("");

  const ids = [...person.identities, person.identities[0]].map((t) => `<li>${U.esc(t)}</li>`).join("");

  const mq = person.identities
    .map((t, i) => `<span class="${i % 2 ? "o" : ""}">${U.esc(t)}</span><i aria-hidden="true">✦</i>`)
    .join("");

  return `
  <section class="hero" id="home" aria-label="Introduction">
    <div class="hero__floor" aria-hidden="true"><div class="hero__grid"></div><div class="hero__horizon"></div></div>
    <div class="hero__glow" aria-hidden="true"></div>

    <div class="hero__inner">
      <div class="hero__top">
        <div class="hero__intro">
          <p class="hero__hi"><span class="js-in">Hi, I'm a</span></p>
          <h1 class="hero__role"><span class="js-in">${U.esc(person.role)}</span></h1>
          <p class="sr-only">${U.esc(person.name)}, also known as ${U.esc(brand)}.</p>
        </div>
        <p class="hero__hint" aria-hidden="true"><span class="js-in">Scroll to explore<i></i></span></p>
      </div>

      <div class="hero__mid">
        <div class="hero__word" aria-hidden="true">${letters}</div>
        <div class="hero__ident" aria-hidden="true">
          <span class="js-in hero__ident-row"><b>(</b><span class="hero__ident-win"><ul class="hero__ident-track">${ids}</ul></span><b>)</b></span>
        </div>
      </div>

      <div class="hero__bottom">
        <div class="hero__about">
          <h2 class="js-in">About Me:</h2>
          <p class="js-in">My name is <strong>${U.esc(person.name)}</strong>. ${U.esc(person.heroIntro)}</p>
          <div class="hero__actions js-in">
            <a class="btn btn--dark" href="#work">View My Work <span aria-hidden="true">↓</span></a>
            <a class="btn btn--ghost" href="#contact">Get In Touch <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <div class="hero__stack" aria-label="Featured projects">${cards}</div>
      </div>
    </div>
  </section>

  <div class="marquee" aria-hidden="true">
    <div class="marquee__track">
      <div class="marquee__group">${mq}</div>
      <div class="marquee__group">${mq}</div>
    </div>
  </div>`;
};
