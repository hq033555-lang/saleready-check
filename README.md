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
- **Download / Print PDF Report** — uses your browser's built-in Print / Save as PDF option.
- **Fully responsive** — mobile-first design, works on phone, tablet, and desktop.
- **No login, no server storage** — all checks, inputs, and reports run in the browser.
- **Accessible mobile drawer** — backdrop, scroll lock, Escape key, focus trap, `aria-expanded`.

---

## How to use

1. Open the live site: `https://hq033555-lang.github.io/saleready-check/`
2. Choose **Paste Code** or **Paste Link**.
3. (Optional) Add your Gemini API key for the AI Deep Check. A link to get a free key is right under the field.
4. (Optional) Open **"Add your branding for the PDF report (optional)"** and enter your name/agency and client name.
5. Press **Check My Website**.
6. Review the score, code issues, and fix order. Use **Copy fix** on any issue.
7. Press **Download / Print PDF Report** to save a branded report.
8. Press **Generate Sale Listing** to create a title, description, and price range. Optionally fill in hours spent, monthly visitors, and monthly profit for a more tailored estimate.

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
5. Paste it into the **Gemini API Key** field on the website (there is also a **"Get a free key from aistudio.google.com →"** link right under the field).

Your key stays in your browser — it is not stored on our server.

---

## How to connect the contact form (Ready for your Web3Forms key)

`contact.html` is **already wired for Web3Forms** and includes a `mailto:` fallback, so it works out of the box even without a key.

### Exact steps

1. Go to `https://web3forms.com/` and enter your email to get a **free access key** (copy it).
2. Open `contact.html` in your repo and click **Edit**.
3. Scroll to the bottom `<script>` block and find these two lines:
   ```javascript
   var WEB3FORMS_KEY = 'YOUR_WEB3FORMS_ACCESS_KEY';
   var CONTACT_EMAIL = 'hello@example.com';
