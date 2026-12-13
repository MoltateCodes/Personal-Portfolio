window.Contact = function () {
  const { contact, person, socials } = SITE;
  return `
  <section class="section contact" id="contact" aria-labelledby="contact-h">
    <div class="wrap contact__grid">
      <div class="contact__intro">
        <p class="eyebrow reveal">( Contact )</p>
        <h2 class="display" id="contact-h" data-split>Have an Idea? Let's Build It.</h2>
        <p class="lede reveal">Have a project, collaboration idea or opportunity? Let's connect and turn your ideas into something meaningful.</p>
        <p class="avail reveal"><i aria-hidden="true"></i>${U.esc(person.availability)}</p>
        <p class="reveal"><a class="contact__mail" href="mailto:${U.esc(contact.email)}">${U.esc(contact.email)}</a></p>
        <ul class="contact__socials reveal">
          ${socials.filter((s) => !s.url.startsWith("mailto:")).map((s) => `<li><a href="${U.esc(s.url)}" target="_blank" rel="noopener noreferrer">${U.esc(s.label)} ↗</a></li>`).join("")}
        </ul>
      </div>

      <form class="form reveal" id="contact-form" novalidate>
        <div class="field">
          <label for="f-name">Name</label>
          <input id="f-name" name="from_name" type="text" autocomplete="name" required minlength="2" maxlength="80">
          <small class="err" data-for="f-name" role="alert"></small>
        </div>
        <div class="field">
          <label for="f-email">Email</label>
          <input id="f-email" name="from_email" type="email" autocomplete="email" required maxlength="120">
          <small class="err" data-for="f-email" role="alert"></small>
        </div>
        <div class="field">
  <label>What do you need help with?</label>
  <p class="field__hint">Select one or more services.</p>

  <div class="contact-services">
    <label class="service-option">
      <input type="checkbox" name="subject" value="Web Development">
      <span>Web Development</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="Software Development">
      <span>Software Development</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="App Development">
      <span>App Development</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="Game Development">
      <span>Game Development</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="3D Modelling and Animation">
      <span>3D Modelling & Animation</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="Video Editing and Motion Graphics">
      <span>Video Editing & Motion Graphics</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="AI and Machine Learning">
      <span>AI / Machine Learning</span>
    </label>

    <label class="service-option">
      <input type="checkbox" name="subject" value="Other Custom Project">
      <span>Other / Custom Project</span>
    </label>
  </div>

  <small class="err" data-for="f-subject" role="alert"></small>
</div>
        <div class="field">
          <label for="f-message">Message</label>
          <textarea id="f-message" name="message" rows="6" required minlength="10" maxlength="2000"></textarea>
          <small class="err" data-for="f-message" role="alert"></small>
        </div>
        <!-- honeypot: real users never fill this -->
        <input class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn--dark btn--lg" type="submit"><span class="btn__t">Send Message →</span></button>
        <p class="form__status" id="form-status" role="status" aria-live="polite"></p>
      </form>
    </div>
  </section>`;
};

/* Validation + EmailJS sending */
window.ContactForm = {
  init() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("form-status");
    const cfg = SITE.contact.emailjs;
    const configured = () => ![cfg.publicKey, cfg.serviceId, cfg.templateId].some((v) => !v || v.startsWith("YOUR_"));

    const rules = {
      "f-name": (v) => (v.trim().length < 2 ? "Please enter your name." : ""),
      "f-email": (v) => (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? "Please enter a valid email address." : ""),
      "f-subject": () =>
  form.querySelectorAll('input[name="subject"]:checked').length === 0
    ? "Please select at least one service."
    : "",
      "f-message": (v) => (v.trim().length < 10 ? "Message should be at least 10 characters." : ""),
    };

    const check = (id) => {
  const input = document.getElementById(id);

  const msg = id === "f-subject"
    ? rules[id]()
    : rules[id](input.value);

  form.querySelector(`.err[data-for="${id}"]`).textContent = msg;

  if (id === "f-subject") {
    form.querySelectorAll('input[name="subject"]').forEach((el) => {
      el.setAttribute("aria-invalid", msg ? "true" : "false");
    });
  } else {
    input.setAttribute("aria-invalid", msg ? "true" : "false");
  }

  return !msg;
};

    Object.keys(rules).forEach((id) => {
  if (id === "f-subject") {
    form.querySelectorAll('input[name="subject"]').forEach((el) => {
      el.addEventListener("change", () => check(id));
    });
    return;
  }

  const el = document.getElementById(id);
  el.addEventListener("blur", () => check(id));
  el.addEventListener("input", () =>
    el.getAttribute("aria-invalid") === "true" && check(id)
  );
});

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form__status";
      const ok = Object.keys(rules).map(check).every(Boolean);
      if (!ok) {
        status.textContent = "Please fix the highlighted fields.";
        status.classList.add("is-error");
        form.querySelector('[aria-invalid="true"]')?.focus();
        return;
      }
      if (form.website.value) return; // bot

      if (!configured()) {
        const s = encodeURIComponent(
  [...form.querySelectorAll('input[name="subject"]:checked')]
    .map((el) => el.value)
    .join(", ")
);
        const b = encodeURIComponent(`${form.message.value}\n\n— ${form.from_name.value} (${form.from_email.value})`);
        status.innerHTML = `Email sending isn't configured yet (add EmailJS keys in <code>js/config.js</code>). You can <a href="mailto:${U.esc(SITE.contact.email)}?subject=${s}&body=${b}">send this via your email app</a> instead.`;
        status.classList.add("is-error");
        return;
      }

      const btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      btn.querySelector(".btn__t").textContent = "Sending…";
      try {
        emailjs.init({ publicKey: cfg.publicKey });
        await emailjs.send(cfg.serviceId, cfg.templateId, {
          from_name: form.from_name.value.trim(),
          from_email: form.from_email.value.trim(),
          subject: [...form.querySelectorAll('input[name="subject"]:checked')]
  .map((el) => el.value)
  .join(", "),
          message: form.message.value.trim(),
        });
        form.reset();
        status.textContent = "Thanks — your message has been sent.";
        status.classList.add("is-ok");
      } catch (err) {
        status.textContent = "Something went wrong sending your message. Please try again or email me directly.";
        status.classList.add("is-error");
      } finally {
        btn.disabled = false;
        btn.querySelector(".btn__t").textContent = "Send Message →";
      }
    });
  },
};
