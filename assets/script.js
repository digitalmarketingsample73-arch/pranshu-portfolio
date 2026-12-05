const navButtons = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

function showPage(pageId) {
  pages.forEach(page => page.classList.toggle("active", page.id === pageId));
  navButtons.forEach(button => {
    const selected = button.dataset.page === pageId;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-current", selected ? "page" : "false");
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.page));
});

const contactToggle = document.getElementById("showContact");
const sidebar = document.querySelector(".sidebar");
contactToggle.addEventListener("click", () => {
  const expanded = sidebar.classList.toggle("expanded");
  contactToggle.innerHTML = expanded ? 'Hide Contacts <span>⌃</span>' : 'Show Contacts <span>⌄</span>';
  contactToggle.setAttribute("aria-expanded", String(expanded));
});

document.getElementById("year").textContent = new Date().getFullYear();
