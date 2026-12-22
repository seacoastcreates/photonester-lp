import { Shell } from '../components/Site';
import { AppConfig } from '../utils/AppConfig';

const PrivacyPage = () => (
  <Shell
    title="Privacy policy | PhotoNester"
    description="Privacy policy for the PhotoNester app. Photos are processed on your device and never uploaded."
    path="/privacy/"
  >
    <article className="pn-wrap pn-prose">
      <p className="pn-eyebrow">Privacy</p>
      <h1>Privacy Policy</h1>

      <p>Last updated: June 19, 2025</p>

      <p>
        At <strong>PhotoNester</strong>, your privacy is extremely important to
        us. This Privacy Policy explains how we handle information when you use
        our app.
      </p>

      <h2>1. Information We Do Not Collect</h2>
      <p>
        PhotoNester does <strong>not</strong> collect, store, or transmit any
        personal data or images. All processing happens entirely on your device.
      </p>

      <h2>2. On-Device Processing</h2>
      <p>
        All photo classification and clustering is performed locally on your
        iPhone using on-device machine learning models. Your photos never leave
        your device, and we do not transmit any photo data to external servers.
      </p>

      <h2>3. Photo Access</h2>
      <p>
        The app requires access to your photo library solely to organize your
        images into albums. This permission is used only for the intended
        purpose and nothing else.
      </p>

      <h2>4. No Third-Party Tracking</h2>
      <p>
        We do not use any third-party analytics tools, ad networks, or tracking
        technologies.
      </p>

      <h2>5. Children’s Privacy</h2>
      <p>
        PhotoNester is not directed toward children under the age of 13. We do
        not knowingly collect personal information from anyone.
      </p>

      <h2>6. Changes to This Policy</h2>
      <p>
        We may update this policy from time to time. Any changes will be posted
        here with the updated date at the top of the page.
      </p>

      <h2>7. Contact</h2>
      <p>
        If you have any questions about this policy, feel free to reach us at:{' '}
        <a href={`mailto:${AppConfig.supportEmail}`}>
          {AppConfig.supportEmail}
        </a>
      </p>
    </article>
  </Shell>
);

export default PrivacyPage;
