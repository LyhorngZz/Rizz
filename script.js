function moveRandom(Element){
    Element.style.position = "absolute";
    Element.style.top = Math.floor(Math.random() * 90 + 5) + "%";
    Element.style.left = Math.floor(Math.random() * 90 + 5) + "%";
}
const button = document.getElementById('moveButton');
button.addEventListener("mouseenter", function(e) {
    moveRandom(e.target);
});