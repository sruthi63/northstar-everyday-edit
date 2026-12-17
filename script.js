
document.addEventListener("DOMContentLoaded", function () {

    // CART DATA - LOCAL STORAGE
    let cart = JSON.parse(localStorage.getItem("northstarCart")) || [];

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    // SAVE CART
    function saveCart() {
        localStorage.setItem("northstarCart", JSON.stringify(cart));
    }

    // ADD TO CART
    document.querySelectorAll(".add-btn").forEach(button => {

        button.addEventListener("click", function () {

            const id = this.dataset.id;
            const name = this.dataset.name;
            const price = Number(this.dataset.price);

            let existingProduct = cart.find(item => item.id === id);

            if (existingProduct) {
                existingProduct.quantity++;
            } else {
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1
                });
            }

            saveCart();
            displayCart();

        });

    });

    // DISPLAY CART
    function displayCart() {

        let total = 0;
        let count = 0;

        cartItems.innerHTML = "";

        cart.forEach(item => {

            let subtotal = item.price * item.quantity;

            total += subtotal;
            count += item.quantity;

            cartItems.innerHTML += `
                <div class="cart-item">

                    <strong>${item.name}</strong>

                    <div>
                        <button onclick="changeQuantity('${item.id}', -1)">−</button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity('${item.id}', 1)">+</button>
                    </div>

                    <strong>₹${subtotal.toLocaleString("en-IN")}</strong>

                    <button onclick="removeProduct('${item.id}')">
                        Remove
                    </button>

                </div>
            `;

        });

        if (cart.length === 0) {
            cartItems.innerHTML = "<p>Your cart is empty.</p>";
        }

        cartTotal.innerHTML =
            `<h3>Total: ₹${total.toLocaleString("en-IN")}</h3>`;

        cartCount.textContent = count;

        saveCart();
    }

    // CHANGE QUANTITY
    window.changeQuantity = function (id, amount) {

        let product = cart.find(item => item.id === id);

        if (product) {

            product.quantity += amount;

            if (product.quantity <= 0) {
                cart = cart.filter(item => item.id !== id);
            }

            saveCart();
            displayCart();

        }

    };

    // REMOVE PRODUCT
    window.removeProduct = function (id) {

        cart = cart.filter(item => item.id !== id);

        saveCart();
        displayCart();

    };

    // CLEAR CART
    document.getElementById("clear-cart").addEventListener("click", function () {

        cart = [];

        saveCart();
        displayCart();

    });

    // SEARCH AND FILTER
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortProducts = document.getElementById("sortProducts");

    const productGrid = document.getElementById("productGrid");
    const noProducts = document.getElementById("noProducts");

    function filterProducts() {

        const searchText = searchInput.value.toLowerCase();
        const category = categoryFilter.value;
        const sortValue = sortProducts.value;

        let products = Array.from(
            productGrid.querySelectorAll(".product-card")
        );

        products.forEach(product => {

            const name = product.querySelector("h3").textContent.toLowerCase();
            const productCategory = product.dataset.category;

            const matchesSearch = name.includes(searchText);

            const matchesCategory =
                category === "all" || productCategory === category;

            product.style.display =
                matchesSearch && matchesCategory ? "" : "none";

        });

        let visibleProducts = products.filter(
            product => product.style.display !== "none"
        );

        visibleProducts.sort((a, b) => {

            const priceA = Number(
                a.querySelector(".add-btn").dataset.price
            );

            const priceB = Number(
                b.querySelector(".add-btn").dataset.price
            );

            const nameA = a.querySelector("h3").textContent;
            const nameB = b.querySelector("h3").textContent;

            if (sortValue === "low") return priceA - priceB;

            if (sortValue === "high") return priceB - priceA;

            if (sortValue === "name") return nameA.localeCompare(nameB);

            return 0;

        });

        visibleProducts.forEach(product => {
            productGrid.appendChild(product);
        });

        noProducts.style.display =
            visibleProducts.length === 0 ? "block" : "none";

    }

    searchInput.addEventListener("input", filterProducts);
    categoryFilter.addEventListener("change", filterProducts);
    sortProducts.addEventListener("change", filterProducts);

    // CHECKOUT BUTTON
    document.getElementById("checkout-btn").addEventListener("click", function () {

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        document.getElementById("checkout").scrollIntoView({
            behavior: "smooth"
        });

    });

    // PLACE DEMO ORDER
    document.getElementById("checkout-form").addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const name = document.getElementById("customerName").value;
        const phone = document.getElementById("customerPhone").value;
        const address = document.getElementById("customerAddress").value;

        let total = 0;

        let summary = "ORDER CONFIRMED!\n\n";

        summary += "Customer: " + name + "\n";
        summary += "Phone: " + phone + "\n";
        summary += "Address: " + address + "\n\n";

        cart.forEach(item => {

            const subtotal = item.price * item.quantity;

            total += subtotal;

            summary += item.name +
                " x " + item.quantity +
                " = ₹" + subtotal + "\n";

        });

        summary += "\nTotal Amount: ₹" + total.toLocaleString("en-IN");

        alert(summary);

        cart = [];

        saveCart();
        displayCart();

        this.reset();

    });

    // INITIAL CART DISPLAY
    displayCart();

});
