document.addEventListener('DOMContentLoaded', function() {
    var loginForm = document.getElementById('loginForm');
    var signupForm = document.getElementById('signupForm');

    // Login Form
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var email = document.getElementById('email').value.trim();
            var password = document.getElementById('password').value.trim();
            var role = document.getElementById('role').value;

            var xhr = new XMLHttpRequest();
            xhr.open('POST', 'http://localhost:3000/login', true);
            xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            xhr.onreadystatechange = function() {
                if (xhr.readyState === 4) {
                    if (xhr.status === 200) {
                        var data = JSON.parse(xhr.responseText);
                        localStorage.setItem('token', data.token);
                        localStorage.setItem('role', role);
                        window.location.href = role === 'trainer' ? 'trainer.html' : 'feed.html';
                    } else {
                        var data = JSON.parse(xhr.responseText);
                        alert(data.message || 'Login failed');
                    }
                }
            };
            xhr.send(JSON.stringify({ email: email, password: password, role: role }));
        });
    }

    // Signup Form
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            var name = document.getElementById('name').value.trim();
            var email = document.getElementById('email').value.trim();
            var password = document.getElementById('password').value.trim();
            var role = document.getElementById('role').value;

            var xhr = new XMLHttpRequest();
            xhr.open('POST', 'http://localhost:3000/signup', true);
            xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');
            xhr.onreadystatechange = function() {
                if (xhr.readyState === 4) {
                    if (xhr.status === 200) {
                        alert('Signup successful! Please login.');
                        window.location.href = 'login.html';
                    } else {
                        var data = JSON.parse(xhr.responseText);
                        alert(data.message || 'Signup failed');
                    }
                }
            };
            xhr.send(JSON.stringify({ name: name, email: email, password: password, role: role }));
        });
    }
});
