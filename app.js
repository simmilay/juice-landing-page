
function hoverOut() {
  flipCardFront.forEach((element) => {
    element.style.zIndex = "5";
    element.style.blur = "0px";
  });
}

class Particle {
  constructor(x, y, color, canvasWidth, canvasHeight) {
    this.x = x;
    this.y = y;
    this.radius = Math.random() * 3 + 1;
    this.color = color;
    this.vx = (Math.random() - 0.5) * 1;
    this.vy = (Math.random() - 0.5) * 1;
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;

    // sınır kontrolü
    if (this.x < 0 || this.x > this.canvasWidth) this.vx *= -1;
    if (this.y < 0 || this.y > this.canvasHeight) this.vy *= -1;
  }

  draw(ctx) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

function initParticles(canvas, color) {
  const ctx = canvas.getContext("2d");
  const particles = [];
  const numParticles = 50;
  const width = (canvas.width = canvas.offsetWidth);
  const height = (canvas.height = canvas.offsetHeight);

  for (let i = 0; i < numParticles; i++) {
    particles.push(
      new Particle(
        Math.random() * width,
        Math.random() * height,
        color,
        width,
        height
      )
    );
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw(ctx);
    });
    requestAnimationFrame(animate);
  }

  animate();
}

// Tüm kartlar için örnek
document.querySelectorAll(".flip-card-back").forEach((back) => {
  const canvas = back.querySelector(".particle-canvas");

  // Her kartın rengine göre partikül rengi
  let color = "#ffffff"; // default beyaz
  if (back.textContent.includes("Black Mulberry Juice")) color = "#6b0f1a";
  if (back.textContent.includes("Orange Juice")) color = "#ff8c00";
  if (back.textContent.includes("Lemonade")) color = "#fdd835";

  initParticles(canvas, color);
});


var prevScrollpos = window.pageYOffset;
window.onscroll = function() {
  var currentScrollPos = window.pageYOffset;
  if (prevScrollpos > currentScrollPos) {
    document.getElementById("navbar").style.top = "0";
  } else {
    document.getElementById("navbar").style.top = "-100px";
  }
  prevScrollpos = currentScrollPos;
} 

const open = document.getElementById("login-navbar");
const modal_cantainer = document.getElementById("modal_container");
const close = document.getElementById("close");

open.addEventListener("click", function () {
  modal_cantainer.classList.add("show");
});

close.addEventListener("click", function () {
  modal_cantainer.classList.remove("show");
});