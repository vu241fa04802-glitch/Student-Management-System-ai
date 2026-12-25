// Demo-only login. For real student data, use server-side authentication.
document.getElementById("loginForm").addEventListener("submit", function (event) {
    event.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    if (username === "admin" && password === "admin123") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainSystem").style.display = "block";
        document.getElementById("loginError").textContent = "";
        if (typeof refreshAll === "function") refreshAll();
    } else {
        document.getElementById("loginError").textContent = "Invalid username or password.";
    }
});

function logout() {
    document.getElementById("mainSystem").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
    document.getElementById("loginForm").reset();
}
