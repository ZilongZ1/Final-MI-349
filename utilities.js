document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeButton = document.querySelector("#theme-toggle");
  const menuButton = document.querySelector("#menu-toggle");
  const navigation = document.querySelector("#primary-navigation");
  const year = document.querySelector("#current-year");

  if (year) year.textContent = new Date().getFullYear();

  // Restore the visitor's theme choice when browser storage is available.
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("portfolio-theme"); } catch (error) { /* Storage may be disabled. */ }
  if (savedTheme === "dark") body.classList.add("dark-mode");

  const updateThemeButton = () => {
    const isDark = body.classList.contains("dark-mode");
    if (!themeButton) return;
    themeButton.textContent = isDark ? "Light mode" : "Dark mode";
    themeButton.setAttribute("aria-pressed", String(isDark));
  };
  updateThemeButton();
  themeButton?.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
    try { localStorage.setItem("portfolio-theme", body.classList.contains("dark-mode") ? "dark" : "light"); } catch (error) { /* Theme still works for this visit. */ }
    updateThemeButton();
  });

  menuButton?.addEventListener("click", () => {
    const isOpen = navigation?.classList.toggle("is-open") ?? false;
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close" : "Menu";
  });
  navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "Menu";
  }));

  // Filter the project cards without hiding content from the page's source.
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll(".project-card[data-category]");
  const filterStatus = document.querySelector("#filter-status");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    projectCards.forEach(card => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (filterStatus) filterStatus.textContent = filter === "all" ? "Showing all projects." : `Showing ${visibleCount} ${filter === "web" ? "web" : filter === "design" ? "design" : "research and management"} project${visibleCount === 1 ? "" : "s"}.`;
  }));
});