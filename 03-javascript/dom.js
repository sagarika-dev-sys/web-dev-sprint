let btn = document.querySelector("button");
let h3 = document.querySelector("h3");
let div = document.querySelector("div");

btn.addEventListener("click", function () {
    let random = getrandomcolor();
    h3.innerText = random;
    div.style.backgroundColor = random;
});

function getrandomcolor() {
    let R = Math.floor(Math.random() * 256);
    let G = Math.floor(Math.random() * 256);
    let B = Math.floor(Math.random() * 256);

    let color = `rgb(${R}, ${G}, ${B})`;
    return color;
}
