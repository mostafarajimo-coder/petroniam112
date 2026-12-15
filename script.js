// PETRONIAM | Navigation, reveal effects and RFQ email handoff
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }));
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("inquiryForm");
  const status = document.getElementById("formStatus");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const subject = `درخواست استعلام پترونیام - ${data.get("subject")}`;
      const body = [
        `نام و نام خانوادگی: ${data.get("name")}`,
        `شرکت: ${data.get("company") || "-"}`,
        `شماره تماس: ${data.get("phone")}`,
        `ایمیل: ${data.get("email") || "-"}`,
        `موضوع: ${data.get("subject")}`,
        "",
        "شرح درخواست:",
        data.get("message")
      ].join("\n");

      const mailto = `mailto:Petroniam.co@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      if (status) status.textContent = "در حال باز کردن برنامه ایمیل برای ارسال درخواست...";
      window.location.href = mailto;
    });
  }

  // Subtle entrance animation for content blocks
  const revealItems = document.querySelectorAll(".solution-card, .process-step, .industry-list > div");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }
});
