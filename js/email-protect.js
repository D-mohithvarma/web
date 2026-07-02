/**
 * Email Protection Script
 * Assembles mailto links and visible email text at runtime instead of
 * storing them as clear text in the HTML source. This keeps the site
 * usable for real visitors while making it harder for spam bots that
 * scrape raw HTML to harvest the address.
 */
(function () {
  document.querySelectorAll(".js-email").forEach(function (el) {
    var user = el.getAttribute("data-user");
    var domain = el.getAttribute("data-domain");
    if (!user || !domain) return;
    var address = user + "@" + domain;
    el.setAttribute("href", "mailto:" + address);
    el.textContent = address;
  });
})();
