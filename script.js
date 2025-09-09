// Toggle Floating Menu
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

// Typing Effect
function typeEffect(element, text, speed) {
  let i = 0;
  element.textContent = "";
  function typing() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(typing, speed);
    }
  }
  typing();
}

window.addEventListener("load", () => {
  const nameEl = document.querySelector(".name");
  const taglineEl = document.querySelector(".tagline");

  nameEl.textContent = "";
  taglineEl.textContent = "";

  typeEffect(nameEl, "HELLO I, AM\nMUHAMMAD ZAID\nI DESIGN RESPONSIVE AND USER FREINDLY WEBSITES", 100);

  setTimeout(() => {
    typeEffect(taglineEl, "Frontend Developer | Designer | Learner", 60);
  }, 2000);
});


