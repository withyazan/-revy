// ================================
// Revy — Main App
// ================================

document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.getElementById("restaurantSearch");
  const searchButton = document.querySelector(".search-button");
  const restaurantCards = document.querySelectorAll(".restaurant-card");
  const cityButtons = document.querySelectorAll(".city-button");

  // ================================
  // Search
  // ================================

  function searchRestaurant() {

    const value = searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";

    if (!value) {
      alert("اكتب اسم المطعم أولاً 🔎");
      searchInput?.focus();
      return;
    }

    let found = false;

    restaurantCards.forEach(card => {

      const nameElement =
        card.querySelector(".restaurant-name");

      const name =
        nameElement?.textContent
          .trim()
          .toLowerCase() || "";

      const match = name.includes(value);

      card.style.display =
        match ? "" : "none";

      if (match) {
        found = true;
      }
    });

    if (!found) {

      alert(
        `لم نجد "${value}" حاليًا في المطاعم الموجودة.`
      );

    } else {

      const firstResult =
        [...restaurantCards].find(
          card => card.style.display !== "none"
        );

      firstResult?.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    }
  }

  // زر البحث
  searchButton?.addEventListener(
    "click",
    searchRestaurant
  );

  // البحث عند الضغط على Enter
  searchInput?.addEventListener(
    "keydown",
    event => {

      if (event.key === "Enter") {
        searchRestaurant();
      }

    }
  );


  // ================================
  // Cities
  // ================================

  cityButtons.forEach(button => {

    button.addEventListener("click", () => {

      cityButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const city =
        button.textContent.trim();

      // حاليًا نعرض رسالة بسيطة.
      // لاحقًا سنربط المدينة بقاعدة البيانات.

      if (city !== "عمّان") {

        alert(
          `سنضيف مطاعم ${city} في قاعدة البيانات قريبًا.`
        );

      }

    });

  });


  // ================================
  // CTA Search Button
  // ================================

  const ctaButton =
    document.querySelector(".cta-button");

  ctaButton?.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    setTimeout(() => {
      searchInput?.focus();
    }, 500);

  });


  // ================================
  // Login Button
  // ================================

  const loginButton =
    document.querySelector(".login-button");

  loginButton?.addEventListener("click", () => {

    alert(
      "تسجيل الدخول سنفعّله لاحقًا برقم الهاتف وكلمة المرور فقط."
    );

  });

});
