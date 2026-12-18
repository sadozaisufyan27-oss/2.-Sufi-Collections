const accountForm = document.getElementById("accountForm");
const message = document.getElementById("message");

accountForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = Number(document.getElementById("mobile").value.trim());
    const city = document.getElementById("city").value.trim();
    const address = document.getElementById("address").value.trim();

    message.textContent = "Creating your account...";
    message.style.color = "black";

    try {
        const response = await fetch("http://localhost:5000/api/customers/account", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                fullName,
                email,
                mobile,
                city,
                address
            })
        });

        const data = await response.json();

        if (response.ok) {
            message.textContent = "Account created successfully!";
            message.style.color = "green";

            setTimeout(() => {
                window.location.href = "home.html";
            }, 1000);
        } else {
            message.textContent = data.message;
            message.style.color = "red";
        }

    } catch (error) {
        message.textContent = "Server connection failed.";
        message.style.color = "red";
    }
});