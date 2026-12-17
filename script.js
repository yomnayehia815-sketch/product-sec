
// Select Elements
const categoryButtons = document.querySelectorAll(".category-btn");
const products = document.querySelectorAll(".product-card");

const priceRange = document.getElementById("price-range");
const priceValue = document.getElementById("price-value");

const productsCount = document.getElementById("products-count");
const emptyMessage = document.getElementById("empty-message");
const productsGrid = document.getElementById("products-grid");

const searchInput = document.getElementById("search-input");
const sortSelect = document.getElementById("sort-select");

// Store Original Products Order
const originalProducts = Array.from(products);

// Filters Variables
let selectedCategory = "all";
let maxPrice = Number(priceRange.value);
let searchQuery = "";

// Read Data From HTML
products.forEach(product => {

    const image = product.querySelector("img");

    product.querySelector("h3").textContent =
        product.dataset.name;

    product.querySelector(".product-details strong").textContent =
        `$${product.dataset.price}`;

    product.querySelector(".product-category").textContent =
        product.dataset.category;

    product.querySelector(".rating span").textContent =
        product.dataset.rate;

    product.querySelector(".rating small").textContent =
        `(${product.dataset.reviews} reviews)`;

    image.src = product.dataset.image;
    image.alt = product.dataset.name;

});

// Main Filter Function
function filterProducts() {

    let visibleProducts = 0;

    // Filter Products
    const filteredProducts = originalProducts.filter(product => {

        const category = product.dataset.category;
        const price = Number(product.dataset.price);
        const name = product.dataset.name.toLowerCase();

        // Category Filter
        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        // Price Filter
        const matchesPrice = price <= maxPrice;

        // Search Filter
        const matchesSearch = name.includes(searchQuery);

        // All Conditions
        return matchesCategory && matchesPrice && matchesSearch;

    });

    // Sort Products
    const sortValue = sortSelect.value;

    if (sortValue === "low-high") {

        filteredProducts.sort((a, b) => {

            return Number(a.dataset.price) -
                   Number(b.dataset.price);

        });

    } else if (sortValue === "high-low") {

        filteredProducts.sort((a, b) => {

            return Number(b.dataset.price) -
                   Number(a.dataset.price);

        });

    } else if (sortValue === "name") {

        filteredProducts.sort((a, b) => {

            return a.dataset.name.localeCompare(b.dataset.name);

        });

    }

    // Display Products
    filteredProducts.forEach(product => {

        product.style.display = "";

        productsGrid.appendChild(product);

        visibleProducts++;

    });

    // Hide Unmatched Products
    originalProducts.forEach(product => {

        if (!filteredProducts.includes(product)) {

            product.style.display = "none";

        }

    });

    // Update Products Count
    productsCount.textContent = visibleProducts;

    // Empty Message
    if (visibleProducts === 0) {

        emptyMessage.style.display = "block";
        productsGrid.style.display = "none";

    } else {

        emptyMessage.style.display = "none";
        productsGrid.style.display = "grid";

    }

}

// Category Filter
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        categoryButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterProducts();

    });

});

// Price Filter
priceRange.addEventListener("input", () => {

    maxPrice = Number(priceRange.value);

    priceValue.textContent = `$${maxPrice}`;

    filterProducts();

});

// Search Filter
searchInput.addEventListener("input", () => {

    searchQuery = searchInput.value.trim().toLowerCase();

    filterProducts();

});

// Sort Filter
sortSelect.addEventListener("change", () => {

    filterProducts();

});

// Initial Display
filterProducts();