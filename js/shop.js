// 1. Nakli DB: dukaan ke products
let products = [
    { id: "atta", naam: "Atta (5 kg)", daam: 250, stock: 5 },
    { id: "daal", naam: "Daal (5 kg)", daam: 250, stock: 15 },
    { id: "doodh", naam: "Doodh (1 Ltr)", daam: 80, stock: 25 },
    { id: "chawal", naam: "Chawal (5 kg)", daam: 400, stock: 0 },
    { id: "notebook", naam: "Notebook (1 piece)", daam: 30, stock: 50 },
    { id: "dahi", naam: "Dahi (500 g)", daam: 35, stock: 9 }
];

// 2. Stock ke hisaab se line
function stockLine(p) {
    if (p.stock === 0) {
        return `<p class="stock">Stock khatam</p>`;
    }
    if (p.stock < 10) {
        return `<p class="stock low">Sirf ${p.stock} bache!</p>`;
    }
    return `<p class="stock">Stock mein hai</p>`;
}

// 3. Products dikhao
function dikhao() {
    let cards = "";

    for (let p of products) {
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

    document.getElementById("product-grid").innerHTML = cards;
}


// 4. Cart mein daalo
function cartMeinDaalo(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let product = products.find(function (p) {
        return p.id === id;
    });

    let pehleSe = cart.find(function (item) {
        return item.id === id;
    });

    if (pehleSe) {
        pehleSe.stock = product.stock;
        if (pehleSe.kitna<product.stock){
            pehleSe.kitna = pehleSe.kitna + 1;
        } else {
            alert("Sirf " + product.stock + " hi bache hain!");
            return;
        }
        
    } else {
        cart.push({ id: product.id, naam: product.naam, daam: product.daam, kitna: 1, stock: product.stock });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    cartGinti();
}

// 5. Cart button pe ginti
function cartGinti() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let ginti = 0;
    for (let item of cart) {
        ginti = ginti + item.kitna;
    }
    document.getElementById("cart-btn").textContent = "Cart Dekho (" + ginti + ")";
}

dikhao();
cartGinti();