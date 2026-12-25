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

type DecodedTextProps = {
  text: string;
};

function DecodedText({ text }: DecodedTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const textRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = textRef.current;

    if (!element || hasAnimated.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setDisplayText(text);
      hasAnimated.current = true;
      return;
    }

    let animationFrame = 0;

    const duration = 1400;
    const charRefreshInterval = 60;

    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@X01";

    function getRandomChar(): string {
      return chars[Math.floor(Math.random() * chars.length)];
    }

    function startAnimation() {
      const startTime = performance.now();
      let lastRefreshTime = startTime;

      function animate(currentTime: number) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const timeSinceRefresh = currentTime - lastRefreshTime;

        if (timeSinceRefresh >= charRefreshInterval) {
          const resolvedCount = Math.floor(progress * text.length);

          let result = "";

          for (let i = 0; i < text.length; i++) {
            if (text[i] === " ") {
              result += " ";
            } else if (i < resolvedCount) {
              result += text[i];
            } else {
              result += getRandomChar();
            }
          }

          setDisplayText(result);
          lastRefreshTime = currentTime;
        }

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        } else {
          setDisplayText(text);
          hasAnimated.current = true;
        }
      }

      animationFrame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          startAnimation();
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [text]);

  return (
    <span
      ref={textRef}
      className="hero-stat-value"
      aria-label={text}
    >
      {displayText}
    </span>
  );
}

function AnimatedNumber({
  value,
}: AnimatedNumberProps) {
  const [displayValue, setDisplayValue] =
    useState(value ?? 0);

  const numberRef =
    useRef<HTMLSpanElement>(null);

  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = numberRef.current;

    if (!element || value === null || hasAnimated.current) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setDisplayValue(value);
      hasAnimated.current = true;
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
        } else {
          hasAnimated.current = true;
        }
      }

      animationFrame =
        requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          startAnimation();
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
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
        <DecodedText text="SIH '26" />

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
