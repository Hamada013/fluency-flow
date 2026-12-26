/* The app opens on the clinic's start screen (the child's name and number) since 2026-12-26. These tests check the app
   itself, as the therapist uses it: every window they open is already past that screen. */
const past = context => context.addInitScript(() => { try { localStorage['speech-entry-v1'] ||= '{"mode":"therapist"}'; } catch { /* blocked storage */ } });
module.exports = { past, opened(browser) { const make = browser.newContext.bind(browser); browser.newContext = async options => { const context = await make(options); await past(context); return context; }; return browser; } };
