const roles = [
    "SQL Developer",
    "Junior Database Administrator",
    "Database Analyst"
];

let roleIndex = 0;
let charIndex = 0;

function typeEffect() {

    const typing = document.getElementById("typing");

    if (!typing) return;

    if (charIndex < roles[roleIndex].length) {

        typing.textContent += roles[roleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(() => {

            typing.textContent = "";

            charIndex = 0;

            roleIndex = (roleIndex + 1) % roles.length;

            typeEffect();

        }, 1500);
    }
}

typeEffect();
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();
});