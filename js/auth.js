// ===============================
// LOGIN
// ===============================

const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        if (email === "" || password === "") {
            alert("Please fill all fields.");
            return;
        }

        try {
            const response = await fetch("https://codeblog-api-3280.onrender.com/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Login failed.");
                return;
            }

            // Save JWT token
            localStorage.setItem("token", data.token);

            alert("Login Successful!");

            // Go to dashboard
            window.location.href = "dashboard.html";

        } catch (error) {
            console.error("Login Error:", error);
            alert("Unable to connect to backend server.");
        }
    });
}


// ===============================
// REGISTER
// ===============================

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (name === "" || email === "" || password === "") {
            alert("Please fill all fields.");
            return;
        }

        try {
            const response = await fetch("https://codeblog-api-3280.onrender.com/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Registration failed.");
                return;
            }

            alert("Registration Successful!");

            registerForm.reset();

            // Go to login page
            window.location.href = "login.html";

        } catch (error) {
            console.error("Registration Error:", error);
            alert("Unable to connect to backend server.");
        }
    });
}// ===============================
// LOGOUT
// ===============================

function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";
}
