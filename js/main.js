// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// When I got stuck and couldn't find a mistake which was affecting the page, I used AI to help me find smaller mistakes in the code

// PART B: CHANGE THE PAGE
const pageTitle = document.getElementById("pageTitle");
pageTitle.textContent = "Our Menu";

const buttons = document.querySelectorAll(".filter-btn");
console.log(`Filter buttons: ${buttons.length}`);

const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");

noteBtn.addEventListener("click", () => {
const isHidden = note.classList.toggle("d-none");
noteBtn.textContent = isHidden ? "Show note" : "Hide note";
noteBtn.setAttribute("aria-expanded", !isHidden);
});

const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
const root = document.documentElement;
const goDark = root.getAttribute("data-bs-theme") !== "dark";
root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
themeBtn.setAttribute("aria-pressed", goDark);
});


// PART C: CARDS FROM THE ARRAY
const savedIds = [];
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");

// Prices for items, if 0 then "free", if less than 5 "under $5"
function priceLabel(price) {
    if (price === 0) {
    return "Free";
    } else if (price < 5) {
        return "Under $5";
    }
    return "$" + price;
    }

    // Card to be shown on homepage with title, category of the item, price and save button
    function cardHTML(t) {
        const isSaved = savedIds.includes(t.id);
 return `
    <div class="col-12 md:col-6 lg:col-4">
    <div class="card h-100">
        <div class="card-body">
            <h5 class="card-title">${t.title}</h5>
            <p>${t.category} · ${priceLabel(t.price)}</p>
        
            <button type="button" class="btn-solid theme-primary mt-auto save-btn${isSaved ? "is-saved" :""}"
            data-id="${t.id}" aria-pressed="${isSaved}"> ${isSaved ? "Saved" : "Save"} </button>
    </div>
    </div>
    </div>`;
    }

    // Cards: save button turned to saved, number counts for each card saved
    tourList.addEventListener("click", event => {
    const btn = event.target.closest(".save-btn");
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const isSaved = btn.classList.toggle("is-saved");
    btn.textContent = isSaved ? "Saved" : "Save";
    btn.setAttribute("aria-pressed", isSaved);
    if (isSaved) {
    savedIds.push(id);
    } else {
    savedIds.splice(savedIds.indexOf(id), 1);
    }
    savedCount.textContent = savedIds.length;
    });

// PART D: FILTER AND SEARCH

//Filtering cards with filter buttons 
let activeCategory = "All";
let query = "";

// Result for non-matching searches
    const count = document.querySelector("#count");
    function renderTours(list) {
    if (list.length === 0) {
    tourList.innerHTML = "<p>No items match your search.</p>";
    } else {
    tourList.innerHTML = list.map(cardHTML).join("");
    }
    count.textContent = `Showing ${list.length} of ${tours.length} tours`;
    }

// Updates whats shown
    function update() {
    const shown = tours.filter(t =>
    (activeCategory === "All" || t.category === activeCategory) &&
    t.title.toLowerCase().includes(query)
    );
    renderTours(shown);
    }
    update();   
    document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
    activeCategory = btn.dataset.category;
    document.querySelectorAll(".filter-btn").forEach(b => {
    const isActive = b === btn;
    b.classList.toggle("is-active", isActive);
    b.setAttribute("aria-pressed", isActive);
    });

    update();
    });
    });
    const searchBox = document.querySelector("#searchBox");
    searchBox.addEventListener("input", event => {
    query = event.target.value.toLowerCase();
    update();
    });

    searchBox.addEventListener("input", () => {
    query = searchBox.value.trim().toLowerCase();
    update();
    });

    update();