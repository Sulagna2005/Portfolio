"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    let animationFrame: number | null = null;

    const duration = 2500;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    /* =====================================================
       SMOOTH EASING
       ===================================================== */

    function easeInOut(progress: number) {
      return -(Math.cos(Math.PI * progress) - 1) / 2;
    }

    /* =====================================================
       CANCEL CURRENT ANIMATION
       ===================================================== */

    function cancelAnimation() {
      if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);

        animationFrame = null;
      }
    }

    /* =====================================================
       UPDATE URL AND KEYBOARD FOCUS
       ===================================================== */

    function finishNavigation(
      target: HTMLElement,
      hash: string
    ) {
      if (window.location.hash !== hash) {
        window.history.pushState(
          window.history.state,
          "",
          hash
        );
      }

      const hadTabIndex =
        target.hasAttribute("tabindex");

      if (!hadTabIndex) {
        target.setAttribute("tabindex", "-1");
      }

      target.focus({
        preventScroll: true,
      });

      if (!hadTabIndex) {
        target.addEventListener(
          "blur",
          () => {
            target.removeAttribute("tabindex");
          },
          { once: true }
        );
      }
    }

    /* =====================================================
       UNIVERSAL SCROLL ANIMATION
       ===================================================== */

    function scrollToSection(
      target: HTMLElement,
      hash: string
    ) {
      cancelAnimation();

      const startPosition = window.scrollY;

      const targetRect =
        target.getBoundingClientRect();

      const scrollMargin =
        parseFloat(
          window.getComputedStyle(target)
            .scrollMarginTop
        ) || 0;

      const maximumScroll = Math.max(
        0,
        document.documentElement.scrollHeight -
          window.innerHeight
      );

      const targetPosition =
        target.id === "home"
          ? 0
          : Math.min(
              maximumScroll,
              Math.max(
                0,
                startPosition +
                  targetRect.top -
                  scrollMargin
              )
            );

      const distance =
        targetPosition - startPosition;

      /* Accessibility */

      if (
        reducedMotion.matches ||
        Math.abs(distance) < 2
      ) {
        window.scrollTo({
          top: targetPosition,
          behavior: "instant",
        });

        finishNavigation(target, hash);

        return;
      }

      const startTime = performance.now();

      function animate(currentTime: number) {
        const elapsed =
          currentTime - startTime;

        const progress = Math.min(
          elapsed / duration,
          1
        );

        const easedProgress =
          easeInOut(progress);

        const currentPosition =
          startPosition +
          distance * easedProgress;

        window.scrollTo({
          top: currentPosition,
          behavior: "instant",
        });

        if (progress < 1) {
          animationFrame =
            requestAnimationFrame(animate);
        } else {
          animationFrame = null;

          window.scrollTo({
            top: targetPosition,
            behavior: "instant",
          });

          finishNavigation(target, hash);
        }
      }

      animationFrame =
        requestAnimationFrame(animate);
    }

    /* =====================================================
       DETECT INTERNAL LINKS
       ===================================================== */

    function handleClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      if (!(event.target instanceof Element)) {
        return;
      }

      const anchor =
        event.target.closest<HTMLAnchorElement>(
          'a[href^="#"]'
        );

      if (!anchor) return;

      if (
        anchor.hasAttribute("download") ||
        (anchor.target &&
          anchor.target !== "_self")
      ) {
        return;
      }

      const hash = anchor.getAttribute("href");

      if (!hash || hash === "#") return;

      let id: string;

      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      const target =
        document.getElementById(id);

      if (!target) return;

      event.preventDefault();

      scrollToSection(target, hash);
    }

    /* =====================================================
       KEYBOARD INTERRUPTION
       ===================================================== */

    function handleKeyDown(event: KeyboardEvent) {
      const interruptKeys = [
        "ArrowUp",
        "ArrowDown",
        "PageUp",
        "PageDown",
        "Home",
        "End",
        "Escape",
        " ",
        "Tab",
      ];

      if (interruptKeys.includes(event.key)) {
        cancelAnimation();
      }
    }

    /* =====================================================
       EVENT LISTENERS
       ===================================================== */

    document.addEventListener(
      "click",
      handleClick
    );

    window.addEventListener(
      "wheel",
      cancelAnimation,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      cancelAnimation,
      { passive: true }
    );

    window.addEventListener(
      "pointerdown",
      cancelAnimation,
      { passive: true }
    );

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener(
      "popstate",
      cancelAnimation
    );

    /* =====================================================
       CLEANUP
       ===================================================== */

    return () => {
      cancelAnimation();

      document.removeEventListener(
        "click",
        handleClick
      );

      window.removeEventListener(
        "wheel",
        cancelAnimation
      );

      window.removeEventListener(
        "touchstart",
        cancelAnimation
      );

      window.removeEventListener(
        "pointerdown",
        cancelAnimation
      );

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "popstate",
        cancelAnimation
      );
    };
  }, []);

  return null;
}