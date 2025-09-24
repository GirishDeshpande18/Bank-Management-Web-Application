// js/utils.js

export function showNotification(message, isSuccess = true) {
    const modal = document.getElementById('notificationModal');
    const messageElement = document.getElementById('modalMessage');
    const closeBtn = document.querySelector('.close-modal');

    // Set message content
    messageElement.innerHTML = message;

    // Set modal styles based on success/failure
    modal.classList.remove('success', 'error');
    modal.classList.add(isSuccess ? 'success' : 'error');
    modal.style.display = 'flex';

    // Close on button click
    closeBtn.onclick = () => {
        closeModal();
    };

    // Close on background/overlay click
    window.onclick = (event) => {
        if (event.target === modal) {
            closeModal();
        }
    };

    function closeModal() {
        modal.style.display = 'none';
        modal.classList.remove('success', 'error');
        messageElement.innerHTML = '';
    }
}
