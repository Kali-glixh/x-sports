document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".cards .card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    cards.forEach((card, index) => {
        //para que cada card tarde un poco mas en salir
        card.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(card);
    });
});