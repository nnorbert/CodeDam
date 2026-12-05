import { EnvelopeIcon } from "@heroicons/react/24/outline";
import { Youtube } from "lucide-react";
import codedamLogo from "../../assets/theme/CodeDam/images/codedam.webp";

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
                  <Youtube className="landing-footer__email-icon" aria-hidden="true" />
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
