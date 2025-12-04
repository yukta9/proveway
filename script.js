document.addEventListener("DOMContentLoaded", () => {
    const cards = Array.from(document.querySelectorAll(".card"));
    const ctaButton = document.querySelector(".cta");
    const selects = Array.from(document.querySelectorAll("select"));
    function setActiveCard(targetCard) {
        cards.forEach((card) => {
            const radio = card.querySelector('input[type="radio"]');
            const isActive = card === targetCard;
            card.classList.toggle("active", isActive);
            if (radio) {
                radio.checked = isActive;
            }
        });
    }
    cards.forEach((card) => {
        card.addEventListener("click", (event) => {
            event.preventDefault();
            setActiveCard(card);
        });
    });
    const prechecked = document.querySelector('.card input[type="radio"]:checked');
    if (prechecked) {
        setActiveCard(prechecked.closest(".card"));
    }
    if (ctaButton) {
        ctaButton.addEventListener("click", () => {
            selects.forEach((select) => {
                select.selectedIndex = 0;
            });
            cards.forEach((card) => {
                card.classList.remove("active");
                const radio = card.querySelector('input[type="radio"]');
                if (radio) {
                    radio.checked = false;
                }
            });
        });
    }
});