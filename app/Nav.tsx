"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("home");

  const navRef = useRef<HTMLElement>(null);

  const indicatorRef =
    useRef<HTMLSpanElement>(null);

  const linkRefs = useRef<
    Record<string, HTMLAnchorElement | null>
  >({});

  const tapRef = useRef(0);

  useEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;

    if (!nav || !indicator) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let frame = 0;
    let lastTime = 0;

    let initialized = false;
    let currentActive = "";

    let currentX = 0;
    let currentWidth = 0;

    let targetX = 0;
    let targetWidth = 0;

    let velocityX = 0;
    let velocityWidth = 0;

    let scrollDirty = true;
    let layoutDirty = true;

    let positions: {
      id: string;
      top: number;
      center: number;
      width: number;
    }[] = [];

    /* =====================================================
       MEASURE NAVIGATION AND SECTION POSITIONS
       ===================================================== */

    function measureLayout() {
      positions = navigation.flatMap(({ id }) => {
        const section = document.getElementById(id);

        const link = linkRefs.current[id];

        if (!section || !link) return [];

        return [
          {
            id,

            top:
              section.getBoundingClientRect().top +
              window.scrollY,

            center:
              link.offsetLeft +
              link.offsetWidth / 2,

            width: link.offsetWidth,
          },
        ];
      });

      layoutDirty = false;
      scrollDirty = true;
    }

    /* =====================================================
       SCROLL-LINKED TAB TRACKING
       ===================================================== */

    function updateTarget() {
      if (!positions.length) return;

      const scrollPosition =
        window.scrollY + window.innerHeight * 0.35;

      const reachedBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      let index = 0;

      for (let i = 0; i < positions.length; i++) {
        if (scrollPosition >= positions[i].top) {
          index = i;
        }
      }

      if (reachedBottom) {
        index = positions.length - 1;
      }

      if (window.scrollY <= 5) {
        index = 0;
      }

      const section = positions[index];

      const nextSection = positions[index + 1];

      targetX = section.center;
      targetWidth = section.width;

      /*
       * Gradually move towards the next tab
       * as its section approaches.
       */

      if (
        nextSection &&
        !reachedBottom &&
        window.scrollY > 5
      ) {
        const sectionDistance =
          nextSection.top - section.top;

        const transitionDistance = Math.min(
          window.innerHeight * 0.32,
          sectionDistance * 0.45
        );

        const transitionStart =
          nextSection.top - transitionDistance;

        if (
          transitionDistance > 0 &&
          scrollPosition > transitionStart
        ) {
          const progress = Math.min(
            1,
            Math.max(
              0,
              (scrollPosition - transitionStart) /
                transitionDistance
            )
          );

          const smoothProgress =
            progress *
            progress *
            (3 - 2 * progress);

          targetX =
            section.center +
            (nextSection.center - section.center) *
              smoothProgress;

          targetWidth =
            section.width +
            (nextSection.width - section.width) *
              smoothProgress;
        }
      }

      scrollDirty = false;
    }

    /* =====================================================
       ACTIVE LABEL TRACKING
       ===================================================== */

    function updateActiveLabel() {
      if (!positions.length) return;

      let closest = positions[0];

      for (const position of positions) {
        if (
          Math.abs(position.center - currentX) <
          Math.abs(closest.center - currentX)
        ) {
          closest = position;
        }
      }

      if (currentActive !== closest.id) {
        currentActive = closest.id;

        setActive(closest.id);
      }
    }

    /* =====================================================
       CONTINUOUS SPRING ANIMATION
       ===================================================== */

    function animate(time: number) {
      frame = 0;

      if (!indicator) return;

      if (layoutDirty) {
        measureLayout();
      }

      if (scrollDirty) {
        updateTarget();
      }

      if (!positions.length) return;

      const deltaTime = lastTime
        ? Math.min((time - lastTime) / 1000, 0.033)
        : 1 / 60;

      lastTime = time;

      const reducedMotion =
        motionPreference.matches;

      if (!initialized || reducedMotion) {
        currentX = targetX;
        currentWidth = targetWidth;

        velocityX = 0;
        velocityWidth = 0;

        tapRef.current = 0;

        initialized = true;
      } else {
        /*
         * Spring physics
         */

        const stiffness = 270;
        const damping = 29;

        const accelerationX =
          (targetX - currentX) * stiffness -
          velocityX * damping;

        velocityX += accelerationX * deltaTime;

        currentX += velocityX * deltaTime;

        /*
         * Smooth width adjustment
         */

        const accelerationWidth =
          (targetWidth - currentWidth) * 300 -
          velocityWidth * 30;

        velocityWidth +=
          accelerationWidth * deltaTime;

        currentWidth +=
          velocityWidth * deltaTime;

        /*
         * Gradually release tap compression
         */

        tapRef.current *= Math.exp(
          -12 * deltaTime
        );
      }

      /* Liquid stretching */

      const speed = Math.abs(velocityX);

      const stretch = reducedMotion
        ? 0
        : Math.min(speed / 1800, 0.36);

      const squash = reducedMotion
        ? 0
        : Math.min(speed / 3600, 0.16);

      const tap = tapRef.current;

      const scaleX = 1 + stretch - tap * 0.08;

      const scaleY = 1 - squash - tap * 0.12;

      const renderedWidth = Math.max(
        currentWidth,
        1
      );

      const left =
        currentX - renderedWidth / 2;

      indicator.style.width =
        `${renderedWidth}px`;

      indicator.style.transform = `
        translate3d(${left}px, 0, 0)
        scaleX(${scaleX})
        scaleY(${scaleY})
      `;

      indicator.style.opacity = "1";

      updateActiveLabel();

      /* Stop rendering once settled */

      const moving =
        Math.abs(targetX - currentX) > 0.05 ||
        Math.abs(velocityX) > 0.1 ||
        Math.abs(targetWidth - currentWidth) >
          0.05 ||
        Math.abs(velocityWidth) > 0.1 ||
        tapRef.current > 0.001;

      if (moving) {
        frame = requestAnimationFrame(animate);
      } else {
        lastTime = 0;
      }
    }

    /* =====================================================
       ANIMATION SCHEDULER
       ===================================================== */

    function scheduleAnimation() {
      if (!frame) {
        frame = requestAnimationFrame(animate);
      }
    }

    function handleScroll() {
      scrollDirty = true;

      scheduleAnimation();
    }

    function handleResize() {
      layoutDirty = true;

      scheduleAnimation();
    }

    function handleTap() {
      if (!motionPreference.matches) {
        tapRef.current = 1;
      }

      scheduleAnimation();
    }

    /* =====================================================
       EVENT LISTENERS
       ===================================================== */

    const observer = new ResizeObserver(
      handleResize
    );

    observer.observe(nav);

    const main = document.querySelector("main");

    if (main) {
      observer.observe(main);

      Array.from(main.children).forEach(
        (section) => observer.observe(section)
      );
    }

    Object.values(linkRefs.current).forEach(
      (link) => {
        if (link) observer.observe(link);
      }
    );

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    nav.addEventListener(
      "pointerdown",
      handleTap
    );

    motionPreference.addEventListener(
      "change",
      handleResize
    );

    scheduleAnimation();

    return () => {
      cancelAnimationFrame(frame);

      observer.disconnect();

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      nav.removeEventListener(
        "pointerdown",
        handleTap
      );

      motionPreference.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* =====================================================
     NAVIGATION STRUCTURE
     ===================================================== */

  return (
    <nav
      ref={navRef}
      className="floating-nav"
      aria-label="Main navigation"
    >
      <span
        ref={indicatorRef}
        className="nav-indicator"
        aria-hidden="true"
      />

      {navigation.map(({ id, label }) => (
        <a
          key={id}
          ref={(element) => {
            linkRefs.current[id] = element;
          }}
          href={`#${id}`}
          className={
            active === id ? "active" : ""
          }
          aria-current={
            active === id
              ? "location"
              : undefined
          }
        >
          <span className="nav-label">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}