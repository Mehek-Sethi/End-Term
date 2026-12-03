
console.log("ExamGuard Admin module loaded");

// ----------------------------------
// ADMIN DASHBOARD NAVIGATION
// ----------------------------------

const adminMenuLinks = document.querySelectorAll("[data-admin-view]");
const adminViews = document.querySelectorAll(".admin-view");

const adminPageTitle = document.getElementById("adminPageTitle");
const adminPageSubtitle = document.getElementById("adminPageSubtitle");

const adminViewDetails = {
    dashboard: {
        title: "Admin Dashboard",
        subtitle: "Welcome back! Here's what's happening today."
    },
    examinations: {
        title: "Examinations",
        subtitle: "Manage and view all examinations."
    },
    candidates: {
        title: "Candidates",
        subtitle: "View registered candidate accounts."
    },
    proctors: {
        title: "Proctors",
        subtitle: "View and manage examination proctors."
    }
};

adminMenuLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const selectedView = this.dataset.adminView;

        adminViews.forEach(view => {
            view.hidden = true;
        });

        const targetView = document.getElementById(selectedView + "View");

        if (targetView) {
            targetView.hidden = false;
        }

        adminMenuLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        if (adminViewDetails[selectedView]) {
            adminPageTitle.textContent = adminViewDetails[selectedView].title;
            adminPageSubtitle.textContent = adminViewDetails[selectedView].subtitle;
        }
    });
});

// ----------------------------------
// CREATE EXAM FORM
// ----------------------------------

const examForm = document.getElementById("examForm");

if (examForm) {
    examForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const examData = {
            examName: document.getElementById("examName").value,
            subject: document.getElementById("subject").value,
            description: document.getElementById("description").value,
            examDate: document.getElementById("examDate").value,
            examTime: document.getElementById("examTime").value,
            duration: document.getElementById("duration").value,
            totalMarks: document.getElementById("totalMarks").value,
            candidates: document.getElementById("candidates").value,
            status: document.getElementById("status").value
        };

        console.log("Exam Details:", examData);

        const examMessage = document.getElementById("examMessage");

        if (examMessage) {
            examMessage.textContent =
                "Exam details captured successfully! Backend integration is pending.";
            examMessage.style.color = "green";
        }

        examForm.reset();
    });
}
