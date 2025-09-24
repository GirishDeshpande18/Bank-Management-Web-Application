// withdraw.js (you can add this to your existing transaction.js or create a new file)
document.addEventListener('DOMContentLoaded', function() {
    const withdrawForm = document.getElementById('withdrawForm');
    const messageDiv = document.getElementById('message');
    
    // Create overlay element dynamically if it doesn't exist
    let overlay = document.querySelector('.overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
    }

    withdrawForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const accountId = document.getElementById('accountId').value;
        const amount = parseFloat(document.getElementById('withdrawAmount').value);
        
        if (amount <= 0) {
            showMessage('Withdrawal amount must be greater than 0', 'error');
            return;
        }

        withdrawAmount(accountId, amount);
    });

    function withdrawAmount(accountId, amount) {
        const url = `http://localhost:9094/account/withdraw/${accountId}?amount=${amount}`;
        
        fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        })
        .then(response => {
            if (!response.ok) {
                return response.json().then(err => { throw err; });
            }
            return response.json();
        })
        .then(data => {
            showMessage(`Withdrawal successful!<br>Account Number: ${data.accountNumber}<br>Amount Withdrawn: ₹${amount.toFixed(2)}<br>New Balance: ₹${data.balance.toFixed(2)}`, 'success');
            withdrawForm.reset();
        })
        .catch(error => {
            console.error('Error:', error);
            const errorMsg = error.message || 'Failed to withdraw. Please check account number and balance.';
            showMessage(errorMsg, 'error');
        });
    }

    function showMessage(message, type) {
        // Clear previous message
        messageDiv.innerHTML = '';
        
        // Create message content
        const content = document.createElement('div');
        content.innerHTML = `
            <span class="close-btn">&times;</span>
            <p>${message}</p>
        `;
        
        // Set message type (success/error)
        messageDiv.className = `message ${type}`;
        messageDiv.appendChild(content);
        
        // Show overlay and message
        overlay.style.display = 'block';
        messageDiv.style.display = 'block';
        
        // Close button event
        const closeBtn = content.querySelector('.close-btn');
        closeBtn.addEventListener('click', function() {
            messageDiv.style.display = 'none';
            overlay.style.display = 'none';
        });
        
        // Close when clicking on overlay
        overlay.addEventListener('click', function() {
            messageDiv.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
});