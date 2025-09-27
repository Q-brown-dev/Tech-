// Toogle Mode
let dropdown = document.querySelector(".dropdown-for-toggle-btn");
dropdown.addEventListener("click", () => {
    dropdown.classList.toggle("active-for-btn");
    document.body.style.transition = "all 0.9s ease-out";
});

let dark = document.getElementById("dark");
dark.addEventListener("click", () => {
    document.body.style.backgroundColor = "#000000ff";
    let name = "Dark  Mode";
    document.querySelector(".dropdown-text").textContent = name;
    document.body.classList.add("dark")
});

let light = document.getElementById("light");
light.addEventListener("click", () => {
    let name = "Light  mode"
    document.querySelector(".dropdown-text").textContent = name;
    document.body.style.backgroundColor = "#fff";
    document.body.classList.add("light")
});

// Header 

const header = document.getElementById("header");
window.addEventListener("scroll", () => {
    header.classList.add("active-for-header");
})

window.addEventListener("scroll", setTimeout(() => {
    document.getElementById("header").classList.add("active")
}, 5000))
