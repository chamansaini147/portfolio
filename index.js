document.addEventListener("DOMContentLoaded", () => {
    const upperTag = document.querySelector("#uppertag");

    if (upperTag) {
        upperTag.addEventListener('click', function (e) {
            e.preventDefault(); // Prevent default link jumping behavior
            
            const targetId = e.target.id;
            let targetSection = null;

            // Map nav links to their corresponding section IDs
            if (targetId === "h") {
                targetSection = document.querySelector("#first");
            } else if (targetId === "a") {
                targetSection = document.querySelector("#seconddiv");
            } else if (targetId === "p") {
                targetSection = document.querySelector("#three");
            } else if (targetId === "c") {
                targetSection = document.querySelector("#four");
            }

            // Scroll smoothly if a match was found
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
});