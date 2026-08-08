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
function showSection(sectionId) {
    // 1. ሁሉንም sections ይደብቃል
    document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
    
    // 2. ሁሉንም buttons active ያጠፋል
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    // 3. የተመረጠውን section ያሳያል
    document.getElementById(sectionId).classList.add('active');
    
    // 4. የተጫነውን button active ያደርጋል
    const clickedBtn = event.currentTarget;
    clickedBtn.classList.add('active');

    // 5. ምልክቱን (Indicator) ወደ ተጫነው ቢተን ያንቀሳቅሰዋል
    const indicator = document.querySelector('.nav-indicator');
    if(indicator) {
        indicator.style.top = clickedBtn.offsetTop + "px";
    }
}function showSection(sectionId) {
    // 1. የድሮውን Active አጥፋ
    document.querySelectorAll('.tab-content').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    // 2. አዲሱን አሳይ
    document.getElementById(sectionId).classList.add('active');
    
    // 3. ክበቡን (Indicator) አንቀሳቅስ
    const clickedBtn = event.currentTarget;
    clickedBtn.classList.add('active');

    const indicator = document.getElementById('indicator');
    if(indicator) {
        // የቢተኑን ከፍታ በማግኘት ክበቡን ልክ መሃል ላይ ያደርገዋል
        indicator.style.top = clickedBtn.offsetTop + "px";
    }
}

(function(){
    emailjs.init("GdbjHLQIgGkSO9iDQ");
})();


document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    // IDዎቹ በትክክል መጻፋቸውን አረጋግጥ
    emailjs.sendForm('service_es9akxc', 'template_roynqjh', this)
        .then(() => {
            document.getElementById("status").innerText = "Message Sent Successfully!";
            this.reset(); // ፎርሙን ያጸዳዋል
        }, (error) => {
            // ስህተቱ ምን እንደሆነ በግልጽ ያሳያል
            document.getElementById("status").innerText = "Failed: " + JSON.stringify(error);
        });
});
