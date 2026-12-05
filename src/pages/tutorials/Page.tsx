import { Link, useParams } from "react-router-dom";
import { Header } from "../../components/Header";
import { LandingFooter } from "../../components/LandingFooter";
import "../../LandingPage.scss";
import "./Page.scss";
import { tutorialExampleHref, tutorialExamples } from "./examples";
import { tutorialEmbedUrl, tutorialLessons, tutorialPath, tutorialWatchUrl } from "./lessons";

export default function TutorialsPage() {
  const { lessonSlug } = useParams();
  const matchedIndex = tutorialLessons.findIndex((lesson) => lesson.slug === lessonSlug);
  const activeIndex = matchedIndex === -1 ? 0 : matchedIndex;
  const activeLesson = tutorialLessons[activeIndex];
  const lessonCount = tutorialLessons.length;

  return (
    <div className="landing-page">
      <header className="landing-section landing-section--page-header">
        <div className="landing-container landing-container--flush-y">
          <Header activeMenuItem="tutorials" showBeavy={false} />
        </div>
      </header>

      <main className="landing-main">
        <section className="tutorials-videos" aria-labelledby="video-tutorials-heading">
          <div className="landing-container">
            <header className="tutorials-videos__intro">
              <p className="tutorials-videos__eyebrow">{lessonCount} short lessons</p>
              <h1 id="video-tutorials-heading">Video tutorials</h1>
              <p className="tutorials-videos__lead">
                Follow along from the first block to saving a project. Pick a lesson, or watch them in order.
              </p>
            </header>

            <div className="tutorials-player">
              <div className="tutorials-player__stage">
                <div className="tutorials-player__frame">
                  <iframe
                    key={activeLesson.id}
                    src={tutorialEmbedUrl(activeLesson.id)}
                    title={activeLesson.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                </div>
                <div className="tutorials-player__meta">
                  <p className="tutorials-player__index">
                    Lesson {activeIndex + 1} of {lessonCount}
                  </p>
                  <h2>{activeLesson.title}</h2>
                  <p>{activeLesson.description}</p>
                  <a
                    className="tutorials-player__youtube"
                    href={tutorialWatchUrl(activeLesson.id)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Watch on YouTube
                  </a>
                </div>
              </div>

              <ol className="tutorials-playlist">
                {tutorialLessons.map((lesson, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <li key={lesson.id}>
                      <Link
                        to={tutorialPath(lesson)}
                        className={`tutorials-playlist__item${isActive ? " is-active" : ""}`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <span className="tutorials-playlist__number" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="tutorials-playlist__title">{lesson.title}</span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="tutorials-examples">
              <section className="tutorials-examples__catalog" aria-labelledby="tutorial-examples-heading">
                <h2 id="tutorial-examples-heading">Examples</h2>
                <ol className="tutorials-examples__list">
                  {tutorialExamples.map((example, index) => (
                    <li key={example.file}>
                      <a
                        className="tutorials-examples__item"
                        href={tutorialExampleHref(example)}
                        download={example.file}
                      >
                        <span className="tutorials-examples__number" aria-hidden="true">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="tutorials-examples__copy">
                          <span className="tutorials-examples__title">{example.title}</span>
                          <span className="tutorials-examples__description">{example.description}</span>
                        </span>
                        <span className="tutorials-examples__action">Download</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </section>

              <aside className="tutorials-examples__guide" aria-labelledby="tutorial-examples-guide-heading">
                <h2 id="tutorial-examples-guide-heading">How to load one</h2>
                <p>Each file is a CodeDam project. Load it, press Run, then change a number or a word and run it again.</p>
                <ol className="tutorials-examples__steps">
                  <li>
                    <span className="tutorials-examples__number" aria-hidden="true">01</span>
                    <span>Download an example.</span>
                  </li>
                  <li>
                    <span className="tutorials-examples__number" aria-hidden="true">02</span>
                    <span>Open the playground.</span>
                  </li>
                  <li>
                    <span className="tutorials-examples__number" aria-hidden="true">03</span>
                    <span>Choose Load and pick the file.</span>
                  </li>
                  <li>
                    <span className="tutorials-examples__number" aria-hidden="true">04</span>
                    <span>Press Run to see what it does.</span>
                  </li>
                </ol>
              </aside>
            </div>

            <p className="tutorials-videos__cta">
              <a className="tutorials-videos__cta-link" href="/playground">
                Try it in the playground
              </a>
            </p>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
