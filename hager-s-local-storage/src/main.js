import * as storage from "./storage.js"

let items = [""];
const addButton = document.querySelector("#btn-add");
const clearButton = document.querySelector("#btn-clr");
const input = document.querySelector("input");

// I. declare and implement showItems()
// - this will show the contents of the items array in the <ol>
const showItems = () => {
  // loop though items and stick each array element into an <li>
  // use array.map()!
  const htmlSnip = items.map(item => `<li>${item}</li>`).join("");
  // update the innerHTML of the <ol> already on the page
  document.querySelector("ol").innerHTML = htmlSnip;
};

// II. declare and implement addItem(str)
// - this will add `str` to the `items` array (so long as `str` is length greater than 0)
const addItem = str => {
  // add non-empty strings
  if (str.trim().length > 0) {
    items.push(str.trim());
    // display
    showItems();
    // save array
    storage.writeToLocalStorage("items", items);
  }
};


// Also:
// - call `addItem()`` when the button is clicked, and also clear out the <input>
// - and be sure to update .localStorage by calling `writeToLocalStorage("items",items)
addButton.addEventListener("click", () => {
  addItem(input.value);
  // clear input
  input.value = "";
});

// When the page loads:
// - load in the `items` array from storage.js and display the current items
// you might want to double-check that you loaded an array ...
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray
// ... and if you didn't, set `items` to an empty array
const savedItems = storage.readFromLocalStorage("items");

// check that saved data is an array
if (Array.isArray(savedItems)) {
  items = savedItems;
} else {
  items = [];
}

// display saved items
showItems();


// Got it working? 
// - Add a "Clear List" button that empties the items array
clearButton.addEventListener("click", () => {
  items = [];
  showItems();

  // save empty array
  storage.writeToLocalStorage("items", items);
});