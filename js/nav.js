// SIDEBAR MENU
const links = [
  ["index.html", "Home"],
  ["receive.html", "Open the Jar"],
  ["message.html", "Read a Message"],
  ["give.html", "Leave a Message"],
];

const sidebar = document.getElementById("sidebar");
const current = location.pathname.split("/").pop() || "index.html";

// LEFT NAV BUTTON
const menuButton = document.createElement("button");
menuButton.id = "menu-toggle";
menuButton.textContent = "☰";
menuButton.title = "Open navigation menu";
menuButton.setAttribute("aria-label", "Open navigation menu");
document.body.appendChild(menuButton);

// OVERLAY FOR THE SIDEBAR
const overlay = document.createElement("div");
overlay.id = "sidebar-overlay";
document.body.appendChild(overlay);

// SIDEBAR HEADING
const title = document.createElement("h2");
title.textContent = "A Little Light";
sidebar.appendChild(title);

// NAVIGATION LINKS
const navLinks = document.createElement("div");
navLinks.className = "nav-links";

links.forEach(([href, label]) => {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = label;

  if (href === current) {
    a.classList.add("active");
  }

  a.addEventListener("click", closeMenu);
  navLinks.appendChild(a);
});

sidebar.appendChild(navLinks);

// ADMIN LINK AT THE BOTTOM
const adminLink = document.createElement("a");
adminLink.href = "admin.html";
adminLink.textContent = "⚙ Admin Login";
adminLink.className = "admin-link";

if (current === "admin.html") {
  adminLink.classList.add("active");
}

adminLink.addEventListener("click", closeMenu);
sidebar.appendChild(adminLink);

// OPEN SIDEBAR
function openMenu() {
  sidebar.classList.add("show");
  overlay.classList.add("show");
}

// CLOSE SIDEBAR
function closeMenu() {
  sidebar.classList.remove("show");
  overlay.classList.remove("show");
}

menuButton.addEventListener("click", () => {
  if (sidebar.classList.contains("show")) {
    closeMenu();
  } else {
    openMenu();
  }
});

overlay.addEventListener("click", closeMenu);
