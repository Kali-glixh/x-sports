document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".legends .legend-card");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    cards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.18}s`;
        observer.observe(card);
    });
});