/* =========================================
   VARIABEL PESANAN
========================================= */

let produkDipilih = "";

let hargaDipilih = 0;

let metodeDipilih = "";

let biayaAdmin = 0;

let kodePromoAktif = "";

let diskonPromo = 0;

let diskonOtomatis = 0;

let stokProduk = new Map();

let modePembelian = "login";

const ADMIN_WHATSAPP = "6285218527100";
const ORDER_HISTORY_STORAGE_KEY = "ryuko_order_history";

/* Potongan otomatis untuk pembelian di atas Rp 300.000 */
const AUTO_BIG_ORDER_RULE = {
    minAbove: 300000,
    discount: 25000,
    label: "Potongan Otomatis (> Rp 300.000)"
};

const PROMO_CODES = {
    RYUKO5: {
        discount: 5000,
        minSpend: 50000,
        label: "Potongan Rp 5.000"
    },
    HEMAT2K: {
        discount: 2000,
        minSpend: 15000,
        label: "Potongan Rp 2.000"
    }
};

/* Ubah nomor rekening / e-wallet di bawah sesuai akun toko */
const PAYMENT_ACCOUNTS = {
    DANA: {
        title: "Transfer via DANA",
        holder: "Atas Nama: RYUKO STORE",
        number: "0852-1852-7100"
    },
    OVO: {
        title: "Transfer via OVO",
        holder: "Atas Nama: RYUKO STORE",
        number: "0852-1852-7100"
    },
    GOPAY: {
        title: "Transfer via GOPAY",
        holder: "Atas Nama: RYUKO STORE",
        number: "0852-1852-7100"
    },
    "Bank BCA": {
        title: "Transfer Bank BCA",
        holder: "Atas Nama: RYUKO STORE",
        number: "1234-5678-90"
    }
};


/* =========================================
   DATA AKUN ROBLOX
   ========================================= */

let akunRoblox = null;

let pencarianTimer = null;

let pencarianController = null;

let validationTimer = null;


/* =========================================
   ELEMENT USERNAME
========================================= */

const usernameInput =
    document.getElementById("username");

const accountPreview =
    document.getElementById("accountPreview");


function tampilkanNotifikasi(message, targetId) {

    const notice = document.getElementById("validationNotice");
    const messageElement = document.getElementById("validationMessage");
    const targetElement = targetId ? document.getElementById(targetId) : null;
    const target = targetElement
        ? targetElement.closest(".input-group") || targetElement
        : null;

    messageElement.textContent = message;
    notice.classList.remove("show");

    document
        .querySelectorAll(".validation-error")
        .forEach(function (element) {
            element.classList.remove("validation-error");
        });

    if (target) {
        target.classList.add("validation-error");
        target.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    requestAnimationFrame(function () {
        notice.classList.add("show");
    });

    clearTimeout(validationTimer);
    validationTimer = setTimeout(tutupNotifikasi, 5000);

}


function tutupNotifikasi() {

    document
        .getElementById("validationNotice")
        .classList.remove("show");

}


function bukaInfoLogin() {

    document
        .getElementById("loginInfoModal")
        .style.display = "flex";

}


function tutupInfoLogin(event) {

    if (event && event.target !== event.currentTarget) {
        return;
    }

    document
        .getElementById("loginInfoModal")
        .style.display = "none";

}


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        tutupInfoLogin();
    }

});


function pilihMode(mode, button) {

    modePembelian = mode;

    document
        .querySelectorAll(".mode-button")
        .forEach(function (item) {
            item.classList.toggle("active", item === button);
        });

    document
        .getElementById("serviceModeLabel")
        .textContent = mode === "login" ? "Via Login" : "Via Username";

    document
        .getElementById("passwordGroup")
        .style.display = mode === "login" ? "flex" : "none";

    document
        .querySelectorAll(".nominal-card")
        .forEach(function (card) {

            const loginOnly = card.dataset.loginOnly === "true";
            card.classList.toggle("mode-hidden", mode === "username" && loginOnly);

            if (mode === "username" && loginOnly) {
                card.classList.remove("active");
            }

        });

    if (mode === "username" && produkDipilih.includes("Robux")) {

        const produkTersembunyi =
            document.querySelector(".nominal-card.active") === null;

        if (produkTersembunyi) {
            produkDipilih = "";
            hargaDipilih = 0;
        }

    }

    updateRingkasanPesanan();

}


document
    .querySelectorAll(".nominal-card")
    .forEach(function (card) {

        stokProduk.set(card, Number(card.dataset.stock));
        tampilkanStok(card);

    });

updateTotalStock();


/* =========================================
   SINKRONISASI STOK SUPABASE
========================================= */

async function sinkronkanStokSupabase() {

    if (typeof supabaseClient === "undefined") {
        return;
    }

    const hasil = await supabaseClient
        .from("products")
        .select("name, stock");

    if (hasil.error || !hasil.data || hasil.data.length === 0) {
        return;
    }

    document
        .querySelectorAll(".nominal-card")
        .forEach(function (card) {

            const namaProduk =
                card.querySelector("h3").textContent.trim();

            const produkDatabase =
                hasil.data.find(function (produk) {
                    return produk.name === namaProduk;
                });

            if (!produkDatabase) {
                return;
            }

            stokProduk.set(card, Math.max(0, Number(produkDatabase.stock)));
            tampilkanStok(card);

        });

    updateTotalStock();

}


sinkronkanStokSupabase();
setInterval(sinkronkanStokSupabase, 15000);


function updateTotalStock() {

    let totalRobux = 0;

    document
        .querySelectorAll(".nominal-card")
        .forEach(function (card) {

            const jumlahRobux =
                Number(card.querySelector("h3").textContent.replace(/\D/g, ""));

            totalRobux += jumlahRobux * stokProduk.get(card);

        });

    document
        .getElementById("totalStockReady")
        .textContent = totalRobux.toLocaleString("id-ID");

}


function tampilkanStok(card) {

    const stok = stokProduk.get(card);
    let badgeStok = card.querySelector(".stock-pill");

    if (!badgeStok) {
        badgeStok = document.createElement("span");
        badgeStok.className = "stock-pill";
        card.appendChild(badgeStok);
    }

    if (stok <= 0) {
        badgeStok.textContent = "Stok Habis";
        badgeStok.classList.add("empty");
        card.classList.add("out-of-stock");
        return;
    }

    badgeStok.textContent = `Stok: ${stok}`;
    badgeStok.classList.remove("empty");
    card.classList.remove("out-of-stock");

}


function togglePasswordVisibility() {

    const passwordInput = document.getElementById("password");
    const toggleBtn = document.getElementById("togglePasswordBtn");

    if (!passwordInput || !toggleBtn) {
        return;
    }

    const showing = passwordInput.type === "text";
    passwordInput.type = showing ? "password" : "text";
    toggleBtn.querySelector(".material-icons-round").textContent =
        showing ? "visibility" : "visibility_off";

}


function isiKodePromoCepat(kode) {

    const input = document.getElementById("promoCodeInput");

    if (!input) {
        return;
    }

    input.value = kode;
    terapkanKodePromo();

}


function hitungDiskonPromo() {

    diskonOtomatis = hargaDipilih > AUTO_BIG_ORDER_RULE.minAbove
        ? Math.min(AUTO_BIG_ORDER_RULE.discount, hargaDipilih)
        : 0;

    if (!kodePromoAktif || !PROMO_CODES[kodePromoAktif]) {
        diskonPromo = 0;
        return;
    }

    const promo = PROMO_CODES[kodePromoAktif];

    if (hargaDipilih === 0 || hargaDipilih < promo.minSpend) {
        diskonPromo = 0;
        return;
    }

    const sisaHarga = Math.max(0, hargaDipilih - diskonOtomatis);
    diskonPromo = Math.min(promo.discount, sisaHarga);

}


function tampilkanFeedbackPromo(pesan, status) {

    const feedback = document.getElementById("promoFeedback");

    if (!feedback) {
        return;
    }

    if (!pesan) {
        feedback.hidden = true;
        feedback.textContent = "";
        feedback.className = "promo-feedback";
        return;
    }

    feedback.hidden = false;
    feedback.textContent = pesan;
    feedback.className = `promo-feedback ${status}`;

}


function terapkanKodePromo() {

    const input = document.getElementById("promoCodeInput");

    if (!input) {
        return;
    }

    const kode = input.value.trim().toUpperCase();

    if (!kode) {
        kodePromoAktif = "";
        diskonPromo = 0;
        tampilkanFeedbackPromo("", "");
        updateRingkasanPesanan();
        return;
    }

    const promo = PROMO_CODES[kode];

    if (!promo) {
        kodePromoAktif = "";
        diskonPromo = 0;
        tampilkanFeedbackPromo("Kode promo tidak ditemukan. Coba RYUKO5 atau HEMAT2K.", "error");
        updateRingkasanPesanan();
        return;
    }

    if (hargaDipilih > 0 && hargaDipilih < promo.minSpend) {
        kodePromoAktif = kode;
        diskonPromo = 0;
        tampilkanFeedbackPromo(
            `Kode ${kode} aktif! Minimal belanja Rp ${promo.minSpend.toLocaleString("id-ID")} untuk ${promo.label}.`,
            "error"
        );
        updateRingkasanPesanan();
        return;
    }

    kodePromoAktif = kode;
    hitungDiskonPromo();
    tampilkanFeedbackPromo(
        hargaDipilih > 0
            ? `Kode ${kode} berhasil dipakai (${promo.label}).`
            : `Kode ${kode} siap dipakai (min. Rp ${promo.minSpend.toLocaleString("id-ID")}).`,
        "success"
    );
    updateRingkasanPesanan();

}


/* =========================================
   DETEKSI INPUT USERNAME
========================================= */

usernameInput.addEventListener(
    "input",
    function () {

        const username =
            this.value.trim();


        /*
         * Hentikan pencarian sebelumnya
         */

        clearTimeout(pencarianTimer);

        if (pencarianController) {
            pencarianController.abort();
            pencarianController = null;
        }


        /*
         * Reset akun
         */

        akunRoblox = null;


        /*
         * Kalau input kosong
         */

        if (username.length === 0) {

            tampilkanPreviewAwal();

            return;

        }


        /*
         * Minimal 3 karakter
         */

        if (username.length < 3) {

            tampilkanStatusAkun(
                "person_search",
                "Ketik minimal 3 karakter...",
                "loading"
            );

            return;

        }


        /*
         * Tampilkan loading
         */

        tampilkanStatusAkun(
            "search",
            "Mencari akun Roblox...",
            "loading"
        );


        /*
         * Delay 350ms supaya realtime tapi tidak spam API
         */

        pencarianTimer = setTimeout(
            function () {

                cariAkunRoblox(username);

            },
            350
        );

    }
);

usernameInput.addEventListener("keydown", function (event) {
    if (event.key !== "Enter") {
        return;
    }

    const username = this.value.trim();
    if (username.length < 3 || (akunRoblox && akunRoblox.username.toLowerCase() === username.toLowerCase())) {
        return;
    }

    clearTimeout(pencarianTimer);
    if (pencarianController) {
        pencarianController.abort();
    }
    tampilkanStatusAkun("search", "Mencari akun Roblox...", "loading");
    cariAkunRoblox(username);
});


/* =========================================
   CARI USER ROBLOX (Vercel Proxy + RoProxy Fallback)
   ========================================= */

const ROBLOX_PROXY = "/api/roblox-proxy";
const akunRobloxCache = new Map();

function buildRoProxyUrl(endpoint) {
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
                const proxyUrl = `${ROBLOX_PROXY}?endpoint=${encodeURIComponent(endpoint)}`;
                const response = await fetch(proxyUrl, {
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

        /*
         * RoProxy mengembalikan 404 pada preflight OPTIONS untuk application/json.
         * text/plain membuat POST menjadi CORS simple request tanpa preflight.
         */
        const roProxyOptions = {
            method: options.method || "GET",
            signal: controller.signal
        };
        if (options.body) {
            roProxyOptions.headers = { "Content-Type": "text/plain" };
            roProxyOptions.body = options.body;
        }

        for (let attempt = 0; attempt < 2; attempt++) {
            const directFallback = await fetch(buildRoProxyUrl(endpoint), roProxyOptions);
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

async function ambilAvatarBatch(userIds, signal) {
    if (!userIds || userIds.length === 0) {
        return new Map();
    }
    try {
        const avatarResult = await robloxFetch(
            `users/avatar-headshot?userIds=${userIds.join(",")}&size=150x150&format=Png&isCircular=true`,
            {},
            signal
        );
        const map = new Map();
        if (avatarResult && Array.isArray(avatarResult.data)) {
            avatarResult.data.forEach(function (item) {
                if (item && item.targetId && item.imageUrl) {
                    map.set(item.targetId, item.imageUrl);
                }
            });
        }
        return map;
    } catch (error) {
        if (error.name === "AbortError") {
            throw error;
        }
        return new Map();
    }
}

function pilihSaranAkun(akun) {
    if (!akun) {
        return;
    }
    clearTimeout(pencarianTimer);
    if (pencarianController) {
        pencarianController.abort();
        pencarianController = null;
    }
    usernameInput.value = akun.username;
    akunRoblox = akun;
    tampilkanAkun(akunRoblox);
}

function tampilkanSaranAkun(daftarAkun, keyword) {
    accountPreview.innerHTML = "";

    const wrapper = document.createElement("div");
    wrapper.className = "account-suggestions";

    const header = document.createElement("div");
    header.className = "account-suggestions-title";
    header.innerHTML = `
        <span class="material-icons-round">manage_search</span>
        <span>Username persis "<strong>${escapeHtml(keyword)}</strong>" tidak ditemukan. Pilih akun berdasarkan nama tampilan:</span>
    `;
    wrapper.appendChild(header);

    daftarAkun.forEach(function (akun) {
        const item = document.createElement("button");
        item.type = "button";
        item.className = "account-suggestion-item";
        item.onclick = function () {
            pilihSaranAkun(akun);
        };

        const avatarHtml = akun.avatarUrl
            ? `<img src="${escapeHtml(akun.avatarUrl)}" alt="Avatar ${escapeHtml(akun.username)}">`
            : `<span class="material-icons-round">person</span>`;

        item.innerHTML = `
            <span class="account-suggestion-avatar">${avatarHtml}</span>
            <span class="account-suggestion-info">
                <strong>${escapeHtml(akun.displayName)}</strong>
                <small>@${escapeHtml(akun.username)}</small>
            </span>
            <span class="account-suggestion-pick">Pilih</span>
        `;
        wrapper.appendChild(item);
    });

    accountPreview.appendChild(wrapper);
}

async function cariAkunRoblox(username) {
    const cacheKey = username.toLowerCase();
    if (akunRobloxCache.has(cacheKey)) {
        akunRoblox = akunRobloxCache.get(cacheKey);
        tampilkanAkun(akunRoblox);
        return;
    }

    const controller = new AbortController();
    pencarianController = controller;

    try {

        /*
         * 1. Cek username persis di Roblox Users API
         */

        let exactLookupFailed = false;
        let result = null;

        try {
            result = await robloxFetch("usernames/users", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    usernames: [username],
                    excludeBannedUsers: false
                })
            }, controller.signal);
        } catch (lookupError) {
            if (lookupError.name === "AbortError") {
                throw lookupError;
            }
            exactLookupFailed = true;
        }

        if (usernameInput.value.trim() !== username) {
            return;
        }


        /*
         * Jika ketemu username persis, langsung tampilkan profil + displayName
         */

        if (result && !result.errors && Array.isArray(result.data) && result.data.length > 0) {

            const user = result.data[0];
            const avatarMap = await ambilAvatarBatch([user.id], controller.signal);

            if (usernameInput.value.trim() !== username) {
                return;
            }

            akunRoblox = {
                id: user.id,
                username: user.name,
                displayName: user.displayName,
                avatarUrl: avatarMap.get(user.id) || ""
            };

            akunRobloxCache.set(cacheKey, akunRoblox);
            akunRobloxCache.set(user.name.toLowerCase(), akunRoblox);
            tampilkanAkun(akunRoblox);
            return;

        }


        /*
         * 2. Jika belum ketemu (atau lookup persis gagal), cari berdasarkan Display Name / kata kunci
         */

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

        if (usernameInput.value.trim() !== username) {
            return;
        }

        const candidates = searchResult && Array.isArray(searchResult.data)
            ? searchResult.data
            : [];

        const exactCandidate = candidates.find(function (u) {
            return u.name && u.name.toLowerCase() === cacheKey;
        });

        if (exactCandidate) {
            const avatarMap = await ambilAvatarBatch([exactCandidate.id], controller.signal);
            if (usernameInput.value.trim() !== username) {
                return;
            }
            akunRoblox = {
                id: exactCandidate.id,
                username: exactCandidate.name,
                displayName: exactCandidate.displayName,
                avatarUrl: avatarMap.get(exactCandidate.id) || ""
            };
            akunRobloxCache.set(cacheKey, akunRoblox);
            tampilkanAkun(akunRoblox);
            return;
        }

        if (candidates.length === 0) {

            akunRoblox = null;

            accountPreview.innerHTML = `

                <div class="account-status error">

                    <span class="material-icons-round">
                        person_off
                    </span>

                    <div>

                        <strong>
                            Akun tidak ditemukan
                        </strong>

                        <small>
                            Pastikan username atau display name Roblox sudah benar.
                        </small>

                    </div>

                </div>

            `;

            return;

        }

        const topCandidates = candidates.slice(0, 4);
        const avatarMap = await ambilAvatarBatch(
            topCandidates.map(function (u) { return u.id; }),
            controller.signal
        );

        if (usernameInput.value.trim() !== username) {
            return;
        }

        const suggestions = topCandidates.map(function (u) {
            return {
                id: u.id,
                username: u.name,
                displayName: u.displayName,
                avatarUrl: avatarMap.get(u.id) || ""
            };
        });

        akunRoblox = null;
        tampilkanSaranAkun(suggestions, username);

    }


    catch (error) {

        /*
         * Jangan tampilkan error
         * ketika request dibatalkan
         */

        if (
            error.name === "AbortError"
        ) {

            return;

        }


        akunRoblox = null;


        /*
         * Tampilkan error
         */

        accountPreview.innerHTML = `

            <div class="account-status error">

                <span class="material-icons-round">
                    cloud_off
                </span>

                <div>

                    <strong>
                        Gagal mencari akun
                    </strong>

                    <small>
                        Coba lagi beberapa saat.
                    </small>

                </div>

            </div>

        `;

    }

}


/* =========================================
   TAMPILKAN AKUN
========================================= */

function tampilkanAkun(akun) {


    /*
     * Buat avatar
     */

    const avatar =

        akun.avatarUrl

            ?

        `
            <img
                src="${akun.avatarUrl}"
                alt="Avatar ${escapeHtml(akun.username)}"
            >
        `

            :

        `
            <span class="material-icons-round">
                person
            </span>
        `;


    /*
     * Tampilkan kartu akun
     */

    accountPreview.innerHTML = `

        <div class="account-found">


            <!-- AVATAR -->

            <div class="account-avatar">

                ${avatar}

            </div>


            <!-- INFORMASI -->

            <div class="account-info">


                <div class="account-found-label">

                    <span class="material-icons-round">
                        verified
                    </span>

                    Akun ditemukan

                </div>


                <strong class="account-display-name">

                    ${escapeHtml(
                        akun.displayName
                    )}

                </strong>


                <span class="account-username">

                    @${escapeHtml(
                        akun.username
                    )}

                </span>


                <span class="account-id">

                    User ID:
                    ${akun.id}

                </span>


            </div>

        </div>

    `;

}


/* =========================================
   STATUS AKUN
========================================= */

function tampilkanStatusAkun(
    icon,
    text,
    type
) {

    accountPreview.innerHTML = `

        <div class="account-status ${type}">

            <span class="material-icons-round">

                ${icon}

            </span>

            <span>

                ${text}

            </span>

        </div>

    `;

}


/* =========================================
   PREVIEW AWAL
========================================= */

function tampilkanPreviewAwal() {

    accountPreview.innerHTML = `

        <div class="account-loading">

            <span class="material-icons-round">

                person_search

            </span>

            <span>

                Ketik username Roblox
                untuk mencari akun

            </span>

        </div>

    `;

}


/* =========================================
   SECURITY
   MENCEGAH HTML INJECTION
========================================= */

function escapeHtml(text) {

    const div =
        document.createElement("div");

    div.textContent =
        text;

    return div.innerHTML;

}


/* =========================================
   PILIH PRODUK
========================================= */

function pilihProduk(
    card,
    nama,
    harga
) {

    if (modePembelian === "username" && card.dataset.loginOnly === "true") {
        return;
    }

    if (stokProduk.get(card) <= 0) {

        alert("Stok nominal ini sedang habis.");
        return;

    }


    /*
     * Hilangkan active
     * dari produk lain
     */

    document
        .querySelectorAll(".nominal-card")
        .forEach(
            item =>
                item.classList.remove("active")
        );


    /*
     * Aktifkan produk
     */

    card.classList.add("active");


    /*
     * Simpan data
     */

    produkDipilih =
        nama;

    hargaDipilih =
        Number(harga);


    /*
     * Update ringkasan
     */

    updateRingkasanPesanan();

}


/* =========================================
   PILIH PEMBAYARAN
========================================= */

function pilihPembayaran(
    card,
    nama,
    admin
) {


    /*
     * Hilangkan active
     */

    document
        .querySelectorAll(".payment-card")
        .forEach(
            item =>
                item.classList.remove("active")
        );


    /*
     * Aktifkan pilihan
     */

    card.classList.add("active");


    /*
     * Simpan data pembayaran
     */

    metodeDipilih =
        nama;

    biayaAdmin =
        Number(admin);


    /*
     * Update ringkasan
     */

    updateRingkasanPesanan();

}


/* =========================================
   UPDATE RINGKASAN PESANAN
========================================= */

function updateRingkasanPesanan() {

    const areaProduk =
        document.getElementById(
            "produkTerpilih"
        );

    const mobileBar = document.getElementById("mobileCheckoutBar");
    const mobileProduct = document.getElementById("mobileCheckoutProduct");
    const mobileTotal = document.getElementById("mobileCheckoutTotal");

    hitungDiskonPromo();

    if (kodePromoAktif && PROMO_CODES[kodePromoAktif]) {
        const promo = PROMO_CODES[kodePromoAktif];
        if (hargaDipilih > 0 && hargaDipilih < promo.minSpend) {
            tampilkanFeedbackPromo(
                `Kode ${kodePromoAktif} butuh minimal belanja Rp ${promo.minSpend.toLocaleString("id-ID")}.`,
                "error"
            );
        } else if (hargaDipilih > 0) {
            tampilkanFeedbackPromo(
                `Kode ${kodePromoAktif} aktif (${promo.label}).`,
                "success"
            );
        }
    }

    /*
     * Belum ada pilihan
     */

    if (
        produkDipilih === "" &&
        metodeDipilih === ""
    ) {

        areaProduk.innerHTML = `
            <span class="material-icons-round">info</span>
            <p>Belum ada produk atau pembayaran yang dipilih</p>
        `;
        areaProduk.classList.add("empty-state");

        if (mobileBar) {
            mobileBar.hidden = true;
        }
        return;

    }


    /*
     * Hilangkan empty state
     */

    areaProduk.classList.remove(
        "empty-state"
    );


    /*
     * Hitung total
     */

    const totalHarga = Math.max(
        0,
        hargaDipilih + biayaAdmin - diskonOtomatis - diskonPromo
    );


    /*
     * Nama produk
     */

    const teksProduk =
        produkDipilih
            ? `${produkDipilih} (Rp ${hargaDipilih.toLocaleString("id-ID")})`
            : "-";


    /*
     * Metode pembayaran
     */

    const teksMetode =
        metodeDipilih

            ?

        `${metodeDipilih} (+Rp ${biayaAdmin.toLocaleString("id-ID")})`

            :

        "-";

    const barisDiskonOtomatis = diskonOtomatis > 0
        ? `
        <div
            style="
                margin-bottom: 8px;
                display: flex;
                justify-content: space-between;
            "
        >
            <span style="color: #ffd08a;">
                ${AUTO_BIG_ORDER_RULE.label}:
            </span>
            <strong style="color: #ffd08a;">
                -Rp ${diskonOtomatis.toLocaleString("id-ID")}
            </strong>
        </div>`
        : "";

    const barisDiskon = diskonPromo > 0
        ? `
        <div
            style="
                margin-bottom: 10px;
                display: flex;
                justify-content: space-between;
            "
        >
            <span style="color: #47f59f;">
                Diskon (${escapeHtml(kodePromoAktif)}):
            </span>
            <strong style="color: #47f59f;">
                -Rp ${diskonPromo.toLocaleString("id-ID")}
            </strong>
        </div>`
        : "";


    /*
     * Tampilkan
     */

    areaProduk.innerHTML = `

        <div
            style="
                margin-bottom: 8px;
                display: flex;
                justify-content: space-between;
            "
        >

            <span
                style="color: #8fa0b5;"
            >
                Item Terpilih:
            </span>

            <strong
                style="color: #fff;"
            >
                ${teksProduk}
            </strong>

        </div>


        <div
            style="
                margin-bottom: 10px;
                display: flex;
                justify-content: space-between;
            "
        >

            <span
                style="color: #8fa0b5;"
            >
                Metode Bayar:
            </span>

            <strong
                style="color: #fff;"
            >
                ${teksMetode}
            </strong>

        </div>

        ${barisDiskonOtomatis}
        ${barisDiskon}


        <div
            style="
                border-top: 1px solid rgba(255,255,255,0.1);
                padding-top: 10px;
                display: flex;
                justify-content: space-between;
                align-items: center;
            "
        >

            <span
                style="color: #8fa0b5;"
            >
                Total Pembayaran:
            </span>

            <strong
                style="
                    color: #ff7a00;
                    font-size: 20px;
                "
            >

                Rp
                ${totalHarga.toLocaleString("id-ID")}

            </strong>

        </div>

    `;

    if (mobileBar && mobileProduct && mobileTotal) {
        mobileBar.hidden = !produkDipilih;
        mobileProduct.textContent = produkDipilih
            ? `${produkDipilih}${metodeDipilih ? ` · ${metodeDipilih}` : ""}`
            : "Belum ada paket";
        mobileTotal.textContent = `Rp ${totalHarga.toLocaleString("id-ID")}`;
    }

}


/* =========================================
   CHECKOUT
========================================= */

function checkout() {

    /*
     * Ambil username
     */

    const username =
        document
            .getElementById("username")
            .value
            .trim();


    /*
     * Ambil password
     */

    const password =
        document
            .getElementById("password")
            .value
            .trim();


    /*
     * Validasi username
     */

    if (
        username === ""
    ) {

        tampilkanNotifikasi(
            "Masukkan username Roblox kamu terlebih dahulu.",
            "username"
        );

        usernameInput.focus();

        return;

    }


    /*
     * Pastikan akun ditemukan
     */

    if (!akunRoblox) {

        tampilkanNotifikasi(
            "Pastikan akun Roblox sudah ditemukan terlebih dahulu.",
            "username"
        );

        usernameInput.focus();

        return;

    }


    /*
     * Validasi password
     */

    if (
        modePembelian === "login" &&
        password === ""
    ) {

        tampilkanNotifikasi(
            "Masukkan password Roblox kamu terlebih dahulu.",
            "password"
        );

        document.getElementById("password").focus();

        return;

    }


    /*
     * Validasi produk
     */

    if (
        produkDipilih === ""
    ) {

        tampilkanNotifikasi(
            "Silakan pilih nominal Robux terlebih dahulu.",
            "produkTerpilih"
        );

        return;

    }


    /*
     * Validasi pembayaran
     */

    if (
        metodeDipilih === ""
    ) {

        tampilkanNotifikasi(
            "Silakan pilih metode pembayaran terlebih dahulu.",
            "produkTerpilih"
        );

        return;

    }


    const kartuProduk =
        document.querySelector(".nominal-card.active");

    if (!kartuProduk || stokProduk.get(kartuProduk) <= 0) {

        tampilkanNotifikasi(
            "Stok nominal ini habis. Silakan pilih nominal lain.",
            "produkTerpilih"
        );
        return;

    }


    stokProduk.set(
        kartuProduk,
        stokProduk.get(kartuProduk) - 1
    );

    tampilkanStok(kartuProduk);
    updateTotalStock();


    /*
     * Total & Invoice
     */

    hitungDiskonPromo();

    const totalAkhir = Math.max(
        0,
        hargaDipilih + biayaAdmin - diskonOtomatis - diskonPromo
    );

    const invoiceId = buatKodeInvoice();


    /*
     * Modal
     */

    const modal =
        document.getElementById(
            "customModal"
        );


    const modalDetails =
        document.getElementById(
            "modalDetails"
        );

    const modalInvoiceCode =
        document.getElementById("modalInvoiceCode");

    if (modalInvoiceCode) {
        modalInvoiceCode.textContent = invoiceId;
    }


    /*
     * Avatar modal
     */

    const avatarModal =

        akunRoblox.avatarUrl

            ?

        `
            <img
                src="${akunRoblox.avatarUrl}"
                alt="Avatar"
            >
        `

            :

        "";

    const barisDiskonOtomatisModal = diskonOtomatis > 0
        ? `
        <p>
            <strong>${AUTO_BIG_ORDER_RULE.label}:</strong>
            <span style="color:#ffd08a;">-Rp ${diskonOtomatis.toLocaleString("id-ID")}</span>
        </p>`
        : "";

    const barisDiskonModal = diskonPromo > 0
        ? `
        <p>
            <strong>Promo (${escapeHtml(kodePromoAktif)}):</strong>
            <span style="color:#47f59f;">-Rp ${diskonPromo.toLocaleString("id-ID")}</span>
        </p>`
        : "";


    /*
     * Isi modal
     */

    modalDetails.innerHTML = `


        <!-- AKUN ROBLOX -->

        <div class="checkout-account">

            ${avatarModal}


            <div>

                <strong>

                    ${escapeHtml(
                        akunRoblox.displayName
                    )}

                </strong>


                <span>

                    @${escapeHtml(
                        akunRoblox.username
                    )}

                </span>

            </div>

        </div>


        <!-- DETAIL PESANAN -->

        <p>

            <strong>
                Username:
            </strong>

            ${escapeHtml(username)}

        </p>


        <p>

            <strong>
                Password:
            </strong>

            ${modePembelian === "login" ? "*** (Tersimpan Aman)" : "Tidak diperlukan untuk Via Username"}

        </p>


        <p>

            <strong>
                Paket:
            </strong>

            ${produkDipilih}

        </p>


        <p>

            <strong>
                Metode:
            </strong>

            ${metodeDipilih}

        </p>

        ${barisDiskonOtomatisModal}
        ${barisDiskonModal}


        <p
            style="
                border-top:1px dashed #444;
                margin-top:8px;
                padding-top:8px;
            "
        >

            <strong>
                Total Tagihan:
            </strong>


            <span
                style="
                    color:#ff7a00;
                    font-weight:bold;
                "
            >

                Rp
                ${totalAkhir.toLocaleString("id-ID")}

            </span>

        </p>


        <p
            style="
                margin-top:12px;
                color:#8fa0b5;
                font-size:12px;
                text-align:center;
            "
        >

            Pesanan masuk antrean.
            Selesaikan pembayaran lalu konfirmasi ke admin.

        </p>

    `;

    const confirmationMessage = [
        `Halo Admin Ryuko Store, saya sudah membayar pesanan (${invoiceId}).`,
        "",
        `Username: ${username}`,
        `Mode: ${modePembelian === "login" ? "Via Login" : "Via Username"}`,
        `Paket: ${produkDipilih}`,
        `Metode: ${metodeDipilih}`,
        diskonOtomatis > 0 ? `${AUTO_BIG_ORDER_RULE.label}: -Rp ${diskonOtomatis.toLocaleString("id-ID")}` : "",
        kodePromoAktif && diskonPromo > 0 ? `Promo: ${kodePromoAktif} (-Rp ${diskonPromo.toLocaleString("id-ID")})` : "",
        `Total: Rp ${totalAkhir.toLocaleString("id-ID")}`,
        "Bukti pembayaran akan saya kirim setelah pesan ini."
    ].filter(Boolean).join("\n");

    const waConfirmationUrl = `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(confirmationMessage)}`;
    document.getElementById("paymentChatLink").href = waConfirmationUrl;

    const qrisPanel = document.getElementById("qrisPaymentPanel");
    const qrisImage = document.getElementById("qrisImage");
    const qrisMissingMessage = document.getElementById("qrisMissingMessage");
    const qrisTotal = document.getElementById("qrisTotal");
    const qrisWhatsappButton = document.getElementById("qrisWhatsappButton");

    const manualPanel = document.getElementById("manualPaymentPanel");
    const manualTitle = document.getElementById("manualPaymentTitle");
    const manualHolder = document.getElementById("manualAccountHolder");
    const manualNumber = document.getElementById("manualAccountNumber");
    const manualTotal = document.getElementById("manualTotal");
    const manualWhatsappButton = document.getElementById("manualWhatsappButton");

    qrisPanel.hidden = metodeDipilih !== "QRIS";
    if (manualPanel) {
        manualPanel.hidden = metodeDipilih === "QRIS";
    }

    function aktifkanBubbleKonfirmasi() {
        document.getElementById("paymentChatBubble").classList.add("show");
        document.getElementById("homeAdminChat").classList.add("show", "open");
    }

    if (metodeDipilih === "QRIS") {
        qrisTotal.textContent = `Rp ${totalAkhir.toLocaleString("id-ID")}`;
        qrisImage.hidden = false;
        qrisMissingMessage.hidden = true;
        qrisImage.onerror = function () {
            qrisImage.hidden = true;
            qrisMissingMessage.hidden = false;
        };

        qrisWhatsappButton.href = waConfirmationUrl;
        qrisWhatsappButton.onclick = aktifkanBubbleKonfirmasi;
    } else if (manualPanel) {
        const accountInfo = PAYMENT_ACCOUNTS[metodeDipilih] || {
            title: `Transfer ${metodeDipilih}`,
            holder: "Atas Nama: RYUKO STORE",
            number: "Hubungi Admin WA"
        };

        manualTitle.textContent = accountInfo.title;
        manualHolder.textContent = accountInfo.holder;
        manualNumber.textContent = accountInfo.number;
        manualTotal.textContent = `Rp ${totalAkhir.toLocaleString("id-ID")}`;
        manualWhatsappButton.href = waConfirmationUrl;
        manualWhatsappButton.onclick = aktifkanBubbleKonfirmasi;
    }

    simpanRiwayatPesanan({
        invoiceId: invoiceId,
        username: username,
        produk: produkDipilih,
        metode: metodeDipilih,
        total: totalAkhir,
        waUrl: waConfirmationUrl,
        waktu: new Date().toLocaleString("id-ID", {
            day: "2-digit",
            month: "short",
            hour: "2-digit",
            minute: "2-digit"
        })
    });


    /*
     * Tampilkan modal
     */

    modal.style.display =
        "flex";

}

function buatKodeInvoice() {
    const now = new Date();
    const y = String(now.getFullYear()).slice(-2);
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    const rand = Math.floor(1000 + Math.random() * 9000);
    return `RYK-${y}${m}${d}-${rand}`;
}

function salinTeksById(elementId, button) {
    const el = document.getElementById(elementId);
    if (!el) {
        return;
    }

    const text = el.textContent.trim();
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(function () {});
    }

    if (button) {
        const original = button.innerHTML;
        button.innerHTML = `<span class="material-icons-round">check</span> Tersalin`;
        setTimeout(function () {
            button.innerHTML = original;
        }, 1600);
    }
}

function ambilRiwayatPesanan() {
    try {
        const raw = localStorage.getItem(ORDER_HISTORY_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function simpanRiwayatPesanan(order) {
    const history = ambilRiwayatPesanan();
    history.unshift(order);
    try {
        localStorage.setItem(
            ORDER_HISTORY_STORAGE_KEY,
            JSON.stringify(history.slice(0, 5))
        );
    } catch (error) {
        /* Abaikan jika storage penuh */
    }
    renderRiwayatPesanan();
}

function hapusRiwayatPesanan() {
    try {
        localStorage.removeItem(ORDER_HISTORY_STORAGE_KEY);
    } catch (error) {
        /* Abaikan */
    }
    renderRiwayatPesanan();
}

function renderRiwayatPesanan() {
    const container = document.getElementById("orderHistoryList");
    const clearBtn = document.getElementById("clearHistoryBtn");

    if (!container) {
        return;
    }

    const history = ambilRiwayatPesanan();

    if (clearBtn) {
        clearBtn.hidden = history.length === 0;
    }

    if (history.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">receipt_long</span>
                <p>Belum ada riwayat pesanan di perangkat ini.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = history.map(function (item) {
        return `
            <div class="order-history-item">
                <div class="order-history-meta">
                    <strong>${escapeHtml(item.invoiceId)} · ${escapeHtml(item.produk)}</strong>
                    <span>@${escapeHtml(item.username)} · ${escapeHtml(item.metode)} · Rp ${Number(item.total).toLocaleString("id-ID")} · ${escapeHtml(item.waktu)}</span>
                </div>
                <div class="order-history-actions">
                    <span class="history-status-badge">Menunggu Konfirmasi</span>
                    <a class="history-wa-link" href="${escapeHtml(item.waUrl)}" target="_blank" rel="noopener">
                        Konfirmasi WA
                    </a>
                </div>
            </div>
        `;
    }).join("");
}

renderRiwayatPesanan();

function tutupChatPembayaran() {
    document.getElementById("paymentChatBubble").classList.remove("show");
}

function hapusLatarLogo() {
    const image = document.getElementById("heroLogoArt");

    if (!image || image.src.includes("transparent")) {
        return;
    }

    image.addEventListener("load", function () {
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        context.drawImage(image, 0, 0);

        const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
        const pixels = imageData.data;
        const visited = new Uint8Array(canvas.width * canvas.height);
        const queue = [];

        for (let x = 0; x < canvas.width; x += 1) {
            queue.push(x, 0, x, canvas.height - 1);
        }

        for (let y = 1; y < canvas.height - 1; y += 1) {
            queue.push(0, y, canvas.width - 1, y);
        }

        while (queue.length > 0) {
            const y = queue.pop();
            const x = queue.pop();
            const index = y * canvas.width + x;

            if (visited[index]) {
                continue;
            }

            visited[index] = 1;
            const pixelIndex = index * 4;
            const isDark = pixels[pixelIndex] < 48 && pixels[pixelIndex + 1] < 48 && pixels[pixelIndex + 2] < 48;

            if (!isDark) {
                continue;
            }

            pixels[pixelIndex + 3] = 0;

            if (x > 0) queue.push(x - 1, y);
            if (x < canvas.width - 1) queue.push(x + 1, y);
            if (y > 0) queue.push(x, y - 1);
            if (y < canvas.height - 1) queue.push(x, y + 1);
        }

        context.putImageData(imageData, 0, 0);
        image.src = canvas.toDataURL("image/png");
    }, { once: true });

    if (image.complete) {
        image.dispatchEvent(new Event("load"));
    }
}

hapusLatarLogo();

const CHAT_SESSION_STORAGE_KEY = "ryuko_chat_session_id";
const CHAT_MESSAGES_STORAGE_KEY = "ryuko_chat_local_messages";

let chatSessionId = ambilAtauBuatChatSessionId();
let chatAdminOnline = false;
let chatHumanTakeover = false;
let chatSyncAktif = true;
let chatPollTimer = null;

function ambilAtauBuatChatSessionId() {
    try {
        const existing = localStorage.getItem(CHAT_SESSION_STORAGE_KEY);
        if (existing && existing.length >= 8) {
            return existing;
        }
        const generated = (typeof crypto !== "undefined" && crypto.randomUUID)
            ? crypto.randomUUID()
            : `ryk-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem(CHAT_SESSION_STORAGE_KEY, generated);
        return generated;
    } catch (error) {
        return `ryk-${Date.now()}`;
    }
}

function ambilPesanChatLokal() {
    try {
        const raw = localStorage.getItem(CHAT_MESSAGES_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}

function simpanPesanChatLokal(messages) {
    try {
        localStorage.setItem(CHAT_MESSAGES_STORAGE_KEY, JSON.stringify(messages.slice(-40)));
    } catch (error) {
        /* Abaikan jika storage penuh */
    }
}

function perbaruiHeaderStatusChat() {
    const titleEl = document.getElementById("chatHeaderTitle");
    const statusEl = document.getElementById("chatHeaderStatus");
    const bubbleLabel = document.getElementById("chatBubbleLabel");
    const header = document.querySelector("#homeAdminChat .detail-chat-header");

    if (!titleEl || !statusEl || !bubbleLabel) {
        return;
    }

    if (chatHumanTakeover) {
        titleEl.textContent = "Admin Ryuko Store · Live";
        statusEl.innerHTML = "<i></i> Admin aktif menjawab chat kamu";
        bubbleLabel.textContent = "Admin Live";
        if (header) header.classList.add("admin-live");
    } else if (chatAdminOnline) {
        titleEl.textContent = "Asisten & Admin Ryuko";
        statusEl.innerHTML = "<i></i> Admin online · Asisten bantu dulu";
        bubbleLabel.textContent = "Chat Admin";
        if (header) header.classList.add("admin-live");
    } else {
        titleEl.textContent = "Asisten Ryuko Store";
        statusEl.innerHTML = "<i></i> Mode Asisten · Otomatis bantu 24/7";
        bubbleLabel.textContent = "Asisten & Admin";
        if (header) header.classList.remove("admin-live");
    }
}

function arahkanDariChat(aksi, nilai) {
    if (aksi === "mode") {
        const btn = document.querySelector(`.mode-button[data-mode="${nilai}"]`);
        if (btn) {
            pilihMode(nilai, btn);
            const target = document.getElementById("topup-form");
            if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
    }

    if (aksi === "promo") {
        isiKodePromoCepat(nilai);
        const target = document.getElementById("promoCodeInput");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
    }

    if (aksi === "paket") {
        const cards = Array.from(document.querySelectorAll(".nominal-card"));
        const match = cards.find(function (card) {
            return card.querySelector("h3") && card.querySelector("h3").textContent.includes(nilai);
        });
        if (match) {
            if (match.dataset.loginOnly === "true" && modePembelian === "username") {
                const loginBtn = document.querySelector('.mode-button[data-mode="login"]');
                if (loginBtn) pilihMode("login", loginBtn);
            }
            match.click();
            match.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
    }

    if (aksi === "scroll") {
        const el = document.querySelector(nilai);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

function buatResponAsisten(message) {
    const lower = message.toLowerCase();
    const totalReady = document.getElementById("totalStockReady")
        ? document.getElementById("totalStockReady").textContent
        : "0";

    const nominalMatch = lower.match(/\b(80|160|240|320|400|800|1700|4500|10000)\b/);
    if (nominalMatch) {
        const jumlah = nominalMatch[1];
        const card = Array.from(document.querySelectorAll(".nominal-card")).find(function (c) {
            const h3 = c.querySelector("h3");
            return h3 && h3.textContent.trim().startsWith(`${jumlah} `);
        });

        if (card) {
            const nama = card.querySelector("h3").textContent.trim();
            const harga = card.querySelector("p").textContent.trim();
            const stok = stokProduk.get(card) || 0;
            const loginOnlyNote = card.dataset.loginOnly === "true"
                ? " Paket ini memakai metode Via Login."
                : " Bisa Via Login atau Via Username.";
            const promoHint = Number(jumlah) >= 4500
                ? " Otomatis dapat potongan Rp 25.000 (belanja > Rp 300.000) dan masih bisa pakai kode RYUKO5!"
                : Number(jumlah) >= 320
                    ? " Bisa pakai kode RYUKO5 (diskon Rp 5.000)!"
                    : " Bisa pakai kode HEMAT2K (diskon Rp 2.000)!";

            return {
                text: stok > 0
                    ? `${nama} harganya ${harga} dan saat ini masih tersedia (Stok: ${stok}).${loginOnlyNote}${promoHint}`
                    : `Maaf, stok ${nama} saat ini sedang habis. Silakan pilih nominal lain atau hubungi admin untuk info restok.`,
                actions: stok > 0
                    ? [
                        { label: `Pilih ${nama}`, aksi: "paket", nilai: `${jumlah} Robux` },
                        { label: Number(jumlah) >= 320 ? "Pakai RYUKO5" : "Pakai HEMAT2K", aksi: "promo", nilai: Number(jumlah) >= 320 ? "RYUKO5" : "HEMAT2K" }
                    ]
                    : [
                        { label: "Chat Admin WA", href: buatLinkWaBantuan(message) }
                    ]
            };
        }
    }

    if (lower.includes("stok") || lower.includes("ready") || lower.includes("harga") || lower.includes("daftar") || lower.includes("paket")) {
        const tersedia = [];
        document.querySelectorAll(".nominal-card").forEach(function (card) {
            if ((stokProduk.get(card) || 0) > 0) {
                const nama = card.querySelector("h3").textContent.trim();
                const harga = card.querySelector("p").textContent.trim();
                tersedia.push(`${nama} (${harga})`);
            }
        });
        return {
            text: `Total stok siap saat ini ${totalReady}+ Robux. Paket ready: ${tersedia.slice(0, 5).join(", ")}${tersedia.length > 5 ? ", dan lainnya" : ""}. Mau pilih paket yang mana?`,
            actions: [
                { label: "Lihat Daftar Paket", aksi: "scroll", nilai: ".produk-section" },
                { label: "Pilih 400 Robux", aksi: "paket", nilai: "400 Robux" }
            ]
        };
    }

    if (lower.includes("promo") || lower.includes("diskon") || lower.includes("kode") || lower.includes("voucher") || lower.includes("potongan")) {
        return {
            text: "Promo aktif saat ini:\n• Otomatis potongan Rp 25.000 untuk pembelian di atas Rp 300.000 (4500 & 10000 Robux, tanpa kode!)\n• Kode RYUKO5: potongan Rp 5.000 (min. Rp 50.000)\n• Kode HEMAT2K: potongan Rp 2.000 (min. Rp 15.000)",
            actions: [
                { label: "Pakai RYUKO5", aksi: "promo", nilai: "RYUKO5" },
                { label: "Pilih 4500 Robux", aksi: "paket", nilai: "4500 Robux" }
            ]
        };
    }

    if (lower.includes("beda") || lower.includes("login") || lower.includes("username") || lower.includes("metode") || lower.includes("2fa") || lower.includes("aman")) {
        return {
            text: "• Via Login: mendukung semua paket (80–10.000 Robux), proses 5–15 menit, disarankan aktifkan 2FA sementara.\n• Via Username: tanpa password, cocok untuk 80–320 Robux.\nData akun Anda dijaga aman & hanya untuk proses transaksi.",
            actions: [
                { label: "Pakai Via Login", aksi: "mode", nilai: "login" },
                { label: "Pakai Via Username", aksi: "mode", nilai: "username" }
            ]
        };
    }

    if (lower.includes("bayar") || lower.includes("qris") || lower.includes("dana") || lower.includes("ovo") || lower.includes("gopay") || lower.includes("bca") || lower.includes("transfer")) {
        return {
            text: "Metode pembayaran tersedia: QRIS All-In (Bebas Biaya), DANA/OVO/GOPAY (+Rp 1.000), dan Bank BCA (+Rp 2.500). Setelah checkout, kode QRIS atau nomor tujuan transfer akan langsung muncul beserta tombol konfirmasi WA.",
            actions: [
                { label: "Pilih Pembayaran", aksi: "scroll", nilai: ".payment-section" }
            ]
        };
    }

    if (lower.includes("invoice") || lower.includes("riwayat") || lower.includes("status") || lower.includes("pesanan") || lower.includes("masuk") || lower.includes("lama") || lower.includes("estimasi")) {
        const riwayat = ambilRiwayatPesanan();
        if (riwayat.length > 0) {
            const terbaru = riwayat[0];
            return {
                text: `Pesanan terakhirmu: ${terbaru.invoiceId} (${terbaru.produk} · Rp ${Number(terbaru.total).toLocaleString("id-ID")}). Estimasi proses normal 5–15 menit di jam 09.00–23.00 WIB setelah bukti transfer dikirim ke admin.`,
                actions: [
                    { label: "Lihat Riwayat", aksi: "scroll", nilai: "#riwayat-pesanan" },
                    { label: "Konfirmasi WA", href: terbaru.waUrl }
                ]
            };
        }
        return {
            text: "Setelah pembayaran dikonfirmasi, pesanan Via Login diproses dalam 5–15 menit di jam operasional (09.00–23.00 WIB). Kamu bisa cek kode invoice kapan saja di bagian Riwayat Pesanan.",
            actions: [
                { label: "Lihat Riwayat", aksi: "scroll", nilai: "#riwayat-pesanan" }
            ]
        };
    }

    if (lower.includes("admin") || lower.includes("cs") || lower.includes("manusia") || lower.includes("orang") || lower.includes("komplain") || lower.includes("kendala")) {
        return {
            text: chatAdminOnline
                ? "Pesanmu sudah diteruskan ke antrean Live Admin! Admin kami sedang online dan akan segera mengambil alih chat ini, atau kamu bisa langsung chat via WhatsApp."
                : "Pesanmu sudah dicatat untuk admin. Begitu admin aktif, admin akan langsung membalas di sini. Jika butuh respon lebih cepat sekarang, klik tombol WhatsApp di bawah.",
            actions: [
                { label: "Chat Admin via WA", href: buatLinkWaBantuan(message) }
            ]
        };
    }

    return {
        text: "Aku Asisten Ryuko! Kamu bisa tanya soal stok & harga Robux, kode promo (RYUKO5 / HEMAT2K), perbedaan Via Login vs Via Username, metode bayar, atau cek pesanan terakhirmu. Pesanmu juga tetap masuk ke admin jika ingin ditangani langsung.",
        actions: [
            { label: "Cek Promo RYUKO5", aksi: "promo", nilai: "RYUKO5" },
            { label: "Hubungi Admin WA", href: buatLinkWaBantuan(message) }
        ]
    };
}

function buatLinkWaBantuan(pesanTerakhir) {
    const username = usernameInput && usernameInput.value.trim()
        ? usernameInput.value.trim()
        : "-";
    const teks = [
        "Halo Admin Ryuko Store, saya butuh bantuan dari live chat website.",
        `Username: ${username}`,
        produkDipilih ? `Paket dipilih: ${produkDipilih}` : "",
        pesanTerakhir ? `Pertanyaan: ${pesanTerakhir}` : ""
    ].filter(Boolean).join("\n");
    return `https://wa.me/${ADMIN_WHATSAPP}?text=${encodeURIComponent(teks)}`;
}

function buatPesanChatKey(pesan) {
    return `${pesan.sender}:${pesan.message}`;
}

function renderDaftarPesanChat(messages, shouldScrollToBottom) {
    const messagesContainer = document.getElementById("homeChatMessages");
    if (!messagesContainer) {
        return;
    }

    const items = messages.length > 0
        ? messages
        : [{
            sender: "assistant",
            message: "Halo! Aku Asisten Ryuko Store. Aku bantu jawab pertanyaanmu otomatis sambil menunggu admin aktif. Ada yang bisa dibantu?",
            actions: [
                { label: "Pakai RYUKO5", aksi: "promo", nilai: "RYUKO5" },
                { label: "Lihat Paket", aksi: "scroll", nilai: ".produk-section" }
            ]
        }];

    const existingKeys = new Set();
    messagesContainer.querySelectorAll(".detail-chat-row").forEach(function (el) {
        existingKeys.add(el.dataset.msgKey || "");
    });

    items.forEach(function (item) {
        const msgKey = buatPesanChatKey(item);
        if (existingKeys.has(msgKey)) {
            return;
        }
        existingKeys.add(msgKey);

        const wrapper = document.createElement("div");
        wrapper.dataset.msgKey = msgKey;
        const isCustomer = item.sender === "customer";
        const isAdmin = item.sender === "admin";
        wrapper.className = `detail-chat-row ${isCustomer ? "customer" : "admin"}`;

        const avatar = document.createElement("span");
        if (isCustomer) {
            avatar.className = "chat-avatar customer";
            avatar.innerHTML = '<span class="material-icons-round">person</span>';
        } else if (isAdmin) {
            avatar.className = "chat-avatar admin";
            avatar.innerHTML = '<img src="LOGO%20STORE-transparent.png" alt="Admin Ryuko">';
        } else {
            avatar.className = "chat-avatar bot";
            avatar.innerHTML = '<span class="material-icons-round">smart_toy</span>';
        }
        wrapper.appendChild(avatar);

        const bubble = document.createElement("div");
        bubble.className = `detail-chat-message ${isCustomer ? "customer" : "admin"}`;

        if (!isCustomer) {
            const roleTag = document.createElement("span");
            roleTag.className = `chat-sender-tag ${isAdmin ? "is-human" : "is-bot"}`;
            roleTag.textContent = isAdmin ? "Admin Ryuko" : "Asisten Otomatis";
            bubble.appendChild(roleTag);
        }

        const body = document.createElement("div");
        body.className = "chat-message-text";
        body.textContent = item.message;
        bubble.appendChild(body);

        if (Array.isArray(item.actions) && item.actions.length > 0) {
            const actionsRow = document.createElement("div");
            actionsRow.className = "chat-action-chips";
            item.actions.forEach(function (act) {
                if (act.href) {
                    const link = document.createElement("a");
                    link.href = act.href;
                    link.target = "_blank";
                    link.rel = "noopener";
                    link.textContent = act.label;
                    actionsRow.appendChild(link);
                } else {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.textContent = act.label;
                    btn.onclick = function () {
                        arahkanDariChat(act.aksi, act.nilai);
                    };
                    actionsRow.appendChild(btn);
                }
            });
            bubble.appendChild(actionsRow);
        }

        wrapper.appendChild(bubble);
        messagesContainer.appendChild(wrapper);
    });

    if (shouldScrollToBottom !== false) {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

function gabungPesanChat(lokal, serverMessages) {
    const seen = new Set();
    const result = [];

    serverMessages.forEach(function (srv) {
        const key = buatPesanChatKey(srv);
        if (!seen.has(key)) {
            seen.add(key);
            const matchLocal = lokal.find(function (l) {
                return buatPesanChatKey(l) === key;
            });
            result.push({
                sender: srv.sender,
                message: srv.message,
                actions: matchLocal ? matchLocal.actions : undefined
            });
        }
    });

    lokal.forEach(function (l) {
        const key = buatPesanChatKey(l);
        if (!seen.has(key)) {
            seen.add(key);
            result.push(l);
        }
    });

    return result;
}

async function sinkronkanChatSupabase() {
    if (!chatSyncAktif || typeof supabaseClient === "undefined") {
        return;
    }

    try {
        const res = await supabaseClient.rpc("get_guest_chat_state", {
            p_session_id: chatSessionId
        });

        if (res.error) {
            /* Jika SQL chat belum dijalankan, tetap pakai mode asisten lokal tanpa error */
            if (res.error.code === "PGRST202" || String(res.error.message || "").includes("Could not find the function")) {
                chatSyncAktif = false;
            }
            return;
        }

        const data = res.data || {};
        chatAdminOnline = Boolean(data.admin_online);
        chatHumanTakeover = Boolean(data.human_takeover);
        perbaruiHeaderStatusChat();

        if (Array.isArray(data.messages) && data.messages.length > 0) {
            const lokal = ambilPesanChatLokal();
            const merged = gabungPesanChat(lokal, data.messages);
            simpanPesanChatLokal(merged);
            renderDaftarPesanChat(merged, false);

            const lastMsg = data.messages[data.messages.length - 1];
            const unreadBadge = document.getElementById("chatUnreadBadge");
            const panelOpen = document.getElementById("homeAdminChat").classList.contains("open");
            if (unreadBadge && lastMsg && lastMsg.sender === "admin" && !panelOpen) {
                unreadBadge.textContent = "!";
            }
        }
    } catch (error) {
        /* Abaikan error jaringan sementara */
    }
}

function toggleHomeAdminChat() {
    const widget = document.getElementById("homeAdminChat");
    const isOpening = !widget.classList.contains("open");
    widget.classList.toggle("open");

    if (isOpening) {
        const unreadBadge = document.getElementById("chatUnreadBadge");
        if (unreadBadge) unreadBadge.textContent = "0";
        sinkronkanChatSupabase();
    }
}

function kirimPesanCepat(pesan) {
    const input = document.getElementById("homeChatInput");
    if (!input) {
        return;
    }
    input.value = pesan;
    document.getElementById("homeChatForm").dispatchEvent(new Event("submit"));
}

async function kirimPesanKeSupabase(sender, message) {
    if (!chatSyncAktif || typeof supabaseClient === "undefined") {
        return null;
    }

    try {
        const customerName = usernameInput && usernameInput.value.trim()
            ? usernameInput.value.trim()
            : "Pengunjung";
        const res = await supabaseClient.rpc("send_guest_chat_message", {
            p_session_id: chatSessionId,
            p_sender: sender,
            p_message: message,
            p_customer_name: customerName,
            p_selected_product: produkDipilih || ""
        });

        if (res.error) {
            if (res.error.code === "PGRST202" || String(res.error.message || "").includes("Could not find the function")) {
                chatSyncAktif = false;
            }
            return null;
        }
        return res.data || null;
    } catch (error) {
        return null;
    }
}

document.getElementById("homeChatForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    const input = document.getElementById("homeChatInput");
    const message = input.value.trim();

    if (!message) {
        return;
    }

    input.value = "";
    const messages = ambilPesanChatLokal();
    messages.push({ sender: "customer", message: message });
    simpanPesanChatLokal(messages);
    renderDaftarPesanChat(messages, true);

    const serverMeta = await kirimPesanKeSupabase("customer", message);
    if (serverMeta) {
        chatAdminOnline = Boolean(serverMeta.admin_online);
        chatHumanTakeover = Boolean(serverMeta.human_takeover);
        perbaruiHeaderStatusChat();
    }

    if (chatHumanTakeover) {
        return;
    }

    const reply = buatResponAsisten(message);
    const currentMessages = ambilPesanChatLokal();
    currentMessages.push({
        sender: "assistant",
        message: reply.text,
        actions: reply.actions
    });
    simpanPesanChatLokal(currentMessages);
    renderDaftarPesanChat(currentMessages, true);

    await kirimPesanKeSupabase("assistant", reply.text);
});

perbaruiHeaderStatusChat();
renderDaftarPesanChat(ambilPesanChatLokal(), true);
sinkronkanChatSupabase();
chatPollTimer = setInterval(sinkronkanChatSupabase, 4000);

async function pantauSesiAdminDiToko() {
    const returnLink = document.getElementById("adminReturnLink");
    if (!returnLink || typeof supabaseClient === "undefined") {
        return;
    }

    try {
        const res = await supabaseClient.auth.getSession();
        returnLink.hidden = !(res.data && res.data.session && res.data.session.user);

        supabaseClient.auth.onAuthStateChange(function (_event, session) {
            returnLink.hidden = !(session && session.user);
        });
    } catch (error) {
        returnLink.hidden = true;
    }
}

pantauSesiAdminDiToko();


/* =========================================
   TUTUP MODAL
========================================= */

function tutupModal() {


    /*
     * Tutup modal
     */

    document
        .getElementById("customModal")
        .style.display = "none";


    /*
     * Reset username
     */

    document
        .getElementById("username")
        .value = "";


    /*
     * Reset password
     */

    document
        .getElementById("password")
        .value = "";


    /*
     * Reset preview
     */

    tampilkanPreviewAwal();


    /*
     * Reset ringkasan
     */

    document
        .getElementById("produkTerpilih")
        .innerHTML = `

            <span class="material-icons-round">

                info

            </span>

            <p>

                Belum ada produk
                atau pembayaran
                yang dipilih

            </p>

        `;


    document
        .getElementById("produkTerpilih")
        .classList
        .add("empty-state");


    /*
     * Reset produk
     */

    document
        .querySelectorAll(".nominal-card")
        .forEach(
            item =>
                item.classList.remove("active")
        );


    /*
     * Reset pembayaran
     */

    document
        .querySelectorAll(".payment-card")
        .forEach(
            item =>
                item.classList.remove("active")
        );


    /*
     * Reset variabel
     */

    produkDipilih = "";

    hargaDipilih = 0;

    metodeDipilih = "";

    biayaAdmin = 0;

    kodePromoAktif = "";

    diskonPromo = 0;

    diskonOtomatis = 0;

    akunRoblox = null;

    const promoInput = document.getElementById("promoCodeInput");
    if (promoInput) {
        promoInput.value = "";
    }
    tampilkanFeedbackPromo("", "");

    const mobileBar = document.getElementById("mobileCheckoutBar");
    if (mobileBar) {
        mobileBar.hidden = true;
    }

}


/* =========================================
   SCROLL REVEAL ANIMATION
   ========================================= */

function aktifkanScrollReveal() {
    const targets = document.querySelectorAll(
        ".home-container > section, .home-container > .card-glow"
    );

    if (!("IntersectionObserver" in window) || targets.length === 0) {
        return;
    }

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    });

    targets.forEach(function (el, index) {
        el.classList.add("reveal-on-scroll");
        el.style.transitionDelay = `${Math.min(index % 4, 3) * 60}ms`;
        observer.observe(el);
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", aktifkanScrollReveal);
} else {
    aktifkanScrollReveal();
}


/* =========================================
   SCROLL TO TOP
   ========================================= */

function scrollKeAtas() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function pantauScrollTop() {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) {
        return;
    }
    if (window.scrollY > 400) {
        btn.classList.add("show");
    } else {
        btn.classList.remove("show");
    }
}

window.addEventListener("scroll", pantauScrollTop, { passive: true });
pantauScrollTop();

