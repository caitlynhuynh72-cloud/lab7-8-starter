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
const tourList = document.querySelector("#tourList");
function priceLabel(price) {
    if (price === 0) {
    return "Free";
    } else if (price < 5) {
        return "Under $5";
    }
    return "$" + price;
    }

    function cardHTML(t) {
        const isSaved = false;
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

    tourList.innerHTML = tours.map(cardHTML).join("");
    
    

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
// - One update() function: filter the items, draw them, update #count.
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
// - #searchBox (input event) sets query. Ignore capital letters.
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
