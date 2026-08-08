function showSection(sectionId) {
    // Hide all sections
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected section
    const target = document.getElementById(sectionId);
    if (target) {
        target.classList.add('active');
    }

    // Update active button state
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
}

// Auto-update year
document.getElementById("year").innerText = new Date().getFullYear();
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
function showSection(sectionId, element) {
    // 1. Hide all sections
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
        content.style.display = 'none'; // Ensure they are physically hidden
    });

    // 2. Remove active class from all nav buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // 3. Show the target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.style.display = 'block';
    }

    // 4. Add active class to the button that was clicked
    if (element) {
        element.classList.add('active');
    }
}

// Ensure Home is visible on page load
window.onload = () => {
    showSection('home', document.querySelector('.tab-btn.active'));
    document.getElementById("year").innerText = new Date().getFullYear();
};
// 1. መጀመሪያ ላይ ገጹ ሲጫን የፈለግከው ክፍል ብቻ እንዲታይ
window.onload = () => {
    // ፎቶዎችን መጀመሪያ መደበቅ
    const certImages = document.querySelectorAll('.cert-img');
    certImages.forEach(img => img.style.display = 'none');
    
    // ሆም ገጹን ብቻ ማሳየት
    showSection('home', document.querySelector('.tab-btn'));                
    
    // አመቱን ማስተካከል
    document.getElementById("year").innerText = new Date().getFullYear();
};

// 2. ክፍሎችን ለማሳየት ፋንክሽን (በጣም አስተማማኙ)
function showSection(sectionId, element) {
    // ሁሉንም ክፍሎች መደበቅ
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.style.display = 'none';
        content.classList.remove('active');
    });

    // ሁሉንም የናቭ በቶኖች ስታይል ማጥፋት
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // የተመረጠውን ክፍል ማሳየት
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.style.display = 'block';
        targetSection.classList.add('active');
    }

    // የክሊክ የተደረገውን በቶን ማድመቅ
    if (element) {
        element.classList.add('active');
    }
}

// 3. ሰርቲፊኬት ፎቶ ማሳያ/መደበቂያ
function toggleCert(certId) {
    var img = document.getElementById(certId);
    if (img.style.display === "none" || img.style.display === "") {
        img.style.display = "block";
    } else {
        img.style.display = "none";
    }
}

// 4. ሁሉንም ፎቶዎች መደበቂያ
function closeAllCerts() {
    const allImages = document.querySelectorAll('.cert-img');
    allImages.forEach(img => img.style.display = "none");
}
