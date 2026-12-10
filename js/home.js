let chuniCategory = "Sab";
let khoj = "";

// 2. "Kirana, Dairy +1" banana
function categoryText(cats) {
    if (cats.length > 2) {
        return cats[0] + ", " + cats[1] + " +" + (cats.length - 2);
    }
    return cats.join(", ");
}

// 3. Dukaanein dikhao
function dikhao() {
    let dikhneWali = shops.filter(function (s) {
        let categorySahi = chuniCategory === "Sab" || s.categories.includes(chuniCategory);
        let naamSahi = s.naam.toLowerCase().includes(khoj.toLowerCase());
        return categorySahi && naamSahi;
    });

    let rows = "";
    for (let s of dikhneWali) {
        let status = `<p class="status khuli">Khuli</p>`;
        if (!s.khuli) {
            status = `<p class="status band">Band</p>`;
        }

        rows = rows + `
            <li>
                <a href="shop.html?id=${s.id}">
                    <h3>${s.naam}</h3>
                    <p>${categoryText(s.categories)} - ${s.jagah}</p>
                    ${status}
                </a>
            </li>`;
    }

    if (dikhneWali.length === 0) {
        rows = `<li><p>Koi dukaan nahi mili. Kuch aur dhoondho.</p></li>`;
    }

    document.getElementById("shop-list").innerHTML = rows;

    // Ginti khud karo
    let khuli = shops.filter(function (s) {
        return s.khuli;
    });
    document.getElementById("ginti").textContent =
        shops.length + " dukaanein online, " + khuli.length + " abhi khuli hain";
}

// 4. Category button
function categoryChuno(category, button) {
    chuniCategory = category;

    let saareButton = document.querySelectorAll(".categories button");
    for (let b of saareButton) {
        b.classList.remove("active");
    }
    button.classList.add("active");

    dikhao();
}

// 5. Search
function khojo(text) {
    khoj = text;
    dikhao();
}

dikhao();