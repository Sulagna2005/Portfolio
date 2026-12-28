"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  HomeIcon,
  UserCircleIcon,
  FolderIcon,
  CodeBracketIcon,
  BriefcaseIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "github", label: "GitHub Activity" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

function NavIcon({ id }: { id: string }) {
  const commonProps = {
    "aria-hidden": "true" as const,
    focusable: "false" as const,
  };

  switch (id) {
    case "home":
      return <HomeIcon {...commonProps} />;

    case "about":
      return <UserCircleIcon {...commonProps} />;

    case "github":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          {...commonProps}
        >
          <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.02c-3.22.7-3.9-1.36-3.9-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.28 5.68.42.36.79 1.06.79 2.15v3.04c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
        </svg>
      );

    case "projects":
      return <FolderIcon {...commonProps} />;

    case "skills":
      return <CodeBracketIcon {...commonProps} />;

    case "experience":
      return <BriefcaseIcon {...commonProps} />;

    case "contact":
      return <EnvelopeIcon {...commonProps} />;

    default:
      return null;
  }
}

export default function Nav() {
  const [active, setActive] = useState("home");

  const [floating, setFloating] = useState(false);

  const [idleHidden, setIdleHidden] = useState(false);

  const navRef = useRef<HTMLElement>(null);

  const indicatorRef =
    useRef<HTMLSpanElement>(null);

  const linkRefs = useRef<
    Record<string, HTMLAnchorElement | null>
  >({});

  const tapRef = useRef(0);

  const floatingRef = useRef(false);

  const idleTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  
  const idleHiddenRef = useRef(false);

  const NAV_IDLE_DELAY = 5000;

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
       HEADER AND FLOATING NAVBAR SWITCH
       ===================================================== */

    function updateNavigationMode() {
      const scrollPosition = window.scrollY;

      if (
        scrollPosition > 80 &&
        !floatingRef.current
      ) {
        floatingRef.current = true;

        setFloating(true);
        setIdleHidden(false);

        layoutDirty = true;
        
        startIdleTimer();
      }

      if (
        scrollPosition <= 20 &&
        floatingRef.current
      ) {
        floatingRef.current = false;

        setFloating(false);
        setIdleHidden(false);
        
        clearIdleTimer();

        layoutDirty = true;
      }
    }

    /* =====================================================
       IDLE HIDING MANAGEMENT
       ===================================================== */

    function clearIdleTimer() {
      if (idleTimeoutRef.current) {
        clearTimeout(idleTimeoutRef.current);
        idleTimeoutRef.current = undefined;
      }
    }

    function startIdleTimer() {
      clearIdleTimer();

      if (!floatingRef.current) return;

      idleTimeoutRef.current = setTimeout(() => {
        if (floatingRef.current) {
          setIdleHidden(true);
          idleHiddenRef.current = true;
        }
      }, NAV_IDLE_DELAY);
    }

    function showNavbar() {
      if (!floatingRef.current) return;
      
      if (idleHiddenRef.current) {
        setIdleHidden(false);
        idleHiddenRef.current = false;
      }
      startIdleTimer();
    }

    /* =====================================================
       MEASURE NAVIGATION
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
       SCROLL TRACKING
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

      if (window.scrollY <= 20) {
        index = 0;
      }

      const section = positions[index];

      const nextSection = positions[index + 1];

      targetX = section.center;
      targetWidth = section.width;

      if (
        nextSection &&
        !reachedBottom &&
        window.scrollY > 20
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
       ACTIVE LABEL
       ===================================================== */

    function updateActiveLabel() {
      if (!positions.length) return;

      const referencePoint =
        window.scrollY + window.innerHeight * 0.35;

      let activeSection = positions[0];

      for (const position of positions) {
        if (position.top <= referencePoint) {
          activeSection = position;
        }
      }

      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

      if (reachedBottom) {
        activeSection = positions[positions.length - 1];
      }

      if (window.scrollY <= 20) {
        activeSection = positions[0];
      }

      if (currentActive !== activeSection.id) {
        currentActive = activeSection.id;

        setActive(activeSection.id);
      }
    }

    /* =====================================================
       LIQUID PILL ANIMATION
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
        const stiffness = 270;
        const damping = 29;

        const accelerationX =
          (targetX - currentX) * stiffness -
          velocityX * damping;

        velocityX += accelerationX * deltaTime;
        currentX += velocityX * deltaTime;

        const accelerationWidth =
          (targetWidth - currentWidth) * 300 -
          velocityWidth * 30;

        velocityWidth +=
          accelerationWidth * deltaTime;

        currentWidth +=
          velocityWidth * deltaTime;

        tapRef.current *= Math.exp(
          -12 * deltaTime
        );
      }

      const speed = Math.abs(velocityX);

      const stretch = reducedMotion
        ? 0
        : Math.min(speed / 1800, 0.36);

      const squash = reducedMotion
        ? 0
        : Math.min(speed / 3600, 0.16);

      const tap = tapRef.current;

      const scaleX =
        1 + stretch - tap * 0.08;

      const scaleY =
        1 - squash - tap * 0.12;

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
      updateNavigationMode();

      scrollDirty = true;

      scheduleAnimation();
      
      showNavbar();
    }

    function handleScrollEnd() {
      layoutDirty = true;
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
      
      showNavbar();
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

    nav.addEventListener(
      "pointermove",
      showNavbar,
      { passive: true }
    );

    nav.addEventListener(
      "pointerenter",
      showNavbar,
      { passive: true }
    );

    window.addEventListener(
      "pointermove",
      showNavbar,
      { passive: true }
    );

    window.addEventListener(
      "touchstart",
      showNavbar,
      { passive: true }
    );

    window.addEventListener(
      "keydown",
      showNavbar,
      { passive: true }
    );

    nav.addEventListener(
      "focusin",
      showNavbar
    );

    motionPreference.addEventListener(
      "change",
      handleResize
    );

    window.addEventListener(
      "scrollend",
      handleScrollEnd
    );

    updateNavigationMode();

    scheduleAnimation();

    return () => {
      cancelAnimationFrame(frame);

      clearIdleTimer();

      observer.disconnect();

      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleResize
      );

      window.removeEventListener(
        "scrollend",
        handleScrollEnd
      );

      window.removeEventListener(
        "pointermove",
        showNavbar
      );

      window.removeEventListener(
        "touchstart",
        showNavbar
      );

      window.removeEventListener(
        "keydown",
        showNavbar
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

  return (
    <div className="navigation-space">
      <nav
        ref={navRef}
        className={`floating-nav ${
          floating
            ? "nav-floating"
            : "nav-header"
        }${
          floating && idleHidden
            ? " is-idle"
            : ""
        }`}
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
            aria-label={label}
          >
            <span className="nav-label">
              <span className="nav-text">
                {label}
              </span>

              <span className="nav-icon">
                <NavIcon id={id} />
              </span>
            </span>

            <span
              className="nav-tooltip"
              role="tooltip"
              aria-hidden="true"
            >
              {label}
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}