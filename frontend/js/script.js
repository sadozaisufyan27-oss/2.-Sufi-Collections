
const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".product");
const filterButtons = document.querySelectorAll(".category-btn");
const noResults = document.getElementById("noResults");
const cartCount = document.getElementById("cartCount");
const cartButton = document.getElementById("cartButton");

let selectedColor = "all";
let cart = JSON.parse(localStorage.getItem("sufiCart")) || [];

const cartPopup = document.getElementById("cartPopup");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const closeCart = document.getElementById("closeCart");

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

    localStorage.setItem("sufiCart", JSON.stringify(cart));
}

// Search and Filter
function filterProducts() {
    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase().trim();
    let visibleProducts = 0;

    products.forEach(product => {
        const productName = (product.dataset.name || "").toLowerCase();
        const productColor = product.dataset.color;

        const matchesSearch = productName.includes(searchText);
        const matchesColor =
            selectedColor === "all" || productColor === selectedColor;

        if (matchesSearch && matchesColor) {
            product.style.display = "";
            visibleProducts++;
        } else {
            product.style.display = "none";
        }
    });

    if (noResults) {
        noResults.hidden = visibleProducts !== 0;
    }
}

if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

// Color Filters
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");
        selectedColor = this.dataset.color;

        filterProducts();
    });
});

// Add to Cart
document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function () {
        const id = this.dataset.id;
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        if (!id || !name || !Number.isFinite(price)) return;

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id,
                name,
                price,
                quantity: 1
            });
        }

        updateCartCount();
        alert(name + " added to your cart!");
    });
});

// Display Cart
function renderCart() {
    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
        cartTotal.textContent = "Rs. 0";
        return;
    }

    let total = 0;

    cartItems.innerHTML = cart.map((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        return `
            <div class="cart-item">
                <div>
                    <h3>${escapeHTML(item.name)}</h3>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Rs. ${itemTotal.toLocaleString("en-PK")}</p>
                </div>

                <button
                    type="button"
                    class="remove-cart-item"
                    data-index="${index}">
                    Remove
                </button>
            </div>
        `;
    }).join("");

    cartTotal.textContent = "Rs. " + total.toLocaleString("en-PK");

    cartItems.querySelectorAll(".remove-cart-item").forEach(button => {
        button.addEventListener("click", function () {
            const index = Number(this.dataset.index);

            cart.splice(index, 1);
            updateCartCount();
            renderCart();
        });
    });
}

// Safe Dress Names
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

// Open Cart Popup
if (cartButton && cartPopup) {
    cartButton.addEventListener("click", function () {
        renderCart();
        cartPopup.style.display = "flex";
    });
}

// Close Cart Popup
if (closeCart && cartPopup) {
    closeCart.addEventListener("click", function () {
        cartPopup.style.display = "none";
    });
}

// Close on Background Click
if (cartPopup) {
    cartPopup.addEventListener("click", function (event) {
        if (event.target === cartPopup) {
            cartPopup.style.display = "none";
        }
    });
}

// Initial Cart Count
updateCartCount();
