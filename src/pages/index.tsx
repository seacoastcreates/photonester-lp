import Link from 'next/link';

import { AppStoreButton, Shell } from '../components/Site';
import { AppConfig } from '../utils/AppConfig';

const steps = [
  {
    title: 'Choose how many nests',
    text: 'A nest is an album. Five is a good place to start. Slide up for finer groups or down for broader ones.',
  },
  {
    title: 'Let it scan',
    text: 'PhotoNester looks at each photo and works out which ones belong together. If you close the app partway, it picks up where it stopped.',
  },
  {
    title: 'Open your albums in Photos',
    text: 'The nests appear as ordinary albums in the Photos app. Browse them, share them, or delete them. Your originals stay where they are.',
  },
];

const privacy = [
  {
    title: 'Runs on your iPhone',
    text: 'Every photo is read and sorted on the phone itself. There is no server for it to go to.',
  },
  {
    title: 'Works offline',
    text: 'Sorting needs no connection. Airplane mode is fine.',
  },
  {
    title: 'No tracking',
    text: 'No analytics tools, no ad networks, and nothing collected about you.',
  },
  {
    title: 'One permission',
    text: 'Access to your photo library, used only to group photos into albums.',
  },
];

const pipeline = [
  ['Your photo library', 'Read on the phone'],
  ['Vision model', 'CLIP, converted to Core ML'],
  ['A fingerprint per photo', '512 numbers, not the picture'],
  ['Grouping', 'Similar fingerprints cluster together'],
  ['Albums', 'Saved to the Photos app'],
];

const faqs = [
  {
    q: 'Does PhotoNester upload my photos?',
    a: 'No. All of the work happens on your iPhone, and your photos never leave it.',
  },
  {
    q: 'Why can’t I start sorting?',
    a: 'PhotoNester needs permission to see your photo library. Turn it on in Settings › Privacy › Photos.',
  },
  {
    q: 'How do I undo it?',
    a: 'Delete the “Nest” albums in the Photos app. Deleting an album does not delete the photos inside it.',
  },
];

const Index = () => (
  <Shell title={AppConfig.title} description={AppConfig.description} path="/">
    <section className="pn-hero">
      <div className="pn-wrap pn-hero-grid">
        <div>
          <p className="pn-eyebrow">For iPhone</p>
          <h1>
            Years of photos, sorted into albums.{' '}
            <span className="pn-grad">Without leaving your phone.</span>
          </h1>
          <p className="pn-lede">
            PhotoNester goes through your camera roll, groups the photos that
            belong together, and saves each group as an album in the Photos app.
            Nothing is uploaded.
          </p>
          <AppStoreButton />
        </div>
        <div className="pn-phones">
          <img
            className="pn-phone pn-phone-back"
            src="/assets/images/screen-done.jpg"
            alt="PhotoNester after a scan, offering to open the new albums in the Photos app"
            width={357}
            height={779}
          />
          <img
            className="pn-phone pn-phone-front"
            src="/assets/images/screen-scanning.jpg"
            alt="PhotoNester scanning a library, 9,180 of 9,299 photos processed, with a slider set to 5 nests"
            width={357}
            height={779}
          />
        </div>
      </div>
    </section>

    <section className="pn-section" id="how">
      <div className="pn-wrap">
        <p className="pn-eyebrow">How it works</p>
        <h2>One slider, one scan.</h2>
        <ol className="pn-steps">
          {steps.map((step, i) => (
            <li key={step.title}>
              <span className="pn-step-num">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>

    <section className="pn-section pn-section-alt" id="privacy">
      <div className="pn-wrap pn-split">
        <div>
          <p className="pn-eyebrow">Privacy</p>
          <h2>Your photos stay on your phone.</h2>
          <p className="pn-lede">
            Most photo organizers upload your library and sort it on their
            servers. PhotoNester does the sorting on the iPhone in your hand.
          </p>
          <Link className="pn-link" href="/privacy">
            Read the privacy policy →
          </Link>
        </div>
        <ul className="pn-cards">
          {privacy.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="pn-section" id="inside">
      <div className="pn-wrap">
        <p className="pn-eyebrow">Under the hood</p>
        <h2>Groups that come from your library.</h2>
        <p className="pn-lede pn-narrow">
          PhotoNester has no fixed list of categories to force your photos into.
          It measures how alike your photos are and lets the groups form from
          what is actually there.
        </p>
        <ol className="pn-pipeline">
          {pipeline.map(([label, detail]) => (
            <li key={label}>
              <strong>{label}</strong>
              <span>{detail}</span>
            </li>
          ))}
        </ol>
        <a
          className="pn-link"
          href="https://36dunes.com/work/photonester"
          target="_blank"
          rel="noopener noreferrer"
        >
          Read how it was built →
        </a>
      </div>
    </section>

    <section className="pn-section pn-section-alt" id="faq">
      <div className="pn-wrap pn-split">
        <div>
          <p className="pn-eyebrow">Questions</p>
          <h2>Good to know.</h2>
          <p className="pn-lede">
            Something else? Write to{' '}
            <a href={`mailto:${AppConfig.supportEmail}`}>
              {AppConfig.supportEmail}
            </a>
            .
          </p>
        </div>
        <dl className="pn-faq">
          {faqs.map((faq) => (
            <div key={faq.q}>
              <dt>{faq.q}</dt>
              <dd>{faq.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <section className="pn-cta">
      <div className="pn-wrap">
        <img
          src="/assets/images/photonest-logo.png"
          alt=""
          width={84}
          height={82}
        />
        <h2>Give your camera roll a few minutes.</h2>
        <AppStoreButton />
      </div>
    </section>
  </Shell>
);

export default Index;
