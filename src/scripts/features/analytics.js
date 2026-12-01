// Vercel Web Analytics, page views only. The script comes from the site's own origin (the address is in the
// page's <meta name="vf-analytics">) and is added here, with no inline code. It counts a view on load and then
// on every history.pushState with a new path and on Back / Forward, which is exactly what soft navigation does.
// Nothing is loaded on a local host, from a file, or inside a frame.

function isPublicSite() {
  const host = location.hostname;
  if (location.protocol === 'file:' || !host.includes('.')) return false;
  if (/^(localhost|127\.|0\.0\.0\.0|\[?::1)/.test(host) || /^\d+\.\d+\.\d+\.\d+$/.test(host) || host.endsWith('.local')) return false;
  try { return window.top === window.self; } catch (error) { return false; }
}

export function init() {
  const source = document.querySelector('meta[name="vf-analytics"]');
  if (!source || !isPublicSite()) return;
  const script = document.createElement('script');
  script.defer = true;
  script.src = source.content;
  document.head.append(script);
}
