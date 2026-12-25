import fs from "node:fs";
import path from "node:path";
import { codeToHtml } from "shiki";

import Activity from "./Activity";
import Hero from "./Hero";
import Nav from "./Nav";
import { Grades, Email, Sign } from "./widgets";
import projects from "./projects.json";

const github = "https://github.com/";
const profile = github + "Sulagna2005";

export default async function Page() {
  const heroPath = path.join(
    process.cwd(),
    "app",
    "Hero.tsx"
  );

  const source = fs.readFileSync(heroPath, "utf8");

  const highlightedCode = await codeToHtml(source, {
    lang: "tsx",
    theme: "github-dark",
    tabindex: false,
  });

  const hasPortrait = fs.existsSync(
    path.join(process.cwd(), "public", "portrait.webp")
  );

  return (
    <>
      {/* Floating navigation */}

      <Nav />

      <main>

        {/* ========================================
            01. HERO
        ======================================== */}

        <Hero
          code={highlightedCode}
          photo={hasPortrait}
        />

        {/* ========================================
            02. ABOUT ME
        ======================================== */}

        <section id="about">
          <div className="wrap split">

            <h2>About Me</h2>

            <div>
              <p>
                I'm Sulagna Bhattacharya, a Computer Science
                undergraduate specialising in Artificial
                Intelligence and Machine Learning. I enjoy
                breaking down complex problems, understanding
                how systems work, and turning ideas into
                practical software.
              </p>

              <p>
                With a growing interest in software engineering
                and full-stack development, I'm looking for
                opportunities to build meaningful products,
                collaborate with others, and grow as a developer.
              </p>
            </div>

          </div>
        </section>

        {/* ========================================
            03. GITHUB ACTIVITY
        ======================================== */}

        <section id="github">
          <div className="wrap">

            <span className="github-label">
              Open Source
            </span>

            <h2>GitHub Activity</h2>

            <Activity />

          </div>
        </section>

        {/* ========================================
            04. FEATURED PROJECTS
        ======================================== */}

        <section id="projects">
          <div className="wrap">

            <h2>Featured Projects</h2>

            {[
              "Individual",
              "Collaborative",
              "Ongoing",
            ].map((group) => (
              <div key={group}>

                <h4>{group}</h4>

                {projects
                  .filter((p) => p.category === group)
                  .map((p) => {

                    const url = github + p.repo;

                    const img =
                      "/" +
                      p.name.replaceAll(" ", "-") +
                      ".png";

                    return (
                      <article key={p.name}>

                        <div className="info">

                          <em>
                            {String(
                              projects.indexOf(p) + 1
                            ).padStart(2, "0")}
                          </em>

                          <div>

                            <h3>{p.name}</h3>

                            <p>{p.description}</p>

                            <div className="tags">
                              {p.stack
                                .split(" · ")
                                .map((t) => (
                                  <span key={t}>
                                    {t}
                                  </span>
                                ))}
                            </div>

                            <div className="links">

                              <a
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                GitHub ↗
                              </a>

                              {p.name === "Mazey" && (
                                <a
                                  href={url + "/releases"}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Download App ↓
                                </a>
                              )}

                              {p.demo && (
                                <a
                                  href={p.demo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  Live Demo ↗
                                </a>
                              )}

                              {p.caseStudy && (
                                <a href={p.caseStudy}>
                                  Case Study →
                                </a>
                              )}

                            </div>

                          </div>
                        </div>

                        <figure className={p.frame}>

                          {fs.existsSync("public" + img) ? (
                            <img
                              src={img}
                              alt={p.name + " interface"}
                              loading="lazy"
                            />
                          ) : (
                            <figcaption>
                              {p.name} · Screenshot pending
                            </figcaption>
                          )}

                        </figure>

                      </article>
                    );
                  })}

              </div>
            ))}

          </div>
        </section>

        {/* ========================================
            05. TECHNICAL SKILLS
        ======================================== */}

        <section id="skills">
          <div className="wrap split">

            <h2>Technical Skills</h2>

            <div>
              {[
                "Languages|Python · JavaScript · C++ · Java · SQL",
                "Web Development|React.js · Node.js · HTML · CSS · REST APIs",
                "Data & ML|MongoDB · PostgreSQL · NumPy · Pandas · scikit-learn",
                "Tools|Git · GitHub · VS Code",
              ].map((s) => (
                <p key={s}>
                  <strong>{s.split("|")[0]}</strong>
                  <br />
                  {s.split("|")[1]}
                </p>
              ))}
            </div>

          </div>
        </section>

        {/* ========================================
            06. EXPERIENCE
        ======================================== */}

        <section id="experience">
          <div className="wrap split">

            <h2>Experience</h2>

            <details>

              <summary>
                Gameonix Esports & Gaming

                <br />

                <small>
                  Web Backend Developer Intern ·
                  Oct 2025 – Jan 2026 · Remote
                </small>
              </summary>

              <p>
                I completed PowerShell training, worked on
                Follow Checker and collaborated on minor
                bug fixes in the team's backend repository
                using GitHub.
              </p>

            </details>

          </div>
        </section>

        {/* ========================================
            07. EDUCATION
        ======================================== */}

        <section id="education">
          <div className="wrap split">

            <h2>Education</h2>

            <div>

              <details>

                <summary>
                  Brainware University

                  <br />

                  <small>
                    B.Tech in Computer Science and
                    Engineering · 2024–2028
                  </small>
                </summary>

                <Grades />

              </details>

              <details>

                <summary>
                  Krishnabhabini Nari Siksha Mandir
                </summary>

                <p>
                  Higher Secondary · Science · WBCHSE · 2023
                </p>

              </details>

              <details>

                <summary>
                  St. Anthony's High School
                </summary>

                <p>
                  Secondary · WBBSE · 2021
                </p>

              </details>

            </div>
          </div>
        </section>

        {/* ========================================
            08. HACKATHONS & ACHIEVEMENTS
        ======================================== */}

        <section id="achievements">
          <div className="wrap split">

            <h2>Hackathons &amp; Achievements</h2>

            <div>

              <h3>HackOdisha 5.0</h3>

              <p>
                6th place in the Open Theme Track · 2025
                <br />
                NFTGenie · Team DevXperts
              </p>

              <h4>Participation</h4>

              <p>
                Adobe University Hackathon · 2026
                <br />
                THE XIBIT at TEXIBITION · 2026
                <br />
                NEXATHON 1.0 · 2025
              </p>

            </div>

          </div>
        </section>

        {/* ========================================
            09. TECHNICAL BLOG
            Reserved for future implementation
        ======================================== */}

        {/* ========================================
            CONTACT & SIGNATURE
        ======================================== */}

        <section id="contact">
          <div className="wrap">

            <h2>
              You’ve seen my work.
              <br />
              Now let’s talk.
            </h2>

            <p>
              Open to software engineering internships
              · Kolkata, India
            </p>

            <div className="links">

              <Email />

              <a
                href="https://www.linkedin.com/in/sulagna-bhattacharya-145993377/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn ↗
              </a>

              <a
                href={profile}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>

              <a download href="/Resume.pdf">
                Résumé ↓
              </a>

            </div>

            <div className="text-center mt-20">

              Thank you for stopping by.

              <br />

              <i>With love,</i>

              <br />

              <Sign />

            </div>

          </div>
        </section>

      </main>

      {/* ========================================
          FOOTER
      ======================================== */}

      <footer className="dark">
        <div className="wrap">
          <span>
            © {new Date().getFullYear()} Designed &amp;
            developed by Sulagna Bhattacharya
          </span>

          <a
            href="#home"
            className="back-to-top"
            aria-label="Back to top"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </>
  );
}