
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];


const products = {
    hits: [
        { name: 'FENDER STRATOCASTER', price: 89000, image: 'images/guitars.png' },
        { name: 'GIBSON LES PAUL', price: 125000, image: 'images/Рисунок2.png' },
        { name: 'ROLAND JUPITER 8', price: 210000, image: 'images/Рисунок3.png' },
        { name: 'MARSHALL JCM800', price: 95000, image: 'images/Рисунок4.png' },
        { name: 'SHURE SM7B', price: 42000, image: 'images/Рисунок5.png' },
        { name: 'MOOG MINIMOOG', price: 180000, image: 'images/Рисунок6.png' }
    ],
    newArrivals: [
        { name: 'PRS CUSTOM 24 SE', price: 112000, image: 'images/Рисунок7.png' },
        { name: 'ARTURIA POLYBRUTE', price: 165000, image: 'images/Рисунок8.png' },
        { name: 'FENDER BASSMAN 59', price: 135000, image: 'images/Рисунок9.png' },
        { name: 'NEUMANN TLM 102', price: 78000, image: 'images/Рисунок10.png' },
        { name: 'ROLAND VAD706', price: 420000, image: 'images/Рисунок11.png' },
        { name: 'UNIVERSAL AUDIO APOLLO X', price: 195000, image: 'images/Рисунок12.png' },
        { name: 'VONGON ULTIMATE SHADOW', price: 85000, image: 'images/Рисунок13.png' }
    ],
    guitars: [
        { name: 'FENDER STRATOCASTER', price: 89000, image: 'images/Рисунок14.png' },
        { name: 'GIBSON LES PAUL', price: 125000, image: 'images/Рисунок15.png' },
        { name: 'FENDER TELEGCASTER', price: 92000, image: 'images/Рисунок16.png' },
        { name: 'GIBSON SG', price: 118000, image: 'images/Рисунок17.png' },
        { name: 'PRS CUSTOM 24', price: 145000, image: 'images/Рисунок18.png' },
        { name: 'FENDER JAZZMASTER', price: 135000, image: 'images/Рисунок19.png' }
    ],
    synths: [
        { name: 'MOOG MINIMOOG', price: 180000, image: 'images/Рисунок20.png' },
        { name: 'SEQUENTIAL PROPHET 6', price: 195000, image: 'images/Рисунок21.png' },
        { name: 'ROLAND JUPITER 8', price: 210000, image: 'images/Рисунок22.png' },
        { name: 'KORG MS-20', price: 85000, image: 'images/Рисунок23.png' },
        { name: 'ARTURIA POLYBRUTE', price: 165000, image: 'images/Рисунок24.png' },
        { name: 'YAMAHA DX7', price: 75000, image: 'images/Рисунок25.png' }
    ],
    amps: [
        { name: 'FENDER TWIN REVERB', price: 135000, image: 'images/Рисунок26.png' },
        { name: 'MARSHALL JCM800', price: 95000, image: 'images/Рисунок27.png' },
        { name: 'VOX AC30', price: 88000, image: 'images/Рисунок28.png' },
        { name: 'ORANGE ROCKER 32', price: 72000, image: 'images/Рисунок29.png' },
        { name: 'FENDER BASSMAN', price: 125000, image: 'images/Рисунок30.png' },
        { name: 'MESA BOOGIE MARK V', price: 210000, image: 'images/Рисунок31.png' }
    ],
    mics: [
        { name: 'SHURE SM58', price: 12000, image: 'images/Рисунок32.png' },
        { name: 'SHURE SM57', price: 11000, image: 'images/Рисунок33.png' },
        { name: 'NEUMANN U87', price: 320000, image: 'images/Рисунок34.png' },
        { name: 'AKG C414', price: 95000, image: 'images/Рисунок35.png' },
        { name: 'RODE NT1-A', price: 22000, image: 'images/Рисунок36.png' },
        { name: 'ELECTRO-VOICE RE20', price: 48000, image: 'images/Рисунок37.png' }
    ],
    drums: [
        { name: 'LUDWIG SNARE 14x6', price: 35000, image: 'images/Рисунок38.png' },
        { name: 'PEARL BASS KICK 22', price: 42000, image: 'images/Рисунок39.png' },
        { name: 'ZILDJIAN HIHAT 14', price: 28000, image: 'images/Рисунок40.png' },
        { name: 'SABIAN RIDE 20', price: 32000, image: 'images/Рисунок41.png' },
        { name: 'DW TOM SET', price: 55000, image: 'images/Рисунок42.png' },
        { name: 'ROLAND V-DRUM', price: 280000, image: 'images/Рисунок43.png' }
    ],
    studio: [
        { name: 'FOCUSRITE INTERFACE', price: 28000, image: 'images/Рисунок44.png' },
        { name: 'UNIVERSAL AUDIO APOLLO', price: 195000, image: 'images/Рисунок45.png' },
        { name: 'AD/DA CONVERTER', price: 120000, image: 'images/Рисунок46.png' },
        { name: 'NEVE PREAMP', price: 350000, image: 'images/Рисунок47.png' },
        { name: 'DANGEROUS COMPRESSOR', price: 250000, image: 'images/Рисунок48.png' },
        { name: 'GENELEK MONITORS', price: 210000, image: 'images/Рисунок49.png' }
    ],
    accessories: [
        { name: 'MIC STAND', price: 4500, image: 'images/Рисунок50.png' },
        { name: 'POP FILTER', price: 1800, image: 'images/Рисунок51.png' },
        { name: 'SHOCK MOUNT', price: 3200, image: 'images/Рисунок52.png' },
        { name: 'XLR CABLES', price: 1500, image: 'images/Рисунок53.png' },
        { name: 'GUITAR PICKS', price: 300, image: 'images/Рисунок54.png' },
        { name: 'DRUM STICKS', price: 1200, image: 'images/Рисунок55.png' }
    ]
};


function renderProductCard(p) {
    return `
        <div class="product-card" onclick="location.href='product.html?product=${encodeURIComponent(p.name)}&price=${p.price}&image=${encodeURIComponent(p.image)}'">
            <div class="product-image" style="background-image: url('${p.image}');"></div>
            <div class="product-name">${p.name}</div>
            <div class="product-price">${p.price.toLocaleString('ru-RU')} ₽</div>
        </div>
    `;
}


function renderHeader() {
    const count = cart.reduce((s, i) => s + i.quantity, 0);
    const h = document.getElementById('headerRight');
    if (!h) return;

    if (currentUser) {
        h.innerHTML = `
            <div class="cart-icon" onclick="location.href='cart.html'">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1 1 0 01-1.119-1.243l1.264-12A1 1 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"/>
                </svg>
                <span>${count}</span>
            </div>
            <div class="user-icon" onclick="toggleLogout(event)">👤</div>
            <div class="logout-menu" onclick="logout()">Выйти</div>
        `;
    } else {
        h.innerHTML = `
            <div class="cart-icon" onclick="location.href='cart.html'">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1 1 0 01-1.119-1.243l1.264-12A1 1 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007z"/>
                </svg>
                <span>${count}</span>
            </div>
            <a class="login-link" onclick="location.href='login.html'">ВХОД</a>
        `;
    }
}

window.toggleLogout = function (e) {
    e.stopPropagation();
    const menu = document.querySelector('.logout-menu');
    if (menu) {
        menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
    }
};

window.logout = function () {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    window.location.href = 'catalog.html';
};