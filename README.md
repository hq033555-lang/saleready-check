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
  - Optional inputs: hours spent building, monthly visitors, monthly profit.
  - Price output is a **rough estimate, not a guarantee** — real value depends on traffic, revenue, content depth, brand strength, and market demand.
- **Optional AI Deep Check** using your own free Gemini API key (Google AI Studio).
- **Download / Print Report** for sharing with clients or buyers.
- **Fully responsive** — mobile-first design, works on phone, tablet, and desktop.
- **No login, no server storage** — all checks, inputs, and reports run in the browser.

---

## How to use

1. Open the live site: `https://hq033555-lang.github.io/saleready-check/`
2. Choose **Paste Code** or **Paste Link**.
3. (Optional) Add your Gemini API key for the AI Deep Check.
4. (Optional) Add your name/agency and client name for the white-label PDF report.
5. Press **Check My Website**.
6. Review the score, code issues, and fix order. Use **Copy fix** on any issue.
7. Press **Download PDF Report** to save a branded report.
8. Press **Generate Sale Listing** to create a title, description, and price range. Add optional inputs (hours, visitors, profit) before generating for a more tailored estimate.

---

## How the Listing Generator price estimate works

The price range is calculated roughly from:
- Your Sale-Ready Score (base value)
- Hours spent building the site
- Monthly visitors
- Monthly profit

It is intentionally a **wide, rough range** and includes a disclaimer. It is **not** a valuation or a guarantee of sale price.

---

## Getting a free Gemini API Key (optional)

The AI Deep Check is optional. The rule-based report, One-click fixes, White-label PDF, and Listing Generator work without any key.

1. Go to `https://aistudio.google.com/`
2. Sign in with a Google account.
3. Click **Get API key** → **Create API key**.
4. Copy the key (starts with `AIza...`).
5. Paste it into the **Gemini API Key** field on the website.

Your key stays in your browser — it is not stored on our server.

---

## How to edit or rebrand this tool

All key text is inside `index.html`:

- **Brand name:** search for `SaleReady Check` and replace with your brand.
- **Title & description:** edit the `<title>` and `<meta name="description">` tags.
- **Colors:** edit the CSS variables at the top of `styles.css` (`--accent`, `--bg`, etc.).
- **Logo:** replace `logo.png` with your own (square PNG, 512px recommended).
- **Preview image:** replace `preview.png` (1200×630 PNG, keep it under 300 KB for WhatsApp/social previews).
- **Footer giant brand text:** search for `footer-giant` in `index.html` and edit the text inside `<div class="footer-giant">...</div>`.

---

## How to connect the contact form

`contact.html` uses **Web3Forms** (free).

1. Go to `https://web3forms.com/`
2. Enter your email and get a free access key.
3. Open `contact.html` and replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key.
4. Save and commit.

Until you add a key, the form will show a clear notice that it is not connected yet.

---

## How to deploy on GitHub Pages

1. Upload all files to a public GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`. Save.
5. Wait 1–2 minutes. Your site will be live at:
   `https://<your-username>.github.io/<repo-name>/`

---

## Files included

| File | Purpose |
|------|---------|
| `index.html` | Main tool page (hero, checker, report, listing generator, how it works, FAQ, footer) |
| `styles.css` | Dark tech theme, mobile-first responsive, print styles for PDF |
| `checker.js` | Rule-based checks, score, one-click fix, white-label PDF header, listing generator, Gemini AI integration |
| `logo.png` | Brand logo + favicon |
| `preview.png` | Social preview image (Open Graph / Twitter Card) |
| `privacy-policy.html` | Privacy policy page |
| `terms-of-use.html` | Terms of use page |
| `contact.html` | Contact page (Web3Forms-ready) |
| `README.md` | This file |

---

## Limitations (honest notes)

- The tool checks common issues but does **not** guarantee that a website will sell or pass every buyer's review.
- The suggested price range from the Listing Generator is a **rough estimate only** and not a guarantee of actual sale value.
- Link checking may fail on sites that block external requests — paste the HTML code instead.
- AI Deep Check requires a valid Gemini API key and an internet connection. AI output may be inaccurate or incomplete.
- Rule-based checks are basic and may not catch every possible issue. Use them as a starting point, not a replacement for manual review.
- White-label PDF report depends on the browser's print/PDF function.

---

## License

This project is provided as-is for personal and commercial use by the buyer. You may rebrand it, edit it, and deploy it under your own name and domain.

---

## Credits

Built with plain HTML, CSS, and JavaScript. Optional AI check powered by Google Gemini API. Hosted on GitHub Pages.
