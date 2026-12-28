# SaleReady Check

**AI-powered website sale-readiness checker tool.**

SaleReady Check is a simple, honest pre-sale audit tool for websites built with AI or by hand. Paste your HTML code (or a link) and get an instant report: a score out of 100, code issues, what's working, what's weak, the exact fix order, ready-made fix snippets, a white-label PDF report, and a sale listing generator — before a buyer sees it.

---

## Features

- **Paste Code or Paste Link** — check any website in seconds.
- **Rule-based checks (no AI needed):**
  - Missing `<!DOCTYPE html>`
  - Missing `<title>` or `<meta name="description">`
  - Missing privacy policy mention/link
  - Leftover placeholder text (`lorem ipsum`, `TODO`, `coming soon`, etc.)
  - Empty or placeholder links (`#`, `example.com`)
  - Images missing `alt` text
  - Missing or multiple `<h1>` headings
  - Unclosed HTML document
- **Sale-Ready Score** out of 100 with verdict:
  - Ready to sell
  - Almost ready — fix these first
  - Not ready yet
- **Fix order** — prioritized list of what to fix first.
- **One-click fix** — each failed check shows a ready-made code snippet with a **Copy fix** button.
- **White-label PDF report** — optionally add your name/agency and client name, then download or print a clean branded PDF report.
- **Sale Listing Generator** — generates a ready-to-use title, description, and rough price range.
- **Optional AI Deep Check** using your own free Gemini API key.
- **Download / Print PDF Report** — uses your browser's built-in Print / Save as PDF option.
- **Fully responsive** — mobile-first design, works on phone, tablet, and desktop.
- **No login, no server storage** — all checks, inputs, and reports run in the browser.
- **Accessible mobile drawer** — backdrop, scroll lock, Escape key, focus trap, `aria-expanded`.

---

## How to use

1. Open the live site: `https://hq033555-lang.github.io/saleready-check/`
2. Choose **Paste Code** or **Paste Link**.
3. (Optional) Add your Gemini API key for the AI Deep Check.
4. (Optional) Open **"Add your branding for the PDF report (optional)"** and enter your name/agency and client name.
5. Press **Check My Website**.
6. Review the score, code issues, and fix order. Use **Copy fix** on any issue.
7. Press **Download / Print PDF Report** to save a branded report.
8. Press **Generate Sale Listing** to create a title, description, and price range.

---

## How to connect the contact form (Ready for your Web3Forms key)

`contact.html` is **already wired for Web3Forms** and includes a `mailto:` fallback, so it works out of the box even without a key.

1. Go to `https://web3forms.com/` and get a **free access key**.
2. Open `contact.html` → scroll to the bottom `<script>` block.
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key.
4. Replace `hello@example.com` with your real email.
5. **Commit changes**.

---

## Files included

| File | Purpose |
|------|---------|
| `index.html` | Main tool page |
| `styles.css` | Dark tech theme, mobile-first, print styles |
| `checker.js` | Rule-based checks, score, one-click fix, white-label PDF, listing generator, Gemini AI |
| `logo.png` | Brand logo + favicon |
| `preview.png` | Social preview image |
| `privacy-policy.html` | Privacy policy page |
| `terms-of-use.html` | Terms of use page |
| `contact.html` | Contact page (Web3Forms-ready) |
| `LICENSE` | Commercial license |
| `README.md` | This file |

---

## Buyer Handover

This section is for the **buyer / new owner** of SaleReady Check. Follow these steps to make the tool fully yours.

### 1. Rebrand (exact steps)
**Quick Find & Replace (do this first):**

| Find | Replace with |
|---|---|
| `SaleReady Check` | Your brand name |
| `SaleReady` (in footer-giant) | Your short brand name |
| `https://hq033555-lang.github.io/saleready-check/` | Your live URL |
| `hello@example.com` | Your contact email |
| `YOUR_WEB3FORMS_ACCESS_KEY` | Your Web3Forms key (optional) |

All brand text is in `index.html`, `privacy-policy.html`, `terms-of-use.html`, and `contact.html`.

| What to change | Where to find it | What to do |
|---|---|---|
| Brand name | All four HTML files | Search for `SaleReady Check` and replace with your brand. |
| Page title | `<title>…</title>` in each file | Update to your brand. |
| Meta description | `<meta name="description" …>` | Update description text. |
| Social preview (OG/Twitter) | `og:title`, `og:description`, `og:site_name`, `twitter:title`, `twitter:description` | Update to your brand. |
| Social preview image | `og:image`, `twitter:image` → `preview.png` | Replace `preview.png` (1200×630, under 300 KB). |
| Logo + favicon | `logo.png` | Replace with your square PNG (512px recommended). |
| Footer giant brand text | Search for `footer-giant` in each HTML file | Edit the text inside `<div class="footer-giant">…</div>`. |
| Colors | Top of `styles.css` | Edit `--accent`, `--bg`, `--muted`, etc. |
| Contact email (fallback) | `contact.html` → `CONTACT_EMAIL` | Put your real email. |
| Web3Forms key | `contact.html` → `WEB3FORMS_KEY` | Optional. Add to send directly. |
| Canonical / OG URL | `og:url` in `index.html` | Change to your live domain. |
| Repo/folder path in `og:image` / `twitter:image` | `index.html` | Update the full URL to match your hosting. |

### 2. License

See the `LICENSE` file in the root of this repo. The buyer receives a non-exclusive, transferable license to use, edit, rebrand, deploy, and monetize this tool for personal or commercial purposes. The tool is provided "as is", without warranty.

### 3. What works offline vs online

| Feature | Works offline? | Notes |
|---|---|---|
| Rule-based checks (score, fix order, Copy fix) | ✅ Yes | Runs 100% in the browser. |
| White-label PDF report | ✅ Yes | Uses the browser's built-in Print / Save as PDF. |
| Sale Listing Generator (title, description, price) | ✅ Yes | Local calculation only. |
| AI Deep Check (Gemini) | ❌ Needs internet | Uses your own free Gemini API key. |
| Paste Link check | ❌ Needs internet | Fetches the target site (may fail if blocked). |
| Contact form | ❌ Needs internet (or visitor's mail app) | Web3Forms needs internet; `mailto:` needs a mail app. |
| Google Fonts | ❌ Needs internet | Falls back to system fonts offline. |

### 4. Third-party accounts

The buyer can optionally create free accounts for:
- **Google AI Studio** (Gemini API key) — optional, only if you want the AI Deep Check.
- **Web3Forms** (contact form key) — optional, only if you want direct form delivery.

Without these, the tool still works (Gemini field can be left empty; contact form uses `mailto:` fallback).

### 5. Handover checklist

- [ ] Brand name replaced in all four HTML files.
- [ ] `<title>`, meta description, and OG/Twitter tags updated.
- [ ] `logo.png` and `preview.png` replaced.
- [ ] `footer-giant` text updated.
- [ ] `CONTACT_EMAIL` updated in `contact.html`.
- [ ] Optional: `WEB3FORMS_KEY` added in `contact.html`.
- [ ] Optional: Gemini API key tested.
- [ ] `LICENSE` file reviewed and kept (or replaced with your own).
- [ ] Deployed on your own domain (see "How to deploy on GitHub Pages").
- [ ] Tested: Paste Code / Paste Link, Generate Sale Listing, Download PDF, Mobile menu.

---

## How to deploy on GitHub Pages

1. Upload all files to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`. Save.
5. Wait 1–2 minutes. Your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

---

## Limitations (honest notes)

- The tool does **not** guarantee that a website will sell or pass every buyer's review.
- The price range is a **rough estimate only**.
- Link checking may fail on sites that block external requests.
- AI Deep Check requires a valid Gemini API key and internet.
- Rule-based checks are basic — use them as a starting point, not a replacement for manual review.
- White-label PDF depends on the browser's print function.

---

## License

See the `LICENSE` file in this repository. In short: this project is provided **as-is** for personal and commercial use by the buyer. You may rebrand it, edit it, and deploy it under your own name and domain.

---

## Credits

Built with plain HTML, CSS, and JavaScript. Optional AI check powered by Google Gemini API. Hosted on GitHub Pages.
