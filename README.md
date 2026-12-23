How did you dynamically create and append new elements to the DOM? I used the addProduct function using document.createElement.
What steps did you take to ensure accurate updates to the total price? each product's price is added, it's price is  saved on the cart item. this ensures that removing the item subtracts it. total is displayed to two decimal places.
How did you handle invalid input for product name or price? I check to make sure the name isn't blank, the price is numeric, and an alert explains what to fix.
What challenges did you face when implementing the remove functionality? finding the correct cart row from its remove button, and then also subtracting that item's saved price from the total. 
