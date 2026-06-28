document.addEventListener("DOMContentLoaded", () => {
    const usernameInput = document.getElementById('username');
    const rememberMeCheckbox = document.getElementById('rememberMe');
    const loginForm = document.getElementById('loginForm');

    // Check if username is saved in localStorage
    if (localStorage.getItem('rememberedUsername')) {
        usernameInput.value = localStorage.getItem('rememberedUsername');
        rememberMeCheckbox.checked = true; // Mark the checkbox as checked
    }

    loginForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form from submitting

        const username = usernameInput.value;
        const rememberMe = rememberMeCheckbox.checked;

        if (rememberMe) {
            // Save username to localStorage
            localStorage.setItem('rememberedUsername', username);
        } else {
            // Remove username from localStorage
            localStorage.removeItem('rememberedUsername');
        }

        // Proceed with login (for now, we'll just display an alert)
        alert('Logged in successfully!');

        // Reset the form
        loginForm.reset();
    });
});  