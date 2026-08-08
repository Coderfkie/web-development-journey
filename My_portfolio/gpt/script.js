// Smooth scrolling + active nav link
const links = document.querySelectorAll('.nav-link');
const indicator = document.getElementById('indicator');

links.forEach(link=>{
    link.addEventListener('click', function(e){
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({behavior:'smooth', block:'start'});

        links.forEach(l=>l.classList.remove('active'));
        this.classList.add('active');
        // move indicator
        indicator.style.top = this.offsetTop + "px";
    });
});

// Skills click
document.querySelectorAll('.tag').forEach(tag=>{
    tag.addEventListener('click', function(){
        document.getElementById('skill-details').innerText = this.getAttribute('data-info');
    });
});

// Set year
document.getElementById("year").innerText = new Date().getFullYear();
