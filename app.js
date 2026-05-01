// Configuration: Update this URL to point to your backend API
const API_BASE_URL = 'http://localhost:80'; // e.g., 'http://YOUR_EC2_IP:80'

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');
    const refreshBtn = document.getElementById('refreshBtn');
    const avatarInput = document.getElementById('avatar');
    
    // Load users on initial page load
    loadUsers();

    // Handle form submission
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const file = avatarInput.files[0];
        
        if (!file) {
            showMessage('Please select an avatar image.', 'error');
            return;
        }

        try {
            // Convert file to Base64
            const base64String = await toBase64(file);
            // Remove the data URL prefix (e.g., "data:image/jpeg;base64,")
            const base64Data = base64String.split(',')[1];
            
            const payload = {
                name: name,
                email: email,
                avatar_filename: file.name,
                avatar_base64: base64Data
            };

            const response = await fetch(`${API_BASE_URL}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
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
        }
    });

    // Handle refresh button click
    refreshBtn.addEventListener('click', loadUsers);
});

// Helper function to convert file to Base64
const toBase64 = file => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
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

function renderUsers(users) {
    const tbody = document.getElementById('usersList');
    tbody.innerHTML = '';
    
    if (users.length === 0) {
        const tr = document.createElement('tr');
        tr.innerHTML = '<td colspan="3" style="text-align: center;">No users found</td>';
        tbody.appendChild(tr);
        return;
    }

    users.forEach(user => {
        const tr = document.createElement('tr');
        
        let avatarHtml = '<span>No Image</span>';
        if (user.userAvatarUrl) {
            avatarHtml = `<img src="${escapeHTML(user.userAvatarUrl)}" alt="Avatar" class="avatar-img" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2250%22%20height%3D%2250%22%20viewBox%3D%220%200%2050%2050%22%3E%3Crect%20fill%3D%22%23ccc%22%20width%3D%2250%22%20height%3D%2250%22%2F%3E%3Ctext%20fill%3D%22%23999%22%20x%3D%2225%22%20y%3D%2225%22%20font-family%3D%22sans-serif%22%20font-size%3D%2212%22%20text-anchor%3D%22middle%22%20alignment-baseline%3D%22middle%22%3EErr%3C%2Ftext%3E%3C%2Fsvg%3E'"/>`;
        }

        tr.innerHTML = `
            <td>${avatarHtml}</td>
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
