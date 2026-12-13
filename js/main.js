/* Render components, then wire up smooth scrolling, scroll scenes and interactions. */
(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const small = () => window.innerWidth < 860;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  document.title = SITE.seo.title;
  $('meta[name="description"]')?.setAttribute("content", SITE.seo.description);

  U.mount("nav-root", Nav());
  U.mount("hero-root", Hero());
  U.mount("about-root", About());
  U.mount("skills-root", Skills());
  U.mount("projects-root", Projects());
  U.mount("services-root", Services());
  U.mount("experience-root", Experience());
  U.mount("interests-root", Interests());
  U.mount("socials-root", Socials());
  U.mount("contact-root", Contact());
  U.mount("footer-root", Footer());
  ContactForm.init();

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* ---------- Smooth scrolling (Lenis) ---------- */
  let lenis = null;
  let lastY = 0;
  const nav = $("#nav");
  const backToTop = $(".back-to-top");
  const aboutSection = $("#about");

const updateBackToTop = () => {
  const show = aboutSection &&
    aboutSection.getBoundingClientRect().top <= window.innerHeight * 0.7;

  backToTop?.classList.toggle("is-visible", !!show);
};
  if (!reduced && window.Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on("scroll", (e) => {
      ScrollTrigger.update();
      const y = e.scroll;
      nav.classList.toggle("is-scrolled", y > 24);
      updateBackToTop();
      // hide the nav while scrolling down, bring it back on the way up
      if (!document.body.classList.contains("no-scroll"))
        nav.classList.toggle("is-hidden", y > lastY && y > 320);
      lastY = y;
    });
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    new MutationObserver(() =>
      document.body.classList.contains("no-scroll")
        ? lenis.stop()
        : lenis.start(),
    ).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  } else {
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;

      nav.classList.toggle("is-scrolled", y > 24);
      updateBackToTop();
    },
    { passive: true },
  );
}
updateBackToTop();
  const goTo = (target) => {
    if (lenis)
      lenis.scrollTo(target, {
        duration: 1.6,
        easing: (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
      });
    else
      target.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        block: "start",
      });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    const target = id === "#home" ? document.documentElement : $(id);
    if (!target) return;
    e.preventDefault();
    if (id === "#home" && lenis) lenis.scrollTo(0, { duration: 1.6 });
    else goTo(target);
    history.replaceState(null, "", id);
  });

  /* ---------- Mobile menu ---------- */
  const toggle = $(".nav__toggle");
  const menu = $("#mobile-menu");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("no-scroll", open);
    if (open) {
      menu.hidden = false;
      if (!reduced) {
        gsap.fromTo(
          menu,
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" },
        );
        gsap.from($$("a", menu), {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.06,
          delay: 0.25,
          ease: "power3.out",
        });
      }
    } else if (reduced) {
      menu.hidden = true;
    } else {
      gsap.to(menu, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.5,
        ease: "power4.inOut",
        onComplete: () => (menu.hidden = true),
      });
    }
  };
  toggle.addEventListener("click", () => setMenu(menu.hidden));
  menu.addEventListener(
    "click",
    (e) => e.target.closest("a") && setMenu(false),
  );
  document.addEventListener(
    "keydown",
    (e) => e.key === "Escape" && !menu.hidden && setMenu(false),
  );

  /* ---------- Project modal ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-project]");
    if (!b) return;
    ProjectModal.last = b;
    ProjectModal.open(b.dataset.project);
  });

  /* ---------- Active section + sliding nav pill ---------- */
  const navLinks = $$(".nav__links a");
  const pill = $(".nav__pill");
  const ids = [
    "home",
    "services",
    "work",
    "about",
    "background",
    "socials",
    "contact",
  ];
  const movePill = (id) => {
    const link = navLinks.find((l) => l.dataset.nav === id);
    navLinks.forEach((l) => l.classList.toggle("is-active", l === link));
    $$(".mobile-menu a").forEach((l) =>
      l.classList.toggle("is-active", l.dataset.nav === id),
    );
    if (!link) {
      pill.style.opacity = 0;
      return;
    }
    pill.style.opacity = 1;
    pill.style.width = link.offsetWidth + "px";
    pill.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => en.isIntersecting && movePill(en.target.id)),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  ids
    .map((id) => document.getElementById(id))
    .filter(Boolean)
    .forEach((s) => spy.observe(s));
  window.addEventListener("resize", () =>
    movePill($(".nav__links a.is-active")?.dataset.nav),
  );
  movePill("home");

  // keep the brand readable over dark sections
  const darkSet = new Set();
  const darkSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) =>
        en.isIntersecting ? darkSet.add(en.target) : darkSet.delete(en.target),
      );
      nav.classList.toggle("on-dark", darkSet.size > 0);
    },
    { rootMargin: "-30px 0px -92% 0px" },
  );
  $$(".work, .socials, .footer").forEach((s) => darkSpy.observe(s));

  /* ---------- Reduced motion: stop here, content is fully visible ---------- */
  const loader = $("#loader");
  if (reduced) {
    loader?.remove();
    $("#cursor")?.remove();
    document.documentElement.classList.add("no-motion");
    $$(".hcard").forEach((c, i) =>
      gsap.set(c, { rotation: [-6, 2, 5][i] || 0 }),
    );
    return;
  }

  /* ---------- HERO: entrance (plays after the loader) ---------- */
  const word = $(".hero__word");
  const letters = $$(".hero__word .ch");
  const cards = $$(".hcard");
  const stack = $(".hero__stack");
  const grid = $(".hero__grid");

  gsap.set(grid, { rotationX: 62, transformOrigin: "50% 0" });
  gsap.set(cards, {
    rotation: (i) => [-6, 2, 5][i] || 0,
    y: (i) => [8, -10, 14][i] || 0,
    xPercent: (i) => (i === 1 ? -50 : 0),
  });

  const intro = gsap.timeline({
    paused: true,
    defaults: { ease: "power4.out" },
  });
  intro
    .from(
      ".hero__top .js-in",
      { y: 34, opacity: 0, duration: 0.9, stagger: 0.1 },
      0,
    )
    .from(
      ".ch > span",
      {
        yPercent: 115,
        rotation: 9,
        opacity: 0,
        duration: 1.3,
        stagger: 0.07,
        ease: "expo.out",
      },
      0.05,
    )
    .from(".hero__ident .js-in", { y: 20, opacity: 0, duration: 0.8 }, 0.7)
    .from(
      ".hero__about .js-in",
      { y: 34, opacity: 0, duration: 0.9, stagger: 0.1 },
      0.6,
    )
    .from(
      ".hcard__in",
      {
        y: 180,
        opacity: 0,
        rotation: 8,
        duration: 1.3,
        stagger: 0.12,
        ease: "expo.out",
      },
      0.75,
    )
    .from(
      ".nav > *",
      { opacity: 0, duration: 0.9, stagger: 0.08, ease: "power2.out" },
      0.3,
    );

  /* ---------- HERO: rotating identity line ---------- */
  const track = $(".hero__ident-track");
  const count = track.children.length;
  const idTl = gsap.timeline({ repeat: -1, delay: 2.4 });
  for (let i = 1; i < count; i++) {
    idTl.to(
      track,
      { yPercent: -(i / count) * 100, duration: 0.8, ease: "power3.inOut" },
      "+=1.5",
    );
  }
  idTl.set(track, { yPercent: 0 }, "+=0");

  /* ---------- HERO: ambient motion ---------- */
  gsap.to(grid, {
    backgroundPositionY: "80px",
    duration: 3.2,
    ease: "none",
    repeat: -1,
  });
  const glow = $(".hero__glow");
  gsap.to(glow, {
    x: () => window.innerWidth * 0.12,
    y: 30,
    duration: 6,
    ease: "sine.inOut",
    yoyo: true,
    repeat: -1,
  });

  /* ---------- HERO: pointer interaction (desktop) ---------- */
  if (fine) {
    const hero = $(".hero");
    const qs = letters.map((l) => ({
      x: gsap.quickTo(l, "x", { duration: 0.7, ease: "power3.out" }),
      y: gsap.quickTo(l, "y", { duration: 0.7, ease: "power3.out" }),
      el: l,
    }));
    const tiltX = gsap.quickTo(stack, "rotationX", {
      duration: 0.8,
      ease: "power3.out",
    });
    const tiltY = gsap.quickTo(stack, "rotationY", {
      duration: 0.8,
      ease: "power3.out",
    });
    const gx = gsap.quickTo(glow, "xPercent", {
      duration: 1.4,
      ease: "power3.out",
    });
    const gy = gsap.quickTo(glow, "yPercent", {
      duration: 1.4,
      ease: "power3.out",
    });
    gsap.set(stack, { transformPerspective: 1100 });

    hero.addEventListener("pointermove", (e) => {
      const w = word.getBoundingClientRect();
      qs.forEach((q) => {
        const cx = w.left + q.el.offsetLeft + q.el.offsetWidth / 2;
        const cy = w.top + q.el.offsetTop + q.el.offsetHeight / 2;
        const dx = cx - e.clientX,
          dy = cy - e.clientY;
        const d = Math.hypot(dx, dy) || 1;
        const s = Math.max(0, 1 - d / 320);
        q.x((dx / d) * s * 38);
        q.y((dy / d) * s * 38);
      });
      const nx = e.clientX / window.innerWidth - 0.5,
        ny = e.clientY / window.innerHeight - 0.5;
      tiltY(nx * 14);
      tiltX(-ny * 10);
      gx(nx * 30);
      gy(ny * 30);
    });
    hero.addEventListener("pointerleave", () => {
      qs.forEach((q) => {
        q.x(0);
        q.y(0);
      });
      tiltX(0);
      tiltY(0);
      gx(0);
      gy(0);
    });
  }

  /* ---------- HERO: pinned scroll scene ---------- */
  const spread = [-0.55, 0.35, -0.8, 0.2, -0.6, 0.45, -0.35];
  const spin = [-7, 6, -5, 7, -6, 5, -8];
  const stackShift = () => {
    const r = stack.getBoundingClientRect();
    return { cx: r.left + r.width / 2, bottom: r.bottom };
  };
  const heroTl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: () => (small() ? "+=90%" : "+=130%"),
      pin: true,
      scrub: 0.7,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  heroTl
    .to(
      letters,
      {
        yPercent: (i) => spread[i % spread.length] * 100,
        rotation: (i) => spin[i % spin.length],
        duration: 1,
      },
      0,
    )
    .to(word, { scale: 1.12, opacity: 0.16, duration: 1 }, 0)
    .to(
      [".hero__top", ".hero__about", ".hero__ident"],
      { y: -70, opacity: 0, duration: 0.45, stagger: 0.04 },
      0,
    )
    .to(grid, { rotationX: 80, duration: 1 }, 0)
    .to(glow, { scale: 1.6, duration: 1 }, 0)
    .to(
      cards[1],
      {
        x: () => window.innerWidth / 2 - stackShift().cx,
        y: () => -(stackShift().bottom - window.innerHeight * 0.64),
        rotation: 0,
        scale: () => (small() ? 1.3 : 1.55),
        duration: 1,
      },
      0,
    )
    .to(
      cards[0],
      {
        x: () =>
          window.innerWidth / 2 -
          stackShift().cx -
          window.innerWidth * (small() ? 0.2 : 0.27),
        y: () => -(stackShift().bottom - window.innerHeight * 0.58),
        rotation: -11,
        scale: () => (small() ? 1.05 : 1.25),
        duration: 1,
      },
      0,
    )
    .to(
      cards[2],
      {
        x: () =>
          window.innerWidth / 2 -
          stackShift().cx +
          window.innerWidth * (small() ? 0.2 : 0.27),
        y: () => -(stackShift().bottom - window.innerHeight * 0.58),
        rotation: 11,
        scale: () => (small() ? 1.05 : 1.25),
        duration: 1,
      },
      0,
    );

  /* ---------- Marquee (speeds up with scroll velocity) ---------- */
  const mq = gsap.to(".marquee__track", {
    xPercent: -50,
    duration: 28,
    ease: "none",
    repeat: -1,
  });
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = Math.min(Math.abs(self.getVelocity()) / 400, 6);
      gsap.to(mq, {
        timeScale: 1 + v,
        duration: 0.25,
        overwrite: true,
        onComplete: () =>
          gsap.to(mq, { timeScale: 1, duration: 1.2, ease: "power2.out" }),
      });
    },
  });

  

  /* ---------- Heading + element reveals ---------- */
  $$("[data-split]").forEach((h) => {
    const words = h.textContent.trim().split(/\s+/);
    h.setAttribute("aria-label", h.textContent.trim());
    h.innerHTML = words
      .map(
        (w) =>
          `<span class="w" aria-hidden="true"><span>${U.esc(w)}</span></span>`,
      )
      .join(" ");
    gsap.from($$(".w > span", h), {
      yPercent: 115,
      rotation: 4,
      duration: 1.1,
      ease: "expo.out",
      stagger: 0.08,
      scrollTrigger: { trigger: h, start: "top 88%", once: true },
    });
  });

  ScrollTrigger.batch(".reveal", {
    start: "top 92%",
    once: true,
    onEnter: (batch) =>
      gsap.fromTo(
        batch,
        { y: 48, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.09,
          overwrite: true,
        },
      ),
  });
  gsap.set(".reveal", { opacity: 0 });

  /* ---------- Dark sections open up like a curtain ---------- */
  $$(".work, .socials").forEach((s) => {
    const inset = small()
      ? "inset(28px 12px 0px 12px round 28px)"
      : "inset(70px 28px 0px 28px round 48px)";
    gsap.fromTo(
      s,
      { clipPath: inset },
      {
        clipPath: "inset(0px 0px 0px 0px round 0px)",
        ease: "none",
        scrollTrigger: {
          trigger: s,
          start: "top bottom",
          end: "top 25%",
          scrub: true,
        },
      },
    );
  });

  /* ---------- Project cards: parallax image, tilt, spotlight ---------- */
  $$(".project__media img").forEach((img) => {
    gsap.fromTo(
      img,
      { yPercent: -7, scale: 1.15 },
      {
        yPercent: 7,
        ease: "none",
        scrollTrigger: {
          trigger: img.closest(".project__media"),
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
  $$(".project__open").forEach((el) =>
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    }),
  );
  if (fine) {
    $$("[data-tilt]").forEach((card) => {
      const rx = gsap.quickTo(card, "rotationX", {
        duration: 0.6,
        ease: "power3.out",
      });
      const ry = gsap.quickTo(card, "rotationY", {
        duration: 0.6,
        ease: "power3.out",
      });
      gsap.set(card, { transformPerspective: 900 });
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 10);
        rx(-((e.clientY - r.top) / r.height - 0.5) * 8);
      });
      card.addEventListener("pointerleave", () => {
        rx(0);
        ry(0);
      });
    });
  }

  /* ---------- Skills + services: staggered pop-in ---------- */
  $$(".skillbox").forEach((box) => {
    gsap.from($$("li", box), {
      y: 14,
      opacity: 0,
      duration: 0.6,
      stagger: 0.04,
      ease: "power2.out",
      scrollTrigger: { trigger: box, start: "top 85%", once: true },
    });
  });

  /* ---------- Interests: lines light up as they cross the viewport ---------- */
  $$(".interests__list li").forEach((li) => {
    gsap.fromTo(
      li,
      { opacity: 0.18 },
      {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: li,
          start: "top 82%",
          end: "top 52%",
          scrub: true,
        },
      },
    );
  });
  $$(".ig").forEach((img) => {
    gsap.to(img, {
      yPercent: -parseFloat(img.dataset.speed) * 100,
      ease: "none",
      scrollTrigger: {
        trigger: ".interests__layout",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  /* ---------- Timeline rows slide in ---------- */
  $$(".tl").forEach((row) => {
    gsap.from($$(".tl__body > *", row), {
      x: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.08,
      ease: "power3.out",
      scrollTrigger: { trigger: row, start: "top 85%", once: true },
    });
  });

  /* ---------- Footer word rises ---------- */
  gsap.from(".footer__word", {
    yPercent: 40,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".footer",
      start: "top bottom",
      end: "top 40%",
      scrub: true,
    },
  });

  /* ---------- Magnetic buttons + custom cursor (desktop) ---------- */
  if (fine) {
    $$(".btn, .nav__toggle").forEach((el) => {
      const mx = gsap.quickTo(el, "x", {
        duration: 0.8,
        ease: "elastic.out(1, 0.45)",
      });
      const my = gsap.quickTo(el, "y", {
        duration: 0.8,
        ease: "elastic.out(1, 0.45)",
      });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const ox = Number(gsap.getProperty(el, "x")) || 0,
          oy = Number(gsap.getProperty(el, "y")) || 0;
        mx((e.clientX - (r.left - ox + r.width / 2)) * 0.28);
        my((e.clientY - (r.top - oy + r.height / 2)) * 0.28);
      });
      el.addEventListener("pointerleave", () => {
        mx(0);
        my(0);
      });
    });

    const ring = $("#cursor");
    gsap.set(ring, { xPercent: -50, yPercent: -50 });
    const cx = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3.out" });
    const cy = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3.out" });
    window.addEventListener(
      "pointermove",
      (e) => {
        ring.classList.add("on");
        cx(e.clientX);
        cy(e.clientY);
      },
      { passive: true },
    );
    document.addEventListener("pointerleave", () =>
      ring.classList.remove("on"),
    );
    document.addEventListener("pointerover", (e) => {
      ring.classList.toggle("is-view", !!e.target.closest(".project, .hcard"));
      ring.classList.toggle(
        "is-hover",
        !!e.target.closest("a, button, .service, input, textarea") &&
          !e.target.closest(".project, .hcard"),
      );
    });
    window.addEventListener("pointerdown", () => ring.classList.add("is-down"));
    window.addEventListener("pointerup", () =>
      ring.classList.remove("is-down"),
    );
  }

  /* ---------- Loader → start ---------- */
  document.body.classList.add("is-loading");
  lenis?.stop();
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    document.body.classList.remove("is-loading");
    if (!document.body.classList.contains("no-scroll")) lenis?.start();
    ScrollTrigger.refresh();
    intro.play();
  };
  const count$ = $("#loader-count");
  const bar = $("#loader-bar");
  const counter = { v: 0 };
  gsap
    .timeline({
      onComplete: () =>
        gsap.to(loader, {
          yPercent: -100,
          duration: 1,
          ease: "power4.inOut",
          onStart: start,
          onComplete: () => loader.remove(),
        }),
    })
    .to(counter, {
      v: 100,
      duration: 1.3,
      ease: "power2.inOut",
      onUpdate: () => {
        count$.textContent = Math.round(counter.v);
        bar.style.transform = `scaleX(${counter.v / 100})`;
      },
    });
  setTimeout(() => {
    start();
    loader?.remove();
  }, 5000); // failsafe

  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
