// Feed URL patterns to block at the content level (catches client-side navigation)
const FEED_PATTERNS = [
  /^https:\/\/(www\.)?facebook\.com\/?$/,
  /^https:\/\/(www\.)?facebook\.com\/\?/,
  /^https:\/\/(www\.)?facebook\.com\/#/,
  /^https:\/\/(www\.)?facebook\.com\/home\.php/,
];

function isFeedUrl(url) {
  return FEED_PATTERNS.some(pattern => pattern.test(url));
}

function redirectIfFeed() {
  if (isFeedUrl(window.location.href)) {
    window.location.replace("https://www.facebook.com/messages/");
  }
}

// Intercept Facebook's client-side navigation (pushState/replaceState)
const originalPushState = history.pushState.bind(history);
const originalReplaceState = history.replaceState.bind(history);

history.pushState = function (...args) {
  originalPushState(...args);
  redirectIfFeed();
};

history.replaceState = function (...args) {
  originalReplaceState(...args);
  redirectIfFeed();
};

window.addEventListener("popstate", redirectIfFeed);

// Initial check on page load
redirectIfFeed();
