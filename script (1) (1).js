// Search Functionality
function searchCourses() {
  const input = document.getElementById("courseInput").value.toLowerCase();
  const cards = document.querySelectorAll(".glass-card");

  cards.forEach((card) => {
    const title = card.querySelector("h3").innerText.toLowerCase();
    if (title.includes(input)) {
      card.style.display = "block";
      card.style.opacity = "1";
    } else {
      card.style.display = "none";
    }
  });
}

// Mouse movement effect for cards (Spatial effect)
document.addEventListener("mousemove", (e) => {
  const cards = document.querySelectorAll(".glass-card");
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  cards.forEach((card) => {
    card.style.transform = `translate(${(x - 0.5) * 10}px, ${(y - 0.5) * 10}px) translateY(${card.style.display === "none" ? "0" : "-10px"})`;
  });
});

// Watson Initialization
document.getElementById("watson-anchor").addEventListener("click", () => {
  alert(
    "Watson Assistant System: Ready for deployment. Paste your cloud script here.",
  );
});
