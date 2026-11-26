/**
 * VisiFlora Interactive Scripts
 * Progressive enhancements for modals, scroll-driven animation fallback,
 * mobile popover drawer, and customizable checkout URLs.
 */

const VISIFLORA_CONFIG = {
  // Update this single URL to change all "Order Now" / "Buy Now" checkout buttons globally
  checkoutUrl:
    "https://getvisiflora.com/welcome/?hopId=29762c75-be9d-42d8-9aab-0bbd2ebe45f7&extclid=0608",
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sync customizable checkout links
  document.querySelectorAll("[data-checkout-link]").forEach((link) => {
    link.setAttribute("href", VISIFLORA_CONFIG.checkoutUrl);
  });

  // 2. Polyfill native popover & invoker commands only if missing
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(
      () => {}
    );
  }

  // 3. Legal & Info Modal Dialog triggers (accessible showModal + light-dismiss fallback)
  const dialogTriggers = document.querySelectorAll("[data-open-dialog]");
  dialogTriggers.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetId = btn.getAttribute("data-open-dialog");
      const dialog = targetId ? document.getElementById(targetId) : null;
      if (dialog && typeof dialog.showModal === "function") {
        e.preventDefault();
        dialog.showModal();
      }
    });
  });

  // Close buttons inside dialogs
  document.querySelectorAll("dialog [data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = btn.closest("dialog");
      if (dialog) dialog.close("close");
    });
  });

  // Light-dismiss fallback for browsers without <dialog closedby="any"> (e.g., Safari)
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) {
          dialog.close("backdrop");
        }
        pressedOutside = false;
      });
    });
  }

  // Reset returnValue on close so stale return values never leak
  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  // 4. Close mobile popover drawer when an anchor link inside it is clicked
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a[href^='#']").forEach((anchor) => {
      anchor.addEventListener("click", () => {
        if (typeof mobileDrawer.hidePopover === "function") {
          try {
            mobileDrawer.hidePopover();
          } catch {
            // Ignore if already closed
          }
        }
      });
    });
  }

  // 5. Fallback for CSS scroll-driven reveal animations when view() is unsupported
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window && targets.length > 0) {
      targets.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(18px)";
        el.style.transition =
          "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)";
      });

      const observer = new IntersectionObserver(
        (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
              obs.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12 }
      );

      targets.forEach((el) => observer.observe(el));
    }
  }

  // 6. Interactive Ingredient Filter Tabs (All / Carotenoids / Vitamins & Minerals / Botanicals)
  const filterButtons = document.querySelectorAll("[data-ingredient-filter]");
  const ingredientCards = document.querySelectorAll("[data-ingredient-category]");
  if (filterButtons.length > 0 && ingredientCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.getAttribute("data-ingredient-filter");
        filterButtons.forEach((b) => {
          const active = b === button;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-indigo-900", active);
          b.classList.toggle("text-white", active);
          b.classList.toggle("shadow-md", active);
          b.classList.toggle("text-slate-700", !active);
        });

        ingredientCards.forEach((card) => {
          const cardCat = card.getAttribute("data-ingredient-category");
          const show = category === "all" || cardCat === category;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }
});
