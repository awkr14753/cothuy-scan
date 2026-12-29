/**
 * CoThuy Attendance Scanner - Configuration
 * ==========================================
 * Set API_BASE to your Google Apps Script Web App /exec URL.
 *
 * How to get it:
 *   1. Open https://script.google.com and select your project
 *   2. Click "Deploy" > "Manage deployments"
 *   3. Copy the Web App URL (ends in /exec)
 *
 * The scanner calls this backend via JSONP (<script> injection), so no CORS
 * configuration is needed on either side. All check-in actions are validated
 * server-side (classroom access code + QR tokens).
 */
window.COTHUY_CONFIG = {
  // Google Apps Script Web App /exec URL (JSONP API endpoint).
  // Uses the /a/~/macros format, which avoids multi-account mobile browser
  // routing issues (the plain macros/s/... form can fail on phones signed into
  // several Google accounts). Same deployment either way.
  API_BASE: 'https://script.google.com/a/~/macros/s/AKfycbzAfbq-NpR5KiEdsVsWSSRIv7z7Z2d_WE9DLZOddudawoR3UHvzDohmC38zpga_05U/exec',

  // Set to true for verbose console logging
  DEBUG: false,
};