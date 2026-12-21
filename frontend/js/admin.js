const API_URL = "https://fitzone-fitness-gym-management-system.onrender.com";

const token = localStorage.getItem("admin_token");

let allMembers = [];

if (!token) {
    window.location.href = "admin-login.html";
} else {
    loadMembers();
}

// Load all members
async function loadMembers() {
    try {
        const response = await fetch(`${API_URL}/members`, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!response.ok) {
            throw new Error("Unable to load members");
        }

        allMembers = await response.json();

        displayMembers(allMembers);
        updateStats(allMembers);

    } catch (error) {
        console.error(error);
        alert("Failed to load members");
    }
}

// Display members
function displayMembers(members) {
    const table = document.getElementById("membersTable");
    table.innerHTML = "";

    members.forEach(member => {
        const row = document.createElement("tr");

        const values = [
            member.id,
            member.full_name,
            member.email,
            member.phone,
            member.membership_plan
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value ?? "";
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        // Edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "btn btn-warning btn-sm me-2";

        editButton.addEventListener("click", () => {
            openEditModal(member);
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "btn btn-danger btn-sm";

        deleteButton.addEventListener("click", () => {
            deleteMember(member.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

// Update dashboard statistics
function updateStats(members) {
    document.getElementById("totalMembers").textContent =
        members.length;

    const plans = new Set(
        members.map(member => member.membership_plan)
    );

    document.getElementById("totalPlans").textContent =
        plans.size;

    document.getElementById("activeMembers").textContent =
        members.length;
}

// Open edit modal
function openEditModal(member) {
    document.getElementById("editMemberId").value = member.id;
    document.getElementById("editName").value = member.full_name;
    document.getElementById("editEmail").value = member.email;
    document.getElementById("editPhone").value = member.phone;
    document.getElementById("editPlan").value = member.membership_plan;

    const modal = bootstrap.Modal.getOrCreateInstance(
        document.getElementById("editMemberModal")
    );

    modal.show();
}

// Update member
document.getElementById("editMemberForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();

        const memberId =
            document.getElementById("editMemberId").value;

        const updatedMember = {
            full_name: document.getElementById("editName").value,
            email: document.getElementById("editEmail").value,
            phone: document.getElementById("editPhone").value,
            membership_plan: document.getElementById("editPlan").value
        };
        console.log("Selected Plan:", document.getElementById("editPlan").value);
        console.log("Sending Data:", updatedMember);
        try {
            const response = await fetch(
                `${API_URL}/members/${memberId}`,
                {
                    method: "PUT",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(updatedMember)
                }
            );

            const result = await response.json();

            if (!response.ok) {
                alert(result.detail || "Update failed");
                return;
            }

            alert("Member updated successfully!");

            bootstrap.Modal.getInstance(
                document.getElementById("editMemberModal")
            ).hide();

            loadMembers();

        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        }
    });

// Delete member
async function deleteMember(memberId) {
    if (!confirm("Are you sure you want to delete this member?")) {
        return;
    }

    try {
        const response = await fetch(
            `${API_URL}/members/${memberId}`,
            {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        alert("Member deleted successfully!");
        loadMembers();

    } catch (error) {
        console.error(error);
        alert("Unable to delete member");
    }
}

// Search members
document.getElementById("memberSearch")
    .addEventListener("input", function () {

        const searchValue = this.value.toLowerCase();

        const filteredMembers = allMembers.filter(member =>
            member.full_name.toLowerCase().includes(searchValue) ||
            member.email.toLowerCase().includes(searchValue)
        );

        displayMembers(filteredMembers);
    });

// Admin logout
document.getElementById("adminLogout")
    .addEventListener("click", function () {

        localStorage.removeItem("admin_token");
        localStorage.removeItem("admin_name");

        window.location.href = "admin-login.html";
    });
