// //  // Generate floating code elements
// //         function generateCodeElements() {
// //             const container = document.getElementById('codeElements');
// //             const codeSnippets = [
// //                 "function algorithm() { ... }",
// //                 "const data = [1, 2, 3];",
// //                 "class Node { constructor() {...} }",
// //                 "for(let i = 0; i < n; i++)",
// //                 "def binary_search(arr, x):",
// //                 "if (condition) { return true; }",
// //                 "while (!stack.isEmpty())",
// //                 "public void sort() {...}",
// //                 "SELECT * FROM table",
// //                 "let result = a + b;"
// //             ];

// //             for (let i = 0; i < 15; i++) {
// //                 const element = document.createElement('div');
// //                 element.className = 'code-element';
// //                 element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
                
// //                 // Random position and animation duration
// //                 const left = Math.random() * 100;
// //                 const duration = 15 + Math.random() * 15;
// //                 const delay = Math.random() * 15;
                
// //                 element.style.left = `${left}%`;
// //                 element.style.animationDuration = `${duration}s`;
// //                 element.style.animationDelay = `${delay}s`;
                
// //                 container.appendChild(element);
// //             }
// //         }

// //         // Toggle between login and signup forms
// //         function toggleAuthForms() {
// //             const loginForm = document.getElementById('loginForm');
// //             const signupForm = document.getElementById('signupForm');
            
// //             if (loginForm.style.display === 'none') {
// //                 loginForm.style.display = 'block';
// //                 signupForm.style.display = 'none';
// //             } else {
// //                 loginForm.style.display = 'none';
// //                 signupForm.style.display = 'block';
// //             }
// //         }

// //         // Toggle password visibility
// //         function togglePassword(inputId) {
// //             const input = document.getElementById(inputId);
// //             const toggle = input.nextElementSibling;
            
// //             if (input.type === 'password') {
// //                 input.type = 'text';
// //                 toggle.textContent = '🙈';
// //             } else {
// //                 input.type = 'password';
// //                 toggle.textContent = '👁️';
// //             }
// //         }

// //         // Simple alert function
// //         function showAlert(message) {
// //             alert(message);
// //             return false;
// //         }

// //         // Form validation for login
// //         document.getElementById('loginFormActual').addEventListener('submit', function(e) {
// //             e.preventDefault();
// //             let isValid = true;
            
// //             const email = document.getElementById('loginEmail');
// //             const password = document.getElementById('loginPassword');
// //             const emailError = document.getElementById('loginEmailError');
// //             const passwordError = document.getElementById('loginPasswordError');
            
// //             // Reset errors
// //             email.classList.remove('input-error');
// //             password.classList.remove('input-error');
// //             emailError.style.display = 'none';
// //             passwordError.style.display = 'none';
            
// //             // Email validation
// //             if (!email.value) {
// //                 emailError.textContent = 'Email is required';
// //                 emailError.style.display = 'block';
// //                 email.classList.add('input-error');
// //                 isValid = false;
// //             } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
// //                 emailError.textContent = 'Please enter a valid email';
// //                 emailError.style.display = 'block';
// //                 email.classList.add('input-error');
// //                 isValid = false;
// //             }
            
// //             // Password validation
// //             if (!password.value) {
// //                 passwordError.textContent = 'Password is required';
// //                 passwordError.style.display = 'block';
// //                 password.classList.add('input-error');
// //                 isValid = false;
// //             } else if (password.value.length < 6) {
// //                 passwordError.textContent = 'Password must be at least 6 characters';
// //                 passwordError.style.display = 'block';
// //                 password.classList.add('input-error');
// //                 isValid = false;
// //             }
            
// //             if (isValid) {
// //                 showAlert('Login successful! (This is a demo)');
// //                 // In a real app, you would submit the form here
                
// //             }
// //         });

// //         // Form validation for signup
// //         document.getElementById('signupFormActual').addEventListener('submit', function(e) {
// //             e.preventDefault();
// //             let isValid = true;
            
// //             const username = document.getElementById('signupUsername');
// //             const email = document.getElementById('signupEmail');
// //             const password = document.getElementById('signupPassword');
// //             const confirmPassword = document.getElementById('signupConfirmPassword');
            
// //             const usernameError = document.getElementById('signupUsernameError');
// //             const emailError = document.getElementById('signupEmailError');
// //             const passwordError = document.getElementById('signupPasswordError');
// //             const confirmPasswordError = document.getElementById('signupConfirmPasswordError');
            
// //             // Reset errors
// //             username.classList.remove('input-error');
// //             email.classList.remove('input-error');
// //             password.classList.remove('input-error');
// //             confirmPassword.classList.remove('input-error');
// //             usernameError.style.display = 'none';
// //             emailError.style.display = 'none';
// //             passwordError.style.display = 'none';
// //             confirmPasswordError.style.display = 'none';
            
// //             // Username validation
// //             if (!username.value) {
// //                 usernameError.textContent = 'Username is required';
// //                 usernameError.style.display = 'block';
// //                 username.classList.add('input-error');
// //                 isValid = false;
// //             } else if (username.value.length < 3) {
// //                 usernameError.textContent = 'Username must be at least 3 characters';
// //                 usernameError.style.display = 'block';
// //                 username.classList.add('input-error');
// //                 isValid = false;
// //             }
            
// //             // Email validation
// //             if (!email.value) {
// //                 emailError.textContent = 'Email is required';
// //                 emailError.style.display = 'block';
// //                 email.classList.add('input-error');
// //                 isValid = false;
// //             } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
// //                 emailError.textContent = 'Please enter a valid email';
// //                 emailError.style.display = 'block';
// //                 email.classList.add('input-error');
// //                 isValid = false;
// //             }
            
// //             // Password validation
// //             if (!password.value) {
// //                 passwordError.textContent = 'Password is required';
// //                 passwordError.style.display = 'block';
// //                 password.classList.add('input-error');
// //                 isValid = false;
// //             } else if (password.value.length < 6) {
// //                 passwordError.textContent = 'Password must be at least 6 characters';
// //                 passwordError.style.display = 'block';
// //                 password.classList.add('input-error');
// //                 isValid = false;
// //             }
            
// //             // Confirm password validation
// //             if (!confirmPassword.value) {
// //                 confirmPasswordError.textContent = 'Please confirm your password';
// //                 confirmPasswordError.style.display = 'block';
// //                 confirmPassword.classList.add('input-error');
// //                 isValid = false;
// //             } else if (password.value !== confirmPassword.value) {
// //                 confirmPasswordError.textContent = 'Passwords do not match';
// //                 confirmPasswordError.style.display = 'block';
// //                 confirmPassword.classList.add('input-error');
// //                 isValid = false;
// //             }
            
// //             if (isValid) {
// //                 showAlert('Account created successfully! (This is a demo)');
// //                 // In a real app, you would submit the form here
// //             }
// //         });

// //         // Initialize the page
// //         document.addEventListener('DOMContentLoaded', function() {
// //             generateCodeElements();
// //         });
        
        

// // Import Firebase modules
// import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
// import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
// import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

// // Firebase configuration
// const firebaseConfig = {
//     apiKey: "AIzaSyAI8YaQkHgUVlz6Q_bq2vhJFRTGY11Jqlk",
//     authDomain: "algovision-1911c.firebaseapp.com",
//     databaseURL: "https://algovision-1911c-default-rtdb.firebaseio.com",
//     projectId: "algovision-1911c",
//     storageBucket: "algovision-1911c.appspot.com",
//     messagingSenderId: "2763071993",
//     appId: "1:2763071993:web:7f1663feef29be76775d28"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const auth = getAuth(app);
// const db = getDatabase(app);

// // Generate floating code elements
// function generateCodeElements() {
//     const container = document.getElementById('codeElements');
//     const codeSnippets = [
//         "function algorithm() { ... }",
//         "const data = [1, 2, 3];",
//         "class Node { constructor() {...} }",
//         "for(let i = 0; i < n; i++)",
//         "def binary_search(arr, x):",
//         "if (condition) { return true; }",
//         "while (!stack.isEmpty())",
//         "public void sort() {...}",
//         "SELECT * FROM table",
//         "let result = a + b;"
//     ];

//     for (let i = 0; i < 15; i++) {
//         const element = document.createElement('div');
//         element.className = 'code-element';
//         element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];

//         const left = Math.random() * 100;
//         const duration = 15 + Math.random() * 15;
//         const delay = Math.random() * 15;

//         element.style.left = `${left}%`;
//         element.style.animationDuration = `${duration}s`;
//         element.style.animationDelay = `${delay}s`;

//         container.appendChild(element);
//     }
// }

// // Toggle between login and signup forms
// function toggleAuthForms() {
//     const loginForm = document.getElementById('loginForm');
//     const signupForm = document.getElementById('signupForm');

//     if (loginForm.style.display === 'none') {
//         loginForm.style.display = 'block';
//         signupForm.style.display = 'none';
//     } else {
//         loginForm.style.display = 'none';
//         signupForm.style.display = 'block';
//     }
// }

// // Toggle password visibility
// function togglePassword(inputId) {
//     const input = document.getElementById(inputId);
//     const toggle = input.nextElementSibling;

//     if (input.type === 'password') {
//         input.type = 'text';
//         toggle.textContent = '🙈';
//     } else {
//         input.type = 'password';
//         toggle.textContent = '👁️';
//     }
// }

// // Show alert
// function showAlert(message) {
//     alert(message);
//     return false;
// }

// // Login form validation
// document.getElementById('loginFormActual').addEventListener('submit', function(e) {
//     e.preventDefault();
//     let isValid = true;

//     const email = document.getElementById('loginEmail');
//     const password = document.getElementById('loginPassword');
//     const emailError = document.getElementById('loginEmailError');
//     const passwordError = document.getElementById('loginPasswordError');

//     email.classList.remove('input-error');
//     password.classList.remove('input-error');
//     emailError.style.display = 'none';
//     passwordError.style.display = 'none';

//     if (!email.value) {
//         emailError.textContent = 'Email is required';
//         emailError.style.display = 'block';
//         email.classList.add('input-error');
//         isValid = false;
//     } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
//         emailError.textContent = 'Please enter a valid email';
//         emailError.style.display = 'block';
//         email.classList.add('input-error');
//         isValid = false;
//     }

//     if (!password.value) {
//         passwordError.textContent = 'Password is required';
//         passwordError.style.display = 'block';
//         password.classList.add('input-error');
//         isValid = false;
//     } else if (password.value.length < 6) {
//         passwordError.textContent = 'Password must be at least 6 characters';
//         passwordError.style.display = 'block';
//         password.classList.add('input-error');
//         isValid = false;
//     }

//     if (isValid) {
//         signInWithEmailAndPassword(auth, email.value, password.value)
//             .then(() => {
//                 alert("Login successful!");
//                 window.location.href = "ExamPortal.html";
//             })
//             .catch(error => {
//                 alert("Login error: " + error.message);
//             });
//     }
// });

// // Signup form validation

// // Form validation for signup
// document.getElementById('signupFormActual').addEventListener('submit', function(e) {
//     e.preventDefault();
//     let isValid = true;

//     const username = document.getElementById('signupUsername');
//     const email = document.getElementById('signupEmail');
//     const password = document.getElementById('signupPassword');
//     const confirmPassword = document.getElementById('signupConfirmPassword');

//     const usernameError = document.getElementById('signupUsernameError');
//     const emailError = document.getElementById('signupEmailError');
//     const passwordError = document.getElementById('signupPasswordError');
//     const confirmPasswordError = document.getElementById('signupConfirmPasswordError');

//     username.classList.remove('input-error');
//     email.classList.remove('input-error');
//     password.classList.remove('input-error');
//     confirmPassword.classList.remove('input-error');
//     usernameError.style.display = 'none';
//     emailError.style.display = 'none';
//     passwordError.style.display = 'none';
//     confirmPasswordError.style.display = 'none';

//     if (!username.value) {
//         usernameError.textContent = 'Username is required';
//         usernameError.style.display = 'block';
//         username.classList.add('input-error');
//         isValid = false;
//     } else if (username.value.length < 3) {
//         usernameError.textContent = 'Username must be at least 3 characters';
//         usernameError.style.display = 'block';
//         username.classList.add('input-error');
//         isValid = false;
//     }

//     if (!email.value) {
//         emailError.textContent = 'Email is required';
//         emailError.style.display = 'block';
//         email.classList.add('input-error');
//         isValid = false;
//     } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
//         emailError.textContent = 'Please enter a valid email';
//         emailError.style.display = 'block';
//         email.classList.add('input-error');
//         isValid = false;
//     }

//     if (!password.value) {
//         passwordError.textContent = 'Password is required';
//         passwordError.style.display = 'block';
//         password.classList.add('input-error');
//         isValid = false;
//     } else if (password.value.length < 6) {
//         passwordError.textContent = 'Password must be at least 6 characters';
//         passwordError.style.display = 'block';
//         password.classList.add('input-error');
//         isValid = false;
//     }

//     if (!confirmPassword.value) {
//         confirmPasswordError.textContent = 'Please confirm your password';
//         confirmPasswordError.style.display = 'block';
//         confirmPassword.classList.add('input-error');
//         isValid = false;
//     } else if (password.value !== confirmPassword.value) {
//         confirmPasswordError.textContent = 'Passwords do not match';
//         confirmPasswordError.style.display = 'block';
//         confirmPassword.classList.add('input-error');
//         isValid = false;
//     }

//     if (isValid) {
//         createUserWithEmailAndPassword(auth, email.value, password.value)
//             .then((userCredential) => {
//                 const user = userCredential.user;
//                 set(ref(db, 'users/' + user.uid), {
//                     username: username.value,
//                     email: email.value,
//                     score: 0,
//                     createdAt: new Date().toISOString()
//                 });
//                 alert("Signup successful! Redirecting to Exam Portal...");
//                 window.location.href = "ExamPortal.html";
//             })
//             .catch(error => {
//                 alert("Signup error: " + error.message);
//             });
//     }
// });

// document.addEventListener('DOMContentLoaded', function () {
//     generateCodeElements();

//     // ✅ Set initial form visibility
//     const loginForm = document.getElementById('loginForm');
//     const signupForm = document.getElementById('signupForm');
    
//     loginForm.style.display = 'block';
//     signupForm.style.display = 'none';

//     // ✅ Debug: log button click
//     document.querySelectorAll('.auth-toggle a').forEach(link => {
//         link.addEventListener('click', () => {
//             console.log("Toggle clicked");
//         });
//     });
// });

// Generate floating code elements
function generateCodeElements() {
    const container = document.getElementById('codeElements');
    const codeSnippets = [
        "function algorithm() { ... }",
        "const data = [1, 2, 3];",
        "class Node { constructor() {...} }",
        "for(let i = 0; i < n; i++)",
        "def binary_search(arr, x):",
        "if (condition) { return true; }",
        "while (!stack.isEmpty())",
        "public void sort() {...}",
        "SELECT * FROM table",
        "let result = a + b;"
    ];

    for (let i = 0; i < 15; i++) {
        const element = document.createElement('div');
        element.className = 'code-element';
        element.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        
        // Random position and animation duration
        const left = Math.random() * 100;
        const duration = 15 + Math.random() * 15;
        const delay = Math.random() * 15;
        
        element.style.left = `${left}%`;
        element.style.animationDuration = `${duration}s`;
        element.style.animationDelay = `${delay}s`;
        
        container.appendChild(element);
    }
}

// Toggle between login and signup forms
function toggleAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    
    if (loginForm.style.display === 'none') {
        loginForm.style.display = 'block';
        signupForm.style.display = 'none';
    } else {
        loginForm.style.display = 'none';
        signupForm.style.display = 'block';
    }
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const toggle = input.nextElementSibling;
    
    if (input.type === 'password') {
        input.type = 'text';
        toggle.textContent = '🙈';
    } else {
        input.type = 'password';
        toggle.textContent = '👁️';
    }
}

// Simple alert function
function showAlert(message) {
    alert(message);
    return false;
}

// Form validation for login
document.getElementById('loginFormActual').addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');
    const emailError = document.getElementById('loginEmailError');
    const passwordError = document.getElementById('loginPasswordError');
    
    // Reset errors
    email.classList.remove('input-error');
    password.classList.remove('input-error');
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    
    // Email validation
    if (!email.value) {
        emailError.textContent = 'Email is required';
        emailError.style.display = 'block';
        email.classList.add('input-error');
        isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        emailError.textContent = 'Please enter a valid email';
        emailError.style.display = 'block';
        email.classList.add('input-error');
        isValid = false;
    }
    
    // Password validation
    if (!password.value) {
        passwordError.textContent = 'Password is required';
        passwordError.style.display = 'block';
        password.classList.add('input-error');
        isValid = false;
    } else if (password.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordError.style.display = 'block';
        password.classList.add('input-error');
        isValid = false;
    }
    
    if (isValid) {
        // This will be handled by firebaseAuth.js
    }
});

// Form validation for signup
document.getElementById('signupFormActual').addEventListener('submit', function(e) {
    e.preventDefault();
    let isValid = true;
    
    const username = document.getElementById('signupUsername');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('signupConfirmPassword');
    
    const usernameError = document.getElementById('signupUsernameError');
    const emailError = document.getElementById('signupEmailError');
    const passwordError = document.getElementById('signupPasswordError');
    const confirmPasswordError = document.getElementById('signupConfirmPasswordError');
    
    // Reset errors
    username.classList.remove('input-error');
    email.classList.remove('input-error');
    password.classList.remove('input-error');
    confirmPassword.classList.remove('input-error');
    usernameError.style.display = 'none';
    emailError.style.display = 'none';
    passwordError.style.display = 'none';
    confirmPasswordError.style.display = 'none';
    
    // Username validation
    if (!username.value) {
        usernameError.textContent = 'Username is required';
        usernameError.style.display = 'block';
        username.classList.add('input-error');
        isValid = false;
    } else if (username.value.length < 3) {
        usernameError.textContent = 'Username must be at least 3 characters';
        usernameError.style.display = 'block';
        username.classList.add('input-error');
        isValid = false;
    }
    
    // Email validation
    if (!email.value) {
        emailError.textContent = 'Email is required';
        emailError.style.display = 'block';
        email.classList.add('input-error');
        isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email.value)) {
        emailError.textContent = 'Please enter a valid email';
        emailError.style.display = 'block';
        email.classList.add('input-error');
        isValid = false;
    }
    
    // Password validation
    if (!password.value) {
        passwordError.textContent = 'Password is required';
        passwordError.style.display = 'block';
        password.classList.add('input-error');
        isValid = false;
    } else if (password.value.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        passwordError.style.display = 'block';
        password.classList.add('input-error');
        isValid = false;
    }
    
    // Confirm password validation
    if (!confirmPassword.value) {
        confirmPasswordError.textContent = 'Please confirm your password';
        confirmPasswordError.style.display = 'block';
        confirmPassword.classList.add('input-error');
        isValid = false;
    } else if (password.value !== confirmPassword.value) {
        confirmPasswordError.textContent = 'Passwords do not match';
        confirmPasswordError.style.display = 'block';
        confirmPassword.classList.add('input-error');
        isValid = false;
    }
    
    if (isValid) {
        // This will be handled by firebaseAuth.js
    }
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    generateCodeElements();
    
    // Set initial form states
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
});