# DNS & Off-Page SEO Setup Guide

These three items from your audit can't be fixed by editing website files — they live at
your **domain registrar's DNS settings** (Netlify DNS, GoDaddy, Namecheap, etc.) or are
ongoing off-page work. Here's exactly what to do for each.

---

## 1. Add an SPF Record (DNS)

SPF tells email providers which servers are allowed to send email as your domain,
so your emails don't get marked as spam.

1. Log in to your DNS provider (wherever `wanderlust.travel` is managed).
2. Add a new **TXT** record:
   - **Host/Name:** `@` (or blank, meaning the root domain)
   - **Value:** `v=spf1 include:_spf.google.com ~all`
     *(swap `_spf.google.com` for your actual email provider — e.g. Zoho, Outlook, or your hosting mail service)*
3. Save. Propagation can take up to 48 hours.

## 2. Add a DMARC Record (DNS)

DMARC tells receiving mail servers what to do with email that fails SPF/DKIM checks,
and lets you get reports on spoofing attempts against your domain.

1. In the same DNS provider, add another **TXT** record:
   - **Host/Name:** `_dmarc`
   - **Value:** `v=DMARC1; p=none; rua=mailto:hello@wanderlust.travel`
2. Start with `p=none` (monitor-only) for a few weeks, then tighten to `p=quarantine`
   or `p=reject` once you've confirmed legitimate mail isn't being flagged.

## 3. Link Building Strategy (Off-Page, Ongoing)

This is not a file or setting — it's outreach work to get other reputable sites to
link to wanderlust.travel. A realistic starting plan:

- **Directories:** List the agency on Google Business Profile, JustDial, TripAdvisor,
  Yelp, and IATA-affiliated directories.
- **Local press/blogs:** Reach out to Bangalore travel/lifestyle bloggers for a feature
  or guest post with a link back to a specific package page.
- **Partnerships:** Cross-link with hotels, tour operators, or airlines you work with.
- **Digital PR:** Publish original content (e.g. a "Best Time to Visit Bali" guide)
  that other sites naturally want to cite.
- **Social profiles:** Once you've replaced the placeholder URLs in the footer with
  real Facebook/Instagram/LinkedIn/YouTube/X profiles, keep them active — these count
  as legitimate backlinks too.

This is ongoing work, typically measured in months, not something a one-time code
fix can produce.
