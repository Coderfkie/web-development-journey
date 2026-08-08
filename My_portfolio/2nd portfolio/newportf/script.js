// Mobile Menu Toggle
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});

// Contact Form Alert
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Message sent successfully!");
    form.reset();
});
function toggleCert(certId) {
    var img = document.getElementById(certId);
    
    // ፎቶው ተደብቆ ከሆነ ያሳየዋል፣ ከታየ ደግሞ ይደብቀዋል
    if (img.style.display === "none") {
        img.style.display = "block";
    } else {
        img.style.display = "none";
    }
}
