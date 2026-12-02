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

  const generalWa = waLink("Hello, I'd like to ask about booking an event.");
  ["heroWhatsapp", "floatWhatsapp"].forEach((id) => {
    $(id).href = generalWa;
    $(id).target = "_blank";
    $(id).rel = "noopener";
  });

  // ---------- Mobile menu ----------
  $("menuBtn").addEventListener("click", () => $("nav").classList.toggle("open"));
  document.querySelectorAll("#nav a").forEach((a) =>
    a.addEventListener("click", () => $("nav").classList.remove("open"))
  );

  // ---------- Activities ----------
  C.activities.forEach((a) => {
    const card = el("div", "card");
    card.append(el("div", "card-icon", a.icon), el("h3", "", a.title), el("p", "", a.text));
    $("activityCards").append(card);
  });

  // ---------- Packages ----------
  C.packages.forEach((p, i) => {
    const card = el("div", "card");
    const price = el("div", "price", money(p.price) + " ");
    price.append(el("small", "", p.unit));
    const list = el("ul", "features");
    p.features.forEach((f) => list.append(el("li", "", f)));
    const btn = el("button", "btn btn-full", "Book this");
    btn.type = "button";
    btn.addEventListener("click", () => {
      $("bPackage").value = String(i);
      $("book").scrollIntoView({ behavior: "smooth" });
    });
    card.append(el("h3", "", p.name), price, list, btn);
    $("packageCards").append(card);
  });

  // ---------- Gallery ----------
  const icons = ["🛼", "🎉", "🎱", "🎂", "🎈", "⭐"];
  C.gallery.forEach((src, i) => {
    const item = el("div", "gallery-item");
    if (src) {
      const img = el("img");
      img.src = src;
      img.alt = "Photo of " + C.venue.name;
      img.loading = "lazy";
      item.append(img);
    } else {
      item.textContent = icons[i % icons.length];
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
  C.packages.forEach((p, i) => {
    const o = el("option", "", p.name + " (" + money(p.price) + " " + p.unit + ")");
    o.value = String(i);
    $("bPackage").append(o);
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

    if (name.length < 2) return (err.textContent = "Please enter your name.");
    if (phone.replace(/\D/g, "").length < 10) return (err.textContent = "Please enter a valid phone number.");
    if (!date) return (err.textContent = "Please choose a date.");
    if (date < $("bDate").min) return (err.textContent = "That date has already passed.");
    if (!time) return (err.textContent = "Please choose a time.");
    if (!guests || guests < 1) return (err.textContent = "Enter the number of guests.");

    const pkg = C.packages[Number($("bPackage").value)];
    const total = pkg.unit.includes("person") ? pkg.price * guests : pkg.price;

    booking = {
      id: makeId(),
      name, phone, date, time, guests,
      type: $("bType").value,
      pkg: pkg.name,
      total
    };

    renderPayStep();
    showStep(2);
  });

  // ---------- Step 2: payment ----------
  function renderPayStep() {
    $("payId").textContent = booking.id;
    $("payAmount").textContent = "Amount to pay: " + money(booking.total);

    const rows = [
      ["Name", booking.name],
      ["Event", booking.type],
      ["Package", booking.pkg],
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
      "Hello, my booking ID is " + booking.id + " for " + booking.date +
      ". I'm about to pay " + money(booking.total) + "."
    );
    $("holdNote").textContent =
      "Your slot is held for " + C.booking.holdHours +
      " hours. If no receipt is uploaded in that time, the slot opens up again.";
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
    $("bGuests").value = 10;
    booking = null;
    showStep(1);
  });
})();
