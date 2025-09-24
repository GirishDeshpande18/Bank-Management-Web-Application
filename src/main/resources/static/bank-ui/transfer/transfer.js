// // transfer.js
// document.addEventListener('DOMContentLoaded', function() {
//     const transferForm = document.getElementById('transferForm');
//     const messageDiv = document.getElementById('message');
    
//     // Create overlay element dynamically if it doesn't exist
//     let overlay = document.querySelector('.overlay');
//     if (!overlay) {
//         overlay = document.createElement('div');
//         overlay.className = 'overlay';
//         document.body.appendChild(overlay);
//     }

//     transferForm.addEventListener('submit', function(e) {
//         e.preventDefault();
        
//         const fromAccountId = document.getElementById('fromAccountId').value;
//         const toAccountId = document.getElementById('toAccountId').value;
//         const amount = parseFloat(document.getElementById('transferAmount').value);
        
//         // Basic validation
//         if (amount <= 0) {
//             showMessage('Transfer amount must be greater than 0', 'error');
//             return;
//         }
        
//         if (fromAccountId === toAccountId) {
//             showMessage('Cannot transfer to the same account', 'error');
//             return;
//         }

//         transferFunds(fromAccountId, toAccountId, amount);
//     });

//     function transferFunds(fromAccountId, toAccountId, amount) {
//         const url = `http://localhost:9094/transactions/transfer?fromAccountId=${fromAccountId}&toAccountId=${toAccountId}&amount=${amount}`;
        
//         fetch(url, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             }
//         })
//         .then(response => {
//             if (!response.ok) {
//                 return response.json().then(err => { throw err; });
//             }
//             return response.json();
//         })
//         .then(data => {
//             showMessage(
//                 `Transfer successful!<br>
//                  From Account: ${fromAccountId}<br>
//                  To Account: ${toAccountId}<br>
//                  Amount Transferred: ₹${amount.toFixed(2)}<br>
//                  New Balance: ₹${data.newBalance.toFixed(2)}`,
//                 'success'
//             );
//             transferForm.reset();
//         })
//         .catch(error => {
//             console.error('Error:', error);
//             const errorMsg = error.message || 'Transfer failed. Please check account numbers and balance.';
//             showMessage(errorMsg, 'error');
//         });
//     }

//     function showMessage(message, type) {
//         // Clear previous message
//         messageDiv.innerHTML = '';
        
//         // Create message content
//         const content = document.createElement('div');
//         content.innerHTML = `
//             <span class="close-btn">&times;</span>
//             <p>${message}</p>
//         `;
        
//         // Set message type (success/error)
//         messageDiv.className = `message ${type}`;
//         messageDiv.appendChild(content);
        
//         // Show overlay and message
//         overlay.style.display = 'block';
//         messageDiv.style.display = 'block';
        
//         // Close button event
//         const closeBtn = content.querySelector('.close-btn');
//         closeBtn.addEventListener('click', function() {
//             messageDiv.style.display = 'none';
//             overlay.style.display = 'none';
//         });
        
//         // Close when clicking on overlay
//         overlay.addEventListener('click', function() {
//             messageDiv.style.display = 'none';
//             overlay.style.display = 'none';
//         });
//     }
// });





// transfer.js
document.addEventListener('DOMContentLoaded', function() {
    const transferForm = document.getElementById('transferForm');
    const messageDiv = document.getElementById('message');
    
    // Create overlay element dynamically if it doesn't exist
    let overlay = document.querySelector('.overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'overlay';
        document.body.appendChild(overlay);
    }

    transferForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const fromAccountId = document.getElementById('fromAccountId').value;
        const toAccountId = document.getElementById('toAccountId').value;
        const amount = parseFloat(document.getElementById('transferAmount').value);
        
        // Basic validation
        if (amount <= 0) {
            showMessage('Transfer amount must be greater than 0', 'error');
            return;
        }
        
        if (fromAccountId === toAccountId) {
            showMessage('Cannot transfer to the same account', 'error');
            return;
        }

        transferFunds(fromAccountId, toAccountId, amount);
    });

    function transferFunds(fromAccountId, toAccountId, amount) {
        const url = `http://localhost:9094/transactions/transfer?fromAccountId=${fromAccountId}&toAccountId=${toAccountId}&amount=${amount}`;
        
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
            return response.text(); // Using text() since the endpoint returns a String
        })
        .then(result => {
            showMessage(`Transfer successful!<br>${result}<br>Amount: ₹${amount.toFixed(2)}`, 'success');
            transferForm.reset();
        })
        .catch(error => {
            console.error('Error:', error);
            const errorMsg = typeof error === 'string' ? error : 
                           error.message || 'Failed to complete transfer. Please check account numbers and balance.';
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