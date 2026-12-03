const robloxGames = [
    { name: "Blox Fruits", genre: "Adventure", icon: "bolt", theme: "ocean", orders: "4,7", image: "roblox-blox-fruits-codes-list.jpg" },
    { name: "Adopt Me!", genre: "Roleplay", icon: "pets", theme: "pink", orders: "3,9", image: "adoptme.webp" },
    { name: "Violence District", genre: "Action", icon: "sports_martial_arts", theme: "forest", orders: "1,2", image: "Violence%20District.webp" },
    { name: "Grow a Garden", genre: "Simulation", icon: "local_florist", theme: "garden", orders: "3,4", image: "grow%20a%20garden.webp" },
    { name: "Fish It!", genre: "Fishing", icon: "phishing", theme: "blue", orders: "2,8", image: "fish%20it.jpeg" },
    { name: "Gakuran", genre: "Adventure", icon: "military_tech", theme: "purple", orders: "2,4", image: "gakuran.webp" },
    { name: "Brookhaven", genre: "Roleplay", icon: "location_city", theme: "purple", orders: "2,6", image: "bookhaven.jpg" },
    { name: "99 Nights in the Forest", genre: "Survival", icon: "forest", theme: "forest", orders: "2,1", image: "99-nights-in-the-forest.jpg" },
    { name: "Murder Mystery 2", genre: "Adventure", icon: "search", theme: "gold", orders: "1,8", image: "murder.webp" },
    { name: "Pet Simulator 99", genre: "Simulator", icon: "pets", theme: "green", orders: "1,5", image: "Pet%20Simulator%2099.jpg" }
];

const gameProducts = {
    gamepass: [
        { name: "Game Pass 50 Robux", price: 12000, tag: "Mulai" },
        { name: "Game Pass 100 Robux", price: 23000, tag: "Populer" },
        { name: "Game Pass 250 Robux", price: 55000, tag: "Hemat" },
        { name: "Game Pass 500 Robux", price: 105000, tag: "Best Value" }
    ],
    server: [
        { name: "Private Server 1 Bulan", price: 35000, tag: "Bulanan" },
        { name: "Private Server 3 Bulan", price: 95000, tag: "Hemat" },
        { name: "Private Server 6 Bulan", price: 175000, tag: "Populer" },
        { name: "Private Server 12 Bulan", price: 300000, tag: "Best Value" }
    ],
};

const categoryNames = {
    gamepass: "Game Pass",
    server: "Private Server",
};

const paymentFees = {
    QRIS: 0,
    DANA: 1000,
    GOPAY: 1000,
    "Bank BCA": 2500
};

let selectedCategory = "gamepass";
let selectedProduct = null;
let selectedGame = null;

function formatRupiah(value) {
    return `Rp ${value.toLocaleString("id-ID")}`;
}

function escapeHtml(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function pilihGame(gameName) {
    window.location.href = `game-detail.html?game=${encodeURIComponent(gameName)}`;
}

function renderGameLibrary(searchTerm = "") {
    const library = document.getElementById("gameLibrary");
    const normalizedSearch = searchTerm.trim().toLowerCase();
    const visibleGames = robloxGames.filter((game) =>
        `${game.name} ${game.genre}`.toLowerCase().includes(normalizedSearch)
    );

    document.getElementById("gameCount").textContent = `${visibleGames.length} game tersedia`;

    if (visibleGames.length === 0) {
        library.innerHTML = '<div class="game-library-empty"><span class="material-icons-round">search_off</span><span>Game tidak ditemukan</span></div>';
        return;
    }

    library.innerHTML = visibleGames.map((game) => `
        <button class="game-library-card ${selectedGame && selectedGame.name === game.name ? "active" : ""}" data-game-name="${escapeHtml(game.name)}" type="button" onclick="pilihGame('${escapeHtml(game.name)}')">
            <span class="game-cover ${game.theme}">${game.image ? `<img src="${game.image}" alt="Cover ${escapeHtml(game.name)}">` : `<span class="material-icons-round">${game.icon}</span>`}</span>
            <span class="game-library-info">
                <strong>${escapeHtml(game.name)}</strong>
                <small>${escapeHtml(game.genre)}</small>
                <small class="game-orders"><span class="material-icons-round">shopping_bag</span> ${game.orders}k+ Terjual</small>
            </span>
        </button>
    `).join("");
}

function pilihKategori(category, button) {
    selectedCategory = category;
    selectedProduct = null;

    document.querySelectorAll(".game-category").forEach((item) => {
        item.classList.toggle("active", item === button);
    });

    document.getElementById("categoryLabel").textContent = categoryNames[category];
    renderProducts();
    renderSummary();
}

function pilihGameProduct(productIndex) {
    selectedProduct = gameProducts[selectedCategory][productIndex];
    renderProducts();
    renderSummary();
}

function renderProducts() {
    const productArea = document.getElementById("gameProducts");
    const products = gameProducts[selectedCategory];

    productArea.innerHTML = products.map((product, index) => `
        <button class="game-product ${selectedProduct === product ? "active" : ""}" type="button" onclick="pilihGameProduct(${index})">
            <span class="product-tag">${product.tag}</span>
            <strong>${product.name}</strong>
            <span class="product-price">${formatRupiah(product.price)}</span>
            <span class="material-icons-round product-arrow">arrow_forward</span>
        </button>
    `).join("");
}

function renderSummary() {
    const summary = document.getElementById("gameOrderSummary");

    if (!selectedProduct) {
        summary.className = "game-order-summary empty-state";
        summary.innerHTML = '<span class="material-icons-round">info</span><p>Belum ada layanan yang dipilih</p>';
        return;
    }

    const payment = document.getElementById("gamePayment").value;
    const total = selectedProduct.price + paymentFees[payment];
    summary.className = "game-order-summary";
    summary.innerHTML = `
        <div class="summary-line"><span>Layanan</span><strong>${escapeHtml(selectedProduct.name)}</strong></div>
        <div class="summary-line"><span>Kategori</span><strong>${categoryNames[selectedCategory]}</strong></div>
        <div class="summary-line"><span>Pembayaran</span><strong>${payment}</strong></div>
        <div class="summary-total"><span>Total</span><strong>${formatRupiah(total)}</strong></div>
    `;
}

function pesanGame() {
    const username = document.getElementById("gameUsername").value.trim();
    const gameName = document.getElementById("gameName").value.trim();
    const itemLink = document.getElementById("itemLink").value.trim();
    const payment = document.getElementById("gamePayment").value;

    if (!selectedProduct) {
        alert("Pilih layanan dan nominal terlebih dahulu.");
        return;
    }

    if (!username || !gameName) {
        alert("Lengkapi username Roblox dan nama game terlebih dahulu.");
        return;
    }

    if (!itemLink) {
        alert("Masukkan link Game Pass atau item Roblox terlebih dahulu.");
        return;
    }

    const total = selectedProduct.price + paymentFees[payment];
    const message = [
        "Halo Admin Ryuko Store, saya ingin pesan top up game Roblox.",
        "",
        `Layanan: ${selectedProduct.name}`,
        `Username: ${username}`,
        `Nama game: ${gameName}`,
        itemLink ? `Link item: ${itemLink}` : "Link item: Tidak diperlukan",
        `Pembayaran: ${payment}`,
        `Total: ${formatRupiah(total)}`
    ].join("\n");

    window.open(`https://wa.me/6285218527100?text=${encodeURIComponent(message)}`, "_blank");
}

document.getElementById("gameSearch").addEventListener("input", (event) => {
    renderGameLibrary(event.target.value);
});

renderGameLibrary();
