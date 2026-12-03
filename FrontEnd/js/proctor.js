
// ExamGuard Proctor Module

console.log("ExamGuard Proctor Module Loaded");

// Flag Review Elements
const reviewPanel = document.getElementById("reviewPanel");
const reviewForm = document.getElementById("reviewForm");
const cancelReview = document.getElementById("cancelReview");

let selectedFlagId = null;

// Open Review Form
document.querySelectorAll(".review-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        selectedFlagId = this.dataset.flagId;

        if (!reviewPanel) return;

        document.getElementById("selectedFlag").textContent =
            "Flag ID: " + selectedFlagId;

        reviewPanel.hidden = false;

        document.getElementById("reviewStatus").value = "";
        document.getElementById("reviewNotes").value = "";
        document.getElementById("reviewMessage").textContent = "";

        reviewPanel.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Cancel Review
if (cancelReview) {
    cancelReview.addEventListener("click", function () {
        reviewPanel.hidden = true;
        selectedFlagId = null;
    });
}

// Save Review
if (reviewForm) {
    reviewForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const status = document.getElementById("reviewStatus").value;
        const notes = document.getElementById("reviewNotes").value.trim();
        const message = document.getElementById("reviewMessage");

        if (!status || !notes) {
            message.textContent = "Please complete all fields.";
            message.style.color = "red";
            return;
        }

        const reviewData = {
            flagId: selectedFlagId,
            status: status,
            notes: notes
        };

        console.log("Review submitted:", reviewData);

        const row = document.querySelector(
            '[data-flag-id="' + selectedFlagId + '"]'
        );

        if (row) {
            const statusCell = row.querySelector(".flag-status");
            const button = row.querySelector(".review-btn");

            statusCell.textContent =
                status === "REVIEWED" ? "Reviewed" : "Needs Follow-up";

            if (status === "REVIEWED") {
                button.textContent = "Reviewed";
                button.disabled = true;
            }
        }

        updateReviewCounts();

        message.textContent =
            "Review saved in this demo. Backend integration is pending.";

        message.style.color = "green";

        setTimeout(function () {
            reviewPanel.hidden = true;
            reviewForm.reset();
            selectedFlagId = null;
        }, 1200);
    });
}

// Update Review Counts
function updateReviewCounts() {
    const rows = document.querySelectorAll("#flagTableBody tr");

    if (!rows.length) return;

    let pending = 0;
    let reviewed = 0;

    rows.forEach(function (row) {
        const status = row.querySelector(".flag-status").textContent;

        if (status === "Reviewed") {
            reviewed++;
        } else {
            pending++;
        }
    });

    document.getElementById("totalFlags").textContent = rows.length;
    document.getElementById("pendingFlags").textContent = pending;
    document.getElementById("reviewedFlags").textContent = reviewed;
}
