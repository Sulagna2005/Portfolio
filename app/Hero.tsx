import { getGitHubActivity } from "./Activity";
import HeroStats from "./HeroStats";
import About from "./About";
import HeroTouch from "./HeroTouch";

import "./hero.css";

type HeroProps = {
  photo: boolean;
  code: string;
};

export default async function Hero({
  photo,
  code,
}: HeroProps) {
  const activity = await getGitHubActivity();

  return (
    <header id="home">
      <div className="wrap hero-wrap">

        {/* =============================================
            HERO INTRODUCTION
            ============================================= */}

        <div className="hero-intro">

          {/* Availability badge */}

          <a
            href="#contact"
            className="availability-badge"
          >
            <span
              className="availability-dot"
              aria-hidden="true"
            />

            Open to Internships
          </a>

          {/* Name */}

          <h1>
            <span>SULAGNA</span>
            <span>BHATTACHARYA</span>
          </h1>

          {/* Designation */}

          <p className="role">
            Computer Science Undergraduate &amp; Aspiring Software Developer
          </p>

          {/* Description */}

          <p className="hero-description">
            Explore my projects, technical skills, experience and engineering journey.
          </p>

        </div>

        {/* =============================================
            TERMINAL
            ============================================= */}

        <div className="editor">

          {/* Terminal header */}

          <div className="editor-header">

            <div
              className="editor-controls"
              aria-hidden="true"
            >
              <span />
              <span />
              <span />
            </div>

            <div className="editor-tab">
              <span className="tsx-icon">
                TSX
              </span>

              Hero.tsx
            </div>

          </div>

          {/* Actual highlighted source code */}

          <div
            className="editor-code"
            aria-hidden="true"
            dangerouslySetInnerHTML={{
              __html: code,
            }}
          />

          {/* ===========================================
              HERO ACTIONS
              =========================================== */}

          <div className="hero-panel">

            <div className="hero-actions">

              {/* Explore projects */}

              <a
                href="#projects"
                className="hero-button hero-primary"
              >
                Explore Projects

                <span
                  className="button-arrow"
                  aria-hidden="true"
                >
                  →
                </span>
              </a>

              {/* Download resume */}

              <a
                href="/Resume.pdf"
                download
                className="hero-button hero-secondary"
              >
                Download Résumé

                <span
                  className="download-arrow"
                  aria-hidden="true"
                >
                  ↓
                </span>
              </a>

              {/* GitHub */}

              <a
                href="https://github.com/Sulagna2005"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    d="M12 .7a11.5 11.5 0 0 0-3.64
                    22.41c.58.1.79-.25.79-.56v-2.02
                    c-3.22.7-3.9-1.36-3.9-1.36
                    -.52-1.34-1.28-1.7-1.28-1.7
                    -1.05-.72.08-.7.08-.7
                    1.16.08 1.77 1.19 1.77 1.19
                    1.03 1.77 2.7 1.26 3.36.96
                    .1-.75.4-1.26.73-1.55
                    -2.57-.29-5.27-1.28-5.27-5.69
                    0-1.26.45-2.29 1.19-3.1
                    -.12-.29-.52-1.47.11-3.06
                    0 0 .97-.31 3.17 1.18
                    a11 11 0 0 1 5.78 0
                    c2.2-1.49 3.17-1.18 3.17-1.18
                    .63 1.59.23 2.77.11 3.06
                    .74.81 1.19 1.84 1.19 3.1
                    0 4.42-2.7 5.39-5.28 5.68
                    .42.36.79 1.06.79 2.15v3.04
                    c0 .31.21.67.8.56A11.5 11.5
                    0 0 0 12 .7Z"
                  />
                </svg>

                GitHub

                <span aria-hidden="true">
                  ↗
                </span>
              </a>

              {/* LinkedIn */}

              <a
                href="https://www.linkedin.com/in/sulagna-bhattacharya-145993377/"
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="18"
                  height="18"
                  aria-hidden="true"
                >
                  <path
                    d="M20.45 20.45h-3.56v-5.57
                    c0-1.33-.03-3.04-1.85-3.04
                    -1.85 0-2.14 1.45-2.14 2.94
                    v5.67H9.34V9h3.42v1.56h.05
                    c.48-.9 1.64-1.85 3.37-1.85
                    3.61 0 4.27 2.38 4.27 5.47
                    v6.27ZM5.34 7.43a2.07 2.07
                    0 1 1 0-4.14 2.07 2.07
                    0 0 1 0 4.14ZM7.12 20.45
                    H3.56V9h3.56v11.45ZM22.22
                    0H1.77C.79 0 0 .77 0 1.73
                    v20.54C0 23.23.79 24 1.77 24
                    h20.45c.98 0 1.78-.77 1.78-1.73
                    V1.73C24 .77 23.2 0 22.22 0Z"
                  />
                </svg>

                LinkedIn

                <span aria-hidden="true">
                  ↗
                </span>
              </a>

            </div>

            {/* =========================================
                HERO STATISTICS
                ========================================= */}

            <HeroStats
              contributions={
                activity?.contributions ?? null
              }
              repositories={
                activity?.repositories ?? null
              }
            />

          </div>
        </div>

        {/* =============================================
            HERO PORTRAIT
            ============================================= */}

        {photo && (
          <div className="portrait-frame">
            <img
              className="portrait"
              src="/portrait.webp"
              alt="Sulagna Bhattacharya"
              fetchPriority="high"
            />
          </div>
        )}

      </div>

      <HeroTouch />
    </header>
  );
}