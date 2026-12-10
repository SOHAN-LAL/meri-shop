

const CART_KEY = "merishop-cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

if (!Array.isArray(cart)) {
    cart = [];
}


function dikhao() {
    let orderSection = document.getElementById("order-section");
    let cartDukaan = document.getElementById("cart-dukaan");
    let back = document.getElementById("back-link");

    if (cart.length === 0) {
        document.getElementById("cart-body").innerHTML = `
        <tr>
            <td colspan="4">Cart khaali hai. <a href="index.html">Dukaan chuno</a></td>
        </tr>`;
        document.getElementById("total").textContent = "₹0";
        orderSection.style.display = "none";

        cartDukaan.textContent = "";
        back.textContent = "← Saari dukaanein";
        back.href = "index.html";        
        return;
    }
     
    let shop = shops.find(function (s) {
        return s.id === cart[0].shopId;
    });

    if (shop) {
        cartDukaan.textContent = shop.naam + " se";
        back.textContent = "← " + shop.naam;
        back.href = "shop.html?id=" + shop.id;
    }    
    let rows = "";
    let total = 0;
    orderSection.style.display = "block";

    for (let item of cart) {
        let rakam = item.daam * item.kitna;
        total = total + rakam;

        rows = rows + `
            <tr>
                <td>${item.naam}<span class="sub">₹${item.daam} har ek</span></td>
                <td>
                    <div class="stepper">
                        <button type="button" onclick="ghatao('${item.id}')" aria-label="Kam karo">−</button>
                        <span>${item.kitna}</span>
                        <button type="button" onclick="badhao('${item.id}')" aria-label="Badhao">+</button>
                    </div>
                </td>
                <td>₹${rakam}</td>
                <td><button type="button" onclick="hatao('${item.id}')">Hatao</button></td>
            </tr>`;
    }

    document.getElementById("cart-body").innerHTML = rows;
    document.getElementById("total").textContent = "₹" + total;
}



function badhao(id) {
    let item = cart.find(function (i) {
        return i.id === id;
    });

    if (item.kitna < item.stock) {
        item.kitna = item.kitna + 1;
        save();
        dikhao();
    } else {
        alert("Sirf " + item.stock + " hi bache hain!");
    }
}

function ghatao(id) {
    let item = cart.find(function (i) {
        return i.id === id;
    });

    if (item.kitna > 1) {
        item.kitna = item.kitna - 1;
        save();
        dikhao();
    } else {
        hatao(id);
    }
}

function hatao(id) {
    cart = cart.filter(function (item) {
        return item.id !== id;
    });
    save();
    dikhao();
}




function save() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

dikhao();