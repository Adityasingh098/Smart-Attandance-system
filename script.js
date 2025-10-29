function usersGet() {
  try {
    return JSON.parse(localStorage.getItem('demo_users') || '{}');
  } catch (e) {
    return {};
  }
}

function usersSet(obj) {
  localStorage.setItem('demo_users', JSON.stringify(obj));
}

function toggleToSignup() {
  document.getElementById('login-box').style.display = 'none';
  document.getElementById('signup-box').style.display = 'block';
  document.getElementById('login-msg').innerHTML = '';
}

function toggleToLogin() {
  document.getElementById('signup-box').style.display = 'none';
  document.getElementById('login-box').style.display = 'block';
  document.getElementById('signup-msg').innerHTML = '';
}

function doSignup() {
  const id = document.getElementById('signup-id').value.trim();
  const p1 = document.getElementById('signup-pass').value;
  const p2 = document.getElementById('signup-pass2').value;
  const msg = document.getElementById('signup-msg');
  msg.innerHTML = '';

  if (!id) {
    msg.innerHTML = '<span class="error">Please enter a username.</span>';
    return;
  }
  if (p1.length < 6) {
    msg.innerHTML = '<span class="error">Password must be at least 6 characters.</span>';
    return;
  }
  if (p1 !== p2) {
    msg.innerHTML = '<span class="error">Passwords do not match.</span>';
    return;
  }

  const users = usersGet();
  if (users[id]) {
    msg.innerHTML = '<span class="error">Username already exists.</span>';
    return;
  }

  users[id] = { password: p1, createdAt: new Date().toISOString() };
  usersSet(users);

  msg.innerHTML = '<span class="success">Account created successfully! You can login now.</span>';
  setTimeout(() => {
    toggleToLogin();
    document.getElementById('login-id').value = id;
  }, 1200);
}

function doLogin() {
  const id = document.getElementById('login-id').value.trim();
  const pass = document.getElementById('login-pass').value;
  const msg = document.getElementById('login-msg');
  msg.innerHTML = '';

  if (!id || !pass) {
    msg.innerHTML = '<span class="error">Please fill all fields.</span>';
    return;
  }

  const users = usersGet();
  const u = users[id];

  if (!u) {
    msg.innerHTML = '<span class="error">No account found.</span>';
    return;
  }
  if (u.password !== pass) {
    msg.innerHTML = '<span class="error">Incorrect password.</span>';
    return;
  }

  msg.innerHTML = '<span class="success">Login successful! Redirecting...</span>';
  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1000);
}
