const API_URL = "http://127.0.0.1:8000/api";

const CATEGORIES = ["Food", "Travel", "Rent", "Shopping", "Bills", "Health", "Other"];

async function api(path, method = "GET", body = null) {
    const headers = { "Content-Type": "application/json" };
    const token = localStorage.getItem("token");
    if (token) {
        headers["Authorization"] = "Bearer " + token;
    }

    const res = await fetch(API_URL + path, {
        method: method,
        headers: headers,
        body: body ? JSON.stringify(body) : null
    });

    // session expired (a wrong password on login also gives 401, so skip that one)
    if (res.status === 401 && path !== "/auth/login") {
        logout();
        return;
    }

    if (res.status === 204) return null;

    const data = await res.json();
    if (!res.ok) {
        // FastAPI sends a list in "detail" for validation errors
        const msg = Array.isArray(data.detail) ? data.detail[0].msg : data.detail;
        throw new Error(msg || "Something went wrong");
    }
    return data;
}

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

function formatMoney(amount) {
    return "₹" + Number(amount).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function formatDate(value) {
    return new Date(value + "T00:00:00").toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric"
    });
}

// local date as YYYY-MM-DD (toISOString would give UTC date)
function today() {
    const d = new Date();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${month}-${day}`;
}

// stops user input from being treated as HTML
function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function showAlert(message, type = "danger") {
    const box = document.getElementById("alertBox");
    box.textContent = message;
    box.className = `alert alert-${type}`;
}

// run on pages that need a logged in user
function requireLogin() {
    if (!localStorage.getItem("token")) {
        window.location.href = "login.html";
        return;
    }
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    document.getElementById("userName").textContent = user.name || "User";
    document.getElementById("logoutBtn").addEventListener("click", logout);
}
