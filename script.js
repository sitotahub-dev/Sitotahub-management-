
// ==========================================
// SWEET HOUSE - BAKERY MANAGEMENT SYSTEM
// JavaScript
// ==========================================

// Shopping cart
let cart = [];

// Get HTML elements
const productList = document.getElementById("product-list");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");


// ==========================================
// 1. LOAD PRODUCTS FROM PYTHON DATABASE
// ==========================================

async function loadProducts() {

    try {

        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Could not load products");
        }

        const products = await response.json();

        productList.innerHTML = "";

        products.forEach(product => {

            const card = document.createElement("div");

            card.className = "product-card";

            card.innerHTML = `
                <h3>${product.name}</h3>

                <p>${product.price} ETB</p>

                <label>Quantity:</label>

                <input
                    type="number"
                    min="1"
                    value="1"
                    id="quantity-${product.id}"
                >

                <br>

                <button onclick="addToCart(
                    ${product.id},
                    '${product.name}',
                    ${product.price}
                )">
                    Add to Cart
                </button>
            `;

            productList.appendChild(card);

        });

    } catch (error) {

        productList.textContent =
            "Unable to load products. Please refresh the page.";

        console.error(error);

    }

}


// ==========================================
// 2. ADD PRODUCT TO CART
// ==========================================

function addToCart(id, name, price) {

    const quantityInput =
        document.getElementById(`quantity-${id}`);

    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1) {

        alert("Please enter a valid quantity.");

        return;

    }

    const existingProduct = cart.find(
        item => item.id === id
    );

    if (existingProduct) {

        existingProduct.quantity += quantity;

    } else {

        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: quantity
        });

    }

    quantityInput.value = 1;

    updateCart();

}


// ==========================================
// 3. DISPLAY CART AND CALCULATE TOTAL
// ==========================================

function updateCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.textContent = "Your cart is empty.";

    }

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const cartRow = document.createElement("div");

        cartRow.className = "cart-row";

        const details = document.createElement("span");

        details.textContent =
            `${item.name} x ${item.quantity} = ${subtotal} ETB `;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        cartRow.appendChild(details);
        cartRow.appendChild(removeButton);

        cartItems.appendChild(cartRow);

    });

    totalPrice.textContent = total.toFixed(2);

}


// ==========================================
// 4. REMOVE PRODUCT FROM CART
// ==========================================

function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();

}


// ==========================================
// 5. CLEAR CART
// ==========================================

document.getElementById("clear-cart")
    .addEventListener("click", () => {

        cart = [];

        updateCart();

    });


// ==========================================
// 6. PLACE ORDER (NEXT BACKEND STEP)
// ==========================================

document.getElementById("order-button")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your cart is empty!");

            return;

        }

        alert(
            "Your order is ready!\n" +
            "Total: " + totalPrice.textContent + " ETB\n\n" +
            "Order saving will be connected in the next step."
        );

    });


// ==========================================
// 7. START WEBSITE
// ==========================================

loadProducts();

updateCart();
