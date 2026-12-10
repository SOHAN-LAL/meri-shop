const CART_KEY = "merishop-cart";
// URL se dukaan ki id padho: shop.html?id=gupta-dairy
let params = new URLSearchParams(window.location.search);
let shopId = params.get("id");

let shop = shops.find(function (s) {
    return s.id === shopId;
});

function cartLo() {
    let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    if (!Array.isArray(cart)) {
        cart = [];
    }
    return cart;
}

function stockLine(p) {
    if (p.stock === 0) {
        return `<p class="stock">Stock khatam</p>`;
    }
    if (p.stock < 10) {
        return `<p class="stock low">Sirf ${p.stock} bache!</p>`;
    }
    return `<p class="stock">Stock mein hai</p>`;
}

function dikhao() {
    if (!shop) {
        document.querySelector("main").innerHTML =
            `<h1>Dukaan nahi mili</h1><p><a href="index.html">Saari dukaanein dekho</a></p>`;
        return;
    }

    document.title = shop.naam + " - merishop";
    document.getElementById("shop-naam").textContent = shop.naam;
    document.getElementById("shop-categories").textContent = shop.categories.join(", ");
    document.getElementById("shop-jagah").textContent = shop.jagah;

    let status = document.getElementById("shop-status");
    status.textContent = shop.khuli ? "Khuli" : "Band";
    status.className = shop.khuli ? "status khuli" : "status band";

    let dukaanKaSaaman = products.filter(function (p) {
        return p.shopId === shopId;
    });

    let cards = "";
    for (let p of dukaanKaSaaman) {
        let button = `<button type="button" onclick="cartMeinDaalo('${p.id}')">Cart mein daalo</button>`;
        if (p.stock === 0) {
            button = `<button type="button" disabled>Khatam ho gaya</button>`;
        }

        cards = cards + `
            <li class="product">
                <h3>${p.naam}</h3>
                <p class="price">₹${p.daam}</p>
                ${stockLine(p)}
                ${button}
            </li>`;
    }


    if (dukaanKaSaaman.length === 0) {
        cards = `<li><p>Is dukaan ne abhi saaman nahi joda.</p></li>`;
    }

    document.getElementById("product-grid").innerHTML = cards;
}


function cartMeinDaalo(id) {
    let cart = cartLo();

    let product = products.find(function (p) {
        return p.id === id;
    });


    // Cart mein doosri dukaan ka saaman hai?
    if (cart.length > 0 && cart[0].shopId !== product.shopId) {
        let haan = confirm("Aapke cart mein doosri dukaan ka saaman hai. Use hata ke naya cart shuru karein?");
        if (haan) {
            cart = [];
        } else {
            return;
        }
    }    

    let pehleSe = cart.find(function (item) {
        return item.id === id;
    });

    if (pehleSe) {
        pehleSe.stock = product.stock;
        if (pehleSe.kitna < product.stock) {
            pehleSe.kitna = pehleSe.kitna + 1;
        } else {
            alert("Sirf " + product.stock + " hi bache hain!");
            return;
        }

    } else {
        cart.push({ id: product.id, shopId: product.shopId, naam: product.naam, daam: product.daam, kitna: 1, stock: product.stock });
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    cartGinti();
}


function cartGinti() {
    let cart = cartLo();
    let ginti = 0;
    for (let item of cart) {
        ginti = ginti + item.kitna;
    }
    document.getElementById("cart-btn").textContent = "Cart Dekho (" + ginti + ")";
}

dikhao();
cartGinti();