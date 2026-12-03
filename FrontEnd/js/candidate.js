
console.log("ExamGuard Candidate module loaded");

// ----------------------------------
// DASHBOARD NAVIGATION
// ----------------------------------

const menuLinks = document.querySelectorAll("[data-view]");
const views = document.querySelectorAll(".candidate-view");

const pageTitle = document.getElementById("pageTitle");
const pageSubtitle = document.getElementById("pageSubtitle");

const viewDetails = {
    dashboard: {
        title: "My Dashboard",
        subtitle: "Welcome back! Check your upcoming examinations."
    },
    examinations: {
        title: "My Examinations",
        subtitle: "View and access your assigned examinations."
    },
    results: {
        title: "My Results",
        subtitle: "Check your submitted examination results."
    }
};

menuLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const selectedView = this.dataset.view;

        views.forEach(view => {
            view.hidden = true;
        });

        const targetView = document.getElementById(selectedView + "View");

        if (targetView) {
            targetView.hidden = false;
        }

        menuLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        if (viewDetails[selectedView]) {
            pageTitle.textContent = viewDetails[selectedView].title;
            pageSubtitle.textContent = viewDetails[selectedView].subtitle;
        }
    });
});

// ----------------------------------
// START EXAM FROM DASHBOARD
// ----------------------------------

document.querySelectorAll("[data-start-exam]").forEach(button => {
    button.addEventListener("click", function () {
        localStorage.setItem("examguard_selected_exam", "Data Structures");
        window.location.href = "exam.html";
    });
});

// ----------------------------------
// UPDATE DASHBOARD AFTER SUBMISSION
// ----------------------------------

function updateCandidateDashboard() {
    const completed = localStorage.getItem("examguard_exam_completed") === "true";

    const upcomingCount = document.getElementById("upcomingCount");
    const completedCount = document.getElementById("completedCount");
    const newResultRow = document.getElementById("newResultRow");

    if (completed) {
        if (upcomingCount) {
            upcomingCount.textContent = "02";
        }

        if (completedCount) {
            completedCount.textContent = "04";
        }

        if (newResultRow) {
            newResultRow.hidden = false;
        }
    }
}

updateCandidateDashboard();

// ----------------------------------
// EXAM PAGE FUNCTIONALITY
// ----------------------------------

const startButton = document.getElementById("startExam");
const examNotice = document.getElementById("examNotice");
const examWorkspace = document.getElementById("examWorkspace");
const examResult = document.getElementById("examResult");
const questionForm = document.getElementById("questionForm");
const timerDisplay = document.getElementById("timer");
const answerCount = document.getElementById("answerCount");

let timeLeft = 60 * 60;
let timerInterval;
let examSubmitted = false;

// Display selected exam name if the element exists
const selectedExam = localStorage.getItem("examguard_selected_exam");
const examTitle = document.getElementById("examTitle");

if (examTitle && selectedExam) {
    examTitle.textContent = selectedExam;
}

// Start the examination
if (startButton) {
    startButton.addEventListener("click", function () {
        if (examNotice) {
            examNotice.hidden = true;
        }

        if (examWorkspace) {
            examWorkspace.hidden = false;
        }

        if (timerDisplay) {
            timerDisplay.textContent = "60:00";
        }

        timerInterval = setInterval(function () {
            timeLeft--;

            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;

            if (timerDisplay) {
                timerDisplay.textContent =
                    String(minutes).padStart(2, "0") + ":" +
                    String(seconds).padStart(2, "0");
            }

            if (timeLeft <= 0) {
                submitExam();
            }
        }, 1000);
    });
}

// Count answered questions
if (questionForm) {
    questionForm.addEventListener("change", function () {
        const answered = new Set(
            Array.from(
                questionForm.querySelectorAll('input[type="radio"]:checked')
            ).map(input => input.name)
        ).size;

        if (answerCount) {
            answerCount.textContent = answered + " of 3 questions answered";
        }
    });

    questionForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (confirm("Are you sure you want to submit the examination?")) {
            submitExam();
        }
    });
}

// Submit examination

function submitExam() {
    if (examSubmitted) {
        return;
    }

    examSubmitted = true;

    clearInterval(timerInterval);

    localStorage.setItem("examguard_exam_completed", "true");

    if (examWorkspace) {
        examWorkspace.hidden = true;
        examWorkspace.style.display = "none";
    }

    if (examNotice) {
        examNotice.hidden = true;
        examNotice.style.display = "none";
    }

    if (examResult) {
        examResult.hidden = false;
        examResult.style.display = "block";
    }

    console.log("Demo examination submitted successfully.");
}


// ----------------------------------
// BACK TO DASHBOARD
// ----------------------------------

document.querySelectorAll("[data-back-dashboard]").forEach(link => {
    link.addEventListener("click", function () {
        window.location.href = "dashboard.html";
    });
});
