document.addEventListener("DOMContentLoaded", function () {

  const searchInput = document.getElementById("restaurantSearch");
  const searchButton = document.querySelector(".search-button");
  const restaurantCards = document.querySelectorAll(".restaurant-card");

  function searchRestaurant() {

    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
      alert("اكتب اسم المطعم أولاً 🔎");
      return;
    }

    let found = false;

    restaurantCards.forEach(function (card) {

      const nameElement =
        card.querySelector(".restaurant-name");

      const locationElement =
        card.querySelector(".restaurant-location");

      const name =
        nameElement
          ? nameElement.textContent.trim().toLowerCase()
          : "";

      const location =
        locationElement
          ? locationElement.textContent.trim().toLowerCase()
          : "";

      if (
        name.includes(query) ||
        location.includes(query)
      ) {

        card.style.display = "";

        found = true;

      } else {

        card.style.display = "none";

      }

    });

    if (!found) {

      alert(
        "لم نجد مطعمًا مطابقًا لـ: " + query
      );

    }

  }

  searchButton.addEventListener(
    "click",
    searchRestaurant
  );

  searchInput.addEventListener(
    "keydown",
    function (event) {

      if (event.key === "Enter") {
        searchRestaurant();
      }

    }
  );

});
