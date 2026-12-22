import Link from 'next/link';
import type { ReactNode } from 'react';

import { Meta } from '../layout/Meta';
import { AppConfig } from '../utils/AppConfig';

const AppStoreButton = ({ small }: { small?: boolean }) => (
  <a
    className={small ? 'pn-store pn-store-sm' : 'pn-store'}
    href={AppConfig.appStore}
    target="_blank"
    rel="noopener noreferrer"
  >
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.05 12.54c-.03-2.76 2.25-4.08 2.35-4.15-1.28-1.87-3.27-2.13-3.98-2.16-1.69-.17-3.3 1-4.16 1-.86 0-2.18-.97-3.59-.95-1.85.03-3.55 1.07-4.5 2.72-1.92 3.33-.49 8.26 1.38 10.96.91 1.32 2 2.81 3.43 2.76 1.38-.06 1.9-.89 3.56-.89 1.66 0 2.13.89 3.59.86 1.48-.03 2.42-1.35 3.33-2.68 1.05-1.53 1.48-3.02 1.5-3.1-.03-.01-2.88-1.1-2.91-4.37zM14.32 4.44c.76-.92 1.27-2.2 1.13-3.47-1.09.04-2.42.73-3.2 1.65-.7.81-1.32 2.11-1.15 3.36 1.22.09 2.46-.62 3.22-1.54z" />
    </svg>
    <span>
      <small>Download on the</small>
      App Store
    </span>
  </a>
);

const Header = () => (
  <header className="pn-header">
    <div className="pn-wrap pn-header-row">
      <Link href="/" className="pn-brand">
        <img
          src="/assets/images/photonest-logo.png"
          alt=""
          width={34}
          height={33}
        />
        PhotoNester
      </Link>
      <nav className="pn-nav" aria-label="Main">
        <Link href="/#how">How it works</Link>
        <Link href="/#privacy">Privacy</Link>
        <Link href="/support">Support</Link>
        <AppStoreButton small />
      </nav>
    </div>
  </header>
);

const Footer = () => (
  <footer className="pn-footer">
    <div className="pn-wrap pn-footer-row">
      <p>
        © {new Date().getFullYear()} PhotoNester. Made by{' '}
        <a href="https://36dunes.com" target="_blank" rel="noopener noreferrer">
          36 Dunes
        </a>
        .
      </p>
      <nav aria-label="Footer">
        <Link href="/support">Support</Link>
        <Link href="/privacy">Privacy policy</Link>
        <a
          href="https://github.com/seacoastcreates/PhotoNest"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </nav>
    </div>
  </footer>
);

type IShellProps = {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
};

const Shell = (props: IShellProps) => (
  <div className="pn">
    <Meta
      title={props.title}
      description={props.description}
      canonical={`${AppConfig.url}${props.path}`}
    />
    <Header />
    <main>{props.children}</main>
    <Footer />
  </div>
);

export { AppStoreButton, Shell };
