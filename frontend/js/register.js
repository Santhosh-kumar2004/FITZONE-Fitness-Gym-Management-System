
const API_URL = "https://fitzone-fitness-gym-management-system.onrender.com";

const registerForm = document.getElementById("registrationForm");

registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (!registerForm.checkValidity()) {
        registerForm.reportValidity();
        return;
    }

    const memberData = {
        full_name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        date_of_birth: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        fitness_goal: document.getElementById("goal").value,
        membership_plan: document.querySelector('input[name="plan"]:checked').value,
        password: document.getElementById("password").value
    };

    try {
        const response = await fetch(`${API_URL}/members/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(memberData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.detail || "Registration failed");
        }

        alert("Registration successful! Welcome to FITZONE.");

        registerForm.reset();

        console.log("Registered member:", result);

    } catch (error) {
        alert(error.message || "Unable to connect to server.");
        console.error(error);
    }
});
