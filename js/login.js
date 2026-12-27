// Sign-in page, and first-account setup when the server has no account yet
(async () => {
    if (localStorage.getItem('dark-mode') === 'true') document.body.classList.add('dark-mode');
    const form = document.getElementById('login-form');
    const error = document.getElementById('login-error');
    const button = document.getElementById('login-submit');
    let setup = false;

    try {
        const session = await (await fetch('api/session', { cache: 'no-store' })).json();
        if (session.user) return location.replace('./');
        setup = session.setup;
    } catch (e) { error.textContent = 'The server is not answering. Try again in a moment.'; }

    if (setup) {
        document.getElementById('login-title').textContent = 'Create your account';
        document.getElementById('login-help').textContent = 'The setup code is in the server log. Progress already in this browser moves into the account.';
        document.getElementById('code-field').hidden = false;
        form.elements.code.required = true;
        form.elements.password.minLength = 12;
        form.elements.password.autocomplete = 'new-password';
        button.textContent = 'Create account';
    }
    form.elements[setup ? 'code' : 'name'].focus();

    form.addEventListener('submit', async e => {
        e.preventDefault();
        error.textContent = '';
        button.disabled = true;
        try {
            const res = await fetch(setup ? 'api/setup' : 'api/login', {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(new FormData(form)))
            });
            if (res.ok) return location.replace('./');
            error.textContent = (await res.json()).error;
        } catch (e) { error.textContent = 'The server is not answering. Try again in a moment.'; }
        button.disabled = false;
    });
})();
