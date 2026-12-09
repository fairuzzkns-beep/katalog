// --- DATA CATALOG PRODUK ---
const coffeeProducts = [
    {
        id: '1',
        name: 'Kopi Kenangan Aren Latte',
        category: 'iced-coffee',
        price: 28000,
        rating: 4.9,
        badge: 'Best Seller',
        caffeine: 'medium',
        sweetness: 'sweet',
        notes: 'Brown Sugar, Creamy Milk, Bold Espresso',
        description: 'Espresso ganda dipadukan dengan gula aren murni berkualitas tinggi dan susu segar creamy.',
        image: 'images/arenlatte.jpg',
        isDrink: true
    },
    {
        id: '2',
        name: 'Velvet Cappuccino',
        category: 'hot-coffee',
        price: 32000,
        rating: 4.8,
        badge: 'Favorite',
        caffeine: 'high',
        sweetness: 'bitter',
        notes: 'Dark Chocolate, Roasted Hazelnut, Thick Foam',
        description: 'Keseimbangan sempurna antara espresso kaya rasa dengan steamed milk lembut berbusa tebal.',
        image: 'images/velvet.jpg',
        isDrink: true
    },
    {
        id: '3',
        name: 'Spanish Caramel Macchiato',
        category: 'iced-coffee',
        price: 36000,
        rating: 4.9,
        badge: 'Best Seller',
        caffeine: 'medium',
        sweetness: 'sweet',
        notes: 'Vanilla, Caramel Drizzle, Silky Milk',
        description: 'Layer espresso dengan vanilla syrup, susu dingin, dan siraman saus karamel lezat di atasnya.',
        image: '',
        isDrink: true
    },
    {
        id: '4',
        name: 'Single Origin Manual Brew V60',
        category: 'hot-coffee',
        price: 35000,
        rating: 4.7,
        badge: 'New',
        caffeine: 'high',
        sweetness: 'bitter',
        notes: 'Fruity Citrus, Floral Jasmine, Clean Finish',
        description: 'Seduhan kopi manual menggunakan biji Arabika Gayo pilihan dengan aroma floral yang semerbak.',
        image: 'images/v60.jpg',
        isDrink: true
    },
    {
        id: '5',
        name: 'Pistachio Matcha Latte',
        category: 'non-coffee',
        price: 38000,
        rating: 4.8,
        badge: 'Favorite',
        caffeine: 'low',
        sweetness: 'balanced',
        notes: 'Uji Matcha, Nutty Pistachio, Creamy',
        description: 'Matcha otentik Jepang kualitas premium dipadukan dengan sensasi gurih kacang pistachio.',
        image: 'images/matchalatte.jpg',
        isDrink: true
    },
    {
        id: '6',
        name: 'Smoked Vanilla Cold Brew',
        category: 'signature',
        price: 39000,
        rating: 4.9,
        badge: 'Best Seller',
        caffeine: 'high',
        sweetness: 'balanced',
        notes: 'Smoky Oak, Vanilla Bean, Low Acidity',
        description: 'Kopi ekstraksi dingin selama 18 jam dengan sentuhan sirup vanilla alami & aroma berasap unik.',
        image: '',
        isDrink: true
    },
    {
        id: '7',
        name: 'Butter Croissant Premium',
        category: 'dessert',
        price: 26000,
        rating: 4.8,
        badge: 'Favorite',
        caffeine: 'low',
        sweetness: 'balanced',
        notes: 'Flaky, French Butter, Savory',
        description: 'Pastry khas Prancis berlapis-lapis yang renyah di luar dan lembut wangi mentega di dalam.',
        image: '',
        isDrink: false
    },
    {
        id: '8',
        name: 'Biscoff Lotus Cheesecake',
        category: 'dessert',
        price: 42000,
        rating: 4.9,
        badge: 'New',
        caffeine: 'low',
        sweetness: 'sweet',
        notes: 'Caramel Cookie Crust, Creamy Cheese',
        description: 'Kue keju lembut berlapis rempahan biskuit Lotus Biscoff dan lelehan saus karamel gurih.',
        image: '',
        isDrink: false
    },
    {
        id: '9',
        name: 'Avocado Coffee Affogato',
        category: 'signature',
        price: 40000,
        rating: 4.7,
        badge: 'Favorite',
        caffeine: 'medium',
        sweetness: 'sweet',
        notes: 'Fresh Avocado, Rich Espresso, Vanilla Ice Cream',
        description: 'Jus alpukat segar diberi topping es krim vanilla dan siraman shot espresso panas.',
        image: '',
        isDrink: true
    }
];

// --- STATE MANAGEMENT ---
let cart = [];
let currentSelectedProduct = null;
let activeCategory = 'all';

// --- INITIALIZATION ---
window.onload = function() {
    renderCatalog(coffeeProducts);
    
    // Attach extra shot change listener safely
    const extraShotElem = document.getElementById('extraShot');
    if (extraShotElem) {
        extraShotElem.addEventListener('change', updateModalPrice);
    }
};

// --- RENDER CATALOG CARDS ---
function renderCatalog(products) {
    const grid = document.getElementById('menuGrid');
    const emptyState = document.getElementById('emptyState');
    grid.innerHTML = '';

    if (products.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    } else {
        emptyState.classList.add('hidden');
    }

    products.forEach(product => {
        const badgeColor = product.badge === 'Best Seller' 
            ? 'bg-caramel text-espresso' 
            : (product.badge === 'New' ? 'bg-emerald-700 text-white' : 'bg-espresso text-cream');

        const cardHTML = `
            <div class="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all-300 border border-caramel/10 flex flex-col justify-between group">
                <div class="relative overflow-hidden cursor-pointer" onclick="openProductModal('${product.id}')">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-52 object-cover group-hover:scale-105 transition-all-300">
                    <div class="absolute top-3 left-3">
                        <span class="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeColor} shadow">
                            ${product.badge}
                        </span>
                    </div>
                    <div class="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-bold text-espresso shadow flex items-center space-x-1">
                        <i class="fa-solid fa-star text-amber-500 text-[10px]"></i>
                        <span>${product.rating}</span>
                    </div>
                </div>

                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <h3 onclick="openProductModal('${product.id}')" class="font-serif font-bold text-lg text-espresso hover:text-caramel cursor-pointer transition">
                            ${product.name}
                        </h3>
                        <p class="text-xs text-coffeebrown/80 mt-1 line-clamp-2 leading-relaxed">
                            ${product.description}
                        </p>
                        
                        <div class="mt-3 flex items-center space-x-1 text-[11px] text-coffeebrown italic">
                            <i class="fa-solid fa-notes-medical text-caramel text-[10px]"></i>
                            <span class="truncate">${product.notes}</span>
                        </div>
                    </div>

                    <div class="mt-5 pt-3 border-t border-caramel/10 flex items-center justify-between">
                        <div>
                            <span class="text-[10px] text-coffeebrown block uppercase tracking-wider font-semibold">Harga</span>
                            <span class="font-bold text-espresso text-base">Rp ${product.price.toLocaleString('id-ID')}</span>
                        </div>

                        <button onclick="openProductModal('${product.id}')" class="bg-warmbg hover:bg-caramel text-espresso hover:text-white px-4 py-2 rounded-full text-xs font-semibold transition border border-caramel/30 flex items-center space-x-1">
                            <span>Pesan</span>
                            <i class="fa-solid fa-plus text-[10px]"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        grid.insertAdjacentHTML('beforeend', cardHTML);
    });
}

// --- FILTERING & SEARCHING ---
function setCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.dataset.cat === cat) {
            btn.className = "cat-btn flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium transition-all-300 bg-espresso text-cream shadow";
        } else {
            btn.className = "cat-btn flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-medium text-coffeebrown hover:bg-cream/50 transition-all-300";
        }
    });
    applyFilters();
}

function applyFilters() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const caffeine = document.getElementById('caffeineFilter').value;
    const sweetness = document.getElementById('sweetnessFilter').value;
    const badge = document.getElementById('badgeFilter').value;
    const sortBy = document.getElementById('sortBy').value;

    document.getElementById('clearSearchBtn').classList.toggle('hidden', query === '');

    let filtered = coffeeProducts.filter(item => {
        if (activeCategory !== 'all' && item.category !== activeCategory) return false;

        if (query) {
            const matchName = item.name.toLowerCase().includes(query);
            const matchNotes = item.notes.toLowerCase().includes(query);
            const matchDesc = item.description.toLowerCase().includes(query);
            if (!matchName && !matchNotes && !matchDesc) return false;
        }

        if (caffeine !== 'all' && item.caffeine !== caffeine) return false;
        if (sweetness !== 'all' && item.sweetness !== sweetness) return false;
        if (badge !== 'all' && item.badge !== badge) return false;

        return true;
    });

    if (sortBy === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    renderCatalog(filtered);
}

function clearSearch() {
    document.getElementById('searchInput').value = '';
    applyFilters();
}

function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('caffeineFilter').value = 'all';
    document.getElementById('sweetnessFilter').value = 'all';
    document.getElementById('badgeFilter').value = 'all';
    document.getElementById('sortBy').value = 'default';
    setCategory('all');
}

// --- PRODUCT MODAL & CUSTOMIZATION ---
function openProductModal(productId) {
    currentSelectedProduct = coffeeProducts.find(p => p.id === productId);
    if (!currentSelectedProduct) return;

    document.getElementById('modalImg').src = currentSelectedProduct.image;
    document.getElementById('modalTitle').textContent = currentSelectedProduct.name;
    document.getElementById('modalBadge').textContent = currentSelectedProduct.badge;
    document.getElementById('modalDescription').textContent = currentSelectedProduct.description;
    document.getElementById('modalNotes').textContent = currentSelectedProduct.notes;
    document.getElementById('modalPriceHeader').textContent = `Rp ${currentSelectedProduct.price.toLocaleString('id-ID')}`;

    document.getElementById('modalQty').textContent = '1';
    document.getElementById('extraShot').checked = false;

    const sizeContainer = document.getElementById('sizeOptions');
    sizeContainer.innerHTML = `
        <label class="border border-caramel/20 rounded-xl p-2.5 text-center cursor-pointer hover:border-caramel has-[:checked]:bg-cream/50 has-[:checked]:border-caramel transition">
            <input type="radio" name="size" value="Regular" data-price="0" checked onchange="updateModalPrice()" class="hidden">
            <span class="block text-xs font-semibold text-espresso">Regular</span>
            <span class="text-[10px] text-coffeebrown">Standar</span>
        </label>
        <label class="border border-caramel/20 rounded-xl p-2.5 text-center cursor-pointer hover:border-caramel has-[:checked]:bg-cream/50 has-[:checked]:border-caramel transition">
            <input type="radio" name="size" value="Medium" data-price="4000" onchange="updateModalPrice()" class="hidden">
            <span class="block text-xs font-semibold text-espresso">Medium</span>
            <span class="text-[10px] text-caramel font-semibold">+4.000</span>
        </label>
        <label class="border border-caramel/20 rounded-xl p-2.5 text-center cursor-pointer hover:border-caramel has-[:checked]:bg-cream/50 has-[:checked]:border-caramel transition">
            <input type="radio" name="size" value="Large" data-price="7000" onchange="updateModalPrice()" class="hidden">
            <span class="block text-xs font-semibold text-espresso">Large</span>
            <span class="text-[10px] text-caramel font-semibold">+7.000</span>
        </label>
    `;

    const milkSection = document.getElementById('milkOptionSection');
    const drinkSection = document.getElementById('drinkCustomSection');
    const addOnSection = document.getElementById('addOnSection');

    if (currentSelectedProduct.isDrink) {
        drinkSection.classList.remove('hidden');
        addOnSection.classList.remove('hidden');
        if (currentSelectedProduct.category.includes('coffee')) {
            milkSection.classList.remove('hidden');
        } else {
            milkSection.classList.add('hidden');
        }
    } else {
        milkSection.classList.add('hidden');
        drinkSection.classList.add('hidden');
        addOnSection.classList.add('hidden');
    }

    updateModalPrice();
    document.getElementById('productModal').classList.remove('hidden');
}

function closeProductModal() {
    document.getElementById('productModal').classList.add('hidden');
}

function adjustModalQty(delta) {
    const qtyElem = document.getElementById('modalQty');
    let current = parseInt(qtyElem.textContent);
    current = Math.max(1, current + delta);
    qtyElem.textContent = current;
    updateModalPrice();
}

function updateModalPrice() {
    if (!currentSelectedProduct) return;

    let basePrice = currentSelectedProduct.price;

    const selectedSize = document.querySelector('input[name="size"]:checked');
    if (selectedSize) {
        basePrice += parseInt(selectedSize.dataset.price || 0);
    }

    if (currentSelectedProduct.isDrink) {
        const selectedMilk = document.querySelector('input[name="milk"]:checked');
        if (selectedMilk) {
            if (selectedMilk.value === 'Oat Milk') basePrice += 6000;
            if (selectedMilk.value === 'Almond Milk') basePrice += 8000;
        }

        if (document.getElementById('extraShot').checked) {
            basePrice += 5000;
        }
    }

    const qty = parseInt(document.getElementById('modalQty').textContent);
    const total = basePrice * qty;

    document.getElementById('modalTotalPrice').textContent = `Rp ${total.toLocaleString('id-ID')}`;
}

function addModalToCart(e) {
    e.preventDefault();
    if (!currentSelectedProduct) return;

    const sizeElem = document.querySelector('input[name="size"]:checked');
    const size = sizeElem ? sizeElem.value : 'Regular';
    const sizePrice = sizeElem ? parseInt(sizeElem.dataset.price || 0) : 0;

    let milk = 'Standard';
    let milkPrice = 0;
    if (currentSelectedProduct.isDrink) {
        const milkElem = document.querySelector('input[name="milk"]:checked');
        if (milkElem) {
            milk = milkElem.value;
            if (milk === 'Oat Milk') milkPrice = 6000;
            if (milk === 'Almond Milk') milkPrice = 8000;
        }
    }

    const sweetness = currentSelectedProduct.isDrink ? document.getElementById('modalSweetness').value : '-';
    const ice = currentSelectedProduct.isDrink ? document.getElementById('modalIce').value : '-';
    const hasExtraShot = currentSelectedProduct.isDrink && document.getElementById('extraShot').checked;

    let unitPrice = currentSelectedProduct.price + sizePrice + milkPrice + (hasExtraShot ? 5000 : 0);
    const qty = parseInt(document.getElementById('modalQty').textContent);

    const cartItem = {
        cartId: Date.now().toString(),
        id: currentSelectedProduct.id,
        name: currentSelectedProduct.name,
        image: currentSelectedProduct.image,
        size: size,
        milk: milk,
        sweetness: sweetness,
        ice: ice,
        hasExtraShot: hasExtraShot,
        unitPrice: unitPrice,
        qty: qty,
        isDrink: currentSelectedProduct.isDrink
    };

    cart.push(cartItem);
    updateCartUI();
    closeProductModal();
    showToast(`${currentSelectedProduct.name} telah ditambahkan ke keranjang!`);
}

// --- CART DRAWER MANAGEMENT ---
function toggleCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    drawer.classList.toggle('hidden');
}

function updateCartUI() {
    const container = document.getElementById('cartItemsContainer');
    const countBadge = document.getElementById('cartCountBadge');
    container.innerHTML = '';

    let subtotal = 0;
    let totalItems = 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-12 text-coffeebrown">
                <i class="fa-solid fa-basket-shopping text-4xl mb-3 text-caramel/40"></i>
                <p class="text-sm font-semibold">Keranjang Anda Masih Kosong</p>
                <p class="text-xs text-coffeebrown/70 mt-1">Pilih menu favoritmu dan tambahkan ke sini.</p>
            </div>
        `;
    } else {
        cart.forEach(item => {
            const itemTotal = item.unitPrice * item.qty;
            subtotal += itemTotal;
            totalItems += item.qty;

            let optionsSummary = [];
            if (item.isDrink) {
                optionsSummary.push(`Ukuran: ${item.size}`);
                if (item.milk !== 'Standard') optionsSummary.push(item.milk);
                optionsSummary.push(item.sweetness.split(' ')[0]);
                if (item.hasExtraShot) optionsSummary.push('+Extra Shot');
            } else {
                optionsSummary.push(`Ukuran: ${item.size}`);
            }

            const itemHTML = `
                <div class="bg-warmbg rounded-2xl p-3 border border-caramel/15 flex items-center space-x-3 relative">
                    <img src="${item.image}" alt="${item.name}" class="w-16 h-16 rounded-xl object-cover">
                    
                    <div class="flex-1 min-w-0">
                        <h4 class="font-bold text-xs text-espresso truncate">${item.name}</h4>
                        <p class="text-[10px] text-coffeebrown mt-0.5 truncate">${optionsSummary.join(' • ')}</p>
                        <span class="text-xs font-bold text-caramel mt-1 block">Rp ${itemTotal.toLocaleString('id-ID')}</span>
                    </div>

                    <div class="flex flex-col items-end space-y-2">
                        <button onclick="removeCartItem('${item.cartId}')" class="text-xs text-gray-400 hover:text-red-500">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                        <div class="flex items-center space-x-2 bg-white rounded-lg border border-caramel/20 px-2 py-0.5">
                            <button onclick="changeCartQty('${item.cartId}', -1)" class="text-xs font-bold text-espresso">-</button>
                            <span class="text-xs font-semibold px-1 text-espresso">${item.qty}</span>
                            <button onclick="changeCartQty('${item.cartId}', 1)" class="text-xs font-bold text-espresso">+</button>
                        </div>
                    </div>
                </div>
            `;
            container.insertAdjacentHTML('beforeend', itemHTML);
        });
    }

    const tax = subtotal * 0.10;
    const grandTotal = subtotal + tax;

    countBadge.textContent = totalItems;
    document.getElementById('cartSubtotal').textContent = `Rp ${subtotal.toLocaleString('id-ID')}`;
    document.getElementById('cartTax').textContent = `Rp ${tax.toLocaleString('id-ID')}`;
    document.getElementById('cartTotal').textContent = `Rp ${grandTotal.toLocaleString('id-ID')}`;
}

function changeCartQty(cartId, delta) {
    const item = cart.find(i => i.cartId === cartId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) {
            cart = cart.filter(i => i.cartId !== cartId);
        }
        updateCartUI();
    }
}

function removeCartItem(cartId) {
    cart = cart.filter(i => i.cartId !== cartId);
    updateCartUI();
}

// --- CHECKOUT SIMULATION ---
function openCheckoutModal() {
    if (cart.length === 0) {
        showToast('Keranjang Anda masih kosong!');
        return;
    }

    const summaryContainer = document.getElementById('checkoutSummary');
    summaryContainer.innerHTML = '';

    let subtotal = 0;
    cart.forEach(item => {
        const total = item.unitPrice * item.qty;
        subtotal += total;
        summaryContainer.innerHTML += `
            <div class="flex justify-between items-center text-espresso">
                <div>
                    <span class="font-semibold">${item.name} (x${item.qty})</span>
                    <span class="block text-[10px] text-coffeebrown">${item.size} ${item.isDrink ? '| ' + item.sweetness : ''}</span>
                </div>
                <span class="font-bold">Rp ${total.toLocaleString('id-ID')}</span>
            </div>
        `;
    });

    const tax = subtotal * 0.10;
    const grandTotal = subtotal + tax;

    summaryContainer.innerHTML += `
        <div class="pt-2 border-t border-caramel/20 space-y-1">
            <div class="flex justify-between text-coffeebrown">
                <span>Pajak (10%)</span>
                <span>Rp ${tax.toLocaleString('id-ID')}</span>
            </div>
            <div class="flex justify-between font-bold text-espresso text-sm pt-1">
                <span>Total Pembayaran</span>
                <span class="text-caramel">Rp ${grandTotal.toLocaleString('id-ID')}</span>
            </div>
        </div>
    `;

    document.getElementById('checkoutModal').classList.remove('hidden');
}

function closeCheckoutModal() {
    document.getElementById('checkoutModal').classList.add('hidden');
}

function processCheckout() {
    const orderType = document.getElementById('orderType').value;
    closeCheckoutModal();
    toggleCartDrawer();

    cart = [];
    updateCartUI();

    showToast(`Pesanan berhasil dikirim (${orderType})! Mohon tunggu panggilan.`);
}

// --- TOAST NOTIFICATION ---
function showToast(msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastMsg').textContent = msg;
    toast.classList.remove('hidden');

    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}