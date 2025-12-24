// ================= SPLASH SCREEN =================
const splash = document.getElementById("splash-screen");
const mainContent = document.getElementById("main-content");

splash.addEventListener("click", () => {
  splash.style.opacity = 0;
  setTimeout(() => {
    splash.style.display = "none";
    mainContent.style.display = "block";

    // Inicializa o observer somente depois de mostrar o main-content
    const sections = document.querySelectorAll(".hidden");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");

          // Adiciona show para os cards dentro da seção
          const cards = entry.target.querySelectorAll(".card");
          cards.forEach((card) => card.classList.add("show"));
        }
      });
    });

    sections.forEach((section) => observer.observe(section));
  }, 500); // tempo para o fade out
});
