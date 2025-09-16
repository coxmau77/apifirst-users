import { decodeToken } from './auth.js';

document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');

    const signinNav = document.getElementById('signin-nav');
    const signupNav = document.getElementById('signup-nav');
    const adminNav = document.getElementById('admin-nav');
    const logoutNav = document.getElementById('logout-nav');
    
    if (token) {
        const user = decodeToken(token);

        // Hide Sign In / Sign Up for logged-in users
        if (signinNav) signinNav.style.display = 'none';
        if (signupNav) signupNav.style.display = 'none';

        // Show Logout
        if (logoutNav) logoutNav.style.display = 'block';

        // Show Admin Panel only for admin/super roles
        if (user && (user.role === 'admin' || user.role === 'super')) {
            if (adminNav) adminNav.style.display = 'block';
        }

        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                localStorage.removeItem('token');
                window.location.href = '/pages/signin.html';
            });
        }
    } else {
        // Ensure Admin and Logout are hidden for logged-out users
        if (adminNav) adminNav.style.display = 'none';
        if (logoutNav) logoutNav.style.display = 'none';
    }
});
