function getFallbackImage(text, bgColor) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="500" height="350" viewBox="0 0 500 350">
        <rect width="500" height="350" fill="${bgColor}"/>
        <text x="50%" y="48%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="22" font-weight="bold">${text}</text>
        <text x="50%" y="62%" dominant-baseline="middle" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-family="sans-serif" font-size="15">TOKO SEMBAKO HSRR</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

const products = [
    { id: 1, name: "Beras Premium Pulen 5kg", category: "beras", desc: "Beras putih bersih, pulen, dan bebas pemutih.", price: 72000, color: "#047857", image: "beas premium.jpg" },
    { id: 2, name: "Beras Medium Hemat 5kg", category: "beras", desc: "Pilihan ekonomis untuk kebutuhan makan harian.", price: 64000, color: "#059669", image: "beas medium.jpg" },
    { id: 3, name: "Minyak Goreng Pouch 2L", category: "minyak", desc: "Minyak kelapa sawit jernih dua kali penyaringan.", price: 34000, color: "#d97706", image: "san.webp" },
    { id: 4, name: "Minyak Goreng Botol 1L", category: "minyak", desc: "Kemasan botol praktis untuk memasak sehari-hari.", price: 17500, color: "#b45309", image: "miny.webp" },
    { id: 5, name: "Telur Ayam Negeri 1kg", category: "telur", desc: "Telur ayam segar pilihan langsung dari peternak.", price: 28000, color: "#ca8a04", image: "telur.jpg" },
    { id: 6, name: "Gula Pasir Putih 1kg", category: "telur", desc: "Gula kristal putih manis alami untuk minuman & kue.", price: 17500, color: "#0d9488", image: "gula.jpg" },
    { id: 7, name: "Bawang Merah Lokal 1kg", category: "bumbu", desc: "Bawang merah segar kering pilihan, aroma harum.", price: 36000, color: "#be123c", image: "bamer.jpg" },
    { id: 8, name: "Bawang Putih Kating 1kg", category: "bumbu", desc: "Bawang putih kating siung besar dan gurih.", price: 38000, color: "#475569", image: "baput.jpg" },
    { id: 9, name: "Mie Instan Goreng (1 Dus / 40 pcs)", category: "bumbu", desc: "Stok mie instan favorit keluarga harga grosir.", price: 112000, color: "#dc2626", image: "id.webp" },
    { id: 10, name: "Air Mineral Dus (24 x 600ml)", category: "minuman", desc: "Air mineral pegunungan higienis kemasan botol.", price: 48000, color: "#0284c7", image: "air.jpg" },
    { id: 11, name: "Teh Melati Kemasan (12 x 350ml)", category: "minuman", desc: "Minuman Botol manis siap minum menyegarkan.", price: 36000, color: "#92400e", image: "t.webp" },
    { id: 12, name: "Kopi Hitam & Susu Sachet (1 Renceng)", category: "minuman", desc: "Kopi tubruk & kopi susu instan isi 10 sachet.", price: 15000, color: "#57534e", image: "gajah.jpg" }
];

let cart = [];
let selectedCategory = "all";

const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
};

function renderProducts() {
    const container = document.getElementById("product-container");
    if (!container) return;

    const searchEl = document.getElementById("search-input");
    const searchInput = searchEl ? searchEl.value.toLowerCase() : "";

    container.innerHTML = "";

    const filtered = products.filter(product => {
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        const matchesSearch = product.name.toLowerCase().includes(searchInput) ||
                              product.desc.toLowerCase().includes(searchInput);
        return matchesCategory && matchesSearch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--slate); padding: 40px 0;">Produk tidak ditemukan.</p>`;
        return;
    }

    filtered.forEach(product => {
        const fallback = getFallbackImage(product.name, product.color);
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <div class="img-wrapper">
                <span class="category-tag">${product.category}</span>
                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null; this.src='${fallback}';">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="desc">${product.desc}</p>
                <p class="price">${formatRupiah(product.price)}</p>
            </div>
            <button class="btn-add-cart" onclick="addToCart(${product.id})">
                <i class="fa-solid fa-cart-plus"></i> Tambah ke Keranjang
            </button>
        `;
        container.appendChild(card);
    });
}

function setCategory(category, element) {
    selectedCategory = category;
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    if (element) element.classList.add("active");
    renderProducts();
}

function filterProducts() {
    renderProducts();
}

function addToCart(productId) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += 1;
    } else {
        const product = products.find(p => p.id === productId);
        if (product) cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
}

function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.id !== productId);
        }
    }
    updateCartUI();
}

function updateCartUI() {
    const cartCount = document.getElementById("cart-count");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

    if (cartCount) cartCount.innerText = totalQty;
    if (cartTotal) cartTotal.innerText = formatRupiah(totalPrice);
    if (!cartItems) return;

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <i class="fa-solid fa-basket-shopping" style="font-size: 2.5rem; margin-bottom: 8px; opacity: 0.5;"></i>
                <p>Keranjang belanja masih kosong.</p>
            </div>
        `;
        return;
    }

    cartItems.innerHTML = "";
    cart.forEach(item => {
        const fallback = getFallbackImage(item.name, item.color);
        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null; this.src='${fallback}';">
            <div class="cart-item-details">
                <h4>${item.name}</h4>
                <p>${formatRupiah(item.price)}</p>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
            <strong>${formatRupiah(item.price * item.qty)}</strong>
        `;
        cartItems.appendChild(div);
    });
}

function toggleCart() {
    const modal = document.getElementById("cart-modal");
    if (modal) modal.classList.toggle("active");
}

function checkoutWA() {
    if (cart.length === 0) {
        alert("Keranjang belanjaan Anda masih kosong!");
        return;
    }

    let message = "Halo Toko Sembako HSRR, saya mau pesan sembako berikut:\n\n";
    let grandTotal = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        grandTotal += subtotal;
        message += `${index + 1}. *${item.name}* (${item.qty}x) = ${formatRupiah(subtotal)}\n`;
    });

    message += `\n*Total Belanja: ${formatRupiah(grandTotal)}*`;
    message += `\n\nTerima kasih!`;

    const phoneNumber = "62895369458754";
    const waUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(waUrl, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
    renderProducts();
    updateCartUI();
});