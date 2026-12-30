/* Orikai Studio — JS leve (sem framework) */

// Torna a navegação "sticky" suave e destaca o link ativo conforme a rolagem
document.addEventListener("DOMContentLoaded", () => {
  // Fecha o FAQ ao abrir outro
  const details = document.querySelectorAll(".faq details");
  details.forEach((d) => {
    d.addEventListener("toggle", () => {
      if (d.open) {
        details.forEach((o) => { if (o !== d) o.open = false; });
      }
    });
  });

  // Ano automático no rodapé
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
