const USER_KEY = "merishop-user";

// Kaun logged in hai?
function userLo() {
    return JSON.parse(localStorage.getItem(USER_KEY));
}

// Pehra: sahi role nahi to login pe bhejo
function pehra(chahiyeRole, loginPath) {
    let user = userLo();
    if (!user || user.role !== chahiyeRole) {
        window.location.href = loginPath;
        return null;
    }
    return user;
}

// Logout
function logout() {
    localStorage.removeItem(USER_KEY);
}