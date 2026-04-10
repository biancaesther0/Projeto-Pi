const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const lowStockBtn = document.getElementById("lowStockBtn");
const clearFilterBtn = document.getElementById("clearFilterBtn");
const tableBody = document.getElementById("productsTableBody");
const resultCount = document.getElementById("resultCount");

const rows = Array.from(tableBody.querySelectorAll("tr"));

let onlyLowStock = false;

function updateResults() {
  const visibleRows = rows.filter(row => !row.classList.contains("hidden-row"));
  resultCount.textContent = visibleRows.length;
}

function applyFilters() {
  const term = searchInput.value.toLowerCase().trim();

  rows.forEach((row) => {
    const code = row.children[0].textContent.toLowerCase();
    const name = row.children[1].textContent.toLowerCase();
    const isLowStock = row.dataset.lowStock === "true";

    const matchText = code.includes(term) || name.includes(term);
    const matchLowStock = onlyLowStock ? isLowStock : true;

    if (matchText && matchLowStock) {
      row.classList.remove("hidden-row");
    } else {
      row.classList.add("hidden-row");
    }
  });

  updateResults();
}

searchBtn.addEventListener("click", applyFilters);

searchInput.addEventListener("input", applyFilters);

lowStockBtn.addEventListener("click", () => {
  onlyLowStock = true;
  applyFilters();
});

clearFilterBtn.addEventListener("click", () => {
  onlyLowStock = false;
  searchInput.value = "";
  applyFilters();
});

updateResults();