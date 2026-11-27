
// Product data using JavaScript objects
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 3,
        name: "Running Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 4,
        name: "Backpack",
        price: 999,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
        id: 5,
        name: "Sunglasses",
        price: 799,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    },
    {
        id: 6,
        name: "Camera",
        price: 4999,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400"
    }
];

// Shopping cart array
let cart = [];

// Get HTML elements
const productContainer =
    document.getElementById("productContainer");

const cartItems =
    document.getElementById("cartItems");

const cartCount =
    document.getElementById("cartCount");

const totalPrice =
    document.getElementById("totalPrice");


// Display products dynamically
function displayProducts() {

    productContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);

    });
}


// Add product to cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();
}


// Update shopping cart
function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';

    }

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <p>₹${item.price} × ${item.quantity}</p>
            </div>

            <button onclick="removeFromCart(${item.id})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);

    });

    cartCount.textContent = count;
    totalPrice.textContent = total;
}


// Remove product from cart
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}


// Checkout modal
const checkoutBtn =
    document.getElementById("checkoutBtn");

const checkoutModal =
    document.getElementById("checkoutModal");

checkoutBtn.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const orderSummary =
        document.getElementById("orderSummary");

    orderSummary.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

        orderSummary.innerHTML += `
            <p>
                ${item.name} × ${item.quantity}
                - ₹${item.price * item.quantity}
            </p>
        `;

    });

    document.getElementById("checkoutTotal").textContent =
        total;

    checkoutModal.style.display = "flex";

});


// Close modal
document.getElementById("closeModal")
    .addEventListener("click", function() {

        checkoutModal.style.display = "none";

    });


// Confirm order (demo only)
document.getElementById("confirmBtn")
    .addEventListener("click", function() {

        alert("Your demo order has been confirmed!");

        cart = [];

        updateCart();

        checkoutModal.style.display = "none";

    });


// Cart button scrolls to cart
document.getElementById("cartBtn")
    .addEventListener("click", function() {

        document.getElementById("cartSection")
            .scrollIntoView({
                behavior: "smooth"
            });

    });


// Load products when website opens
displayProducts();
updateCart();
