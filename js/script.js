document.addEventListener("DOMContentLoaded", () => {
    const openBtn = document.getElementById("open-btn");
    const coverSection = document.getElementById("cover");

    document.body.style.overflow = "hidden";

    openBtn.addEventListener("click", () => {
        coverSection.classList.add("is-open");
        document.body.classList.add("invitation-opened");
        document.body.style.overflow = "auto";

        setTimeout(() => {
            coverSection.style.display = "none";
        }, 2250);
    });

    const fadeElements = document.querySelectorAll(".fade-in");

    const appearOptions = {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    fadeElements.forEach(el => appearOnScroll.observe(el));

    const weddingDate = new Date(2026, 11, 30, 0, 0, 0).getTime();
    const countdownInterval = setInterval(updateCountdown, 1000);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance <= 0) {
            document.getElementById("countdown").innerHTML =
                "THE WEDDING DAY!";

            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(
            distance / (1000 * 60 * 60 * 24)
        );

        const hours = Math.floor(
            (distance % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60)
        );

        const minutes = Math.floor(
            (distance % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const seconds = Math.floor(
            (distance % (1000 * 60)) / 1000
        );

        document.getElementById("days").textContent = days;
        document.getElementById("hours").textContent = hours;
        document.getElementById("minutes").textContent = minutes;
        document.getElementById("seconds").textContent = seconds;
    }

    updateCountdown();
});