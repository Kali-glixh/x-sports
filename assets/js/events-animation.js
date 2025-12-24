document.addEventListener("DOMContentLoaded", () => {
    const rows = document.querySelectorAll(".more-events .event-row");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.25
    });

    rows.forEach((row, index) => {
        row.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(row);
    });
});


    