/* DESHALOOF PRODUCTIONS — JavaScript Enhancements Assignment
   Five assessed features:
   1. Dark/light theme toggle.
   2. Time-based welcome message and live digital clock.
   3. Interactive featured-work slideshow.
   4. Contact message character counter.
   5. Contact form value retrieval and dynamic summary.
   The previous assignment's portfolio filter remains in js/main.js.
*/
(function () {
  "use strict";

  // FEATURE 1: Toggle the visual theme and remember the visitor's preference.
  const themeButton = document.getElementById("theme-toggle");
  function applyTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");
    if (themeButton) {
      const light = theme === "light";
      themeButton.setAttribute("aria-pressed", String(light));
      themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
      themeButton.innerHTML = light ? "☾ <span>Dark mode</span>" : "☼ <span>Light mode</span>";
    }
  }
  applyTheme(localStorage.getItem("deshaloof-theme") === "light" ? "light" : "dark");
  if (themeButton) {
    themeButton.addEventListener("click", function () {
      const next = document.body.classList.contains("light-theme") ? "dark" : "light";
      applyTheme(next);
      localStorage.setItem("deshaloof-theme", next);
    });
  }

  // FEATURE 2: Personalise the greeting and show the visitor's local date/time.
  const greeting = document.getElementById("visitor-greeting");
  const clock = document.getElementById("live-clock");
  function updateClockAndGreeting() {
    const now = new Date();
    const hour = now.getHours();
    const salutation = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    if (greeting) greeting.textContent = salutation + ", welcome to DeshAloof.";
    if (clock) {
      clock.textContent = new Intl.DateTimeFormat(undefined, {
        weekday: "short", day: "numeric", month: "short",
        hour: "2-digit", minute: "2-digit", second: "2-digit"
      }).format(now);
    }
  }
  updateClockAndGreeting();
  if (clock) window.setInterval(updateClockAndGreeting, 1000);

  // FEATURE 3: Change slideshow content dynamically when visitors click controls.
  const slides = [
    { src: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1600&q=85", alt: "Crowd enjoying a live music performance", category: "LIVE EVENTS", title: "Feel every moment." },
    { src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=85", alt: "Musician performing under dramatic stage lighting", category: "MUSIC & CULTURE", title: "Sound in motion." },
    { src: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1600&q=85", alt: "Creative event production with dramatic lighting", category: "BRAND STORIES", title: "Built to connect." }
  ];
  let slideIndex = 0;
  const slideImage = document.getElementById("slide-image");
  const slideCategory = document.getElementById("slide-category");
  const slideTitle = document.getElementById("slide-title");
  const slideCount = document.getElementById("slide-count");
  function showSlide(index) {
    if (!slideImage) return;
    slideIndex = (index + slides.length) % slides.length;
    const slide = slides[slideIndex];
    slideImage.src = slide.src;
    slideImage.alt = slide.alt;
    slideCategory.textContent = slide.category;
    slideTitle.textContent = slide.title;
    slideCount.textContent = String(slideIndex + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
  }
  const previous = document.getElementById("slide-prev");
  const next = document.getElementById("slide-next");
  if (previous && next) {
    previous.addEventListener("click", function () { showSlide(slideIndex - 1); });
    next.addEventListener("click", function () { showSlide(slideIndex + 1); });
    showSlide(0);
  }

  // FEATURE 4: Track message length and indicate when the limit is nearly reached.
  const message = document.getElementById("message");
  const counter = document.getElementById("message-count");
  function updateCharacterCounter() {
    if (!message || !counter) return;
    const max = Number(message.getAttribute("maxlength")) || 500;
    const used = message.value.length;
    counter.textContent = used + " / " + max + " characters";
    counter.classList.toggle("limit-near", used >= max * 0.9);
  }
  if (message && counter) {
    message.addEventListener("input", updateCharacterCounter);
    updateCharacterCounter();
  }

  // FEATURE 5: Read submitted values and build an accessible inquiry summary.
  const form = document.querySelector(".contact-form");
  const status = document.getElementById("form-status");
  const preview = document.getElementById("inquiry-preview");
  const summary = document.getElementById("inquiry-summary");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        if (status) status.textContent = "Please complete all required fields with a valid email address.";
        return;
      }
      const values = new FormData(form);
      const details = [
        ["Name", String(values.get("name") || "").trim()],
        ["Email", String(values.get("email") || "").trim()],
        ["Service", String(values.get("interest") || "").trim()],
        ["Project details", String(values.get("message") || "").trim()]
      ];
      summary.replaceChildren();
      details.forEach(function (detail) {
        const paragraph = document.createElement("p");
        const label = document.createElement("strong");
        label.textContent = detail[0] + ": ";
        paragraph.append(label, document.createTextNode(detail[1]));
        summary.appendChild(paragraph);
      });
      preview.hidden = false;
      if (status) status.textContent = "Your inquiry details are shown below. This demonstration does not send or store your message.";
    });
  }

  // Extra usability feature: smoothly return to the top of long pages.
  const topButton = document.getElementById("back-to-top");
  if (topButton) {
    window.addEventListener("scroll", function () {
      topButton.hidden = window.scrollY < 450;
    }, { passive: true });
    topButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
