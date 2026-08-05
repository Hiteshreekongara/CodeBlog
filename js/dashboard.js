const blogContainer = document.getElementById("blogContainer");

const blogs = JSON.parse(localStorage.getItem("blogs")) || [];

if (blogs.length === 0) {

    blogContainer.innerHTML = `
        <p style="font-size:20px;color:gray;">
            No blogs available. Create your first blog!
        </p>
    `;

} else {

    blogs.forEach((blog, index) => {

        const card = document.createElement("div");

        card.classList.add("blog-card");

        card.innerHTML = `
            ${blog.image ? `<img src="${blog.image}" alt="Blog Image">` : ""}

            <h3>${blog.title}</h3>

            <p><strong>Author:</strong> ${blog.author}</p>

            <p><strong>Category:</strong> ${blog.category}</p>

            <p>${blog.description}</p>

            <button class="delete-btn" data-index="${index}">
                Delete
            </button>
        `;

        blogContainer.appendChild(card);

    });

    document.querySelectorAll(".delete-btn").forEach(button => {

        button.addEventListener("click", function () {

            const index = this.dataset.index;

            blogs.splice(index, 1);

            localStorage.setItem("blogs", JSON.stringify(blogs));

            location.reload();

        });

    });

}