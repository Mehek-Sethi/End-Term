
// ExamGuard Login Module

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const role = document.getElementById("role").value;
        const message = document.getElementById("message");

        if (!email || !password || !role) {
            message.textContent = "Please enter all login details.";
            message.style.color = "red";
            return;
        }

        // Demo navigation only. Real authentication needs backend.
        const dashboardRoutes = {
            ADMIN: "admin/dashboard.html",
            CANDIDATE: "candidate/dashboard.html",
            PROCTOR: "proctor/dashboard.html"
        };

        message.textContent = "Opening your dashboard...";
        message.style.color = "green";

        window.location.href = dashboardRoutes[role];
    });
}
