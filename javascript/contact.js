document.addEventListener("DOMContentLoaded", () => {
    
    
    const btnLogin = document.getElementById("btn-login");
    const btnLogout = document.getElementById("btn-logout");
    const loginInputs = document.getElementById("login-inputs");
    const welcomeArea = document.getElementById("welcome-message");

    // verificarea sesiunii la incercare
    const checkLoginStatus = () => {
        const savedEmail = localStorage.getItem("user_email");
        if (savedEmail) {
            loginInputs.style.display = "none";
            welcomeArea.style.display = "block";
            document.getElementById("display-name").innerText = "Logged in as: " + savedEmail;
        } else {
            loginInputs.style.display = "block";
            welcomeArea.style.display = "none";
        }
    };

    //  login
    btnLogin.addEventListener("click", () => {
        // inputuri functionale
        const email = document.getElementById("user-email").value;
        const pass = document.getElementById("user-pass").value;

        // validare email cu expresii regulate (regex)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (emailPattern.test(email) && pass.length >= 4) {
            // salvare
            localStorage.setItem("user_email", email);
            checkLoginStatus();
        } else {
            alert("Please enter a valid email and a password of at least 4 characters.");
        }
    });

    // logout
    btnLogout.addEventListener("click", () => {
        localStorage.removeItem("user_email");
        checkLoginStatus();
    });

    // trimite mesaj
    document.getElementById("btn-send").addEventListener("click", () => {
        const message = document.getElementById("travel-text").value;
        if (message.trim().length > 10) {
            alert("Thank you! Your travel story has been sent successfully.");
            document.getElementById("travel-text").value = "";
        } else {
            alert("Please write a longer story before sending!");
        }
    });

    
    checkLoginStatus();
});