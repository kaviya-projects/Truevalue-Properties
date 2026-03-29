document.addEventListener("DOMContentLoaded", function () {

  // =========================
  // 🔽 SMOOTH SCROLL
  // =========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e){
      const target = document.querySelector(this.getAttribute("href"));
      if(target){
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });


  // =========================
  // 🔽 PROJECT FILTER
  // =========================
  const searchInput = document.getElementById("searchInput");
  const approvalFilter = document.getElementById("approvalFilter");
  const priceFilter = document.getElementById("priceFilter");
  const cards = document.querySelectorAll(".project-card");

  function filterProjects(){

    if (!searchInput || !approvalFilter || !priceFilter) return;

    const searchValue = searchInput.value.toLowerCase().trim();
    const approvalValue = approvalFilter.value;
    const priceValue = priceFilter.value;

    cards.forEach(card => {

      const name = card.dataset.name.toLowerCase();
      const location = card.dataset.location.toLowerCase();
      const approval = card.dataset.approval;
      const price = parseInt(card.dataset.price);

      let visible = true;

      // 🔍 SEARCH FILTER
      if (searchValue && !name.includes(searchValue) && !location.includes(searchValue)) {
        visible = false;
      }

      // 🏷 APPROVAL FILTER
      if (approvalValue !== "all" && approval !== approvalValue) {
        visible = false;
      }

      // 💰 PRICE FILTER
      if (priceValue === "low" && price >= 1500) {
        visible = false;
      }

      if (priceValue === "mid" && (price < 1500 || price > 2500)) {
        visible = false;
      }

      if (priceValue === "high" && price < 2500) {
        visible = false;
      }

      // 🎯 SHOW / HIDE
      card.style.display = visible ? "block" : "none";

    });
  }

  // Attach filter events safely
  if (searchInput) searchInput.addEventListener("input", filterProjects);
  if (approvalFilter) approvalFilter.addEventListener("change", filterProjects);
  if (priceFilter) priceFilter.addEventListener("change", filterProjects);


  // =========================
  // 🔽 HAMBURGER MENU (FIXED)
  // =========================
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    // TOGGLE MENU (ONLY ONE HANDLER ✅)
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      menuToggle.classList.toggle("active");
      navLinks.classList.toggle("active");
      document.body.classList.toggle("menu-open");
    });

    // CLOSE MENU WHEN CLICKING LINKS
    document.querySelectorAll(".nav-links a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        document.body.classList.remove("menu-open");
      });
    });

    // CLOSE WHEN CLICK OUTSIDE
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        document.body.classList.remove("menu-open");
      }
    });

  }

});