import Link from 'next/link';

import { Shell } from '../components/Site';
import { AppConfig } from '../utils/AppConfig';

const SupportPage = () => (
  <Shell
    title="Support | PhotoNester"
    description="Help with PhotoNester, the iPhone app that sorts your photos into albums on your device."
    path="/support/"
  >
    <article className="pn-wrap pn-prose">
      <p className="pn-eyebrow">Support</p>
      <h1>PhotoNester support</h1>
      <p>
        PhotoNester sorts the photos on your iPhone into albums of photos that
        belong together. Everything happens on your device, with no connection
        needed.
      </p>

      <h2>Need help?</h2>
      <p>
        If something isn’t working, email{' '}
        <a href={`mailto:${AppConfig.supportEmail}`}>
          {AppConfig.supportEmail}
        </a>
        .
      </p>

      <h2>Frequently asked questions</h2>
      <h3>Why can’t I start sorting?</h3>
      <p>
        Make sure PhotoNester has permission to see your photo library, in
        Settings › Privacy › Photos.
      </p>
      <h3>Does PhotoNester upload my photos?</h3>
      <p>
        No. All processing is done on your iPhone. Your photos never leave your
        device.
      </p>
      <h3>How can I reset the albums?</h3>
      <p>
        Delete the auto-created “Nest” albums in the Photos app. Deleting an
        album does not delete the photos inside it.
      </p>

      <h2>Privacy policy</h2>
      <p>
        Read the <Link href="/privacy">privacy policy</Link>.
      </p>
    </article>
  </Shell>
);

export default SupportPage;
