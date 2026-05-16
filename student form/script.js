// ============================================
//   Student Registration Form — script.js
// ============================================

/* ── Toggle password visibility ── */
function togglePw(id, btn) {
  const input = document.getElementById(id);
  const isText = input.type === 'text';
  input.type = isText ? 'password' : 'text';
  btn.querySelector('svg').style.opacity = isText ? '1' : '0.45';
}

/* ── Password strength meter ── */
document.getElementById('password').addEventListener('input', function () {
  const val = this.value;
  const bars = [
    document.getElementById('s1'),
    document.getElementById('s2'),
    document.getElementById('s3'),
    document.getElementById('s4'),
  ];
  const strengthText = document.getElementById('strengthText');
  const colors = ['#c8402a', '#e07020', '#d4b800', '#2a7a4f'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];

  let score = 0;
  if (val.length >= 8)          score++;
  if (/[A-Z]/.test(val))        score++;
  if (/[0-9]/.test(val))        score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  bars.forEach((bar, i) => {
    bar.style.background = i < score ? colors[score - 1] : 'var(--border)';
  });

  strengthText.textContent  = val.length ? (labels[score - 1] || '') : '';
  strengthText.style.color  = val.length && score ? colors[score - 1] : 'var(--muted)';
});

/* ── Helpers ── */
function setError(id, msg) {
  const errEl = document.getElementById('err-' + id);
  if (errEl) errEl.textContent = msg;

  const field = document.getElementById(id);
  if (field) {
    field.classList.toggle('error-field', !!msg);
    field.classList.toggle('valid-field', !msg && field.value.trim() !== '');
  }
}

function clearError(id) {
  setError(id, '');
}

/* ── Live validation (on blur) ── */
document.getElementById('fullName').addEventListener('blur',   validateName);
document.getElementById('email').addEventListener('blur',      validateEmail);
document.getElementById('phone').addEventListener('blur',      validatePhone);
document.getElementById('password').addEventListener('blur',   validatePassword);
document.getElementById('confirmPw').addEventListener('blur',  validateConfirm);
document.getElementById('course').addEventListener('change',   validateCourse);
document.getElementById('message').addEventListener('blur',    validateMessage);

/* ── Individual validators ── */
function validateName() {
  const val = document.getElementById('fullName').value.trim();
  if (!val) {
    setError('fullName', 'Full name is required.');
    return false;
  }
  if (val.length < 3) {
    setError('fullName', 'Name must be at least 3 characters.');
    return false;
  }
  if (!/^[a-zA-Z\s'\-]+$/.test(val)) {
    setError('fullName', 'Name may only contain letters, spaces, hyphens, or apostrophes.');
    return false;
  }
  clearError('fullName');
  return true;
}

function validateEmail() {
  const val = document.getElementById('email').value.trim();
  if (!val) {
    setError('email', 'Email address is required.');
    return false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
    setError('email', 'Please enter a valid email address.');
    return false;
  }
  clearError('email');
  return true;
}

function validatePhone() {
  const val = document.getElementById('phone').value.trim();
  if (!val) {
    setError('phone', 'Phone number is required.');
    return false;
  }
  const digits = val.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) {
    setError('phone', 'Enter a valid phone number (7–15 digits).');
    return false;
  }
  clearError('phone');
  return true;
}

function validatePassword() {
  const val = document.getElementById('password').value;
  if (!val) {
    setError('password', 'Password is required.');
    return false;
  }
  if (val.length < 8) {
    setError('password', 'Password must be at least 8 characters.');
    return false;
  }
  clearError('password');
  return true;
}

function validateConfirm() {
  const pw  = document.getElementById('password').value;
  const cpw = document.getElementById('confirmPw').value;
  if (!cpw) {
    setError('confirmPw', 'Please confirm your password.');
    return false;
  }
  if (pw !== cpw) {
    setError('confirmPw', 'Passwords do not match.');
    return false;
  }
  clearError('confirmPw');
  return true;
}

function validateGender() {
  const selected = document.querySelector('input[name="gender"]:checked');
  const errEl    = document.getElementById('err-gender');
  if (!selected) {
    errEl.textContent = 'Please select a gender.';
    return false;
  }
  errEl.textContent = '';
  return true;
}

function validateCourse() {
  const val = document.getElementById('course').value;
  if (!val) {
    setError('course', 'Please select a course.');
    return false;
  }
  clearError('course');
  return true;
}

function validateHobbies() {
  const checked = document.querySelectorAll('#hobbies input[type="checkbox"]:checked').length;
  const errEl   = document.getElementById('err-hobbies');
  if (checked === 0) {
    errEl.textContent = 'Please select at least one hobby.';
    return false;
  }
  errEl.textContent = '';
  return true;
}

function validateMessage() {
  const val = document.getElementById('message').value.trim();
  if (!val) {
    setError('message', 'Please write something about yourself.');
    return false;
  }
  if (val.length < 20) {
    setError('message', 'Please write at least 20 characters.');
    return false;
  }
  clearError('message');
  return true;
}

/* ── Form submit ── */
document.getElementById('regForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const results = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validatePassword(),
    validateConfirm(),
    validateGender(),
    validateCourse(),
    validateHobbies(),
    validateMessage(),
  ];

  if (results.every(Boolean)) {
    // All valid — show success modal
    document.getElementById('successOverlay').classList.add('show');
  } else {
    // Scroll to the first error
    const firstError = document.querySelector('.error-field, .err-msg:not(:empty)');
    if (firstError) {
      firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
});

/* ── Reset / Register Another ── */
function resetForm() {
  document.getElementById('regForm').reset();

  // Remove state classes from all fields
  document.querySelectorAll('.error-field, .valid-field').forEach(el => {
    el.classList.remove('error-field', 'valid-field');
  });

  // Clear all error messages
  document.querySelectorAll('.err-msg').forEach(el => {
    el.textContent = '';
  });

  // Reset strength bar
  ['s1', 's2', 's3', 's4'].forEach(id => {
    document.getElementById(id).style.background = 'var(--border)';
  });
  document.getElementById('strengthText').textContent = '';

  // Hide modal
  document.getElementById('successOverlay').classList.remove('show');
}