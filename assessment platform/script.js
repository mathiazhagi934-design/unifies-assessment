function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const role = document.getElementById("loginRole").value;

    if (!role) {
        alert("Please select role");
        return;
    }

    alert("Login Successful 🎉");
}

function signup() {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;
    const role = document.getElementById("signupRole").value;

    if (!role) {
        alert("Please select role");
        return;
    }

    alert("Account Created Successfully 🎉");
    window.location.href = "login.html";
}
function resetPassword() {
    const email = document.getElementById("resetEmail").value;

    if (!email) {
        alert("Please enter your email");
        return;
    }

    alert("Reset link sent to " + email + " 📩");

    window.location.href = "login.html";
}