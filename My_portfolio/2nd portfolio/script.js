function showSection(sectionId) {
    // Hide all sections
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show the selected section
    document.getElementById(sectionId).classList.add('active');

    // Add active class to the clicked button
    event.currentTarget.classList.add('active');
}
function toggleCert(certId) {
    var img = document.getElementById(certId);
    
    // ፎቶው ተደብቆ ከሆነ ያሳየዋል፣ ከታየ ደግሞ ይደብቀዋል
    if (img.style.display === "none") {
        img.style.display = "block";
    } else {
        img.style.display = "none";
    }
}

// ያንተ ነባር showSection ፋንክሽን ከታች ይኑር
function showSection(sectionId) {
    document.querySelectorAll('.tab-content').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    event.currentTarget.classList.add('active');
}
function closeAllCerts() {
    // 1. ሁሉንም የሰርቲፊኬት ፎቶዎች በ class ስማቸው ይፈልጋል
    const allImages = document.querySelectorAll('.cert-img');
    
    // 2. እያንዳንዱን ፎቶ display: none በማድረግ ይደብቃል
    allImages.forEach(img => {
        img.style.display = "none";
    });
}
document.querySelectorAll('.tag').forEach(tag => {
    tag.addEventListener('click', function() {
        const info = this.getAttribute('data-info');
        const detailText = document.getElementById('skill-text');
        
        // ጽሁፉን መቀየር
        detailText.innerText = info;
    });
});
function showSection(sectionId) {
    // ያንተ ነባር ኮድ (ሳይቀንስ)
    document.querySelectorAll('.tab-content').forEach(section => {
        section.classList.remove('active');
    });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    // ለ indicator አኒሜሽን የተጨመረ
    const clickedBtn = event.currentTarget;
    clickedBtn.classList.add('active');
    
    const indicator = document.getElementById('indicator');
    const btnOffset = clickedBtn.offsetTop; // የቢትኑን ከፍታ ይለካል
    indicator.style.top = btnOffset + "px"; // ምልክቱን ወደ ቢትኑ ይወስደዋል
}

// ገጹ ሲከፈት ሆም ላይ እንዲሆን
window.onload = () => {
    const activeBtn = document.querySelector('.tab-btn.active');
    if(activeBtn) {
        document.getElementById('indicator').style.top = activeBtn.offsetTop + "px";
    }
};
document.getElementById("year").innerText = new Date().getFullYear();
// በቀኝ ክሊክ እንዳይከፍት (Disable Right Click)
document.addEventListener('contextmenu', event => event.preventDefault());

// ኮፒ እንዳይደረግ (Disable Text Selection)
document.onselectstart = function() { return false; };
document.getElementById('contact-form').addEventListener('submit', function(e){
    e.preventDefault();
    alert("Message sent successfully!");
    this.reset();
});
const text = ["Fekadu Fentahun","a passionate Computer Science student", "and Frontend Developer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){
    if(count === text.length){
        count = 0;
    }

    currentText = text[count];
    letter = currentText.slice(0, ++index);

    document.querySelector(".typing").textContent = letter;

    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type, 1000);
    } else {
        setTimeout(type, 100);
    }
})();