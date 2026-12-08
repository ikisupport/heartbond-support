/*
 * SPDX-FileCopyrightText: © 2026-Present IKI Systems
 * SPDX-License-Identifier: LicenseRef-Proprietary
 */

/**
 * TelemetryDeck configuration for the support website.
 *
 * `TELEMETRY_DECK_APP_ID` is the App ID of the *website* app in the
 * TelemetryDeck dashboard (Dashboard → App → Set Up App). It is a public
 * identifier — it is embedded in the shipped JavaScript bundle by design and
 * is not a secret, so it lives in source rather than in a build secret. It is
 * also not something the Privacy page needs to name: an opaque app id tells a
 * visitor nothing the prose does not already say.
 *
 * Leave it empty to disable telemetry entirely: nothing is then constructed
 * and no request is ever made.
 *
 * Scope note: this covers the support website only. The HeartBond macOS and
 * iOS apps ship with no analytics of any kind, and nothing here is linked into
 * them.
 */
export const TELEMETRY_DECK_APP_ID = '28968C07-6826-4011-A187-4E8B9D31CEF3';

/**
 * Hostnames that should report as TelemetryDeck *test* signals rather than
 * production traffic — the local dev server and any `*.local` bonjour name.
 * Test signals are only visible in the dashboard's Test Mode, so development
 * never pollutes the real numbers.
 *
 * The port is not part of the hostname check, so the `localhost` entry below
 * covers a preview on any port and no extra host needs listing.
 */
export const TELEMETRY_TEST_HOSTS = [
  'localhost',
  '127.0.0.1',
  '[::1]',
  '0.0.0.0',
];
