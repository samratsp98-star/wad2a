document.getElementById('registrationForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    const submitBtn = document.getElementById('submitBtn');
    const loader = document.getElementById('btnLoader');
    const btnText = submitBtn.querySelector('span');
    const successMsg = document.getElementById('successMsg');

    // 1. Get user registration data
    const userData = {
        id: Date.now(),
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        username: document.getElementById('username').value,
        registrationDate: new Date().toLocaleDateString(),
        status: 'Active'
    };

    // UI Feedback
    submitBtn.disabled = true;
    loader.style.display = 'block';
    btnText.style.display = 'none';

    try {
        // 2. AJAX POST method (using Fetch API to simulate)
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            body: JSON.stringify(userData),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        });

        if (response.ok) {
            const result = await response.json();
            console.log('Server Response:', result);

            // 3. Push to Array/Local Storage
            // Get existing users or empty array
            const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
            
            // Push new user
            existingUsers.push(userData);
            
            // Save back to local storage
            localStorage.setItem('registeredUsers', JSON.stringify(existingUsers));

            // Success UI state
            successMsg.style.display = 'block';
            this.reset();
            
            setTimeout(() => {
                successMsg.style.display = 'none';
            }, 3000);
        } else {
            alert('Failed to register on server.');
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred during registration.');
    } finally {
        submitBtn.disabled = false;
        loader.style.display = 'none';
        btnText.style.display = 'inline';
    }
});
