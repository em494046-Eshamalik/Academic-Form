// Get the form and container to show submitted data
let form = document.getElementById('registrationForm');
let dataContainer = document.getElementById('dataContainer');

// Array to store submissions
let submissions = [];

// Function to show error message
function setError(id, message) {
  let input = document.getElementById(id);
  input.nextElementSibling.textContent = message;
}

// For radio buttons
function setErrorRadio(name, message) {
  let radios = document.getElementsByName(name);
  radios[radios.length - 1].nextElementSibling.textContent = message;
}

// For checkboxes
function setErrorCheckbox(name, message) {
  let checkboxes = document.getElementsByName(name);
  checkboxes[checkboxes.length - 1].nextElementSibling.textContent = message;
}

// When form is submitted
form.addEventListener('submit', function(e) {
  e.preventDefault(); // prevent page reload

  // Clear previous errors
  let errors = form.querySelectorAll('.error');
  for (let i = 0; i < errors.length; i++) {
    errors[i].textContent = '';
  }

  let isValid = true;

  // Full Name
  let fullName = document.getElementById('fullName').value.trim();
  if (fullName === '') {
    setError('fullName', 'Full name is required');
    isValid = false;
  }

  // Email
  let email = document.getElementById('email').value.trim();
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    setError('email', 'Email is required');
    isValid = false;
  } else if (!emailRegex.test(email)) {
    setError('email', 'Enter a valid email');
    isValid = false;
  }

  // Password
  let password = document.getElementById('password').value.trim();
  if (password === '') {
    setError('password', 'Password is required');
    isValid = false;
  } else if (password.length < 6) {
    setError('password', 'Password must be at least 6 characters');
    isValid = false;
  }

  // Confirm Password
  let confirmPassword = document.getElementById('confirmPassword').value.trim();
  if (confirmPassword !== password) {
    setError('confirmPassword', 'Passwords do not match');
    isValid = false;
  }

  // Phone
  let phone = document.getElementById('phone').value.trim();
  let phoneRegex = /^\d{10}$/;
  if (phone === '') {
    setError('phone', 'Phone number is required');
    isValid = false;
  } else if (!phoneRegex.test(phone)) {
    setError('phone', 'Enter a valid 10-digit phone number');
    isValid = false;
  }

  // Gender
  let gender = document.querySelector('input[name="gender"]:checked');
  if (!gender) {
    setErrorRadio('gender', 'Please select your gender');
    isValid = false;
  } else {
    gender = gender.value;
  }

  // Course
  let course = document.getElementById('course').value;
  if (course === '') {
    setError('course', 'Please select a course');
    isValid = false;
  }

  // Hobbies
  let hobbiesEls = document.querySelectorAll('input[name="hobbies"]:checked');
  let hobbies = [];
  for (let i = 0; i < hobbiesEls.length; i++) {
    hobbies.push(hobbiesEls[i].value);
  }
  if (hobbies.length === 0) {
    setErrorCheckbox('hobbies', 'Select at least one hobby');
    isValid = false;
  }

  // Message/About Yourself
  let message = document.getElementById('message').value.trim();
  if (message === '') {
    setError('message', 'Please tell us about yourself');
    isValid = false;
  }

  // If valid, save data
  if (isValid) {
    let formData = {
      fullName,
      email,
      password,
      phone,
      gender,
      course,
      hobbies,
      message
    };

    submissions.push(formData); // save in array
    displayData(); // show on screen
    form.reset(); // clear form
  }
});

// Function to display all submissions
function displayData() {
  dataContainer.innerHTML = ''; // clear previous
  for (let i = 0; i < submissions.length; i++) {
    let data = submissions[i];
    let p = document.createElement('p');
    p.innerHTML = `<strong>Name:</strong> ${data.fullName} <br>
                   <strong>Email:</strong> ${data.email} <br>
                   <strong>Phone:</strong> ${data.phone} <br>
                   <strong>Gender:</strong> ${data.gender} <br>
                   <strong>Course:</strong> ${data.course} <br>
                   <strong>Hobbies:</strong> ${data.hobbies.join(', ')} <br>
                   <strong>About:</strong> ${data.message}`;
    dataContainer.appendChild(p);
  }
}