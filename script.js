// First, grab the boxes, button, cart list, and total from the page.
const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
 
// Start the total at zero. We'll change it when stuff gets added or removed.
let totalPrice = 0;
 
//  function that changes the total and puts it on the page.
function updateTotalPrice(amount) {
  // Add the amount to the running total. A negative amount subtracts it.
  totalPrice += amount;
  // Show two numbers after the decimal for money.
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}
 
// This runs when we want to add one product to the cart.
function addProduct() {
  // Get what was typed, and also cut off extra spaces from the name.
  const productName = productNameInput.value.trim();
  // Turn the price text into a number so we can do math with it.
  const productPrice = parseFloat(productPriceInput.value);

  // Make sure both boxes have okay values before adding anything.
  if (
    productName === '' ||
    productPriceInput.value === '' ||
    Number.isNaN(productPrice) ||
    productPrice < 0
  ) {
    // Let the person know what they need to fix.
    alert('Please enter a product name and a valid price.');
    // Stop here so we don't add a blank or bad product.
    return;
  }

  // Make a new list item, which becomes one row in the cart.
  const item = document.createElement('li');
  // This class lets the CSS style the row.
  item.className = 'cart-item';
  // Save the price on this row so we can subtract it when removed.
  item.dataset.price = productPrice.toString();

  // Making a place to show the product name and price.
  const itemText = document.createElement('span');
  // Put the name and a money-looking price into that place.
  itemText.textContent = `${productName} - $${productPrice.toFixed(2)}`;

  // Make a button for removing just this product.
  const removeButton = document.createElement('button');


  // This is a regular button, not a form submit button.
  removeButton.type = 'button';
  // This is the text people see on the button.
  removeButton.textContent = 'Remove';


  // When it's clicked, run the remove function for this row.
  removeButton.addEventListener('click', removeItem);

  // Put the text and remove button inside the new row.
  item.append(itemText, removeButton);
  // Add the row to the cart list on the page.
  cart.appendChild(item);

  // Add this product's price to the total.
  updateTotalPrice(productPrice);
  // Clear the boxes so the next product can be typed in.
  productNameInput.value = '';
  productPriceInput.value = '';
}

// This runs when someone clicks a row's Remove button.
function removeItem(event) {
  // Find the cart row that the clicked button is inside.
  const item = event.currentTarget.closest('li');

  // If there isn't a row for some reason, don't try to remove it.
  if (!item) {
    return;
  }

  // Get the saved price from the row.
  const price = parseFloat(item.dataset.price);
  // Subtract that price from the running total.
  updateTotalPrice(-price);
  // Take the row off the page.
  item.remove();
}

// Hook the Add Product button up to our add function.
addProductButton.addEventListener('click', addProduct);