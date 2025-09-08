document.addEventListener('DOMContentLoaded', () => {

    const loginForm = document.getElementById('loginForm');
    const togglePasswordBtn = document.getElementById('togglePassword');
    const passwordInput = document.getElementById('password');

    const icons = 
    {
        success: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clip-rule="evenodd" /></svg>`,
        error: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 9a.75.75 0 00-1.5 0v2.25H9a.75.75 0 000 1.5h2.25v2.25a.75.75 0 001.5 0v-2.25h2.25a.75.75 0 000-1.5h-2.25V9z" clip-rule="evenodd" /></svg>`,
        info: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.953l1.806 1.806c.708.707.825 1.638.293 2.369-1.336 1.776-4.663 3.75-8.156 5.09-1.282.485-2.582.164-3.67-.932-1.088-1.096-1.409-2.396-.924-3.678 1.336-3.493 3.31-6.82 5.087-8.156.732-.532 1.663-.415 2.37.293zm2.37-2.37a.75.75 0 00-1.061 1.061l1.806 1.806c.708.707.825 1.638.293 2.369-1.336 1.776-4.663 3.75-8.156 5.09-1.282.485-2.582.164-3.67-.932-1.088-1.096-1.409-2.396-.924-3.678 1.336-3.493 3.31-6.82 5.087-8.156.732-.532 1.663-.415 2.37-.293z" clip-rule="evenodd" /></svg>`
    };

    function showNotification(message, type = 'info', duration = 5000) {
        const container = document.getElementById('notification-container');
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconDiv = document.createElement('div');
        iconDiv.className = 'toast-icon';
        iconDiv.innerHTML = icons[type] || icons.info;
        toast.appendChild(iconDiv);

        const messageSpan = document.createElement('span');
        messageSpan.className = 'toast-message';
        messageSpan.textContent = message;
        toast.appendChild(messageSpan);

        const closeButton = document.createElement('button');
        closeButton.className = 'close-button';
        closeButton.innerHTML = '&times;';
        closeButton.ariaLabel = 'Fechar notificação';
        closeButton.addEventListener('click', () => {
            closeToast(toast);
        });
        toast.appendChild(closeButton);

        container.appendChild(toast);

        const closeToast = (t) => {
            t.classList.add('closing');
            t.addEventListener('animationend', () => 
                {
                t.remove();
            }, { once: true });
        };

        const timeoutId = setTimeout(() => {
            closeToast(toast);
        }, duration);

        toast.addEventListener('mouseenter', () => clearTimeout(timeoutId));
        toast.addEventListener('mouseleave', () => {
        });
    }

    function togglePasswordVisibility() {
        const isPassword = passwordInput.type === 'password';
        passwordInput.type = isPassword ? 'text' : 'password';
        
        document.getElementById('eye-icon').style.display = isPassword ? 'none' : 'block';
        document.getElementById('eye-slash-icon').style.display = isPassword ? 'block' : 'none';
    }

    function handleFormSubmit(event) {
        event.preventDefault();
        
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const loginButton = event.target.querySelector('.login-button');
        const formCard = document.querySelector('.form-card');

        if (emailInput.value.trim() === '' || passwordInput.value.trim() === '') 
        {
            showNotification('Por favor, preencha todos os campos.', 'error');
            formCard.classList.add('shake');
            setTimeout(() => formCard.classList.remove('shake'), 400);
            return;
        }

        loginButton.disabled = true;
        loginButton.classList.add('loading');
        
        setTimeout(() => {
            loginButton.disabled = false;
            loginButton.classList.remove('loading');
            
            if (emailInput.value === 'admin@gmail.com' && passwordInput.value === '1') { 
                showNotification('Login bem-sucedido! Redirecionando...', 'success');
                // window.location.href = '/dashboard';
            } else {
                showNotification('Credenciais inválidas. Tente novamente.', 'error');
                formCard.classList.add('shake');
                setTimeout(() => formCard.classList.remove('shake'), 400);
            }
        }, 2000);
    }

    if (loginForm) {
        loginForm.addEventListener('submit', handleFormSubmit);
    }
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', togglePasswordVisibility);
    }

    showNotification('Use demo@modnotebooks.com e a senha "••••••••" (que é password123) para testar.', 'info', 7000);
});