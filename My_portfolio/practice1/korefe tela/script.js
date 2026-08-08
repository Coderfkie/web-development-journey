// Welcome alert message when user clicks the menu button
document.addEventListener("DOMContentLoaded", () => {
    const menuButton = document.querySelector(".btn");
    
    if (menuButton) {
        menuButton.addEventListener("click", () => {
            console.log("Welcome to Yene Tela & Bususu Cafe!");
        });
    }

    // Interactive ordering feature (Optional concept)
    const menuItems = document.querySelectorAll(".menu-item");
    menuItems.forEach(item => {
        item.addEventListener("click", () => {
            const itemName = item.querySelector("h3").innerText;
            alert(`🎉 ${itemName} መርጠዋል። በቅርቡ እናቀርብልዎታለን!`);
        });
    });
});