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
//Places added
const places = "Toronto, Montreal, Calgary, Edmonton, Ottawa"
console.log("Total places:", places.length);
console.log("Last place:", places[places.length - 1]);
for (const place of places) {
  console.log(place);
}


// Task 4: Array of objects
//Adding objects for the cafe
const object1 ={
    id: 111, 
    name: "Latte",
    price: 4.00,
    description: "Hot drink"
}

const object2 ={
    id: 111, 
    name: "Cold Brew",
    price: 10.00,
    description: "Hot drink"
}

const object3 ={
    id: 111, 
    name: "Cappuchino",
    price: 7.00,
    description: "Hot drink"
}

const object4 ={
    id: 111, 
    name: "Coffee",
    price: 6.00,
    description: "Hot drink"
}
console.log(product.title);



// Task 5: Function with a loop (totalPrice)
// Adding the sum of all prices
function totalPrice(items) {
  return items.reduce((sum, item) => sum + item.price, 0);
}

// Example with four objects
const cart = [
  { name: "Latte", price: 4.00 },
  { name: "Cold Brew", price: 10.00 },
  { name: "Cappuchino", price: 7.00 },
  { name: "Coffee", price: 6.00 }
];
console.log(totalPrice(cart));
