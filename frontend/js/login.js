
const API_URL = "https://fitzone-fitness-gym-management-system.onrender.com";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }

    const loginData = {
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch(
            `${API_URL}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(loginData)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || "Login failed");
        }

        localStorage.setItem("access_token", result.access_token);
        localStorage.setItem("full_name", result.full_name);

        alert("Welcome back, " + result.full_name + "!");

        window.location.href = "dashboard.html";

    } catch (error) {
        alert(error.message || "Unable to connect to server.");
        console.error(error);
    }
});
