// Add floating animation to form
const form = document.querySelector('.hero-form');
let mouseX = 0;
let mouseY = 0;
let formX = 0;
let formY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animate() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;

  const deltaX = (mouseX - centerX) * 0.01;
  const deltaY = (mouseY - centerY) * 0.01;

  formX += (deltaX - formX) * 0.1;
  formY += (deltaY - formY) * 0.1;

  form.style.transform = `translate(${formX}px, ${formY}px)`;

  requestAnimationFrame(animate);
}

// Start animation only on larger screens
if (window.innerWidth > 768) {
  animate();
}
