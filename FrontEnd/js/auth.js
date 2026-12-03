
// ExamGuard Registration

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword =
            document.getElementById("confirmPassword").value;
        const role = document.getElementById("role").value;

        const message = document.getElementById("registerMessage");

        if (password !== confirmPassword) {
            message.textContent = "Passwords do not match.";
            message.style.color = "red";
            return;
        }

        if (password.length < 8) {
            message.textContent =
                "Password must contain at least 8 characters.";
            message.style.color = "red";
            return;
        }

        const userData = {
            name: name,
            email: email,
            password: password,
            role: role
        };

        console.log("Registration data ready:", {
            ...userData,
            password: "[hidden]"
        });

        message.textContent =
            "Registration form validated. Backend integration is pending.";

        message.style.color = "green";

        registerForm.reset();
    });
}
