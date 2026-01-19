document.addEventListener("DOMContentLoaded", () => {
  const abrir = document.getElementById("abrirGaleria");
  const cerrar = document.getElementById("cerrarGaleria");
  const modal = document.getElementById("galeriaModal");

  abrir.addEventListener("click", () => {
    modal.style.display = "block";
    document.body.classList.add("modal-abierto");
  });

  cerrar.addEventListener("click", () => {
    modal.style.display = "none";
    document.body.classList.remove("modal-abierto");
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
      document.body.classList.remove("modal-abierto");
    }
  });
});

