import { setStealthAudio } from "./sound.js";

export function initBossKey() {
  const overlay = document.getElementById("excel-camouflage");
  const toggleBtn = document.getElementById("btn-bosskey");
  const exitTrigger = document.getElementById("excel-exit-cell");

  function toggleCamouflage() {
    const isHidden = overlay.classList.toggle("hidden");
    setStealthAudio(!isHidden);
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