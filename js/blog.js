const blogForm = document.getElementById("blogForm");

if (blogForm) {

    blogForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const blog = {
            title: document.getElementById("title").value,
            author: document.getElementById("author").value,
            category: document.getElementById("category").value,
            image: document.getElementById("image").value,
            description: document.getElementById("description").value
        };

        let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

        blogs.push(blog);

        localStorage.setItem("blogs", JSON.stringify(blogs));

        alert("Blog Published Successfully!");

        blogForm.reset();

        window.location.href = "dashboard.html";

    });

}