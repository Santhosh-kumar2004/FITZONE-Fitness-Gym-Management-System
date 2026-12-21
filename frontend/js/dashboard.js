const API_URL = "https://fitzone-fitness-gym-management-system.onrender.com";
const token = localStorage.getItem("access_token");
const fullName = localStorage.getItem("full_name");

if (!token) {
    window.location.href = "login.html";
}

document.getElementById("userName").textContent =
    fullName || "Member";

document.getElementById("year").textContent =
    new Date().getFullYear();

document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("access_token");
    localStorage.removeItem("full_name");

    window.location.href = "login.html";
});


async function loadMemberProfile() {
    const token = localStorage.getItem("access_token");

    if (!token) {
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch(`${API_URL}/members/me`, {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (response.status === 401) {
            localStorage.removeItem("access_token");
            localStorage.removeItem("full_name");
            window.location.href = "login.html";
            return;
        }

        if (!response.ok) {
            throw new Error("Unable to load member details");
        }

        const member = await response.json();

        document.getElementById("userName").textContent =
            member.full_name;

        document.getElementById("profileEmail").textContent =
            member.email;

        document.getElementById("profilePhone").textContent =
            member.phone;

        document.getElementById("membershipPlan").textContent =
            member.membership_plan;

    } catch (error) {
        console.error("Dashboard error:", error);
        alert("Unable to load your profile. Please try again.");
    }
}

loadMemberProfile();