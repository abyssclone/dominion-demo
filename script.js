// script.js - fills the page from config.js and runs the demo booking flow.
// Nothing is saved anywhere yet: this is a demo of the screens.

(function () {
  const C = CONFIG;
  const $ = (id) => document.getElementById(id);

  // ---------- Helpers ----------
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);
  const money = (n) => C.booking.currency + Number(n).toLocaleString("en-NG");
  const waLink = (text) =>
    "https://wa.me/" + C.venue.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");

  function el(tag, className, text) {
    const e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // ---------- Colours and static text ----------
  const root = document.documentElement.style;
  Object.entries(C.colors).forEach(([k, v]) => root.setProperty("--" + k, v));
  document.title = C.venue.name + " | Book your event";

  document.querySelectorAll("[data-bind]").forEach((node) => {
    const value = get(node.dataset.bind);
    if (value !== undefined) node.textContent = value;
  });

  $("year").textContent = new Date().getFullYear();
  $("igLink").href = C.venue.instagram;
  $("fbLink").href = C.venue.facebook;

  // WhatsApp buttons
  $("heroWhatsapp").href = waLink(
    "Hello, I'd like to book a viewing of " + C.venue.name + "."
  );
  $("floatWhatsapp").href = waLink(
    "Hello, I'd like to ask about booking an event at " + C.venue.name + "."
  );

  // ---------- Mobile menu ----------
  $("menuBtn").addEventListener("click", () => $("nav").classList.toggle("open"));
  document.querySelectorAll("#nav a").forEach((a) =>
    a.addEventListener("click", () => $("nav").classList.remove("open"))
  );

  // ---------- Services ----------
  C.services.forEach((s) => {
    const card = el("div", "card");
    card.append(el("div", "card-number", s.number), el("h3", "", s.title), el("p", "", s.text));
    $("serviceCards").append(card);
  });

  // ---------- Halls ----------
  C.halls.forEach((h, i) => {
    const card = el("div", "card");
    const price = el("div", "price", "From " + money(h.price) + " ");
    price.append(el("small", "", h.unit));
    const list = el("ul", "features");
    h.features.forEach((f) => list.append(el("li", "", f)));
    const btn = el("button", "btn btn-full", "Check this hall");
    btn.type = "button";
    btn.addEventListener("click", () => {
      $("bHall").value = String(i);
      $("book").scrollIntoView({ behavior: "smooth" });
    });
    card.append(el("h3", "", h.name), price, list, btn);
    $("hallCards").append(card);
  });

  // ---------- Gallery ----------
  C.gallery.forEach((src) => {
    const item = el("div", "gallery-item");
    if (src) {
      const img = el("img");
      img.src = src;
      img.alt = "Photo of " + C.venue.name;
      img.loading = "lazy";
      item.append(img);
    } else {
      item.textContent = "◆";
    }
    $("galleryGrid").append(item);
  });

  // ---------- Reviews (only if real ones exist) ----------
  if (C.reviews && C.reviews.length) {
    C.reviews.forEach((r) => {
      const card = el("div", "card review");
      card.append(el("p", "", r.text), el("strong", "", r.name));
      $("reviewCards").append(card);
    });
    $("reviews").hidden = false;
  }

  // ---------- Booking form setup ----------
  C.eventTypes.forEach((t) => {
    const o = el("option", "", t);
    o.value = t;
    $("bType").append(o);
  });
  C.halls.forEach((h, i) => {
    const o = el("option", "", h.name + " (up to " + h.capacity + " guests)");
    o.value = String(i);
    $("bHall").append(o);
  });

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $("bDate").min = today.toISOString().split("T")[0];

  // ---------- Step handling ----------
  const panels = { 1: $("bookingForm"), 2: $("payStep"), 3: $("doneStep") };

  function showStep(n) {
    Object.entries(panels).forEach(([k, node]) => (node.hidden = Number(k) !== n));
    document.querySelectorAll(".step").forEach((s) => {
      const num = Number(s.dataset.step);
      s.classList.toggle("active", num === n);
      s.classList.toggle("done", num < n);
    });
    $("steps").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  let booking = null;

  function makeId() {
    const initials = C.venue.name
      .replace(/^the\s+/i, "")
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .toUpperCase()
      .slice(0, 3);
    return initials + "-" + (1000 + Math.floor(Math.random() * 9000));
  }

  // ---------- Step 1: details ----------
  $("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("formError");
    err.textContent = "";

    const name = $("bName").value.trim();
    const phone = $("bPhone").value.trim();
    const date = $("bDate").value;
    const time = $("bTime").value;
    const guests = parseInt($("bGuests").value, 10);
    const hall = C.halls[Number($("bHall").value)];

    if (name.length < 2) return (err.textContent = "Please enter your name.");
    if (phone.replace(/\D/g, "").length < 10) return (err.textContent = "Please enter a valid phone number.");
    if (!date) return (err.textContent = "Please choose your event date.");
    if (date < $("bDate").min) return (err.textContent = "That date has already passed.");
    if (!time) return (err.textContent = "Please choose a start time.");
    if (!guests || guests < 1) return (err.textContent = "Enter the number of expected guests.");
    if (guests > hall.capacity)
      return (err.textContent =
        hall.name + " seats up to " + hall.capacity + " guests. Please choose a larger hall.");

    const total = hall.price;
    const deposit = Math.round((total * C.booking.depositPercent) / 100);

    booking = {
      id: makeId(),
      name, phone, date, time, guests,
      type: $("bType").value,
      hall: hall.name,
      total,
      deposit,
      balance: total - deposit
    };

    renderPayStep();
    showStep(2);
  });

  // ---------- Step 2: deposit ----------
  function renderPayStep() {
    $("payId").textContent = booking.id;
    $("payAmount").textContent =
      "Deposit to pay (" + C.booking.depositPercent + "%): " + money(booking.deposit);
    $("payBalance").textContent =
      "Hall price: " + money(booking.total) + ". Balance of " + money(booking.balance) +
      " is paid to the manager before your event.";

    const rows = [
      ["Name", booking.name],
      ["Event", booking.type],
      ["Hall", booking.hall],
      ["Date", booking.date + " at " + booking.time],
      ["Guests", String(booking.guests)]
    ];
    const box = $("paySummary");
    box.textContent = "";
    rows.forEach(([label, value]) => {
      const p = el("p");
      p.append(el("strong", "", label + ": "), document.createTextNode(value));
      box.append(p);
    });

    $("chatManager").href = waLink(
      "Hello, my booking ID is " + booking.id + " for " + booking.hall + " on " +
      booking.date + ". I'm about to pay the deposit of " + money(booking.deposit) + "."
    );
    $("holdNote").textContent =
      "Your date is held for " + C.booking.holdHours +
      " hours. If no receipt is uploaded in that time, the date opens up again.";
    $("receipt").value = "";
    $("payError").textContent = "";
  }

  $("backToForm").addEventListener("click", () => showStep(1));

  $("submitReceipt").addEventListener("click", () => {
    const err = $("payError");
    err.textContent = "";
    const file = $("receipt").files[0];

    if (!file) return (err.textContent = "Please upload your payment receipt.");
    const okType = file.type.startsWith("image/") || file.type === "application/pdf";
    if (!okType) return (err.textContent = "Receipt must be an image or a PDF.");
    if (file.size > 5 * 1024 * 1024) return (err.textContent = "File is too large (max 5 MB).");

    // DEMO ONLY: the live version will upload this file and save it
    // against the booking ID for the manager to review.
    showStep(3);
  });

  // ---------- Step 3: done ----------
  $("newBooking").addEventListener("click", () => {
    $("bookingForm").reset();
    $("bGuests").value = 100;
    booking = null;
    showStep(1);
  });
})();
