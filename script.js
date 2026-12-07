// Nuolet = liiku ja välilyönti = ammu

const canvas = document.getElementById("peli");
const ctx = canvas.getContext("2d");
canvas.width = 400;
canvas.height = 500;

let pelaajaX = 180;
let ammusX = 0;
let ammusY = -10;
let vihollinenX = 200;
let vihollinenY = 0;
let pisteet = 0;

// Näppäimet
document.addEventListener("keydown", function (e) {
  if (e.key === "ArrowLeft") {
    pelaajaX = pelaajaX - 20;
  }
  if (e.key === "ArrowRight") {
    pelaajaX = pelaajaX + 20;
  }
  if (e.key === " ") {
    e.preventDefault();
    ammusX = pelaajaX + 18;
    ammusY = 450;
  }
});

function peli() {
  // Liikutetaan ammusta ja vihollista
  ammusY = ammusY - 10;
  vihollinenY = vihollinenY + 2;

  // Osuma
  if (ammusX > vihollinenX && ammusX < vihollinenX + 30 && ammusY > vihollinenY && ammusY < vihollinenY + 30) {
    pisteet = pisteet + 1;
    ammusY = -10;
    vihollinenY = 0;
    vihollinenX = Math.random() * 370;
  }

  // Jos vihollinen pääsee ohi, niin peli ohi
  if (vihollinenY > 500) {
    alert("Peli ohi! Pisteet: " + pisteet);
    location.reload();
  }

  // Piirretään
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 400, 500);

  ctx.fillStyle = "blue";
  ctx.fillRect(pelaajaX, 450, 40, 40);

  ctx.fillStyle = "yellow";
  ctx.fillRect(ammusX, ammusY, 4, 10);

  ctx.fillStyle = "red";
  ctx.fillRect(vihollinenX, vihollinenY, 30, 30);

  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Pisteet: " + pisteet, 10, 25);
}

setInterval(peli, 20);
