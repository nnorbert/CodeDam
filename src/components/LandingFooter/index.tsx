import { EnvelopeIcon } from "@heroicons/react/24/outline";
import codedamLogo from "../../assets/theme/CodeDam/images/codedam.webp";

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export function LandingFooter() {
  return (
    <section className="landing-section landing-section--footer" aria-label="Footer">
      <div className="landing-container landing-section__content">
        <div className="landing-split landing-footer">
          <div className="landing-split__media landing-footer__brand">
            <img
              src={codedamLogo}
              alt="CodeDam"
              className="landing-footer__logo"
            />
          </div>
          <div className="landing-split__text landing-footer__contact">
            <div className="landing-split__text-inner">
              <strong className="landing-split__title">Contact</strong>
              <p className="landing-split__copy">
                <a className="landing-footer__email" href="mailto:contact@codedam.eu">
                  <EnvelopeIcon className="landing-footer__email-icon" aria-hidden="true" />
                  contact@codedam.eu
                </a>
              </p>
              <p className="landing-split__copy">
                <a
                  className="landing-footer__email"
                  href="https://www.youtube.com/@CodeDamEU"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <YoutubeIcon className="landing-footer__email-icon" />
                  YouTube
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
