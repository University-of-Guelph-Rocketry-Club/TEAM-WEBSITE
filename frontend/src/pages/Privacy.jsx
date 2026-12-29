import { site } from '../content/site'
import { usePageMeta } from '../utils/pageMeta'

export default function Privacy() {
  usePageMeta({
    title: 'Privacy policy',
    description: 'Privacy and cookie practices for the University of Guelph Rocketry Club website.',
    path: '/privacy'
  })

  const openCookiePreferences = () => {
    window.dispatchEvent(new CustomEvent('openCookiePreferences'))
  }

  return (
    <>
      <section className="gr-page-band gr-dark" aria-labelledby="privacy-title">
        <div className="gr-wrap">
          <h1 id="privacy-title">Privacy policy</h1>
          <p>Last updated: January 24, 2026</p>
        </div>
      </section>

      <section className="gr-wrap gr-section">
        <div className="gr-legal">
          <section aria-labelledby="priv-intro">
            <h2 id="priv-intro">Introduction</h2>
            <p>
              The University of Guelph Rocketry Club (“we”, “our” or “us”) respects your privacy.
              This Privacy Policy explains how we collect, use and protect information when you
              visit our website or use our club assistant.
            </p>
          </section>

          <section aria-labelledby="priv-collect">
            <h2 id="priv-collect">Information we collect</h2>
            <ul>
              <li>
                <strong>Website analytics (optional):</strong> Anonymous visitor counts, page views
                and navigation patterns when you grant analytics cookie consent.
              </li>
              <li>
                <strong>Technical web logs:</strong> Standard browser, device and IP metadata
                handled by our hosting infrastructure.
              </li>
              <li>
                <strong>Club assistant conversations (when used):</strong> Messages, responses and
                timestamps processed to answer club questions (limited to 12 messages per 12 hours).
              </li>
            </ul>
            <p>
              We do not collect names, email addresses or directly identifying personal details
              unless you choose to share them (such as emailing the club or joining our GitHub
              organisation). Please do not enter passwords or sensitive personal data into the chat
              assistant.
            </p>
          </section>

          <section aria-labelledby="priv-cookies">
            <h2 id="priv-cookies">Cookies and consent</h2>
            <p>
              Essential storage keeps core features (including your checklist progress and saved
              cookie choice) working. Optional Google Analytics cookies stay off until you choose
              “Allow analytics”.
            </p>
            <div>
              <button type="button" className="gr-scale-btn" onClick={openCookiePreferences}>
                Update cookie preferences
              </button>
            </div>
          </section>

          <section aria-labelledby="priv-third">
            <h2 id="priv-third">Third-party services</h2>
            <ul>
              <li>
                <strong>Vercel:</strong> Website hosting —{' '}
                <a
                  href="https://vercel.com/legal/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Vercel Privacy Policy
                </a>
              </li>
              <li>
                <strong>Google Analytics:</strong> Optional anonymous site analytics —{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Privacy Policy
                </a>
              </li>
              <li>
                <strong>OpenAI:</strong> Processing for club assistant responses —{' '}
                <a
                  href="https://openai.com/policies/privacy-policy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  OpenAI Privacy Policy
                </a>
              </li>
            </ul>
          </section>

          <section aria-labelledby="priv-contact">
            <h2 id="priv-contact">Contact us</h2>
            <p>
              <strong>{site.clubName}</strong>
              <br />
              Email: <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              Location: University of Guelph, Ontario, Canada
            </p>
            <p>
              For urgent privacy matters, data deletion requests or security concerns, contact our
              Technical Lead at <a href="mailto:nick.buzali@gmail.com">nick.buzali@gmail.com</a>.
            </p>
          </section>

          <section aria-labelledby="priv-disclaimer">
            <h2 id="priv-disclaimer">Disclaimer and updates</h2>
            <p>
              Our website and assistant are provided “as is” without warranties. As a student-run
              organisation, we maintain reasonable safeguards and post policy updates here with a
              revised date.
            </p>
          </section>
        </div>
      </section>
    </>
  )
}
