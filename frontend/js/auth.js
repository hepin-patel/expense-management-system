const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

function saveSession(data) {
    localStorage.setItem("token", data.access_token);
    localStorage.setItem("user", JSON.stringify(data.user));
    window.location.href = "index.html";
}

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        try {
            const data = await api("/auth/login", "POST", {
                email: document.getElementById("email").value.trim(),
                password: document.getElementById("password").value
            });
            saveSession(data);
        } catch (err) {
            showAlert(err.message);
        }
    });
}

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const password = document.getElementById("password").value;
        if (password !== document.getElementById("confirmPassword").value) {
            showAlert("Passwords do not match");
            return;
        }

        const user = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            password: password
        };

        try {
            await api("/auth/register", "POST", user);
            // log in right after signing up
            const data = await api("/auth/login", "POST", user);
            saveSession(data);
        } catch (err) {
            showAlert(err.message);
        }
    });
}
