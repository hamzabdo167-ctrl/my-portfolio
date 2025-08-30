const textElement = document.querySelector(".typing");
const words = [
  "Mobile Developer",
  "C++ Programming",
  "Python Programming",
  "Problem Solving",
  "Photoshop & Illustrator Designer",
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    textElement.textContent = currentWord.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  } else {
    textElement.textContent = currentWord.slice(0, ++charIndex);
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1500);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? 120 : 100);
}
typeEffect();

// skills animation
const progressBars = document.querySelectorAll(".progress-fill");
function showProgress() {
  progressBars.forEach(bar => {
    const targetWidth = bar.getAttribute("data-width");
    bar.style.width = targetWidth;
  });
}
const skillsSection = document.querySelector("#skills");
const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting) {
    showProgress();
    observer.disconnect();
  }
}, { threshold: 0.5 });
observer.observe(skillsSection);

// Animation on scroll
const serviceBoxes = document.querySelectorAll(".service-box");
const servicesObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.3 });
serviceBoxes.forEach(box => {
  box.style.opacity = "0";
  box.style.transform = "translateY(50px)";
  box.style.transition = "0.8s ease";
  servicesObserver.observe(box);
});
