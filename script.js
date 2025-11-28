document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "kienfusin" && pass === "09105530116") {
        window.location.href = "home.html";
    } else {
        alert("Incorrect username or password!");
    }
});