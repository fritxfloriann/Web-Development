const themeButton = document.querySelector("#theme-toggle");

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeButton.textContent = isLight
        ? "Light Theme"
        : "Dark Theme";

});

const yearElement = document.querySelector("#year");

yearElement.textContent = new Date().getFullYear();
