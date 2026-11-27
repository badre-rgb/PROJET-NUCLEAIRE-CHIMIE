const searchInput = document.getElementById("searchInput");
const cards = [...document.querySelectorAll(".lesson-card")];
const filters = [...document.querySelectorAll(".filter")];
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function updateLessons() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visible = 0;

  cards.forEach((card) => {
    const matchesFilter = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchableText = (card.dataset.title + " " + card.innerText).toLocaleLowerCase();
    const matchesSearch = searchableText.includes(query);
    const show = matchesFilter && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });

  emptyState.hidden = visible !== 0;
}

searchInput.addEventListener("input", updateLessons);

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    updateLessons();
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
