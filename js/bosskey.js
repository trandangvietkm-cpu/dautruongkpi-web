export function initBossKey() {
  const overlay = document.getElementById("excel-camouflage");
  const toggleBtn = document.getElementById("btn-bosskey");
  const exitTrigger = document.getElementById("excel-exit-cell");

  function toggleCamouflage() {
    overlay.classList.toggle("hidden");
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleCamouflage();
    }
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", toggleCamouflage);
  }

  if (exitTrigger) {
    exitTrigger.addEventListener("dblclick", toggleCamouflage);
  }
}