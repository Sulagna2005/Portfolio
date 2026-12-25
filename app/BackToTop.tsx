"use client";

import { useEffect, useRef } from "react";

export default function BackToTop() {
  const animationRef = useRef<number | null>(null);

  const cleanupRef = useRef<(() => void) | null>(
    null
  );

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
    };
  }, []);

  function scrollToTop() {
    cleanupRef.current?.();

    const startPosition = window.scrollY;

    const duration = 2500;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function finishNavigation() {
      window.history.replaceState(
        window.history.state,
        "",
        "#home"
      );

      const home = document.getElementById("home");

      if (home) {
        home.setAttribute("tabindex", "-1");
        home.focus({ preventScroll: true });

        home.addEventListener(
          "blur",
          () => home.removeAttribute("tabindex"),
          { once: true }
        );
      }
    }

    if (reducedMotion || startPosition <= 1) {
      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      finishNavigation();

      return;
    }

    const startTime = performance.now();

    /* =========================================
       SMOOTH EASING
       ========================================= */

    function easeInOut(progress: number) {
      return -(Math.cos(Math.PI * progress) - 1) / 2;
    }

    /* =========================================
       CANCEL ON MANUAL INTERACTION
       ========================================= */

    function cancelAnimation() {
      if (animationRef.current !== null) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }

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

      cleanupRef.current = null;
    }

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
      ];

      if (interruptKeys.includes(event.key)) {
        cancelAnimation();
      }
    }

    /* =========================================
       SCROLL ANIMATION
       ========================================= */

    function animate(currentTime: number) {
      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      const easedProgress = easeInOut(progress);

      const position =
        startPosition * (1 - easedProgress);

      window.scrollTo({
        top: position,
        behavior: "instant",
      });

      if (progress < 1) {
        animationRef.current =
          requestAnimationFrame(animate);
      } else {
        cancelAnimation();

        window.scrollTo({
          top: 0,
          behavior: "instant",
        });

        finishNavigation();
      }
    }

    /* =========================================
       EVENT LISTENERS
       ========================================= */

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

    cleanupRef.current = cancelAnimation;

    animationRef.current =
      requestAnimationFrame(animate);
  }

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      Back to top

      <span aria-hidden="true">
        ↑
      </span>
    </button>
  );
}