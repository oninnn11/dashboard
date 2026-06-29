const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");

// Initial position of NO button
noBtn.style.left = "58%";
noBtn.style.top = "55%";

// Move button
function moveButton(){

    const maxX = window.innerWidth - noBtn.offsetWidth;
    const maxY = window.innerHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
}

// Impossible to click
noBtn.addEventListener("mouseenter", moveButton);
noBtn.addEventListener("mousemove", moveButton);
noBtn.addEventListener("mouseover", moveButton);

noBtn.addEventListener("click", function(e){

    e.preventDefault();

    moveButton();

});

// YES
yesBtn.addEventListener("click", function(){

    message.innerHTML="🍻 YAY!!!! TARA NA!!!! 🍺🎉";

});