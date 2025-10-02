// Arrays to store the list of Products and Items in cart
let products = [];
let shopCart = [];

// Product Class
class Product {
    constructor(item, price, img) {
        this.item = item;
        this.price = price;
        this.img = img;
    }
}

// Loading products from JSON file
async function loadProducts() {
  try {
    const response = await fetch('productData.json');
    const data = await response.json();

    // Transform plain JSON objects into Product instances
    products = [...data.map(p => new Product(p.item, p.price, p.img))];

    displayProducts();
  } catch (error) {
    console.error("Error loading products:", error);
  }
}

// Display the product information on screen
function displayProducts() {
  const productList = document.getElementById('productDesc');
  productList.innerHTML = '';

  products.forEach((product, index) => {
    const productText = `<div class="productArea">
                            <img src="${product.img}" alt="${product.item}" class="product-img">
                            <p>Product: ${product.item}</p>
                            <p>Price: $${product.price.toFixed(2)}</p>
                            <div>
                              <button class="cartButton" data-index="${index}">Add to Cart</button>
                            </div>
                          </div>`;
    productList.innerHTML += productText;
  });

  // Add event listeners to all 'Add to Cart' buttons
  document.querySelectorAll('.cartButton').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const index = e.target.getAttribute('data-index');
      addToCart(products[index]);
    });
  });

  displayCart();
}

// Add item to cart
function addToCart(product) {
  shopCart.push(product);
  displayCart();
}

// Display cart items
function displayCart() {
  const cartArea = document.getElementById('cartDesc');
  cartArea.innerHTML = '<h3>Shopping Cart</h3>';

  if (shopCart.length === 0) {
    cartArea.innerHTML += '<p>Your cart is empty.</p>';
    return;
  }

  let total = 0;
  cartArea.innerHTML += '<ul>';
  shopCart.forEach((item, i) => {
    total += item.price;
    cartArea.innerHTML += `<li>${item.item} - $${item.price.toFixed(2)}</li>`;
  });
  cartArea.innerHTML += '</ul>';
  cartArea.innerHTML += `<p><strong>Total: $${total.toFixed(2)}</strong></p>`;
  cartArea.innerHTML += `<button class="checkout-button" onclick="checkout()">Checkout</button>`;

}

// Checkout function to show thank you message
function checkout() {
  const message = document.getElementById('thankYouMessage');
  message.textContent = "✅ Thank you for shopping with us!";

  // Clear cart after a delay, but keep the message visible
  setTimeout(() => {
    shopCart = [];
    displayCart();
    const messageAgain = document.getElementById('thankYouMessage');
    messageAgain.textContent = "✅ Thank you for shopping with us!";
  }, 1000);
}


// Load products when page loads
loadProducts();



//API CALLING BREWERY

document.addEventListener('DOMContentLoaded', function() {

  fetch("https://api.openbrewerydb.org/v1/breweries")
  .then(response => {
    
    if(!response.ok) {
      throw new Error("Failure in retrieving data");
    }

    return response.json();
  })
  .then(data => {
    console.log(data); //taking json data, console logging data into the console
    displayBrewery(data); //displaying data into html
  }) 

  .catch(error => console.error(error)); 

});


function displayBrewery(data) {
    const brewInfo = document.getElementById("brewery-info");

    let brew = '';

    data.slice(0,4).forEach(brewery => {
      brew += `
      <div>
        <h2>Brewery Name: ${brewery.name}</h2>
        <p>Brewery Type: ${brewery.brewery_type}</p>
        <p>Address: ${brewery.address_1}, ${brewery.city}, ${brewery.state_province}</p>
        <p>Contact: ${brewery.phone}</p>
        <p>Website: ${brewery.website_url}</p>
      </div>
                `;
    });

    brewInfo.innerHTML = brew;
}

