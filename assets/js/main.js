/**
 * VisiFlora Interactive Scripts
 * Progressive enhancements for modals, scroll progress, scroll-driven animation
 * fallback, mobile popover drawer, interactive mechanism/symptom/package selectors,
 * and customizable checkout URLs.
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

  // 2. Polyfill native popover only if missing
  if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
    import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(
      () => {}
    );
  }

  // 3. Scroll progress bar fallback when animation-timeline: scroll() is unsupported
  const scrollProgress = document.getElementById("scroll-progress");
  if (
    scrollProgress &&
    !CSS.supports("animation-timeline", "scroll()") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      scrollProgress.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // 4. Legal & Info Modal Dialog triggers (accessible showModal + light-dismiss fallback)
  document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetId = btn.getAttribute("data-open-dialog");
      const dialog = targetId ? document.getElementById(targetId) : null;
      if (dialog && typeof dialog.showModal === "function") {
        e.preventDefault();
        dialog.showModal();
      }
    });
  });

  document.querySelectorAll("dialog [data-close-dialog]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dialog = btn.closest("dialog");
      if (dialog) dialog.close("close");
    });
  });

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

  document.querySelectorAll("dialog").forEach((dialog) => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  // 5. Close mobile popover drawer when an anchor link inside it is clicked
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

  // 6. Fallback for CSS scroll-driven reveal animations when view() is unsupported
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    window.matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const targets = document.querySelectorAll(".reveal-on-scroll");
    if ("IntersectionObserver" in window && targets.length > 0) {
      targets.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(16px)";
        el.style.transition =
          "opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1), transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)";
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
        { threshold: 0.1 }
      );

      targets.forEach((el) => observer.observe(el));
    }
  }

  // 7. Interactive Ingredient Filter Pills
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

  // 8. Interactive Inside-Out Vision Support Pill Highlights
  const pillarButtons = document.querySelectorAll("[data-vision-pillar]");
  const pillarNote = document.getElementById("vision-pillar-note");
  if (pillarButtons.length > 0 && pillarNote) {
    const pillarNotes = {
      retinal:
        "Targeted carotenoids (Lutein & Zeaxanthin) concentrate in the retina and macula to support clarity and long-term ocular health.",
      gut:
        "Built on the gut-eye connection: digestion and nutrient absorption work together so vital botanicals and vitamins reach your eyes.",
      bluelight:
        "Antioxidant defense helps filter modern digital screen blue light and combat daily oxidative stress.",
    };

    pillarButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-vision-pillar");
        pillarButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-indigo-950", active);
          b.classList.toggle("text-white", active);
          b.classList.toggle("shadow-md", active);
          b.classList.toggle("bg-white/80", !active);
          b.classList.toggle("text-indigo-950", !active);
        });
        if (key && pillarNotes[key]) {
          pillarNote.textContent = pillarNotes[key];
        }
      });
    });
  }

  // 9. Interactive "How Does VisiFlora Work?" 4-Step Mechanism Spotlight
  const stepButtons = document.querySelectorAll("[data-step-trigger]");
  const stepCards = document.querySelectorAll("[data-step-card]");
  if (stepButtons.length > 0 && stepCards.length > 0) {
    const activateStep = (stepNum) => {
      stepButtons.forEach((b) => {
        const active = b.getAttribute("data-step-trigger") === stepNum;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("bg-indigo-950", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("shadow-md", active);
        b.classList.toggle("text-slate-700", !active);
      });
      stepCards.forEach((card) => {
        const active = card.getAttribute("data-step-card") === stepNum;
        card.classList.toggle("step-card-active", active);
      });
    };

    stepButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateStep(btn.getAttribute("data-step-trigger"));
      });
    });

    stepCards.forEach((card) => {
      card.addEventListener("click", () => {
        activateStep(card.getAttribute("data-step-card"));
      });
    });
  }

  // 10. Interactive Eye Symptom Goal Matcher
  const symptomButtons = document.querySelectorAll("[data-symptom-filter]");
  const symptomCards = document.querySelectorAll("[data-symptom-tags]");
  if (symptomButtons.length > 0 && symptomCards.length > 0) {
    symptomButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const goal = btn.getAttribute("data-symptom-filter");
        symptomButtons.forEach((b) => {
          const active = b === btn;
          b.setAttribute("aria-pressed", String(active));
          b.classList.toggle("bg-indigo-900", active);
          b.classList.toggle("text-white", active);
          b.classList.toggle("shadow-md", active);
          b.classList.toggle("text-slate-700", !active);
        });

        symptomCards.forEach((card) => {
          const tags = (card.getAttribute("data-symptom-tags") || "").split(",");
          const match = goal === "all" || tags.includes(goal);
          card.classList.toggle("hidden", !match);
        });
      });
    });
  }

  // 11. Interactive Package Selector & Live Summary Bar
  const pkgCards = document.querySelectorAll("[data-package-card]");
  const pkgSelectBtns = document.querySelectorAll("[data-select-package]");
  const summaryTitle = document.getElementById("selected-pkg-title");
  const summaryDetail = document.getElementById("selected-pkg-detail");

  if (pkgCards.length > 0 && summaryTitle && summaryDetail) {
    const packageData = {
      starter: {
        title: "Starter — 2 Bottles (60-Day Supply)",
        detail: "$79 / bottle · Total: $158 (+ small shipping fee) · Save $40",
      },
      ultimate: {
        title: "Ultimate — 6 Bottles (Best Value · 180-Day Supply)",
        detail: "$49 / bottle · Total: $294 · Free US Shipping + 3 Free eBooks · Save $434",
      },
      advanced: {
        title: "Advanced — 3 Bottles (Most Popular · 90-Day Supply)",
        detail: "$59 / bottle · Total: $177 · Free US Shipping + 3 Free eBooks · Save $302",
      },
    };

    const selectPkg = (pkgKey) => {
      pkgCards.forEach((c) => {
        const active = c.getAttribute("data-package-card") === pkgKey;
        c.classList.toggle("pkg-selected", active);
      });
      pkgSelectBtns.forEach((b) => {
        const active = b.getAttribute("data-select-package") === pkgKey;
        b.setAttribute("aria-pressed", String(active));
        b.textContent = active ? "Selected Package ✓" : "Select This Pack";
        b.classList.toggle("bg-emerald-600", active);
        b.classList.toggle("text-white", active);
        b.classList.toggle("bg-white/80", !active);
        b.classList.toggle("text-indigo-950", !active);
      });
      if (packageData[pkgKey]) {
        summaryTitle.textContent = packageData[pkgKey].title;
        summaryDetail.textContent = packageData[pkgKey].detail;
      }
    };

    pkgSelectBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        selectPkg(btn.getAttribute("data-select-package"));
      });
    });
  }
});
