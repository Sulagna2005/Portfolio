"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

type HeroStatsProps = {
  contributions: number | null;
  repositories: number | null;
};

type AnimatedNumberProps = {
  value: number | null;
};

function AnimatedNumber({
  value,
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] =
    useState(0);

  const numberRef =
    useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = numberRef.current;

    if (!element || value === null) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    let animationFrame = 0;

    const duration = 1400;

    function startAnimation() {
      const startTime = performance.now();

      function animate(currentTime: number) {
        const elapsed = currentTime - startTime;

        const progress = Math.min(
          elapsed / duration,
          1
        );

        const easedProgress =
          1 - Math.pow(1 - progress, 3);

        setDisplayValue(
          Math.round(value! * easedProgress)
        );

        if (progress < 1) {
          animationFrame =
            requestAnimationFrame(animate);
        }
      }

      animationFrame =
        requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startAnimation();
          observer.disconnect();
        }
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return (
    <span
      ref={numberRef}
      className="hero-stat-value"
    >
      {value === null
        ? "—"
        : displayValue.toLocaleString("en-US")}
    </span>
  );
}

export default function HeroStats({
  contributions,
  repositories,
}: HeroStatsProps) {
  return (
    <div className="hero-stats">

      {/* SIH Achievement */}

      <div className="hero-stat-card hero-achievement">
        <span className="hero-stat-value">
          SIH ’26
        </span>

        <span className="hero-stat-label">
          Internal Finalist
        </span>
      </div>

      {/* Dynamic GitHub Contributions */}

      <div className="hero-stat-card">
        <AnimatedNumber value={contributions} />

        <span className="hero-stat-label">
          Contributions
        </span>
      </div>

      {/* Dynamic Public Repositories */}

      <div className="hero-stat-card">
        <AnimatedNumber value={repositories} />

        <span className="hero-stat-label">
          Public Repos
        </span>
      </div>

    </div>
  );
}