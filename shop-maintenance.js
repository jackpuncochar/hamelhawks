// Keep the public shop closed while production checkout is under investigation.
// Localhost automatically opens the shop for safe test-mode checkout work.
const localHosts = new Set(['localhost', '127.0.0.1']);
export const SHOP_MAINTENANCE_MODE = !localHosts.has(window.location.hostname);
