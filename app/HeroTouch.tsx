"use client";

import { useEffect, useRef } from "react";

export default function HeroTouch() {
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    const heroName = document.querySelector(
      ".hero-intro h1"
    ) as HTMLElement | null;

    const statCards = Array.from(
      document.querySelectorAll(".hero-stat-card")
    ) as HTMLElement[];

    const sectionHeadings = Array.from(
      document.querySelectorAll(".section-title, .about-heading")
    ) as HTMLElement[];

    const targets = [heroName, ...statCards, ...sectionHeadings].filter(
      Boolean
    ) as HTMLElement[];

    if (targets.length === 0) return;

    const activeElements = new Set<HTMLElement>();
    const scrollCancelThreshold = 5;
    const pointerStarts = new Map<
      number,
      { x: number; y: number }
    >();

    function addActive(element: HTMLElement) {
      element.classList.add("is-touch-active");
      activeElements.add(element);
    }

    function removeActive(element: HTMLElement) {
      element.classList.remove("is-touch-active");
      activeElements.delete(element);
    }

    function clearAll() {
      activeElements.forEach((el) => {
        el.classList.remove("is-touch-active");
      });
      activeElements.clear();
      pointerStarts.clear();
    }

    function handlePointerDown(event: PointerEvent) {
      if (
        event.pointerType !== "touch" &&
        event.pointerType !== "pen"
      ) {
        return;
      }

      const target = event.currentTarget as HTMLElement;

      pointerStarts.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY,
      });

      addActive(target);
    }

    function handlePointerMove(event: PointerEvent) {
      const start = pointerStarts.get(event.pointerId);
      if (!start) return;

      const deltaX = Math.abs(event.clientX - start.x);
      const deltaY = Math.abs(event.clientY - start.y);

      if (
        deltaX > scrollCancelThreshold ||
        deltaY > scrollCancelThreshold
      ) {
        const target = event.currentTarget as HTMLElement;
        removeActive(target);
        pointerStarts.delete(event.pointerId);
      }
    }

    function handlePointerUp(event: PointerEvent) {
      const target = event.currentTarget as HTMLElement;
      pointerStarts.delete(event.pointerId);
      
      // Allow 700ms for nameShine animation to complete
      setTimeout(() => {
        removeActive(target);
      }, 700);
    }

    function handlePointerCancel(event: PointerEvent) {
      const target = event.currentTarget as HTMLElement;
      removeActive(target);
      pointerStarts.delete(event.pointerId);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        clearAll();
      }
    }

    targets.forEach((element) => {
      element.addEventListener(
        "pointerdown",
        handlePointerDown
      );
      element.addEventListener(
        "pointermove",
        handlePointerMove
      );
      element.addEventListener("pointerup", handlePointerUp);
      element.addEventListener(
        "pointercancel",
        handlePointerCancel
      );
    });

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    cleanupRef.current = () => {
      targets.forEach((element) => {
        element.removeEventListener(
          "pointerdown",
          handlePointerDown
        );
        element.removeEventListener(
          "pointermove",
          handlePointerMove
        );
        element.removeEventListener(
          "pointerup",
          handlePointerUp
        );
        element.removeEventListener(
          "pointercancel",
          handlePointerCancel
        );
      });

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );

      clearAll();
    };

    return () => {
      cleanupRef.current?.();
    };
  }, []);

  return null;
}
