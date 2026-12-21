// Public Stripe keys are safe to expose in browser code.
// Localhost selects test mode; the production domain always selects live mode.
const isLocalTest = ['localhost', '127.0.0.1'].includes(window.location.hostname);

export const API_BASE_URL = isLocalTest
  ? 'http://localhost:3000'
  : 'https://hamel-hawks-api.vercel.app';

export const STRIPE_PUBLISHABLE_KEY = isLocalTest
  ? 'pk_test_51R9ntrJZJy0o2UfjrAQ196Owg4xFmvpoIewsSmGlEKPkp6GbNR8ljj5d2z3suvn1CWZozpkC8WIbt2HsX5WtEtTh00XTjDVrD6'
  : 'pk_live_51R9ntrJZJy0o2UfjZhZT1KKyUY8vNQ1yGNHN52i4Qh0gErkzjtLN32qIfZtSi3L1owoirPmeC01PAEquWpUfas2o00Q2FaCEc3';
