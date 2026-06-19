// Patterns that are considered the "feed" and should be blocked
const FEED_PATTERNS = [
  /^https:\/\/(www\.)?facebook\.com\/?$/,
  /^https:\/\/(www\.)?facebook\.com\/\?/,
  /^https:\/\/(www\.)?facebook\.com\/#/,
  /^https:\/\/(www\.)?facebook\.com\/home\.php/,
];

// Patterns that are allowed (Messenger and everything else)
const ALLOWED_PATTERNS = [
  /^https:\/\/(www\.)?facebook\.com\/messages/,
  /^https:\/\/(www\.)?facebook\.com\/profile/,
  /^https:\/\/(www\.)?facebook\.com\/groups/,
  /^https:\/\/(www\.)?facebook\.com\/events/,
  /^https:\/\/(www\.)?facebook\.com\/marketplace/,
  /^https:\/\/(www\.)?facebook\.com\/gaming/,
  /^https:\/\/(www\.)?facebook\.com\/watch/,
  /^https:\/\/(www\.)?facebook\.com\/notifications/,
  /^https:\/\/(www\.)?facebook\.com\/settings/,
  /^https:\/\/(www\.)?facebook\.com\/login/,
  /^https:\/\/(www\.)?facebook\.com\/checkpoint/,
];

function isFeedUrl(url) {
  return FEED_PATTERNS.some(pattern => pattern.test(url));
}

function isExplicitlyAllowed(url) {
  return ALLOWED_PATTERNS.some(pattern => pattern.test(url));
}

chrome.webNavigation.onCommitted.addListener((details) => {
  if (details.frameId !== 0) return; // Only top-level frame

  const url = details.url;

  if (isFeedUrl(url) && !isExplicitlyAllowed(url)) {
    chrome.tabs.update(details.tabId, {
      url: "https://www.facebook.com/messages/"
    });
  }
}, {
  url: [
    { hostEquals: "www.facebook.com" },
    { hostEquals: "facebook.com" }
  ]
});

// Also catch new tab navigations to facebook.com root
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "loading" && tab.url) {
    if (isFeedUrl(tab.url) && !isExplicitlyAllowed(tab.url)) {
      chrome.tabs.update(tabId, {
        url: "https://www.facebook.com/messages/"
      });
    }
  }
});
