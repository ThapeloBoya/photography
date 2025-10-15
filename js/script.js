// Show button when scrolling down
window.onscroll = function() {
    const btn = document.getElementById("backToTop");
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }
};

// Smooth scroll to top
document.getElementById("backToTop").addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


function toggleMenu(){document.querySelector('nav ul').classList.toggle('active');}





window.addEventListener("load", function() {
    const loader = document.getElementById("pageLoader");
    loader.classList.add("fade-out");
});