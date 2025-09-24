const API_BASE_URL = 'http://localhost:9094/api';  

// Generic request handler
async function makeRequest(endpoint, method = 'GET', data = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
    };

    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

    if (!response.ok) {
        let errorMessage = 'API request failed';
        try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorMessage;
        } catch (_) {}
        throw new Error(errorMessage);
    }

    return await response.json();
}

// Account-related API calls
export const AccountAPI = {
    create: (accountData) => makeRequest('/accounts', 'POST', accountData),

    deposit: (accountId, amount) => 
        makeRequest(`/accounts/${accountId}/deposit`, 'POST', { amount }),

    withdraw: (accountId, amount) => 
        makeRequest(`/accounts/${accountId}/withdraw`, 'POST', { amount }),

    getAll: () => makeRequest('/accounts'),

    getById: (accountId) => makeRequest(`/accounts/${accountId}`)
};

// Transaction-related API calls
export const TransactionAPI = {
    transfer: (fromAccountId, toAccountId, amount) => 
        makeRequest('/transactions/transfer', 'POST', { fromAccountId, toAccountId, amount }),
};
