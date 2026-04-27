document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('userTableBody');
    const noUsersMsg = document.getElementById('noUsersMsg');

    // Load data from Local Storage
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');

    if (users.length === 0) {
        noUsersMsg.style.display = 'block';
        return;
    }

    // Render users to table
    users.forEach(user => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>
                <div style="font-weight: 600;">${user.fullName}</div>
            </td>
            <td style="color: var(--text-muted);">${user.email}</td>
            <td>@${user.username}</td>
            <td style="color: var(--text-muted);">${user.registrationDate}</td>
            <td>
                <span class="status-badge">${user.status}</span>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
});
