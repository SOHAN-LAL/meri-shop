let user = pehra("dukaandaar", "../login.html");

if (user) {
    document.getElementById("namaste").textContent = "Namaste " + user.naam;
}