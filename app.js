document.addEventListener('DOMContentLoaded', () => {
    // Check if configuration is loaded
    if (typeof CONFIG === 'undefined' || !CONFIG.API_BASE_URL) {
        showMessage('Configuration Error: config.js is missing or invalid. Please copy config.sample.js to config.js and configure your API_BASE_URL.', 'error');
        return;
    }

    const API_BASE_URL = CONFIG.API_BASE_URL;

    const registerForm = document.getElementById('registerForm');
    const refreshBtn = document.getElementById('refreshBtn');
    const submitBtn = document.getElementById('submitBtn');
    
    // Load users on initial page load
    loadUsers();

    // Handle form submission
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        const payload = { name, email };
        
        // UI Loading state
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Registering...';
        submitBtn.disabled = true;

        try {
            const response = await fetch(`${API_BASE_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                showMessage('User registered successfully!', 'success');
                registerForm.reset();
                loadUsers();
            } else {
                const err = await response.json();
                showMessage(`Error: ${err.message || 'Failed to register user'}`, 'error');
            }
        } catch (error) {
            console.error('Registration error:', error);
            showMessage('Network error: Could not reach the API.', 'error');
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });

    // Handle refresh button click
    refreshBtn.addEventListener('click', () => {
        const originalText = refreshBtn.textContent;
        refreshBtn.textContent = '...';
        loadUsers().finally(() => refreshBtn.textContent = originalText);
    });

    async function loadUsers() {
        try {
            const response = await fetch(`${API_BASE_URL}/list`);
            if (response.ok) {
                const users = await response.json();
                renderUsers(users);
            } else {
                console.error('Failed to fetch users');
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }
});

function renderUsers(users) {
    const tbody = document.getElementById('usersList');
    tbody.innerHTML = '';
    
    if (users.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td colspan="2" style="text-align: center; color: var(--text-muted);">No users found</td>';
        tbody.appendChild(tr);
        return;
    }

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${escapeHTML(user.name)}</td>
            <td>${escapeHTML(user.email)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function showMessage(text, type) {
    const msgDiv = document.getElementById('message');
    msgDiv.textContent = text;
    msgDiv.className = type;
    msgDiv.style.display = 'block';
    
    setTimeout(() => {
        msgDiv.style.display = 'none';
    }, 5000);
}

// Basic HTML escaping to prevent XSS
function escapeHTML(str) {
    if (!str) return '';
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}
