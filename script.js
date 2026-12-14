// 1. Tungi va kunduzgi rejim
const themeBtn = document.getElementById("theme-btn");

if (localStorage.getItem("kuaf-theme") === "dark") {
  document.body.classList.add("dark");
  if (themeBtn) themeBtn.textContent = "☀️ Kunduzgi";
}

if (themeBtn) {
  themeBtn.onclick = function () {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
      themeBtn.textContent = "☀️ Kunduzgi";
      localStorage.setItem("kuaf-theme", "dark");
    } else {
      themeBtn.textContent = "🌙 Tungi";
      localStorage.setItem("kuaf-theme", "light");
    }
  };
}

// 2. Asosiy sahifadagi yangiliklarni qidirish
const searchInput = document.getElementById("news-search");
if (searchInput) {
  searchInput.onkeyup = function () {
    const query = searchInput.value.toLowerCase();
    const cards = document.querySelectorAll(".news-item");
    cards.forEach(function (card) {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? "block" : "none";
    });
  };
}

// 3. Ta'lim dasturlari sahifasida Tab (oyna) almashtirish
function showProgram(tabId, btnElement) {
  const contents = document.querySelectorAll(".tab-content");
  const buttons = document.querySelectorAll(".tab-btn");

  contents.forEach(function (item) {
    item.style.display = "none";
  });
  buttons.forEach(function (btn) {
    btn.classList.remove("active-tab");
  });

  document.getElementById(tabId).style.display = "block";
  btnElement.classList.add("active-tab");
}

// 4. Ilmiy tadqiqotlar sahifasida filtrlash
function filterResearch(category, btnElement) {
  const items = document.querySelectorAll(".research-card");
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach(function (btn) {
    btn.classList.remove("active-filter");
  });
  btnElement.classList.add("active-filter");

  items.forEach(function (card) {
    if (category === "all" || card.getAttribute("data-cat") === category) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// 5. Ariza yuborish formasi xabari
const applyForm = document.getElementById("apply-form");
if (applyForm) {
  applyForm.onsubmit = function (e) {
    e.preventDefault();
    alert("Rahmat! Arizangiz Kokand University (KUAF) Biologiya va Ekologiya kafedrasiga muvaffaqiyatli yuborildi.");
    applyForm.reset();
  };
}
