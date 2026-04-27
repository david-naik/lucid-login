document.addEventListener('DOMContentLoaded', () => {
    // 1. Grab Views
    const welcomeScreen = document.getElementById('welcomeScreen');
    const formLogin = document.getElementById('loginForm');
    const formSignup = document.getElementById('signupForm');
    
    // 2. Grab Buttons/Links
    const btnOpenLogin = document.getElementById('btnOpenLogin');
    const btnOpenSignup = document.getElementById('btnOpenSignup');
    const linkToSignup = document.getElementById('linkToSignup');
    const linkToLogin = document.getElementById('linkToLogin');

    // 3. View Switcher Functions
    function showLogin() {
        formLogin.classList.remove('hidden');
        welcomeScreen.classList.add('hidden');
        formSignup.classList.add('hidden');
    }

    function showSignup() {
        formSignup.classList.remove('hidden');
        welcomeScreen.classList.add('hidden');
        formLogin.classList.add('hidden');
    }

    // 4. Attach Event Listeners
    
    // Open forms from Welcome Screen
    btnOpenLogin.addEventListener('click', showLogin);
    btnOpenSignup.addEventListener('click', showSignup);
    
    // Switch directly between forms
    linkToSignup.addEventListener('click', showSignup);
    linkToLogin.addEventListener('click', showLogin);

    // Prevent default form submission reloads
    formLogin.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Logging in...');
    });

    formSignup.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Creating account...');
    });
});
