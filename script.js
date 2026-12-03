(() => {
  "use strict";

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const targetId = button.getAttribute("data-copy-target");
      const source = targetId ? document.getElementById(targetId) : null;
      const status = button.parentElement?.querySelector("[data-copy-status]");
      if (!source) return;
      const text = source.textContent || "";
      try {
        await navigator.clipboard.writeText(text);
        if (status) status.textContent = "Copied to clipboard";
      } catch {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
        if (status) status.textContent = "Selected — press Ctrl/Cmd+C";
      }
      window.setTimeout(() => {
        if (status) status.textContent = "";
      }, 2400);
    });
  });

  const scene = document.querySelector(".paper-scene");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = matchMedia("(hover: hover) and (pointer: fine)");
  if (!scene) return;

  let frame = 0;
  let x = 0;
  let y = 0;

  const reset = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    scene.style.setProperty("--paper-x", "0px");
    scene.style.setProperty("--paper-y", "0px");
  };

  window.addEventListener("pointermove", (event) => {
    if (motion.matches || !mouse.matches || event.pointerType !== "mouse") return;
    x = (event.clientX / innerWidth - .5) * 12;
    y = (event.clientY / innerHeight - .5) * 12;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      scene.style.setProperty("--paper-x", `${x.toFixed(2)}px`);
      scene.style.setProperty("--paper-y", `${y.toFixed(2)}px`);
      frame = 0;
    });
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", reset);
  motion.addEventListener("change", reset);
  mouse.addEventListener("change", reset);
})();
