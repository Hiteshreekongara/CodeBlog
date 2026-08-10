const blogForm = document.getElementById("blogForm");

if (blogForm) {

    blogForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const description = document.getElementById("description").value.trim();

        // Check fields
        if (title === "" || description === "") {
            alert("Please fill all required fields.");
            return;
        }

        // Get JWT token
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        try {

            const response = await fetch("https://codeblog-api-3280.onrender.com/api/blogs", {
                method: "POST",

                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },

                body: JSON.stringify({
                    title: title,
                    content: description
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Failed to create blog.");
                return;
            }

            console.log("Blog created:", data);

            alert("Blog Published Successfully!");

            blogForm.reset();

            window.location.href = "dashboard.html";

        } catch (error) {

            console.error("Create Blog Error:", error);

            alert("Unable to connect to backend server.");
        }
    });
}
