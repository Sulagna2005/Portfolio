import Image from "next/image";
import {
  MapPinIcon,
  AcademicCapIcon,
  CpuChipIcon,
  CodeBracketIcon,
  LanguageIcon,
  ServerStackIcon,
  CommandLineIcon,
  CircleStackIcon,
  MagnifyingGlassIcon,
  CodeBracketSquareIcon,
  AdjustmentsHorizontalIcon,
  PhotoIcon,
  PlusIcon,
  MinusIcon,
} from "@heroicons/react/24/outline";
import AboutClock from "./AboutClock";

import "./about.css";

export default function About() {
  return (
    <section id="about">
      <div className="wrap about-container">
        <div className="about-grid">
          {/* Left Column */}
          <div className="about-left">
            {/* Heading */}
            <h2 className="about-heading">
              <span>About Me</span>
            </h2>

            {/* Location */}
            <div className="about-location">
              <MapPinIcon aria-hidden="true" />
              <span>
                Kolkata, India | <AboutClock />
              </span>
            </div>

            {/* Portrait */}
            <div className="about-portrait-wrapper">
              <div className="about-portrait-halo" />
              <div className="about-portrait-frame">
                <Image
                  src="/about-portrait.webp"
                  alt="Sulagna Bhattacharya"
                  width={320}
                  height={320}
                  className="about-portrait"
                  sizes="(max-width: 480px) 30vw, (max-width: 700px) 220px, (max-width: 1024px) 280px, 320px"
                  priority
                />
              </div>
            </div>

            {/* Profile Details */}
            <dl className="about-profile">
              <div className="about-profile-item">
                <AcademicCapIcon aria-hidden="true" />
                <div>
                  <dt>Education</dt>
                  <dd>B.Tech CSE · 2028</dd>
                </div>
              </div>

              <div className="about-profile-item">
                <CpuChipIcon aria-hidden="true" />
                <div>
                  <dt>Specialisation</dt>
                  <dd>AI & Machine Learning</dd>
                </div>
              </div>

              <div className="about-profile-item">
                <CodeBracketIcon aria-hidden="true" />
                <div>
                  <dt>Technologies Explored</dt>
                  <dd>
                    <span className="about-tech-line-1">
                      Python, React, Flutter, FastAPI,
                    </span>
                    <span className="about-tech-line-2">
                      PostgreSQL & SQLAlchemy
                    </span>
                  </dd>
                </div>
              </div>

              <div className="about-profile-item">
                <LanguageIcon aria-hidden="true" />
                <div>
                  <dt>Languages</dt>
                  <dd>English, Bengali, Hindi</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right Column */}
          <div className="about-right">
            {/* Biography */}
            <div className="about-bio">
              <p>
                I'm <strong>Sulagna Bhattacharya</strong>, a Computer Science
                undergraduate specialising in Artificial Intelligence and
                Machine Learning. I enjoy breaking down complex problems,
                understanding how systems work, and turning ideas into practical
                software.
              </p>

              <p>
                With a growing interest in software engineering and full-stack
                development, I'm looking for opportunities to build meaningful
                products, collaborate with others, and grow as a developer.
              </p>
            </div>

            {/* Currently Exploring */}
            <div className="about-exploring">
              <h3 className="about-section-heading">Currently Exploring</h3>

              <details className="about-topic">
                <summary>
                  <ServerStackIcon aria-hidden="true" />
                  <span>Backend engineering</span>
                  <span className="about-topic-icon" aria-hidden="true">
                    <PlusIcon className="about-topic-plus" />
                    <MinusIcon className="about-topic-minus" />
                  </span>
                </summary>
                <div className="about-topic-content">
                  <p>
                    Developing REST APIs and exploring how authentication and
                    access rules protect user data. Learning how to design
                    database tables, handle invalid requests and return useful
                    error messages.
                  </p>
                </div>
              </details>

              <details className="about-topic">
                <summary>
                  <CommandLineIcon aria-hidden="true" />
                  <span>Data structures & algorithms</span>
                  <span className="about-topic-icon" aria-hidden="true">
                    <PlusIcon className="about-topic-plus" />
                    <MinusIcon className="about-topic-minus" />
                  </span>
                </summary>
                <div className="about-topic-content">
                  <p>
                    Practising data structures and algorithms in C++. Comparing
                    approaches to the same problem and checking how much time
                    and memory each one needs.
                  </p>
                </div>
              </details>

              <details className="about-topic">
                <summary>
                  <CircleStackIcon aria-hidden="true" />
                  <span>Applied machine learning</span>
                  <span className="about-topic-icon" aria-hidden="true">
                    <PlusIcon className="about-topic-plus" />
                    <MinusIcon className="about-topic-minus" />
                  </span>
                </summary>
                <div className="about-topic-content">
                  <p>
                    Exploring how feature selection and data quality affect
                    predictions. Comparing models with cross-validation and
                    examining where they make mistakes on unfamiliar data.
                  </p>
                </div>
              </details>
            </div>

            {/* How I Work */}
            <div className="about-work">
              <h3 className="about-section-heading">How I Work</h3>

              <div className="about-principles">
                <div className="about-principle">
                  <div className="about-principle-heading">
                    <MagnifyingGlassIcon aria-hidden="true" />
                    <h4>Understand</h4>
                  </div>
                  <p>Find out who needs the feature and why.</p>
                </div>

                <div className="about-principle">
                  <div className="about-principle-heading">
                    <CodeBracketSquareIcon aria-hidden="true" />
                    <h4>Build</h4>
                  </div>
                  <p>Start with a working version of the core idea.</p>
                </div>

                <div className="about-principle">
                  <div className="about-principle-heading">
                    <AdjustmentsHorizontalIcon aria-hidden="true" />
                    <h4>Refine</h4>
                  </div>
                  <p>Test the edge cases and learn from feedback.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Closing Quote */}
          <div className="about-quote">
            <p>
              <span className="about-quote-line-1">
                "I learn best when I can take
              </span>{" "}
              <span className="about-quote-line-2">
                something apart and build it back up."
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
