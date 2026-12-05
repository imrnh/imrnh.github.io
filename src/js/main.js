(function () {
  const hamburger = document.getElementById("nav-hamburger");
  const navLinks = document.getElementById("nav-links");
  
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", function () {
      const isOpen = hamburger.classList.toggle("open");
      navLinks.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", isOpen);
      hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        hamburger.classList.remove("open");
        navLinks.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open menu");
      });
    });
  }
})();

(function () {
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  const getStoredTheme = function () {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  };

  const setStoredTheme = function (theme) {
    try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked */ }
  };

  const currentTheme = function () {
    return root.getAttribute("data-theme") === "light" ? "light" : "dark";
  };

  const applyTheme = function (theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) themeToggle.textContent = theme === "dark" ? "☀" : "☾";
  };

  // Follow the system theme until the visitor makes an explicit choice via the toggle
  if (!getStoredTheme()) {
    applyTheme(systemDark.matches ? "dark" : "light");
    const onSystemChange = function (e) {
      if (!getStoredTheme()) applyTheme(e.matches ? "dark" : "light");
    };
    if (systemDark.addEventListener) {
      systemDark.addEventListener("change", onSystemChange);
    } else if (systemDark.addListener) {
      systemDark.addListener(onSystemChange); // older Safari
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const newTheme = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(newTheme);
      setStoredTheme(newTheme);
    });

    // Set initial icon
    themeToggle.textContent = currentTheme() === "dark" ? "☀" : "☾";
  }
})();
