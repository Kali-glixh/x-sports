document.addEventListener("DOMContentLoaded", () => {
    const milestones = document.querySelectorAll(".milestones .milestone");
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

    milestones.forEach((milestone, index) => {
        milestone.style.transitionDelay = `${index * 0.12}s`;
        observer.observe(milestone);
    });
});
