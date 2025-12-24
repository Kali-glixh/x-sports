document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.querySelector(".gallery-grid");
    const images = gallery.querySelectorAll("img");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gallery.classList.add("is-visible");
                observer.unobserve(gallery);
            }
        });
    }, {
        threshold: 0.25
    });

    observer.observe(gallery);

    images.forEach((img, index) => {
        img.style.transitionDelay = `${index * 0.12}s`;
    });
});
