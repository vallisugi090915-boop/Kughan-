(() => {
  "use strict";
  const data = window.KUGHAN_DATA;
  const services = [
    ["General Servicing", "Routine inspections and maintenance to keep your vehicle in good condition.", "wrench"],
    ["Oil Change", "Engine oil and filter replacement for smooth everyday driving.", "oil"],
    ["Brake Repair", "Brake checks and repair enquiries for safe, confident stopping.", "brake"],
    ["Tyre Services", "Tyre inspections, rotation and replacement enquiries.", "tyre"],
    ["Engine Diagnostics", "Identify engine concerns with diagnostic checks.", "engine"],
    ["Battery Checks", "Battery condition and starting system checks.", "battery"],
    ["Air Conditioning", "Help with cooling performance and AC service needs.", "ac"],
    ["Car Washing", "Exterior cleaning to refresh your vehicle.", "wash"],
    ["Car Detailing", "Interior and exterior care for a clean, polished finish.", "detail"]
  ];
  const icons = {
    wrench: '<path d="M14 6a6 6 0 0 0-7 8L3 18a2 2 0 0 0 3 3l5-5a6 6 0 0 0 8-7l-4 4-4-4z"/>',
    oil: '<path d="M12 3C9 8 5 12 5 16a7 7 0 0 0 14 0c0-4-4-8-7-13z"/><path d="M8 16a4 4 0 0 0 4 4"/>',
    brake: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 5v2m7 5h-2m-5 7v-2m-7-5h2"/>',
    tyre: '<ellipse cx="12" cy="12" rx="7" ry="10"/><ellipse cx="12" cy="12" rx="3" ry="6"/><path d="m6 7 3 2m-4 3 4 2m-3 3 3 2m6-14 3 2m-3 3 4 2m-4 3 3 2"/>',
    engine: '<path d="M5 8h4l2-3h5l2 3h3v10H8l-3-3H3V9h2zM11 3h5m-2 0v2"/>',
    battery: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M7 7V4h3v3m5 0V4h3v3M6 13h5m-2.5-2.5v5m6.5-2.5h3"/>',
    ac: '<path d="M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3"/>',
    wash: '<path d="M3 15l2-5h14l2 5v5H3zM5 10l2-4h10l2 4M6 16h3m6 0h3M5 3v2m7-4v3m7-1v2"/>',
    detail: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"/>'
  };
  const serviceGrid = document.querySelector("#service-grid");
  services.forEach(([name, description, icon]) => {
    const card = document.createElement("article");
    card.className = "service-card";
    card.innerHTML = '<div class="service-icon" aria-hidden="true"><svg viewBox="0 0 24 24">' + icons[icon] + '</svg></div>';
    const title = document.createElement("h3");
    title.textContent = name;
    const copy = document.createElement("p");
    copy.textContent = description;
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = "#contact";
    link.dataset.enquiry = "Service booking";
    link.dataset.service = name;
    link.textContent = "Enquire →";
    card.append(title, copy, link);
    serviceGrid.append(card);
  });
  const vehicleList = document.querySelector("#vehicle-list");
  if (!data.vehicles.length) {
    const empty = document.createElement("p");
    empty.className = "empty-vehicles";
    empty.textContent = "Contact us for the latest vehicle availability.";
    vehicleList.append(empty);
  }
  data.vehicles.forEach(vehicle => {
    const card = document.createElement("article");
    card.className = "vehicle-card";
    if (vehicle.image) {
      const img = document.createElement("img");
      img.src = vehicle.image;
      img.alt = vehicle.name;
      img.loading = "lazy";
      card.append(img);
    }
    const body = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = vehicle.name;
    const details = document.createElement("p");
    details.textContent = [vehicle.year, vehicle.mileage, vehicle.price].filter(Boolean).join(" · ");
    const link = document.createElement("a");
    link.className = "text-link";
    link.href = "#contact";
    link.dataset.enquiry = "Car dealership enquiry";
    link.dataset.vehicle = vehicle.name;
    link.textContent = "Enquire about this car →";
    body.append(title, details, link);
    card.append(body);
    vehicleList.append(card);
  });
  const reviewList = document.querySelector("#review-list");
  if (!data.reviews.length) {
    const empty = document.createElement("p");
    empty.textContent = "Customer reviews will be shared here soon.";
    reviewList.append(empty);
  }
  data.reviews.forEach(review => {
    const card = document.createElement("article");
    card.className = "review-card";
    const quote = document.createElement("p");
    quote.textContent = "“" + review.quote + "”";
    const name = document.createElement("strong");
    name.textContent = review.name;
    card.append(quote, name);
    reviewList.append(card);
  });
  if (data.address.trim()) {
    document.querySelector("#location-text").textContent = data.address;
    const map = document.querySelector("#map-link");
    map.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(data.address);
    map.hidden = false;
    const frame = document.querySelector("#location-map");
    frame.src = "https://maps.google.com/maps?q=" + encodeURIComponent(data.address) + "&output=embed";
    frame.hidden = false;
  }
  const locateButton = document.querySelector("#locate-button");
  const locationStatus = document.querySelector("#location-status");
  locateButton.addEventListener("click", () => {
    if (!navigator.geolocation) {
      locationStatus.textContent = "Location is unavailable in this browser.";
      return;
    }
    locateButton.disabled = true;
    locationStatus.textContent = "Getting your location…";
    navigator.geolocation.getCurrentPosition(position => {
      const coordinates = position.coords.latitude + "," + position.coords.longitude;
      const frame = document.querySelector("#location-map");
      frame.src = "https://maps.google.com/maps?q=" + encodeURIComponent(coordinates) + "&z=15&output=embed";
      frame.hidden = false;
      const link = document.querySelector("#map-link");
      link.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(coordinates);
      link.hidden = false;
      document.querySelector("#location-text").textContent = "Showing your current device location.";
      locationStatus.textContent = "";
      locateButton.disabled = false;
    }, error => {
      locationStatus.textContent = error.code === 1
        ? "Location permission was denied. Allow location access in your browser to try again."
        : "Could not get your location. Please try again.";
      locateButton.disabled = false;
    }, { timeout: 10000, maximumAge: 60000 });
  });
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector("#main-nav");
  function closeMenu() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      closeMenu();
      toggle.focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    const link = event.target.closest("a");
    if (!link) return;
    if (nav.contains(link)) closeMenu();
    if (link.dataset.enquiry) {
      document.querySelector("#interest").value = link.dataset.enquiry;
      const message = document.querySelector("#message");
      if (link.dataset.service) message.value = "I would like to enquire about " + link.dataset.service + ".";
      else if (link.dataset.vehicle) message.value = "I would like to enquire about " + link.dataset.vehicle + ".";
      else message.value = "";
    }
  });
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const sections = navLinks.map(link => document.querySelector(link.getAttribute("href")));
  function updateNavigation() {
    let current = 0;
    let closestTop = -Infinity;
    sections.forEach((section, index) => {
      if (!section) return;
      const top = section.getBoundingClientRect().top;
      if (top <= 130 && top > closestTop) {
        current = index;
        closestTop = top;
      }
    });
    navLinks.forEach((link, index) => {
      link.classList.toggle("active", index === current);
      if (index === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNavigation, { passive: true });
  updateNavigation();
  document.querySelector("#year").textContent = new Date().getFullYear();
  document.querySelector("#contact-form").addEventListener("submit", event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = "Kughan Auto Care enquiry\n\nName: " + fields.get("name") + "\nPhone: " + fields.get("phone") + "\nEnquiry: " + fields.get("interest") + "\n\nMessage: " + fields.get("message");
    document.querySelector("#form-status").textContent = "WhatsApp will open with your details. Tap Send to share your enquiry.";
    window.location.href = "https://wa.me/919042526953?text=" + encodeURIComponent(body);
  });
})();
