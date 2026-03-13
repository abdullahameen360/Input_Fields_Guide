function validatePassword(el) {
    const m = document.getElementById('password-msg');
    const bar = document.getElementById('strength-bar');
    const label = document.getElementById('strength-label');
    const wrap = document.getElementById('strength-bar-wrap');
    const v = el.value;
    if (!v) { clearState(el, m); wrap.style.display = 'none'; return; }
    wrap.style.display = 'block';
    let score = 0;
    if (v.length >= 8) score++;
    if (/[A-Z]/.test(v)) score++;
    if (/[0-9]/.test(v)) score++;
    if (/[^A-Za-z0-9]/.test(v)) score++;
    const labels = ['Weak', 'Fair', 'Good', 'Strong'];
    const colors = ['#ef4444', '#f97316', '#f9ca24', '#22c55e'];
    bar.style.width = (score * 25) + '%';
    bar.style.background = colors[score - 1] || '#ef4444';
    label.textContent = labels[score - 1] || 'Too weak';
    label.style.color = colors[score - 1] || '#ef4444';
    score >= 3 ? setValid(el, m, labels[score - 1]) : setInvalid(el, m, 'Add uppercase, numbers & symbols');
}

function validateConfirmPassword() {
    const a = document.getElementById('pwd1');
    const b = document.getElementById('pwd2');
    const ma = document.getElementById('pwd1-msg');
    const mb = document.getElementById('pwd2-msg');
    if (a.value) {
        a.value.length >= 8 ? setValid(a, ma, 'Good length') : setInvalid(a, ma, 'Min 8 characters');
    }
    if (b.value) {
        a.value === b.value ? setValid(b, mb, 'Passwords match!') : setInvalid(b, mb, 'Passwords do not match');
    }
}

function validateTogglePassword(el) {
    const m = document.getElementById('pwd-toggle-msg');
    if (!el.value) return clearState(el, m);
    el.value.length >= 8 ? setValid(el, m, 'Good password') : setInvalid(el, m, 'Min 8 characters');
}

function togglePasswordVisibility() {
    const input = document.getElementById('pwd-toggle');
    const btn = document.getElementById('eye-btn');
    if (input.type === 'password') {
        input.type = 'text';
        btn.textContent = '🙈';
    } else {
        input.type = 'password';
        btn.textContent = '👁️';
    }
}

function validateAge(el) {
    const m = document.getElementById('age-msg');
    if (!el.value) return clearState(el, m);
    const v = +el.value;
    if (v < 18) return setInvalid(el, m, 'Must be 18 or older');
    if (v > 99) return setInvalid(el, m, 'Maximum is 99');
    setValid(el, m, 'Age accepted');
}

function validatePhone(el) {
    const m = document.getElementById('phone-msg');
    if (!el.value) return clearState(el, m);
    /^[\+]?[0-9\s\-\(\)]{7,15}$/.test(el.value) ? setValid(el, m, 'Valid number') : setInvalid(el, m, '7–15 digits only');
}

function validatePrice(el) {
    const m = document.getElementById('price-msg');
    if (!el.value) return clearState(el, m);
    const v = +el.value;
    if (v < 0) return setInvalid(el, m, 'Must be positive');
    if (v > 99999) return setInvalid(el, m, 'Too large');
    const decimals = el.value.split('.')[1];
    if (decimals && decimals.length > 2) return setInvalid(el, m, 'Max 2 decimal places');
    setValid(el, m, '$' + parseFloat(v).toFixed(2));
}