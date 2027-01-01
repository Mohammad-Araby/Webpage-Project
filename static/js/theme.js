const root = document.documentElement;
const saved = localStorage.getItem("theme");
const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (systemDark ? "dark" : "light");

document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme-toggle");
    const sync = () => button.setAttribute("aria-pressed", root.dataset.theme === "dark");
    sync();

    button.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", root.dataset.theme);
        sync();
    });
});