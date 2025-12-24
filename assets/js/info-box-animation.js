document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll(".info-box");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry =>{
            if(entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.35
    });

    boxes.forEach(box => observer.observe(box));
});