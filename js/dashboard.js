const blogContainer = document.getElementById("blogContainer");

async function loadBlogs() {

    const token = localStorage.getItem("token");

    // Check login
    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    try {

        const response = await fetch("https://codeblog-api-3280.onrender.com/api/blogs", {
            method: "GET",
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to load blogs.");
            return;
        }

        const blogs = data.blogs || data;

        // No blogs
        if (!blogs || blogs.length === 0) {

            blogContainer.innerHTML = `
                <p style="font-size:20px;color:gray;">
                    No blogs available. Create your first blog!
                </p>
            `;

            return;
        }

        // Clear container
        blogContainer.innerHTML = "";

        // Display blogs
        blogs.forEach((blog) => {

            const card = document.createElement("div");

            card.classList.add("blog-card");

            card.innerHTML = `
                <h3>${blog.title}</h3>

                <p>
                    <strong>Author:</strong>
                    ${blog.authorEmail || "Unknown"}
                </p>

                <p>
                    ${blog.content}
                </p>

                <p>
                    <small>
                        Created: ${new Date(blog.createdAt).toLocaleString()}
                    </small>
                </p>
            `;

            blogContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Load Blogs Error:", error);

        blogContainer.innerHTML = `
            <p style="color:red;">
                Unable to connect to backend server.
            </p>
        `;
    }
}


// Load blogs when dashboard opens
loadBlogs();
