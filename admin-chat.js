function formatTanggalIndo(date) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const msgDate = new Date(date);
    msgDate.setHours(0, 0, 0, 0);
    
    if (msgDate.getTime() === today.getTime()) {
        return "Hari ini";
    } else if (msgDate.getTime() === yesterday.getTime()) {
        return "Kemarin";
    } else {
        return msgDate.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }
}

function salinPesanAdmin(btn) {
    const bubble = btn.closest(".admin-msg-bubble");
    const text = bubble.querySelector(".admin-msg-body").textContent;
    navigator.clipboard.writeText(text).then(function () {
        const icon = btn.querySelector(".material-icons-round");
        const original = icon.textContent;
        icon.textContent = "check";
        btn.style.color = "var(--green)";
        setTimeout(function () {
            icon.textContent = original;
            btn.style.color = "";
        }, 1500);
    });
}

let adminOnlineState = false;
let activeSessionId = "";
let activeSessionTakeover = false;
let adminSessionsCache = [];
let adminPollTimer = null;
let adminFilterMode = "all";
let adminLastUnreadTotal = 0;
let adminAudioCtx = null;

function escapeHtmlAdmin(text) {
    const div = document.createElement("div");
    div.textContent = text == null ? "" : String(text);
    return div.innerHTML;
}

async function cekSesiLoginAdmin() {
    if (typeof supabaseClient === "undefined") {
        return;
    }

    const res = await supabaseClient.auth.getSession();
    adminUser = res.data && res.data.session ? res.data.session.user : null;

    const checkingEl = document.getElementById("adminCheckingSession");
    if (checkingEl) {
        checkingEl.hidden = true;
    }

    perbaruiTampilanAuthAdmin();

    if (adminUser) {
        await muatStatusTokoAdmin();
        await muatDaftarSesiAdmin();
        mulaiRealtimeDanPollingAdmin();
    }

    supabaseClient.auth.onAuthStateChange(async function (_event, session) {
        const nextUser = session ? session.user : null;
        const statusBerubah = Boolean(nextUser) !== Boolean(adminUser);
        adminUser = nextUser;

        if (checkingEl) {
            checkingEl.hidden = true;
        }
        perbaruiTampilanAuthAdmin();

        if (adminUser && statusBerubah) {
            await muatStatusTokoAdmin();
            await muatDaftarSesiAdmin();
            mulaiRealtimeDanPollingAdmin();
        }
    });
}

async function muatStatusTokoAdmin() {
    const res = await supabaseClient
        .from("store_settings")
        .select("admin_online")
        .eq("id", 1)
        .maybeSingle();

    if (res.error) {
        console.error("Error loading store settings:", res.error);
        return;
    }

    if (res.data) {
        adminOnlineState = Boolean(res.data.admin_online);
    }
    renderTombolOnlineAdmin();
}

function perbaruiTampilanAuthAdmin() {
    const loginSec = document.getElementById("adminLoginSection");
    const workspaceSec = document.getElementById("adminWorkspaceSection");
    const toggleBtn = document.getElementById("adminOnlineToggleBtn");
    const logoutBtn = document.getElementById("adminLogoutBtn");

    const loggedIn = Boolean(adminUser);
    loginSec.hidden = loggedIn;
    workspaceSec.hidden = !loggedIn;
    toggleBtn.hidden = !loggedIn;
    logoutBtn.hidden = !loggedIn;
}

document.getElementById("adminLoginForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    const email = document.getElementById("adminEmail").value.trim();
    const password = document.getElementById("adminPassword").value;
    const errorEl = document.getElementById("adminLoginError");

    errorEl.hidden = true;
    errorEl.textContent = "";

    const res = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (res.error) {
        errorEl.hidden = false;
        errorEl.textContent = `Login gagal: ${res.error.message}`;
        return;
    }

    adminUser = res.data.user;
    perbaruiTampilanAuthAdmin();
    await muatStatusTokoAdmin();
    await muatDaftarSesiAdmin();
    mulaiRealtimeDanPollingAdmin();
});

async function logoutAdmin() {
    clearInterval(adminPollTimer);
    await supabaseClient.auth.signOut();
    adminUser = null;
    activeSessionId = "";
    perbaruiTampilanAuthAdmin();
}

async function muatStatusTokoAdmin() {
    const res = await supabaseClient
        .from("store_settings")
        .select("admin_online")
        .eq("id", 1)
        .maybeSingle();

    if (res.data) {
        adminOnlineState = Boolean(res.data.admin_online);
    }
    renderTombolOnlineAdmin();
}

function renderTombolOnlineAdmin() {
    const btn = document.getElementById("adminOnlineToggleBtn");
    const text = document.getElementById("adminOnlineToggleText");
    btn.classList.toggle("online", adminOnlineState);
    btn.classList.toggle("offline", !adminOnlineState);
    text.textContent = adminOnlineState
        ? "Status: Online (Siap Jawab)"
        : "Status: Offline (Asisten Aktif)";
}

async function toggleAdminOnlineStatus() {
    if (!adminUser) {
        alert("Anda harus login terlebih dahulu!");
        return;
    }
    const nextState = !adminOnlineState;
    const res = await supabaseClient
        .from("store_settings")
        .upsert({
            id: 1,
            admin_online: nextState,
            updated_at: new Date().toISOString()
        });

    if (res.error) {
        console.error("Toggle error:", res.error);
        alert("Gagal mengubah status: " + res.error.message + "\n\nPastikan Anda sudah login dengan akun authenticated.");
        return;
    }

    adminOnlineState = nextState;
    renderTombolOnlineAdmin();
}

async function muatDaftarSesiAdmin() {
    const res = await supabaseClient
        .from("chat_sessions")
        .select("*")
        .order("updated_at", { ascending: false })
        .limit(40);

    if (res.error) {
        const listEl = document.getElementById("adminSessionList");
        listEl.innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">warning</span>
                <p>Tabel chat belum siap. Jalankan file <strong>supabase-chat.sql</strong> di Supabase SQL Editor.</p>
            </div>
        `;
        return;
    }

    adminSessionsCache = res.data || [];
    renderDaftarSesiAdmin();

    if (activeSessionId) {
        const current = adminSessionsCache.find(function (s) {
            return s.id === activeSessionId;
        });
        if (current) {
            activeSessionTakeover = Boolean(current.human_takeover);
            renderHeaderThreadAktif(current);
            await muatPesanSesiAdmin(activeSessionId);
        }
    }
}

function warnaAvatarAdmin(nama) {
    const palet = [
        "#00d978", "#ff9d16", "#3b82f6", "#a855f7",
        "#ec4899", "#14b8a6", "#f43f5e", "#eab308"
    ];
    let hash = 0;
    const teks = String(nama || "P");
    for (let i = 0; i < teks.length; i += 1) {
        hash = teks.charCodeAt(i) + ((hash << 5) - hash);
    }
    return palet[Math.abs(hash) % palet.length];
}

function inisialAvatarAdmin(nama) {
    const teks = String(nama || "P").trim();
    if (!teks) return "P";
    const parts = teks.split(/\s+/);
    if (parts.length > 1) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return teks.slice(0, 2).toUpperCase();
}

function setFilterAntrean(mode, button) {
    adminFilterMode = mode;
    document.querySelectorAll(".admin-filter-tab").forEach(function (tab) {
        tab.classList.toggle("active", tab === button);
    });
    renderDaftarSesiAdmin();
}

function mainkanSuaraNotifAdmin() {
    try {
        if (!adminAudioCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return;
            adminAudioCtx = new Ctx();
        }
        const osc = adminAudioCtx.createOscillator();
        const gain = adminAudioCtx.createGain();
        osc.connect(gain);
        gain.connect(adminAudioCtx.destination);
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, adminAudioCtx.currentTime);
        osc.frequency.setValueAtTime(1174, adminAudioCtx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.0001, adminAudioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.18, adminAudioCtx.currentTime + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, adminAudioCtx.currentTime + 0.4);
        osc.start();
        osc.stop(adminAudioCtx.currentTime + 0.42);
    } catch (error) {
        /* Abaikan jika audio tidak didukung */
    }
}

function perbaruiBadgeUnreadAdmin() {
    const total = adminSessionsCache.reduce(function (acc, s) {
        return acc + (s.unread_for_admin ? 1 : 0);
    }, 0);
    const badge = document.getElementById("adminUnreadCount");
    if (badge) {
        badge.textContent = total;
        badge.hidden = total === 0;
    }
    if (total > adminLastUnreadTotal && adminLastUnreadTotal >= 0) {
        mainkanSuaraNotifAdmin();
        document.title = `(${total}) Chat Baru | RYUKO ADMIN`;
    } else if (total === 0) {
        document.title = "Panel Admin Chat | RYUKO STORE";
    }
    adminLastUnreadTotal = total;
    updateFaviconBadge(total);
}

function updateFaviconBadge(count) {
    const canvas = document.createElement("canvas");
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext("2d");
    
    // Draw base favicon (logo)
    const img = new Image();
    img.src = "LOGO%20STORE-transparent.png";
    img.onload = function () {
        ctx.drawImage(img, 0, 0, 32, 32);
        if (count > 0) {
            // Draw badge circle
            ctx.beginPath();
            ctx.arc(24, 8, 10, 0, 2 * Math.PI);
            ctx.fillStyle = "#ef4444";
            ctx.fill();
            
            // Draw count text
            ctx.font = "bold 11px Poppins, Arial";
            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(count > 9 ? "9+" : count.toString(), 24, 9);
        }
        
        // Update favicon
        let link = document.querySelector("link[rel*='icon']");
        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }
        link.href = canvas.toDataURL("image/png");
    };
    // Fallback if image fails to load
    img.onerror = function () {
        // Draw simple colored square as fallback
        ctx.fillStyle = "#00d978";
        ctx.fillRect(0, 0, 32, 32);
        if (count > 0) {
            ctx.beginPath();
            ctx.arc(24, 8, 10, 0, 2 * Math.PI);
            ctx.fillStyle = "#ef4444";
            ctx.fill();
            ctx.font = "bold 11px Poppins, Arial";
            ctx.fillStyle = "#ffffff";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(count > 9 ? "9+" : count.toString(), 24, 9);
        }
        let link = document.querySelector("link[rel*='icon']");
        if (!link) {
            link = document.createElement("link");
            link.rel = "icon";
            document.head.appendChild(link);
        }
        link.href = canvas.toDataURL("image/png");
    };
}

function renderDaftarSesiAdmin() {
    const listEl = document.getElementById("adminSessionList");

    let filtered = adminSessionsCache;
    if (adminFilterMode === "unread") {
        filtered = adminSessionsCache.filter(function (s) {
            return s.unread_for_admin && !s.human_takeover && !s.is_closed;
        });
    } else if (adminFilterMode === "done") {
        filtered = adminSessionsCache.filter(function (s) {
            return s.is_closed;
        });
    }

    if (filtered.length === 0) {
        const pesan = adminSessionsCache.length === 0
            ? "Belum ada chat pembeli yang masuk."
            : "Tidak ada chat pada filter ini.";
        listEl.innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">inbox</span>
                <p>${pesan}</p>
            </div>
        `;
        perbaruiBadgeUnreadAdmin();
        return;
    }

    listEl.innerHTML = filtered.map(function (session) {
        const isActive = session.id === activeSessionId;
        const waktu = new Date(session.updated_at).toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit"
        });
        const badgeText = session.is_closed ? "Selesai" : session.human_takeover ? "Dijawab Admin" : "Mode Asisten";
        const badgeClass = session.is_closed ? "closed" : session.human_takeover ? "human" : "bot";
        const nama = session.customer_name || "Pengunjung";
        const avatarColor = warnaAvatarAdmin(nama);
        const inisial = inisialAvatarAdmin(nama);

        return `
            <div class="admin-session-wrap ${isActive ? "active" : ""} ${session.is_closed ? "is-closed" : ""}">
                <button
                    type="button"
                    class="admin-session-item ${isActive ? "active" : ""} ${session.unread_for_admin ? "unread" : ""}"
                    onclick="pilihSesiAdmin('${escapeHtmlAdmin(session.id)}')"
                >
                    <div class="admin-session-head">
                        <span class="admin-session-avatar" style="background:${avatarColor};">${escapeHtmlAdmin(inisial)}</span>
                        <div class="admin-session-top">
                            <strong>${escapeHtmlAdmin(nama)}</strong>
                            <span>${escapeHtmlAdmin(waktu)}</span>
                        </div>
                    </div>
                    <p>${escapeHtmlAdmin(session.last_message || "-")}</p>
                    <div class="admin-session-bottom">
                        <span class="admin-mode-pill ${badgeClass}">${badgeText}</span>
                        ${session.selected_product ? `<small>${escapeHtmlAdmin(session.selected_product)}</small>` : ""}
                    </div>
                </button>
                <button
                    type="button"
                    class="admin-session-delete"
                    title="Hapus chat ini"
                    aria-label="Hapus chat ${escapeHtmlAdmin(session.customer_name || "Pengunjung")}"
                    onclick="hapusSesiAdmin('${escapeHtmlAdmin(session.id)}')"
                >
                    <span class="material-icons-round">delete</span>
                </button>
            </div>
        `;
    }).join("");

    perbaruiBadgeUnreadAdmin();
}

async function hapusSesiAdmin(sessionId) {
    const session = adminSessionsCache.find(function (s) {
        return s.id === sessionId;
    });
    const nama = session ? (session.customer_name || "Pengunjung") : "chat ini";

    if (!confirm(`Hapus chat dengan ${nama}? Tindakan ini tidak bisa dibatalkan.`)) {
        return;
    }

    const res = await supabaseClient
        .from("chat_sessions")
        .delete()
        .eq("id", sessionId);

    if (res.error) {
        alert("Gagal menghapus chat: " + res.error.message);
        return;
    }

    if (activeSessionId === sessionId) {
        activeSessionId = "";
        activeSessionTakeover = false;
        document.getElementById("activeCustomerName").textContent = "Pilih percakapan di sebelah kiri";
        document.getElementById("activeCustomerMeta").textContent = "Saat Anda membalas atau klik \"Ambil Alih\", asisten otomatis akan berhenti di chat tersebut.";
        document.getElementById("activeThreadControls").hidden = true;
        document.getElementById("adminReplyForm").hidden = true;
        document.getElementById("adminThreadMessages").innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">mark_chat_unread</span>
                <p>Pilih salah satu sesi chat untuk membaca &amp; membalas.</p>
            </div>
        `;
    }

    await muatDaftarSesiAdmin();
}

async function pilihSesiAdmin(sessionId) {
    activeSessionId = sessionId;
    const session = adminSessionsCache.find(function (s) {
        return s.id === sessionId;
    });

    if (session) {
        activeSessionTakeover = Boolean(session.human_takeover);
        renderHeaderThreadAktif(session);
        if (session.unread_for_admin) {
            await supabaseClient
                .from("chat_sessions")
                .update({ unread_for_admin: false })
                .eq("id", sessionId);
            session.unread_for_admin = false;
        }
    }

    renderDaftarSesiAdmin();
    await muatPesanSesiAdmin(sessionId);
}

function renderHeaderThreadAktif(session) {
    const isClosed = Boolean(session.is_closed);
    const headerEl = document.getElementById("adminThreadHeader");
    headerEl.classList.toggle("is-closed", isClosed);
    
    document.getElementById("activeCustomerName").textContent =
        `${session.customer_name || "Pengunjung"}${session.selected_product ? ` · ${session.selected_product}` : ""}`;
    document.getElementById("activeCustomerMeta").textContent = isClosed
        ? "Percakapan sudah ditandai Selesai (tersimpan sebagai arsip). Klik tombol di bawah untuk membuka kembali."
        : activeSessionTakeover
            ? "Mode Admin Aktif: Asisten otomatis dijeda pada chat ini."
            : "Mode Asisten: Asisten otomatis masih menjawab sampai Anda ambil alih atau membalas.";

    document.getElementById("activeThreadControls").hidden = false;
    document.getElementById("adminReplyForm").hidden = false;

    const btn = document.getElementById("takeoverToggleBtn");
    btn.textContent = activeSessionTakeover ? "Kembalikan ke Asisten" : "Ambil Alih Chat";
    btn.classList.toggle("active", activeSessionTakeover);

    const closeBtn = document.getElementById("closeSessionBtn");
    if (closeBtn) {
        closeBtn.textContent = isClosed ? "Buka Kembali" : "Tandai Selesai";
        closeBtn.classList.toggle("active", isClosed);
    }
}

async function toggleSelesaiSesi() {
    if (!activeSessionId) {
        return;
    }
    const session = adminSessionsCache.find(function (s) {
        return s.id === activeSessionId;
    });
    const nextClosed = !(session && session.is_closed);

    const res = await supabaseClient
        .from("chat_sessions")
        .update({
            is_closed: nextClosed,
            closed_at: nextClosed ? new Date().toISOString() : null,
            updated_at: new Date().toISOString()
        })
        .eq("id", activeSessionId);

    if (res.error) {
        alert("Gagal mengubah status: " + res.error.message);
        return;
    }

    if (session) {
        session.is_closed = nextClosed;
        session.closed_at = nextClosed ? new Date().toISOString() : null;
        renderHeaderThreadAktif(session);
    }
    await muatDaftarSesiAdmin();
}

async function muatPesanSesiAdmin(sessionId) {
    const res = await supabaseClient
        .from("chat_messages")
        .select("*")
        .eq("session_id", sessionId)
        .order("created_at", { ascending: true })
        .order("id", { ascending: true });

    const container = document.getElementById("adminThreadMessages");
    if (res.error) {
        return;
    }

    const messages = res.data || [];
    if (messages.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="material-icons-round">chat_bubble_outline</span>
                <p>Belum ada pesan pada sesi ini.</p>
            </div>
        `;
        return;
    }

    const session = adminSessionsCache.find(function (s) {
        return s.id === sessionId;
    });
    const namaPembeli = session ? (session.customer_name || "Pengunjung") : "Pengunjung";
    const avatarPembeli = warnaAvatarAdmin(namaPembeli);
    const inisialPembeli = inisialAvatarAdmin(namaPembeli);

    let lastDate = "";
    container.innerHTML = messages.map(function (msg) {
        const msgDate = formatTanggalIndo(msg.created_at);
        const showDateSeparator = msgDate !== lastDate;
        if (showDateSeparator) lastDate = msgDate;

        const isCustomer = msg.sender === "customer";
        const isAdmin = msg.sender === "admin";
        const senderLabel = isCustomer
            ? "Pembeli"
            : isAdmin
                ? "Anda (Admin)"
                : "Asisten Otomatis";
        const waktu = new Date(msg.created_at).toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit"
        });

        let avatarHtml;
        if (isCustomer) {
            avatarHtml = `<span class="admin-msg-avatar" style="background:${avatarPembeli};">${escapeHtmlAdmin(inisialPembeli)}</span>`;
        } else if (isAdmin) {
            avatarHtml = `<span class="admin-msg-avatar admin"><img src="LOGO%20STORE-transparent.png" alt="Admin"></span>`;
        } else {
            avatarHtml = `<span class="admin-msg-avatar bot"><span class="material-icons-round">smart_toy</span></span>`;
        }

        return `
            ${showDateSeparator ? `<div class="admin-date-separator"><span>${msgDate}</span></div>` : ""}
            <div class="admin-msg-row ${isCustomer ? "from-customer" : isAdmin ? "from-admin" : "from-bot"}" data-message-id="${escapeHtmlAdmin(msg.id)}">
                ${avatarHtml}
                <div class="admin-msg-bubble ${isCustomer ? "from-customer" : isAdmin ? "from-admin" : "from-bot"}">
                    <div class="admin-msg-meta">
                        <strong>${senderLabel}</strong>
                        <span>${waktu}</span>
                    </div>
                    <div class="admin-msg-body">${escapeHtmlAdmin(msg.message)}</div>
                    <button class="admin-msg-copy" type="button" aria-label="Salin pesan" onclick="salinPesanAdmin(this)">
                        <span class="material-icons-round">content_copy</span>
                    </button>
                </div>
            </div>
        `;
    }).join("");

    container.scrollTop = container.scrollHeight;
}

async function toggleTakeoverSesiAktif() {
    if (!activeSessionId) {
        return;
    }

    const nextTakeover = !activeSessionTakeover;
    const res = await supabaseClient
        .from("chat_sessions")
        .update({ human_takeover: nextTakeover })
        .eq("id", activeSessionId);

    if (!res.error) {
        activeSessionTakeover = nextTakeover;
        const session = adminSessionsCache.find(function (s) {
            return s.id === activeSessionId;
        });
        if (session) {
            session.human_takeover = nextTakeover;
            renderHeaderThreadAktif(session);
        }
        renderDaftarSesiAdmin();
    }
}

// Quick Reply Templates
document.querySelectorAll(".admin-quick-reply").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const input = document.getElementById("adminReplyInput");
        const text = this.dataset.text;
        input.value = (input.value ? input.value + " " : "") + text;
        input.focus();
    });
});

document.getElementById("adminReplyForm").addEventListener("submit", async function (event) {
    event.preventDefault();
    const input = document.getElementById("adminReplyInput");
    const message = input.value.trim();

    if (!message || !activeSessionId) {
        return;
    }

    input.value = "";

    /* Saat admin membalas, otomatis aktifkan human_takeover agar asisten berhenti menyela,
       dan buka kembali jika chat sebelumnya ditandai selesai */
    await supabaseClient
        .from("chat_sessions")
        .update({
            human_takeover: true,
            last_message: message.slice(0, 500),
            last_sender: "admin",
            unread_for_admin: false,
            is_closed: false,
            closed_at: null,
            updated_at: new Date().toISOString()
        })
        .eq("id", activeSessionId);

    await supabaseClient
        .from("chat_messages")
        .insert({
            session_id: activeSessionId,
            sender: "admin",
            message: message
        });

    activeSessionTakeover = true;
    await muatDaftarSesiAdmin();
});

function mulaiRealtimeDanPollingAdmin() {
    clearInterval(adminPollTimer);
    adminPollTimer = setInterval(muatDaftarSesiAdmin, 4000);

    try {
        supabaseClient
            .channel("ryuko-admin-chat")
            .on("postgres_changes", { event: "*", schema: "public", table: "chat_sessions" }, function () {
                muatDaftarSesiAdmin();
            })
            .on("postgres_changes", { event: "INSERT", schema: "public", table: "chat_messages" }, function (payload) {
                if (payload.new && payload.new.session_id === activeSessionId) {
                    muatPesanSesiAdmin(activeSessionId);
                }
            })
            .subscribe();
    } catch (error) {
        /* Tetap berjalan lewat polling 4 detik */
    }
}

cekSesiLoginAdmin();


/* =========================================
   SCROLL TO TOP
   ========================================= */

function scrollKeAtas() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function pantauScrollTopAdmin() {
    const btn = document.getElementById("scrollTopBtn");
    if (!btn) {
        return;
    }
    if (window.scrollY > 300) {
        btn.classList.add("show");
    } else {
        btn.classList.remove("show");
    }
}

window.addEventListener("scroll", pantauScrollTopAdmin, { passive: true });
pantauScrollTopAdmin();

function toggleAdminSidebar() {
    const pane = document.querySelector(".admin-sessions-pane");
    const overlay = document.getElementById("adminSessionsOverlay");
    if (pane && overlay) {
        const isOpen = pane.classList.toggle("open");
        overlay.classList.toggle("visible", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    }
}

// Tutup sidebar saat klik session item di mobile
document.addEventListener("click", function (e) {
    if (e.target.closest(".admin-session-item")) {
        const pane = document.querySelector(".admin-sessions-pane");
        const overlay = document.getElementById("adminSessionsOverlay");
        if (window.innerWidth <= 820 && pane && overlay) {
            pane.classList.remove("open");
            overlay.classList.remove("visible");
            document.body.style.overflow = "";
        }
    }
});
