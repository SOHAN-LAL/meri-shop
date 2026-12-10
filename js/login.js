// 1. Password dikhao / chhupao
function passwordDikhao() {
    let input = document.getElementById("password");
    let button = document.getElementById("pw-btn");

    if (input.type === "password") {
        input.type = "text";
        button.textContent = "Chhupao";
    } else {
        input.type = "password";
        button.textContent = "Dikhao";
    }
}

// 2. Login button
function login(event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let error = document.getElementById("form-error");

    if (password.length < 6) {
        error.textContent = "Password kam se kam 6 akshar ka hona chahiye.";
        return;
    }

    error.textContent = "";
    // Part 2: yahan asli check hoga
    // alert("Sab sahi, " + email + "! Agle step mein yahan login hoga.");
    let user = users.find(function (u) {
        return u.email === email && u.password === password;
    });

    if (!user) {
        error.textContent = "Email ya password galat hai.";
        return;
    }

    // Password almaari mein NAHI rakhte, sirf zaroori jaankari
    localStorage.setItem(USER_KEY, JSON.stringify({
        naam: user.naam,
        role: user.role,
        shopId: user.shopId
    }));

    if (user.role === "admin") {
        window.location.href = "admin/requests.html";
    } else {
        window.location.href = "dukaandaar/dashboard.html";
    }    
}