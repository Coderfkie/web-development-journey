const btn = document.getElementById("loginBtn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("light-on");
});
const rope = document.querySelector(".rope");

rope.addEventListener("click", () => {
  document.body.classList.toggle("light-on");

  rope.classList.add("pull");
  setTimeout(() => rope.classList.remove("pull"), 150);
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