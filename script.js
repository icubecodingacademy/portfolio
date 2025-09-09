// Typing effect
const texts = [
  "Python", "SQL", "HTML", "CSS", "JavaScript",
  "DevOps", "Manual Testing", "Selenium Automation",
  "Graphic Design", "Web Design", "Digital Marketing"
];

let index = 0, charIndex = 0, isDeleting = false;
const typedText = document.getElementById("typed-text");

function typeEffect() {
  let currentText = texts[index];
  if (!isDeleting) {
    typedText.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }
  } else {
    typedText.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % texts.length;
    }
  }
  setTimeout(typeEffect, isDeleting ? 70 : 120);
}
typeEffect();

// GSAP & ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Developer Section Scroll Animation
let devTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".developer-section",
    start: "top top",          // start when top of section hits top of viewport
    end: "bottom top-=1000",   // adjust as needed
    scrub: 1,
    pin: true,
    pinSpacing: true,
    anticipatePin: 1
  }
});

devTimeline.to(".developer-text", {
  x: "-60%",
  ease: "power1.inOut",
  duration: 4,
});

// Skill Bubbles Animation
const skillBubbles = gsap.utils.toArray(".skill-bubble");

const skillTimeline = gsap.timeline({
  scrollTrigger: {
    trigger: ".skills-section",
    start: "top 80%",
    end: "bottom 60%",
    toggleActions: "play none none reset",
    once: true,
  },
  defaults: { duration: 0.6, ease: "back.out(1.7)" }
});

skillTimeline.to(skillBubbles, {
  opacity: 1,
  scale: 1,
  stagger: 0.15
});

// Modal Logic
const modal = document.getElementById("skillModal");
const modalTitle = modal.querySelector(".skill-modal-title");
const modalDesc = modal.querySelector(".skill-modal-description");
const modalClose = modal.querySelector(".skill-modal-close");

const skillDescriptions = {
  JavaScript: "I am highly proficient in JavaScript, with extensive experience in building dynamic and interactive web applications.",
  HTML: "I have strong expertise in HTML, creating semantic and accessible web structures.",
  Python: "I am skilled in Python, capable of writing clean, efficient code for web development, automation, and data analysis projects.",
  SQL: "I have solid experience in SQL, designing and querying databases effectively.",
  Selenium: "I am experienced with Selenium, automating web testing to ensure high-quality delivery.",
  DevOps: "I am proficient in DevOps practices, streamlining CI/CD pipelines and automating deployment.",
  CSS: "I have advanced CSS skills, crafting responsive and visually appealing designs.",
  "Manual Testing": "I have hands-on experience in manual testing, verifying application functionality and usability."
};

// Open modal
skillBubbles.forEach(bubble => {
  bubble.addEventListener("click", () => {
    const skillName = bubble.textContent.trim();
    modalTitle.textContent = skillName;
    modalDesc.textContent = skillDescriptions[skillName] || "No description available.";
    modal.style.display = "flex";
  });
});

// Close modal
modalClose.addEventListener("click", () => modal.style.display = "none");
modal.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") modal.style.display = "none";
});

// Contact Form
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Your message has been sent.");
  contactForm.reset();
});
