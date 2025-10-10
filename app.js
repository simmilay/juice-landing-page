/* const flipCardFront = document.querySelectorAll(".flip-card-front");
const flipCardBack = document.querySelectorAll(".flip-card-back");

flipCardFront.forEach((element, index) => {
  element.addEventListener("mouseover", () => {
    console.log("hovered");
    element.style.blur = "10px";
    flipCardBack[index].style.opacity = "1";
    flipCardBack[index].style.zIndex = "1000";
    flippCardBack[index].style.transition =
      "opacity 0.8s ease, transform 0.8s ease";
    flipCardBack[index].style.transform = "scale(1.05)";
    flipCardBack[index].style.opacity = "0";
  });

  element.addEventListener("mouseout", () => {
    console.log("hovered out");
    flipCardBack[index].style.blur = "0px";
    flipCardBack[index].style.zIndex = "0";
  });
}); */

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
