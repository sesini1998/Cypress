document
.getElementById("login-btn")
.addEventListener("click", () => {

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    if (
        email === "admin@test.com" &&
        password === "Password123"
    ) {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("error").innerText =
            "Invalid email or password";
    }

});
