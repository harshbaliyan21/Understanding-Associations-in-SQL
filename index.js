const form = document.getElementById("bookingForm");
const userList = document.getElementById("userList");

// ADD USER
form.addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;

    try {
        const response = await fetch("http://localhost:3000/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, phone })
        });

        const data = await response.json();

        if (data.success) {
            form.reset();
            getUsers();
        }

    } catch (error) {
        console.log(error);
    }
});


// GET USERS
async function getUsers() {
    try {
        const response = await fetch("http://localhost:3000/users");
        const data = await response.json();

        userList.innerHTML = "";

        data.users.forEach(user => {
            const li = document.createElement("li");

            li.innerHTML = `
                ${user.name} - ${user.email} - ${user.phone}
                <button onclick="deleteUser(${user.id})">Delete</button>
            `;

            userList.appendChild(li);
        });

    } catch (error) {
        console.log(error);
    }
}


// DELETE USER
async function deleteUser(id) {
    try {
        await fetch(`http://localhost:3000/users/${id}`, {
            method: "DELETE"
        });

        getUsers();

    } catch (error) {
        console.log(error);
    }
}

window.addEventListener("DOMContentLoaded", getUsers);