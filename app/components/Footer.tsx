/*
 * SPDX-FileCopyrightText: © 2026-Present IKI Systems
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import s from './Footer.module.css';
import { useLocaleApi } from '../lib/locale';
import { signal } from '../lib/telemetry';

/** The year of the build, set by `define` in vite.config.ts. */
declare const __BUILD_YEAR__: number;

/**
 * Shared footer: the same four page links as the navbar, a link out to IKI
 * Systems, and the copyright line.
 *
 * `copyrightHtml` is a template in copy.json carrying an `<a>`, so it is set
 * as HTML rather than text — the one place on the site that is. The two
 * placeholders are filled here exactly as the Angular shell filled them.
 */
export function Footer() {
  const locale = useLocaleApi();
  const { copy } = locale;

  // The prerendered page carries the year it was built in, and hydration keeps
  // that HTML. Starting from the same build year and then moving to the
  // visitor's year is what makes React write the line again; starting from
  // `new Date()` would change no state and leave the old year on the page.
  const [year, setYear] = useState(__BUILD_YEAR__);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const copyright = copy.app.footer.copyrightHtml
    .replace('{{year}}', String(year))
    .replace('{{ikiSystemsHome}}', copy.links.ikiSystemsHome);

  return (
    <footer className={s.footer}>
      <div className={`container ${s.footer__inner}`}>
        <nav className={s.footer__links} aria-label="Footer">
          <Link to={locale.path('')}>{copy.app.footer.links.home}</Link>
          <Link to={locale.path('getting-started')}>{copy.app.footer.links.gettingStarted}</Link>
          <Link to={locale.path('privacy')}>{copy.app.footer.links.privacy}</Link>
          <Link to={locale.path('terms')}>{copy.app.footer.links.terms}</Link>
          {/* Only this anchor reports `cta.iki_systems`. The copyright line
              below carries a second link to the same URL, and wiring both
              would count one visitor's single click twice. */}
          <a
            href={copy.links.ikiSystemsHome}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => signal('cta.iki_systems', { placement: 'footer' })}
          >
            {copy.app.footer.links.ikiSystems}
          </a>
        </nav>
        <p className={s.footer__fine} dangerouslySetInnerHTML={{ __html: copyright }} />
      </div>
    </footer>
  );
}
