// account.js - ES Module version

import { AccountAPI } from '../js/api.js';
import { showNotification } from '../js/utils.js';

document.addEventListener('DOMContentLoaded', function () {
    const createAccountForm = document.getElementById('accountForm');

    createAccountForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const type = document.getElementById('type').value;
        const balance = parseFloat(document.getElementById('balance').value);

        if (balance < 500) {
            showNotification('❌ Minimum initial deposit is ₹500', false);
            return;
        }

        const accountData = {
            accountHolderName: name,
            accountType: type,
            balance: balance
        };

        try {
            const result = await AccountAPI.create(accountData);
            showNotification(
                `✅ Account created successfully!<br>Account ID: ${result.accountNumber}<br>Name: ${result.name}<br>Balance: ₹${result.balance.toFixed(2)}`,
                true
            );
            createAccountForm.reset();
        } catch (error) {
            console.error('Error:', error);
            showNotification('❌ Failed to create account. Please try again.', false);
        }
    });
});
