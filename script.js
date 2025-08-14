const signup = document.getElementById('signup');
const login = document.getElementById('login');

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


function validatePassword(password) {
    return passwordRegex.test(password);
}

function validateEmail(email) {
    return emailRegex.test(email);
}

function userSignUp() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const createdAt = new Date
    const loggedIn = false

    const userDet = { username, email, password ,createdAt, loggedIn};

    if (userDet.username === '') {
        alert("Please enter a username.");
        return;
    }

    if (userDet.email === '') {
        alert("Please enter an email address.");
        return;
    }

    if (!validateEmail(userDet.email)) {
        alert("Please enter a valid email address.");
        return;
    }

    if (userDet.password === '') {
        alert("Please enter a password.");
        return;
    }

    if (!validatePassword(userDet.password)) {
        alert("Password must be at least 8 characters long and include: one uppercase letter, one lowercase letter, one number, and one special character.");
        return;
    }

    localStorage.setItem('userDet', JSON.stringify(userDet));
    window.location.href="index.html";
}

function userLogIn() {
    const storedUser = JSON.parse(localStorage.getItem('userDet'));
    if (storedUser) {
        storedUser.loggedIn=true;
        window.location.href="profile.html";
    } else {
        alert("No user data found. Please sign up first.");
    }
 
}

const storedUser = JSON.parse(localStorage.getItem('userDet'));
const userElement = document.getElementById('user'); 
const userDetails = document.getElementById('details');

if (storedUser && userElement) {
    userElement.textContent = storedUser.username;
    userDetails.textContent = `${storedUser.username}, ${storedUser.email}, ${storedUser.createdAt}, ${storedUser.loggedIn}`;
} else if (userElement) {
    userElement.textContent = 'Guest';
}

signup.addEventListener('click', userSignUp);
login.addEventListener('click', userLogIn);