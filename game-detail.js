const gameDetails = {
    Gakuran: {
        category: "🎮 Gakuran",
        rating: "5 (449 ulasan) · 4.223 Terjual",
        price: "Rp14.850 - Rp742.500",
        date: "May, 2007 - Japan",
        description: "An INTENDED Slice of Life experience. Pilih rerolls untuk meningkatkan karakter dan kemampuanmu di Gakuran.",
        image: "gakuran.webp",
        promo: "Mulai Rp39.000 / 30 hari",
        tabs: {
            rerolls: { label: "Rerolls", products: [
                ["x50 Rerolls", 14850, "1.708"], ["x100 Rerolls", 29700, "1.987"], ["x250 Rerolls", 74250, "414"],
                ["x500 Rerolls", 148500, "286"], ["x1.000 Rerolls", 297000, "121"], ["x2.500 Rerolls", 742500, "7"]
            ] },
            server: { label: "Private Server", products: [["Private Server 1 Bulan", 39000, "302"], ["Private Server 3 Bulan", 99000, "117"], ["Private Server 6 Bulan", 179000, "64"]] }
        }
    },
    "Adopt Me!": {
        category: "🎮 Adopt Me!",
        rating: "5 (1.248 ulasan) · 3.900 Terjual",
        price: "Rp14.850 - Rp297.000",
        date: "Adopt Me! - Roblox",
        description: "Lengkapi koleksi dan kebutuhan Adopt Me! kamu dengan layanan item game yang praktis.",
        image: "adoptme.webp",
        promo: "Mulai Rp14.850",
        tabs: {
            bucks: { label: "Bucks", products: [["10.000 Bucks", 14850, "142"], ["50.000 Bucks", 59400, "87"], ["100.000 Bucks", 112200, "41"]] },
            pets: { label: "Pets", products: [["Pet Common", 29700, "64"], ["Pet Ultra-Rare", 74250, "28"], ["Pet Legendary", 148500, "15"]] },
            gamepass: { label: "Game Pass", products: [["Game Pass Adopt Me!", 99000, "23"]] }
        }
    },
    "Grow a Garden": {
        category: "🎮 Grow a Garden",
        rating: "5 (892 ulasan) · 3.400 Terjual",
        price: "Rp14.850 - Rp297.000",
        date: "Grow a Garden - Roblox",
        description: "Dapatkan kebutuhan Grow a Garden untuk mengembangkan kebun dan koleksi item kamu.",
        image: "grow%20a%20garden.webp",
        promo: "Mulai Rp14.850",
        tabs: {
            seeds: { label: "Seeds", products: [["Basic Seed Pack", 14850, "118"], ["Rare Seed Pack", 49500, "62"], ["Legendary Seed Pack", 99000, "24"]] },
            items: { label: "Items", products: [["Garden Item Basic", 29700, "75"], ["Garden Item Premium", 74250, "34"], ["Garden Item Legendary", 148500, "12"]] },
            gamepass: { label: "Game Pass", products: [["Grow a Garden Game Pass", 99000, "19"]] }
        }
    },
    Brookhaven: {
        category: "🎮 Brookhaven",
        rating: "5 (634 ulasan) · 2.600 Terjual",
        price: "Rp14.850 - Rp297.000",
        date: "Brookhaven RP - Roblox",
        description: "Lengkapi pengalaman roleplay Brookhaven dengan layanan item dan akses game yang praktis.",
        image: "bookhaven.jpg",
        promo: "Mulai Rp14.850",
        tabs: {
            gamepass: { label: "Game Pass", products: [["Brookhaven Game Pass", 99000, "31"], ["Premium Pass", 148500, "18"]] },
            items: { label: "Items", products: [["Item Brookhaven Basic", 29700, "67"], ["Item Brookhaven Premium", 74250, "29"]] },
            server: { label: "Private Server", products: [["Private Server 1 Bulan", 39000, "42"], ["Private Server 3 Bulan", 99000, "16"]] }
        }
    },
    "99 Nights in the Forest": {
        category: "🎮 99 Nights in the Forest",
        rating: "5 (438 ulasan) · 2.100 Terjual",
        price: "Rp14.850 - Rp297.000",
        date: "99 Nights in the Forest - Roblox",
        description: "Siapkan kebutuhan survival kamu untuk bertahan hidup di 99 Nights in the Forest.",
        image: "99-nights-in-the-forest.jpg",
        promo: "Mulai Rp14.850",
        tabs: {
            items: { label: "Items", products: [["Item Survival Basic", 14850, "83"], ["Item Survival Premium", 49500, "42"], ["Item Survival Legendary", 99000, "17"]] },
            gamepass: { label: "Game Pass", products: [["99 Nights Game Pass", 99000, "21"]] },
            server: { label: "Private Server", products: [["Private Server 1 Bulan", 39000, "28"], ["Private Server 3 Bulan", 99000, "11"]] }
        }
    },
    "Blox Fruits": {
        category: "🎮 Gamer Robot Inc",
        rating: "5 (64 ulasan) · 437 Terjual",
        price: "Rp2.475 - Rp841.005",
        date: "Welcome to Blox Fruits",
        description: "Become a master swordsman or a powerful blox fruit user as you train to become the strongest player to ever live.",
        image: "roblox-blox-fruits-codes-list.jpg",
        promo: "Mulai Rp39.000 / 30 hari",
        tabs: {
            gamepass: { label: "Game Passes", products: [["2x Drop Chance", 34650, "16"], ["Fast Boats", 34650, "42"], ["2x Mastery", 44550, "51"], ["2x Money", 44550, "49"], ["Dark Blade", 118800, "22"], ["Fruit Notifier", 267300, "5"]] },
            products: { label: "Products", products: [["3x Race Reroll", 2475, "87"], ["2x EXP 15 Minutes", 9900, "61"], ["2x EXP 1 Hour", 29700, "33"]] },
            exp: { label: "2x EXP Boosts", products: [["2x EXP 15 Minutes", 9900, "61"], ["2x EXP 30 Minutes", 17820, "39"], ["2x EXP 1 Hour", 29700, "33"]] },
            fruits: { label: "Permanent Fruits", products: [
                ["Permanent East Dragon", 148500, "8", [176, 136]], ["Permanent West Dragon", 148500, "8", [247, 136]], ["Permanent Kitsune", 841005, "8", [317, 136]], ["Permanent Yeti", 148500, "8", [388, 136]], ["Permanent Leopard", 148500, "8", [459, 136]], ["Permanent Spirit", 148500, "8", [529, 136]], ["Permanent Gas", 148500, "8", [600, 136]],
                ["Permanent Buddha", 396000, "28", [176, 233]], ["Permanent Sound", 148500, "8", [247, 233]], ["Permanent Portal", 445500, "19", [317, 233]],
                ["Permanent Ice", 99000, "8", [176, 339]], ["Permanent Light", 99000, "8", [247, 339]], ["Permanent Magma", 99000, "8", [317, 339]], ["Permanent Spider", 99000, "8", [388, 339]], ["Permanent Control", 99000, "8", [459, 339]], ["Permanent Pain", 99000, "8", [529, 339]], ["Permanent Rumble", 99000, "8", [600, 339]],
                ["Permanent T-Rex", 99000, "8", [176, 438]], ["Permanent Mammoth", 99000, "8", [247, 438]], ["Permanent Shadow", 99000, "8", [317, 438]], ["Permanent Venom", 99000, "8", [388, 438]],
                ["Permanent Dark", 59400, "8", [176, 544]], ["Permanent Diamond", 59400, "8", [247, 544]], ["Permanent Quake", 59400, "8", [317, 544]], ["Permanent Phoenix", 59400, "8", [388, 544]], ["Permanent Love", 59400, "8", [459, 544]],
                ["Permanent Rocket", 29700, "8", [176, 645]], ["Permanent Blade", 29700, "8", [247, 645]], ["Permanent Bomb", 29700, "8", [317, 645]], ["Permanent Sand", 29700, "8", [388, 645]], ["Permanent Rubber", 29700, "8", [459, 645]], ["Permanent Barrier", 29700, "8", [529, 645]],
                ["Permanent Spin", 14850, "8", [176, 747]], ["Permanent Spring", 14850, "8", [247, 747]], ["Permanent Spike", 14850, "8", [317, 747]], ["Permanent Falcon", 14850, "8", [388, 747]]
            ] },
            gacha: { label: "Chromatic Gacha Box", products: [["1x Gacha Box", 49500, "25"], ["5x Gacha Box", 222750, "11"]] },
            server: { label: "Private Server", products: [["Private Server 1 Bulan", 39000, "302"], ["Private Server 3 Bulan", 99000, "117"]] }
        }
    },
    "Violence District": {
        category: "🎮 VIOLENCE DISTRICT",
        rating: "5 (28 ulasan) · 284 Terjual",
        price: "Rp4.851 - Rp148.500",
        date: "VIOLENCE DISTRICT",
        description: "Violence District is a casual asymmetrical horror game where 5 survivors have to survive against a killer. Expect the worst, there aren't too many that get to live.",
        image: "Violence%20District.webp",
        promo: "Mulai Rp39.000 / 30 hari",
        tabs: {
            screws: { label: "Screws", products: [["2.500 Screws", 7425, "61"], ["7.500 Screws", 22275, "49"], ["15.000 Screws", 44550, "30"], ["50.000 Screws", 148500, "8"]] },
            emblems: { label: "Emblems", products: [["1 Emblem", 14850, "24"], ["3 Emblems", 39600, "12"], ["5 Emblems", 59400, "6"]] },
            exp: { label: "EXP Boosts", products: [["2x EXP 1 Jam", 14850, "31"], ["2x EXP 3 Jam", 29700, "14"], ["2x EXP 6 Jam", 49500, "7"]] },
            extras: { label: "Extras", products: [["Extra Item Basic", 14850, "18"], ["Extra Item Premium", 29700, "9"]] }
        }
    },
    "Fish It!": {
        category: "🎮 Fish Atelier",
        rating: "5 (2.204 ulasan) · 42.741 Terjual",
        price: "Rp2.475 - Rp3.361.743",
        date: "Fish Atelier",
        description: "Fish It! is a Roblox fishing simulator experience. Developed and updated by the Fish Atelier team.",
        image: "fish%20it.jpeg",
        promo: "Mulai Rp39.000 / 30 hari",
        tabs: {
            skins: { label: "Skins", products: [["Divine Staff", 20000, "165"], ["Galaxy Conqueror", 49000, "8"], ["Oceanic Trident", 49051, "10"]] },
            eggs: { label: "Eggs", products: [["Basic Egg", 14850, "42"], ["Rare Egg", 29700, "25"], ["Legendary Egg", 74250, "9"]] },
            abilities: { label: "Ability Spins", products: [["10 Ability Spins", 14850, "31"], ["50 Ability Spins", 59400, "12"]] },
            tokens: { label: "Tokens", products: [["100 Tokens", 14850, "28"], ["500 Tokens", 59400, "11"]] },
            crates: { label: "Crates", products: [["Basic Crate", 14850, "24"], ["Premium Crate", 44550, "8"]] },
            gamepass: { label: "Game Passes", products: [["Fish It! Game Pass", 74250, "17"]] },
            server: { label: "Server Boosts", products: [["Server Boost 1 Jam", 14850, "14"], ["Server Boost 3 Jam", 29700, "6"]] },
            upgrade: { label: "Upgrade Server Boosts", products: [["Upgrade Boost 1 Jam", 29700, "11"], ["Upgrade Boost 3 Jam", 59400, "4"]] },
            wheel: { label: "Wheel Spins", products: [["5 Wheel Spins", 14850, "21"], ["25 Wheel Spins", 59400, "7"]] },
            coins: { label: "Coins", products: [["10.000 Coins", 14850, "38"], ["50.000 Coins", 59400, "13"]] }
        }
    }
};

const requestedGameName = new URLSearchParams(window.location.search).get("game")?.trim() || "Gakuran";
const matchedGameName = Object.keys(gameDetails).find((gameName) => gameName.toLowerCase() === requestedGameName.toLowerCase());
let currentGameName = matchedGameName || "Gakuran";
let currentGame = gameDetails[currentGameName];
let detailProducts = {};
let detailAccount = null;
let detailAccountTimer = null;
let detailPendingOrder = null;
let detailNoticeTimer = null;

function applyGameDetails() {
    selectedDetailTab = Object.keys(currentGame.tabs)[0];
    document.title = `${currentGameName} | RYUKO STORE`;
    document.getElementById("detailGameName").firstChild.textContent = currentGameName;
    document.getElementById("detailGameCover").src = currentGame.image || "";
    document.getElementById("detailGameCover").alt = `Cover game ${currentGameName}`;
    document.getElementById("detailGameCover").classList.toggle("is-hidden", !currentGame.image);
    document.getElementById("detailCover").classList.toggle("detail-blox", currentGameName === "Blox Fruits");
    document.getElementById("detailCover").classList.toggle("detail-violence", currentGameName === "Violence District");
    document.getElementById("detailCover").classList.toggle("detail-fish", currentGameName === "Fish It!");
    document.getElementById("detailCategory").textContent = currentGame.category;
    document.getElementById("detailRating").innerHTML = `<span>★</span> ${currentGame.rating}`;
    document.getElementById("detailPrice").textContent = currentGame.price;
    document.getElementById("detailDate").textContent = currentGame.date;
    document.getElementById("detailDescription").textContent = currentGame.description;
    document.getElementById("detailPromoText").textContent = currentGame.promo;
    document.querySelector(".detail-order h2").lastChild.textContent = ` Pesan ${currentGameName}`;

    detailProducts = Object.fromEntries(Object.entries(currentGame.tabs).map(([key, tab]) => [
        key,
        tab.products.map(([name, price, sold, crop]) => ({ name, price, sold, crop }))
    ]));
}

function renderDetailTabs() {
    const tabs = document.getElementById("detailTabs");
    tabs.setAttribute("aria-label", `Produk ${currentGameName}`);
    tabs.innerHTML = Object.entries(currentGame.tabs).map(([key, tab], index) => `
        <button class="detail-tab ${index === 0 ? "active" : ""}" type="button" data-detail-tab="${key}" onclick="pilihDetailTab('${key}', this)">${tab.label}</button>
    `).join("");
}

let selectedDetailTab = "rerolls";
let selectedDetailProduct = null;

function formatDetailPrice(value) {
    return `Rp${value.toLocaleString("id-ID")}`;
}

function escapeDetailText(value) {
    const element = document.createElement("div");
    element.textContent = value;
    return element.innerHTML;
}

function pilihDetailTab(tab, button) {
    selectedDetailTab = tab;
    selectedDetailProduct = null;

    document.querySelectorAll(".detail-tab").forEach((item) => {
        item.classList.toggle("active", item === button);
    });

    renderDetailProducts();
    renderSelectedDetailProduct();
}

function pilihDetailProduct(index) {
    selectedDetailProduct = detailProducts[selectedDetailTab][index];
    renderDetailProducts();
    renderSelectedDetailProduct();
}

function renderDetailProducts() {
    const productArea = document.getElementById("detailProducts");

    productArea.innerHTML = detailProducts[selectedDetailTab].map((product, index) => `
        <button class="detail-product-card ${selectedDetailProduct === product ? "active" : ""}" type="button" onclick="pilihDetailProduct(${index})">
            <span class="detail-product-copy">
                <strong>${escapeDetailText(product.name)}</strong>
                <b>${formatDetailPrice(product.price)}</b>
                <small><span class="material-icons-round">shopping_bag</span> ${product.sold} Terjual</small>
            </span>
            <span class="detail-item-emblem ${product.crop ? "has-image fruit-sprite" : currentGame.image ? "has-image" : ""}" ${product.crop ? `style="--fruit-position-x: ${-product.crop[0] * 0.6}px; --fruit-position-y: ${-product.crop[1] * 0.6}px;"` : ""}>
                ${product.crop
                    ? `<span role="img" aria-label="${escapeDetailText(product.name)}"></span>`
                    : currentGame.image
                        ? `<img src="${currentGame.image}" alt="${escapeDetailText(product.name)}">`
                    : `<span class="material-icons-round">military_tech</span>`}
            </span>
        </button>
    `).join("");
}

function renderSelectedDetailProduct() {
    const summary = document.getElementById("selectedDetailProduct");

    if (!selectedDetailProduct) {
        summary.textContent = `Pilih salah satu produk ${currentGameName} di atas.`;
        return;
    }

    summary.innerHTML = `Produk dipilih: <strong>${escapeDetailText(selectedDetailProduct.name)}</strong> · ${formatDetailPrice(selectedDetailProduct.price)}`;
}

function renderDetailAccountStatus(icon, message, type = "loading") {
    document.getElementById("detailAccountPreview").innerHTML = `
        <div class="account-status ${type}">
            <span class="material-icons-round">${icon}</span>
            <div><strong>${message}</strong></div>
        </div>
    `;
}

function renderDetailAccount(account) {
    const avatar = account.avatarUrl
        ? `<img src="${account.avatarUrl}" alt="Avatar ${escapeDetailText(account.username)}">`
        : `<span class="material-icons-round">person</span>`;

    document.getElementById("detailAccountPreview").innerHTML = `
        <div class="account-found">
            <div class="account-avatar">${avatar}</div>
            <div class="account-info">
                <div class="account-found-label">
                    <span class="material-icons-round">verified</span>
                    Akun ditemukan
                </div>
                <strong class="account-display-name">${escapeDetailText(account.displayName)}</strong>
                <span class="account-username">@${escapeDetailText(account.username)}</span>
                <span class="account-id">User ID: ${account.id}</span>
            </div>
        </div>
    `;
}

/* =========================================
   ROBLOX PROXY HELPER (Vercel Proxy + RoProxy Fallback)
   ========================================= */

const ROBLOX_PROXY = "/api/roblox-proxy";
let detailAccountController = null;
const detailAccountCache = new Map();

function buildDetailRoProxyUrl(endpoint) {
    const baseUrl = endpoint.startsWith("users/avatar")
        ? "https://thumbnails.roproxy.com/v1"
        : "https://users.roproxy.com/v1";
    return `${baseUrl}/${endpoint}`;
}

async function robloxFetch(endpoint, options = {}, externalSignal = null) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    const onExternalAbort = () => controller.abort();

    if (externalSignal) {
        if (externalSignal.aborted) {
            clearTimeout(timeout);
            throw new DOMException("Aborted", "AbortError");
        }
        externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }

    try {
        if (window.location.protocol !== "file:") {
            try {
                const url = `${ROBLOX_PROXY}?endpoint=${encodeURIComponent(endpoint)}`;
                const response = await fetch(url, {
                    ...options,
                    signal: controller.signal
                });
                const contentType = response.headers.get("content-type") || "";
                if (response.ok && contentType.includes("application/json")) {
                    return await response.json();
                }
            } catch (proxyError) {
                if (proxyError.name === "AbortError") {
                    throw proxyError;
                }
            }
        }

        const roProxyOptions = {
            method: options.method || "GET",
            signal: controller.signal
        };
        if (options.body) {
            roProxyOptions.headers = { "Content-Type": "text/plain" };
            roProxyOptions.body = options.body;
        }

        for (let attempt = 0; attempt < 2; attempt++) {
            const directFallback = await fetch(buildDetailRoProxyUrl(endpoint), roProxyOptions);
            const fallbackType = directFallback.headers.get("content-type") || "";
            if (directFallback.ok && fallbackType.includes("application/json")) {
                return await directFallback.json();
            }
            if ((directFallback.status >= 500 || !fallbackType.includes("application/json")) && attempt === 0) {
                await new Promise((resolve) => setTimeout(resolve, 350));
                continue;
            }
            throw new Error(`HTTP ${directFallback.status}`);
        }
    } finally {
        clearTimeout(timeout);
        if (externalSignal) {
            externalSignal.removeEventListener("abort", onExternalAbort);
        }
    }
}

async function cariDetailAccount(username) {
    const cacheKey = username.toLowerCase();
    if (detailAccountCache.has(cacheKey)) {
        detailAccount = detailAccountCache.get(cacheKey);
        renderDetailAccount(detailAccount);
        return;
    }

    const controller = new AbortController();
    detailAccountController = controller;
    const inputEl = document.getElementById("detailUsername");

    try {
        let exactLookupFailed = false;
        let result = null;
        try {
            result = await robloxFetch("usernames/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ usernames: [username], excludeBannedUsers: false })
            }, controller.signal);
        } catch (lookupError) {
            if (lookupError.name === "AbortError") {
                throw lookupError;
            }
            exactLookupFailed = true;
        }

        if (inputEl.value.trim() !== username) {
            return;
        }

        if (result && !result.errors && Array.isArray(result.data) && result.data.length > 0) {
            const user = result.data[0];
            const avatarResult = await robloxFetch(
                `users/avatar-headshot?userIds=${user.id}&size=150x150&format=Png&isCircular=true`,
                {},
                controller.signal
            );

            if (inputEl.value.trim() !== username) {
                return;
            }

            detailAccount = {
                id: user.id,
                username: user.name,
                displayName: user.displayName,
                avatarUrl: avatarResult?.data?.[0]?.imageUrl || ""
            };
            detailAccountCache.set(cacheKey, detailAccount);
            detailAccountCache.set(user.name.toLowerCase(), detailAccount);
            renderDetailAccount(detailAccount);
            return;
        }

        let searchResult = null;
        try {
            searchResult = await robloxFetch(
                `users/search?keyword=${encodeURIComponent(username)}&limit=10`,
                {},
                controller.signal
            );
        } catch (searchError) {
            if (searchError.name === "AbortError") {
                throw searchError;
            }
            if (exactLookupFailed) {
                throw searchError;
            }
        }

        if (inputEl.value.trim() !== username) {
            return;
        }

        const allCandidates = Array.isArray(searchResult?.data) ? searchResult.data : [];
        const exactCandidate = allCandidates.find((u) => u.name && u.name.toLowerCase() === cacheKey);
        if (exactCandidate) {
            const avatarResult = await robloxFetch(
                `users/avatar-headshot?userIds=${exactCandidate.id}&size=150x150&format=Png&isCircular=true`,
                {},
                controller.signal
            );
            if (inputEl.value.trim() !== username) {
                return;
            }
            detailAccount = {
                id: exactCandidate.id,
                username: exactCandidate.name,
                displayName: exactCandidate.displayName,
                avatarUrl: avatarResult?.data?.[0]?.imageUrl || ""
            };
            detailAccountCache.set(cacheKey, detailAccount);
            renderDetailAccount(detailAccount);
            return;
        }

        const candidates = allCandidates.slice(0, 4);
        if (candidates.length === 0) {
            detailAccount = null;
            renderDetailAccountStatus("person_off", "Akun tidak ditemukan", "error");
            return;
        }

        const avatarResult = await robloxFetch(
            `users/avatar-headshot?userIds=${candidates.map((u) => u.id).join(",")}&size=150x150&format=Png&isCircular=true`,
            {},
            controller.signal
        );

        if (inputEl.value.trim() !== username) {
            return;
        }

        const avatarMap = new Map();
        (avatarResult?.data || []).forEach((item) => {
            if (item?.targetId && item?.imageUrl) {
                avatarMap.set(item.targetId, item.imageUrl);
            }
        });

        const preview = document.getElementById("detailAccountPreview");
        preview.innerHTML = "";
        const wrapper = document.createElement("div");
        wrapper.className = "account-suggestions";

        const title = document.createElement("div");
        title.className = "account-suggestions-title";
        title.innerHTML = `<span class="material-icons-round">manage_search</span><span>Username persis "<strong>${escapeDetailText(username)}</strong>" tidak ditemukan. Pilih akun berdasarkan nama tampilan:</span>`;
        wrapper.appendChild(title);

        candidates.forEach((u) => {
            const account = {
                id: u.id,
                username: u.name,
                displayName: u.displayName,
                avatarUrl: avatarMap.get(u.id) || ""
            };
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "account-suggestion-item";
            btn.onclick = () => {
                inputEl.value = account.username;
                detailAccount = account;
                renderDetailAccount(detailAccount);
            };
            const av = account.avatarUrl
                ? `<img src="${escapeDetailText(account.avatarUrl)}" alt="Avatar ${escapeDetailText(account.username)}">`
                : `<span class="material-icons-round">person</span>`;
            btn.innerHTML = `
                <span class="account-suggestion-avatar">${av}</span>
                <span class="account-suggestion-info">
                    <strong>${escapeDetailText(account.displayName)}</strong>
                    <small>@${escapeDetailText(account.username)}</small>
                </span>
                <span class="account-suggestion-pick">Pilih</span>
            `;
            wrapper.appendChild(btn);
        });

        detailAccount = null;
        preview.appendChild(wrapper);
    } catch (error) {
        if (error.name === "AbortError") {
            return;
        }

        detailAccount = null;
        renderDetailAccountStatus("cloud_off", "Gagal mencari akun", "error");
    }
}

document.getElementById("detailUsername").addEventListener("input", function () {
    const username = this.value.trim();
    detailAccount = null;
    clearTimeout(detailAccountTimer);
    if (detailAccountController) {
        detailAccountController.abort();
        detailAccountController = null;
    }

    if (!username) {
        renderDetailAccountStatus("person_search", "Ketik username Roblox untuk mencari akun");
        return;
    }

    if (username.length < 3) {
        renderDetailAccountStatus("person_search", "Ketik minimal 3 karakter...");
        return;
    }

    renderDetailAccountStatus("search", "Mencari akun Roblox...");
    detailAccountTimer = setTimeout(() => cariDetailAccount(username), 350);
});

function tampilkanDetailNotifikasi(message, targetId, title = "Lengkapi Pesanan") {
    const notice = document.getElementById("detailValidationNotice");
    const target = targetId ? document.getElementById(targetId) : null;

    document.getElementById("detailValidationTitle").textContent = title;
    document.getElementById("detailValidationMessage").textContent = message;
    document.querySelectorAll(".detail-validation-error").forEach((element) => {
        element.classList.remove("detail-validation-error");
    });

    if (target) {
        const highlightTarget = target.closest(".detail-order-fields") || target;
        highlightTarget.classList.add("detail-validation-error");
        target.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    notice.classList.remove("show");
    requestAnimationFrame(() => notice.classList.add("show"));
    clearTimeout(detailNoticeTimer);
    detailNoticeTimer = setTimeout(tutupDetailNotifikasi, 5000);
}

function tutupDetailNotifikasi() {
    document.getElementById("detailValidationNotice").classList.remove("show");
}

function pesanDetailGame() {
    const username = document.getElementById("detailUsername").value.trim();

    if (!selectedDetailProduct) {
        tampilkanDetailNotifikasi(`Pilih salah satu produk ${currentGameName} sebelum melanjutkan.`, "detailProducts", "Produk belum dipilih");
        return;
    }

    if (!username) {
        tampilkanDetailNotifikasi("Masukkan username Roblox agar pesanan bisa diproses.", "detailUsername", "Username masih kosong");
        document.getElementById("detailUsername").focus();
        return;
    }

    if (!detailAccount || detailAccount.username.toLowerCase() !== username.toLowerCase()) {
        tampilkanDetailNotifikasi("Tunggu sampai kartu akun muncul, lalu pastikan username yang tampil sudah sesuai.", "detailUsername", "Konfirmasi akun diperlukan");
        document.getElementById("detailUsername").focus();
        return;
    }

    detailPendingOrder = {
        game: currentGameName,
        product: selectedDetailProduct.name,
        username: detailAccount.username,
        total: formatDetailPrice(selectedDetailProduct.price)
    };

    document.getElementById("detailPaymentSummary").innerHTML = `
        <span>${escapeDetailText(detailPendingOrder.product)}</span>
        <strong>${detailPendingOrder.total}</strong>
        <small>Username: @${escapeDetailText(detailPendingOrder.username)}</small>
    `;
    document.getElementById("detailPaymentModal").style.display = "flex";
}

function tutupDetailPaymentModal() {
    document.getElementById("detailPaymentModal").style.display = "none";
}

function konfirmasiDetailPembayaran() {
    if (!detailPendingOrder) {
        return;
    }

    tutupDetailPaymentModal();
    document.getElementById("detailAdminChat").classList.add("show", "open");
    document.getElementById("detailChatInput").focus();
}

function toggleDetailChat() {
    document.getElementById("detailAdminChat").classList.toggle("open");
}

document.getElementById("detailChatForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const input = document.getElementById("detailChatInput");
    const message = input.value.trim();

    if (!message || !detailPendingOrder) {
        return;
    }

    const messageElement = document.createElement("div");
    messageElement.className = "detail-chat-message customer";
    messageElement.textContent = message;
    document.getElementById("detailChatMessages").appendChild(messageElement);

    input.value = "";

    const replyElement = document.createElement("div");
    replyElement.className = "detail-chat-message admin";
    replyElement.textContent = "Pesanmu sudah diterima. Admin akan membalas melalui chat ini setelah memeriksa pesananmu.";
    document.getElementById("detailChatMessages").appendChild(replyElement);
});

applyGameDetails();
renderDetailTabs();
renderDetailProducts();
