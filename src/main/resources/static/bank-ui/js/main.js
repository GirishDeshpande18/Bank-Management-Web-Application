document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("notificationModal");
    const modalMessage = document.getElementById("modalMessage");
    const closeBtn = document.querySelector(".close-modal");

    // Show welcome message when home page loads
    if (modal && modalMessage) {
        modalMessage.innerText = "Welcome to the Bank Management System!";
        modal.style.display = "block";
    }

    // Close modal on click of (×) or outside
    if (closeBtn) {
        closeBtn.onclick = () => {
            modal.style.display = "none";
        };
    }

    window.onclick = (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    };
});
