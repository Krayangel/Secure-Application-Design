const API_BASE = (window.APP_CONFIG && window.APP_CONFIG.API_BASE_URL) || "";

const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

function showMessage(text, ok) {
    message.textContent = text;
    message.className = ok ? "message success" : "message error";
}

async function postJson(path, data) {
    const response = await fetch(`${API_BASE}${path}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    });

    const json = await response.json();
    return { response, json };
}

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("regUser").value.trim();
    const password = document.getElementById("regPass").value;

    if (!username || !password) {
        showMessage("Error", false);
        return;
    }

    try {
        await postJson("/api/auth/register", { username, password });
        showMessage("Successful", true);
        registerForm.reset();
    } catch (err) {
        showMessage("Error", false);
    }
});

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const username = document.getElementById("logUser").value.trim();
    const password = document.getElementById("logPass").value;

    if (!username || !password) {
        showMessage("Error", false);
        return;
    }

    try {
        const { json } = await postJson("/api/auth/login", { username, password });
        showMessage(json.authenticated ? "Successful" : "Error", !!json.authenticated);
    } catch (err) {
        showMessage("Error", false);
    }
});
