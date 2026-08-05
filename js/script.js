// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Explore Blogs button animation
const exploreBtn = document.querySelector(".btn");

exploreBtn.addEventListener("mouseenter", () => {
    exploreBtn.style.transform = "scale(1.05)";
});

exploreBtn.addEventListener("mouseleave", () => {
    exploreBtn.style.transform = "scale(1)";
});

// Read More button interaction
const buttons = document.querySelectorAll(".blog-card button");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("This blog page will be available soon!");
    });
});