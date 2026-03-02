const menuBtn = document.getElementById("menuBtn");
  const mobileMenu = document.getElementById("mobileMenu");

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  lucide.createIcons();

  // TopBar 
   const topBar = document.getElementById("topBar");

  let lastScroll = 0;

  window.addEventListener("scroll", () => {
    if (window.innerWidth < 768) {
      const currentScroll = window.scrollY;

      if (currentScroll > 40) {
        topBar.classList.remove("py-3");
        topBar.classList.add("py-1", "opacity-90");
      } else {
        topBar.classList.remove("py-1", "opacity-90");
        topBar.classList.add("py-3");
      }

      lastScroll = currentScroll;
    }
  });
  // Whatsapp Config

  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".whatsapp-btn");
    if (!btn) return;

    e.preventDefault();

    const service = btn.getAttribute("data-service");
    const phoneNumber = "919731869915";

    const message = `Hi, I need an appointment regarding ${service}.`;
    const encodedMessage = encodeURIComponent(message);

    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappURL, "_blank");
  });


    const tabs = document.querySelectorAll(".tab-btn");
  const contents = document.querySelectorAll(".tab-content");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {

      // Remove active from all tabs
      tabs.forEach(btn => btn.classList.remove("active-tab"));

      // Hide all content
      contents.forEach(content => {
        content.classList.add("hidden");
        content.classList.remove("active-content");
      });

      // Activate clicked tab
      tab.classList.add("active-tab");

      // Show related content
      const target = document.getElementById(tab.dataset.tab);
      target.classList.remove("hidden");
      target.classList.add("active-content");

    });
  });
// Animation Script 
  const MenuBtn = document.getElementById("menuBtn");
  const menuIcon = document.getElementById("menuIcon");

  let isOpen = false;

  MenuBtn.addEventListener("click", () => {
    isOpen = !isOpen;

    if (isOpen) {
      menuIcon.setAttribute("data-lucide", "x");
    } else {
      menuIcon.setAttribute("data-lucide", "menu");
    }

    lucide.createIcons();
  });