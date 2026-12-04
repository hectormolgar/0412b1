const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-nav");

if (menuToggle && primaryNavigation) {
    menuToggle.addEventListener("click", () => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        primaryNavigation.classList.toggle("is-open", !isOpen);
    });

    primaryNavigation.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) {
            menuToggle.setAttribute("aria-expanded", "false");
            primaryNavigation.classList.remove("is-open");
        }
    });
}

const finder = document.querySelector("#legend-finder");
const finderResult = document.querySelector("#finder-result");

if (finder instanceof HTMLFormElement && finderResult) {
    finder.addEventListener("submit", (event) => {
        event.preventDefault();
        const selection = new FormData(finder).get("mood");
        const destinations = {
            islandia: ["Islandia", "pages/islandia.html"],
            noruega: ["Noruega", "pages/noruega.html"],
            dinamarca: ["Dinamarca", "pages/dinamarca.html"],
            irlanda: ["Irlanda", "pages/irlanda.html"],
            alemania: ["Alemania", "pages/alemania.html"]
        };
        const destination = destinations[selection];

        if (!destination) {
            finderResult.textContent = "Elige una atmósfera para descubrir tu destino.";
            return;
        }

        finderResult.innerHTML = `Tu primera parada: <a href="${destination[1]}">${destination[0]}</a>. ¡Que empiece el viaje!`;
    });
}
