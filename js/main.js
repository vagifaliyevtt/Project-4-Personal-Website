const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

if (!reducedMotionPreference.matches && finePointer.matches) {
  const root = document.documentElement;
  let targetX = 0;
  let targetY = 0;
  let trailX = 0;
  let trailY = 0;
  let animationFrame = 0;
  let hasPointer = false;

  const animatePointerGlow = () => {
    trailX += (targetX - trailX) * 0.12;
    trailY += (targetY - trailY) * 0.12;

    root.style.setProperty("--pointer-x", `${targetX}px`);
    root.style.setProperty("--pointer-y", `${targetY}px`);
    root.style.setProperty("--pointer-trail-x", `${trailX}px`);
    root.style.setProperty("--pointer-trail-y", `${trailY}px`);

    if (Math.abs(targetX - trailX) > 0.5 || Math.abs(targetY - trailY) > 0.5) {
      animationFrame = window.requestAnimationFrame(animatePointerGlow);
    } else {
      animationFrame = 0;
    }
  };

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;

    if (!hasPointer) {
      trailX = targetX;
      trailY = targetY;
      hasPointer = true;
    }

    if (!animationFrame) {
      animationFrame = window.requestAnimationFrame(animatePointerGlow);
    }
  }, { passive: true });

  window.addEventListener("pointerleave", () => {
    hasPointer = false;
    if (animationFrame) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
    root.style.removeProperty("--pointer-x");
    root.style.removeProperty("--pointer-y");
    root.style.removeProperty("--pointer-trail-x");
    root.style.removeProperty("--pointer-trail-y");
  });
}
