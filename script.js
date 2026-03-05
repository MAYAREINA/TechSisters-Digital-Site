// Animation au scroll
function revealOnScroll() {

    const elements = document.querySelectorAll(".fade-in");

    elements.forEach(function(element) {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            element.classList.add("visible");
        }
    });

}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// FORMULAIRE WHATSAPP VERSION STABLE
document.addEventListener("DOMContentLoaded", function () {

    var form = document.getElementById("whatsappForm");

    if (form) {

        form.addEventListener("submit", function(e) {

            e.preventDefault();

            var nom = document.getElementById("nom").value;
            var service = document.getElementById("service").value;
            var message = document.getElementById("message").value;

            var numeros = [
                "221757457209",
                "221778601769",
                "221773093564"
            ];

            var numero = numeros[Math.floor(Math.random() * numeros.length)];

            var texte = "Bonjour TechSisters Digital,%0A%0A" +
                        "Je m'appelle " + nom + ".%0A" +
                        "Je suis intéressé(e) par : " + service + ".%0A%0A" +
                        "Mon projet : " + message;

            window.open("https://wa.me/" + numero + "?text=" + texte, "_blank");

        });

    }

})