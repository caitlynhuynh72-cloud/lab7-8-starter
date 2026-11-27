// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

// Example of using it (you can delete this line):
show("Warm-up page is working");

// Task 1: Variables
// Writing down my name, city and times visited
  const name = "Caitlyn";
const city = "Mississauga";
let visits = "0";

const message = "Hello, it's ${name}" from the city ${city} and I have visited ${visits}.'}


// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if age < 12 {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior"
  }
}

console.log(ticketLabel(8)); 
console.log(ticketLabel(30)); 
console.log(ticketLabel(70)); 

// Task 3: Array of places


// Task 4: Array of objects


// Task 5: Function with a loop (totalPrice)
