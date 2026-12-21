const API_URL = "https://fitzone-fitness-gym-management-system.onrender.com";

document.getElementById("adminLoginForm").addEventListener("submit", async function(e) {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    message.style.color = "#c7f464";
    message.textContent = "Checking credentials...";

    try {
        const response = await fetch(`${API_URL}/admin/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.detail || "Login failed");
        }

        localStorage.setItem("admin_token", data.access_token);
        localStorage.setItem("admin_name", data.full_name);

        window.location.href = "admin.html";

    } catch (error) {
        message.style.color = "#ff7777";
        message.textContent = error.message;
    }

});
