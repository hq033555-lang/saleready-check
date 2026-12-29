// SaleReady Check — rule-based checker + one-click fix + white-label PDF + listing generator + optional Gemini AI deep check

document.addEventListener("DOMContentLoaded", () => {
  const tabCode = document.getElementById("tabCode");
  const tabLink = document.getElementById("tabLink");
  const panelCode = document.getElementById("panelCode");
  const panelLink = document.getElementById("panelLink");
  const codeInput = document.getElementById("codeInput");
  const linkInput = document.getElementById("linkInput");
  const apiKeyInput = document.getElementById("apiKey");
  const freelancerNameInput = document.getElementById("freelancerName");
  const clientNameInput = document.getElementById("clientName");
  const checkBtn = document.getElementById("checkBtn");
  const demoBtn = document.getElementById("demoBtn");
  const emptyState = document.getElementById("emptyState");
  const loadingState = document.getElementById("loadingState");
  const resultArea = document.getElementById("resultArea");
  const scoreNumber = document.getElementById("scoreNumber");
  const verdictBadge = document.getElementById("verdictBadge");
  const codeIssues = document.getElementById("codeIssues");
  const fixList = document.getElementById("fixList");
  const aiBlock = document.getElementById("aiBlock");
  const aiOutput = document.getElementById("aiOutput");
  const listingBlock = document.getElementById("listingBlock");
  const listingTitle = document.getElementById("listingTitle");
  const listingDescription = document.getElementById("listingDescription");
  const listingPrice = document.getElementById("listingPrice");
  const listingBtn = document.getElementById("listingBtn");
  const printBtn = document.getElementById("printBtn");
  const retakeBtn = document.getElementById("retakeBtn");
  const inputError = document.getElementById("inputError");
  const yearEl = document.getElementById("year");

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  let mode = "code";
  let lastScore = 0;
  let lastIssues = [];

  // ---------- LocalStorage helpers (safe, wrapped in try/catch) ----------
  const LS_KEYS = {
    freelancer: "sr_freelancer",
    client: "sr_client",
    hours: "sr_hours",
    visitors: "sr_visitors",
    profit: "sr_profit",
    lastScore: "sr_lastScore",
    lastCheckedAt: "sr_lastCheckedAt"
  };

  function lsGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }
  function lsSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (e) {
      // ignore (private mode, quota, etc.)
    }
  }
  function lsRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch (e) {}
  }

  // Restore saved inputs on load (except API key for safety)
  function restoreInputs() {
    const f = lsGet(LS_KEYS.freelancer);
    const c = lsGet(LS_KEYS.client);
    if (freelancerNameInput && f !== null) freelancerNameInput.value = f;
    if (clientNameInput && c !== null) clientNameInput.value = c;

    const h = lsGet(LS_KEYS.hours);
    const v = lsGet(LS_KEYS.visitors);
    const p = lsGet(LS_KEYS.profit);
    const hoursEl = document.getElementById("hoursInput");
    const visitorsEl = document.getElementById("visitorsInput");
    const profitEl = document.getElementById("profitInput");
    if (hoursEl && h !== null) hoursEl.value = h;
    if (visitorsEl && v !== null) visitorsEl.value = v;
    if (profitEl && p !== null) profitEl.value = p;
  }

  // Save inputs whenever they change
  function saveInputs() {
    if (freelancerNameInput) lsSet(LS_KEYS.freelancer, freelancerNameInput.value);
    if (clientNameInput) lsSet(LS_KEYS.client, clientNameInput.value);
    const hoursEl = document.getElementById("hoursInput");
    const visitorsEl = document.getElementById("visitorsInput");
    const profitEl = document.getElementById("profitInput");
    if (hoursEl) lsSet(LS_KEYS.hours, hoursEl.value);
    if (visitorsEl) lsSet(LS_KEYS.visitors, visitorsEl.value);
    if (profitEl) lsSet(LS_KEYS.profit, profitEl.value);
  }

  // Show a small "previous score" note in empty state if available
  function showPreviousScoreIfAny() {
    if (!emptyState) return;
    const prev = lsGet(LS_KEYS.lastScore);
    const at = lsGet(LS_KEYS.lastCheckedAt);

    // Remove any existing previous-score line
    const existing = document.getElementById("prevScoreLine");
    if (existing) existing.remove();

    if (prev !== null && !isNaN(Number(prev))) {
      const p = document.createElement("p");
      p.id = "prevScoreLine";
      p.className = "empty-sub";
      p.style.marginTop = "10px";
      p.style.color = "var(--accent-2)";
      let whenText = "";
      if (at) {
        try {
          const d = new Date(at);
          whenText = " • " + d.toLocaleDateString();
        } catch (e) {}
      }
      p.textContent = "Previous score on this browser: " + prev + "/100" + whenText;
      emptyState.appendChild(p);
    }
  }

  // Wire up save on change for inputs
  function attachInputPersistence() {
    [freelancerNameInput, clientNameInput,
     document.getElementById("hoursInput"),
     document.getElementById("visitorsInput"),
     document.getElementById("profitInput")
    ].forEach(el => {
      if (el) el.addEventListener("input", saveInputs);
    });
  }

  // Initial restore
  restoreInputs();
  showPreviousScoreIfAny();
  attachInputPersistence();

  // Escape HTML to prevent XSS
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Soft inline error box for inputs
  function showInputError(message) {
    if (!inputError) return;
    inputError.textContent = message;
    inputError.classList.remove("hidden");
  }
  function hideInputError() {
    if (!inputError) return;
    inputError.textContent = "";
    inputError.classList.add("hidden");
  }

  // Soft feedback UI for link errors
  function showLinkFeedback(message) {
    let box = document.getElementById("linkFeedback");
    if (!box) {
      box = document.createElement("div");
      box.id = "linkFeedback";
      box.className = "inline-error";
      box.style.marginTop = "12px";
      panelLink.appendChild(box);
    }
    box.innerHTML = "";

    const text = document.createElement("div");
    text.textContent = message;
    text.style.marginBottom = "8px";
    box.appendChild(text);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-link";
    btn.textContent = "Switch to Paste Code →";
    btn.style.color = "#93C5FD";
    btn.addEventListener("click", () => {
      switchTab("code");
      codeInput.focus();
    });
    box.appendChild(btn);
  }

  function hideLinkFeedback() {
    const box = document.getElementById("linkFeedback");
    if (box) box.remove();
  }

  // Fetch with CORS proxy fallback (scheme-guarded + timeout)
  async function fetchHtmlWithFallback(rawUrl) {
    let url = rawUrl.trim();
    if (/^(javascript|data|file|vbscript):/i.test(url)) {
      throw new Error("Unsupported URL scheme");
    }
    if (!/^https?:\/\//i.test(url)) {
      url = "https://" + url;
    }

    let parsed;
    try {
      parsed = new URL(url);
    } catch (e) {
      throw new Error("Invalid URL format");
    }
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("Unsupported URL scheme");
    }

    const encoded = encodeURIComponent(parsed.toString());
    const attempts = [
      parsed.toString(),
      "https://api.allorigins.win/raw?url=" + encoded,
      "https://corsproxy.io/?" + encoded
    ];

    let lastErr;
    for (const target of attempts) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      try {
        const res = await fetch(target, { signal: controller.signal });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const text = await res.text();
        if (!text || text.trim().length < 20) throw new Error("Empty response");
        return text;
      } catch (e) {
        lastErr = e;
      } finally {
        clearTimeout(timer);
      }
    }
    throw lastErr || new Error("Could not fetch website");
  }

  // Tabs
  tabCode.addEventListener("click", () => switchTab("code"));
  tabLink.addEventListener("click", () => switchTab("link"));

  function switchTab(next) {
    mode = next;
    const isCode = next === "code";
    tabCode.classList.toggle("is-active", isCode);
    tabLink.classList.toggle("is-active", !isCode);
    tabCode.setAttribute("aria-selected", isCode);
    tabLink.setAttribute("aria-selected", !isCode);
    panelCode.classList.toggle("is-active", isCode);
    panelLink.classList.toggle("is-active", !isCode);
    hideInputError();
  }

  // Demo code
  demoBtn.addEventListener("click", () => {
    switchTab("code");
    hideInputError();
    codeInput.value = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My Demo Website</title>
</head>
<body>
  <h1>Welcome to my website</h1>
  <p>Lorem ipsum dolor sit amet.</p>
  <a href="#">Click here</a>
  <img src="hero.jpg">
  <!-- TODO: add privacy policy -->
</body>
</html>`;
    codeInput.focus();
  });

  // Check button
  checkBtn.addEventListener("click", async () => {
    const key = apiKeyInput.value.trim();
    hideInputError();

    if (mode === "code") {
      const code = codeInput.value.trim();
      if (!code) {
        showInputError("Please paste your HTML code first, or press “Try Demo Code” to test with a sample.");
        codeInput.focus();
        return;
      }
      hideLinkFeedback();
      await runReport(code, key);
    } else {
      const url = linkInput.value.trim();
      if (!url) {
        showInputError("Please paste your website link first, or switch to “Paste Code”.");
        linkInput.focus();
        return;
      }

      hideLinkFeedback();
      emptyState.classList.add("hidden");
      resultArea.classList.add("hidden");
      loadingState.classList.remove("hidden");

      try {
        const html = await fetchHtmlWithFallback(url);
        await runReport(html, key);
      } catch (err) {
        loadingState.classList.add("hidden");
        emptyState.classList.remove("hidden");
        resultArea.classList.add("hidden");
        showLinkFeedback(
          "Could not fetch that link directly (the website may block external checks). Paste the HTML code instead — it works 100% locally."
        );
      }
    }
  });

  // Ensure print header exists inside resultArea and is up-to-date (safe DOM nodes)
  function updatePrintHeader() {
    if (!resultArea || resultArea.classList.contains("hidden")) return;

    let header = document.getElementById("printHeader");
    if (!header) {
      header = document.createElement("div");
      header.id = "printHeader";
      header.className = "print-header";
      header.style.display = "none";
      resultArea.insertBefore(header, resultArea.firstChild);
    }

    const fl = freelancerNameInput?.value.trim() || "";
    const cl = clientNameInput?.value.trim() || "";
    const today = new Date().toLocaleDateString();

    header.textContent = "";

    const h1 = document.createElement("h1");
    h1.textContent = "Website Sale-Readiness Report";
    header.appendChild(h1);

    const p = document.createElement("p");
    p.textContent = "Generated by SaleReady Check";
    header.appendChild(p);

    const meta = document.createElement("div");
    meta.className = "print-meta";

    if (fl) {
      const row = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = "Prepared by:";
      row.appendChild(strong);
      row.appendChild(document.createTextNode(" " + fl));
      meta.appendChild(row);
    }
    if (cl) {
      const row = document.createElement("div");
      const strong = document.createElement("strong");
      strong.textContent = "Client:";
      row.appendChild(strong);
      row.appendChild(document.createTextNode(" " + cl));
      meta.appendChild(row);
    }

    const dateRow = document.createElement("div");
    const dateStrong = document.createElement("strong");
    dateStrong.textContent = "Date:";
    dateRow.appendChild(dateStrong);
    dateRow.appendChild(document.createTextNode(" " + today));
    meta.appendChild(dateRow);

    header.appendChild(meta);
  }

  // Download / Print report button
  printBtn.addEventListener("click", () => {
    updatePrintHeader();
    window.print();
  });

  // Sync header on browser's native print
  window.addEventListener("beforeprint", updatePrintHeader);

  if (freelancerNameInput) {
    freelancerNameInput.addEventListener("input", () => {
      if (resultArea && !resultArea.classList.contains("hidden")) updatePrintHeader();
    });
  }
  if (clientNameInput) {
    clientNameInput.addEventListener("input", () => {
      if (resultArea && !resultArea.classList.contains("hidden")) updatePrintHeader();
    });
  }

  retakeBtn.addEventListener("click", () => {
    resultArea.classList.add("hidden");
    emptyState.classList.remove("hidden");
    loadingState.classList.add("hidden");
    codeInput.value = "";
    linkInput.value = "";
    apiKeyInput.value = "";
    aiBlock.classList.add("hidden");
    if (listingBlock) listingBlock.classList.add("hidden");
    hideLinkFeedback();
    hideInputError();

    const header = document.getElementById("printHeader");
    if (header) header.remove();

    // Refresh previous-score line on empty state
    showPreviousScoreIfAny();
  });

  // Copy helper
  function copyText(text, btn) {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showCopied(btn)).catch(() => fallbackCopy(text, btn));
    } else {
      fallbackCopy(text, btn);
    }
  }
  function fallbackCopy(text, btn) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showCopied(btn); } catch (e) {}
    document.body.removeChild(ta);
  }
  function showCopied(btn) {
    const old = btn.textContent;
    btn.textContent = "Copied!";
    btn.disabled = true;
    setTimeout(() => { btn.textContent = old; btn.disabled = false; }, 1500);
  }

  // Main report
  async function runReport(html, apiKey) {
    emptyState.classList.add("hidden");
    resultArea.classList.add("hidden");
    loadingState.classList.remove("hidden");

    try {
      await new Promise(r => setTimeout(r, 350));

      const issues = analyzeCode(html);
      const total = issues.reduce((sum, i) => sum + i.weight, 0);
      const passed = issues.reduce((sum, i) => sum + (i.passed ? i.weight : 0), 0);
      const score = total > 0 ? Math.round((passed / total) * 100) : 0;

      lastScore = score;
      lastIssues = issues;

      // Persist last score + timestamp
      lsSet(LS_KEYS.lastScore, String(score));
      lsSet(LS_KEYS.lastCheckedAt, new Date().toISOString());

      renderReport(score, issues);

      if (listingBlock) listingBlock.classList.add("hidden");

      resultArea.classList.remove("hidden");

      updatePrintHeader();

      if (apiKey) {
        runAI(html, apiKey, score);
      } else {
        aiBlock.classList.add("hidden");
      }
    } finally {
      loadingState.classList.add("hidden");
    }
  }

  // Helper for number inputs
  function getNum(id) {
    const el = document.getElementById(id);
    return Math.max(0, Number(el?.value) || 0);
  }

  function updateListingOutput() {
    const { title, description, price } = buildListing(lastScore, lastIssues);
    listingTitle.textContent = title;
    listingDescription.textContent = description;
    listingPrice.textContent = price;
  }

  if (listingBtn) {
    listingBtn.addEventListener("click", () => {
      updateListingOutput();
      listingBlock.classList.remove("hidden");
      listingBlock.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  ["hoursInput", "visitorsInput", "profitInput"].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener("input", () => {
        if (listingBlock && !listingBlock.classList.contains("hidden")) {
          updateListingOutput();
        }
      });
    }
  });

  function buildListing(score, issues) {
    const passedCount = issues.filter(i => i.passed).length;
    const failedCount = issues.filter(i => !i.passed).length;

    let title;
    if (score >= 80) {
      title = "Ready-to-Launch Website — Clean Code, High Sale-Readiness Score";
    } else if (score >= 55) {
      title = "Almost-Ready Website — Clean Structure, Small Fixes Needed";
    } else {
      title = "Website Starter Asset — Needs Fixes, Perfect for Freelancers";
    }

    const issuesSummary = failedCount === 0
      ? "All core checks passed."
      : `${failedCount} issue(s) found and documented with ready-made fix code.`;

    const description =
      `A ready-to-launch website asset reviewed with SaleReady Check.\n\n` +
      `Sale-Readiness Score: ${score}/100.\n` +
      `Checks passed: ${passedCount} | Issues found: ${failedCount}.\n` +
      `${issuesSummary}\n\n` +
      `Includes structured HTML/CSS/JS, clean layout, meta tags, and privacy/terms structure. ` +
      `Suitable for freelancers, agencies, or personal brand builders who want a fast start.`;

    const base = score >= 80 ? 100 : score >= 55 ? 60 : 30;
    const hours = getNum("hoursInput");
    const visitors = getNum("visitorsInput");
    const profit = getNum("profitInput");

    const mid = base + hours * 5 + (visitors / 1000) * 20 + profit * 24;
    const round = n => Math.round(n / 5) * 5;
    const price = `$${round(mid * 0.75)} – $${round(mid * 1.25)} (rough estimate, not a guarantee)`;

    return { title, description, price };
  }

  // Rule-based checks (total weight = 100)
  function analyzeCode(html) {
    const lower = html.toLowerCase();
    const results = [];

    const hasDoctype = lower.includes("<!doctype html>");
    results.push({
      id: "doctype",
      label: "DOCTYPE declared",
      passed: hasDoctype,
      weight: 5,
      detail: hasDoctype ? "DOCTYPE found." : "Missing <!DOCTYPE html> at the top.",
      fix: "Add this as the first line of your file:",
      fixCode: "<!DOCTYPE html>"
    });

    const hasLang = /<html[^>]*\blang\s*=\s*["'][^"']+["']/i.test(html);
    results.push({
      id: "htmlLang",
      label: "HTML lang attribute present",
      passed: hasLang,
      weight: 4,
      detail: hasLang ? "lang attribute found on <html>." : "Missing lang attribute on <html> (helps screen readers and SEO).",
      fix: "Add a lang attribute to your <html> tag:",
      fixCode: '<html lang="en">'
    });

    const hasViewport = /<meta\s+name=["']viewport["']/i.test(html);
    results.push({
      id: "viewport",
      label: "Viewport meta present",
      passed: hasViewport,
      weight: 6,
      detail: hasViewport ? "Viewport meta found (mobile-friendly)." : "Missing viewport meta (mobile layout may break).",
      fix: "Add this inside <head>:",
      fixCode: '<meta name="viewport" content="width=device-width, initial-scale=1.0" />'
    });

    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
    results.push({
      id: "title",
      label: "Page title present",
      passed: !!titleMatch && titleMatch[1].trim().length > 0,
      weight: 8,
      detail: titleMatch ? `Title: "${titleMatch[1].trim()}"` : "No <title> tag found.",
      fix: "Add a unique <title> inside <head>:",
      fixCode: '<title>Your Website Name</title>'
    });

    const metaDesc = /<meta\s+name=["']description["']\s+content=["'][^"']+["']/i.test(html);
    results.push({
      id: "metaDescription",
      label: "Meta description present",
      passed: metaDesc,
      weight: 8,
      detail: metaDesc ? "Meta description found." : "Missing meta description.",
      fix: "Add this inside <head>:",
      fixCode: '<meta name="description" content="A short, honest description of your website." />'
    });

    const hasPrivacy = /privacy/i.test(html);
    results.push({
      id: "privacy",
      label: "Privacy policy mentioned/linked",
      passed: hasPrivacy,
      weight: 10,
      detail: hasPrivacy ? "Privacy-related text or link found." : "No privacy policy link or mention found.",
      fix: "Add a Privacy Policy link in your footer:",
      fixCode: '<a href="./privacy-policy.html">Privacy Policy</a>'
    });

    const placeholderWords = ["lorem ipsum", "todo", "placeholder", "your text here", "add your", "coming soon", "fixme"];
    const foundPlaceholders = placeholderWords.filter(w => lower.includes(w));
    results.push({
      id: "placeholders",
      label: "No placeholder text left",
      passed: foundPlaceholders.length === 0,
      weight: 10,
      detail: foundPlaceholders.length === 0
        ? "No placeholder text found."
        : `Placeholder or unfinished text found: ${foundPlaceholders.join(", ")}.`,
      fix: "Replace placeholder words like “lorem ipsum”, “TODO”, “coming soon” with real content.",
      fixCode: "<!-- Replace all placeholder text with real content -->"
    });

    const brokenLinks = [];
    const hrefRegex = /href=["']([^"']*)["']/gi;
    let m;
    while ((m = hrefRegex.exec(html)) !== null) {
      const val = m[1].trim();
      if (val === "#" || val === "" || val.toLowerCase().includes("yourlink") || val.toLowerCase().includes("example.com")) {
        brokenLinks.push(val || "(empty)");
      }
    }
    results.push({
      id: "brokenLinks",
      label: "No empty or broken link placeholders",
      passed: brokenLinks.length === 0,
      weight: 10,
      detail: brokenLinks.length === 0
        ? "No empty/placeholder links found."
        : `Suspicious or empty links found: ${brokenLinks.slice(0, 5).join(", ")}.`,
      fix: "Replace empty (#) or placeholder links with real URLs:",
      fixCode: '<a href="https://real-link.com">Real Link</a>'
    });

    const imgs = html.match(/<img\b[^>]*>/gi) || [];
    const imgsWithoutAlt = imgs.filter(tag => !/alt\s*=\s*["'][^"']+["']/i.test(tag));
    results.push({
      id: "imgAlt",
      label: "All images have alt text",
      passed: imgsWithoutAlt.length === 0,
      weight: 8,
      detail: imgsWithoutAlt.length === 0
        ? (imgs.length ? `All ${imgs.length} images have alt text.` : "No images found.")
        : `${imgsWithoutAlt.length} image(s) missing alt text.`,
      fix: "Add descriptive alt text to every <img>:",
      fixCode: '<img src="your-image.jpg" alt="Describe this image clearly" />'
    });

    const h1Count = (html.match(/<h1\b/gi) || []).length;
    results.push({
      id: "h1",
      label: "One main H1 heading",
      passed: h1Count === 1,
      weight: 8,
      detail: h1Count === 1 ? "Exactly one H1 found." : `Found ${h1Count} H1 tags.`,
      fix: "Use exactly one <h1> for the main heading:",
      fixCode: '<h1>Your Main Page Heading</h1>'
    });

    const hasClosing = /<\/body>/i.test(html) && /<\/html>/i.test(html);
    results.push({
      id: "closing",
      label: "HTML document properly closed",
      passed: hasClosing,
      weight: 8,
      detail: hasClosing ? "Closing </body> and </html> found." : "Missing </body> or </html>.",
      fix: "Make sure the file ends with:",
      fixCode: "</body>\n</html>"
    });

    const hasCanonical = /<link\s+[^>]*rel=["']canonical["']/i.test(html);
    results.push({
      id: "canonical",
      label: "Canonical URL present",
      passed: hasCanonical,
      weight: 5,
      detail: hasCanonical ? "Canonical link found." : "Missing <link rel=\"canonical\"> (helps prevent duplicate content).",
      fix: "Add this inside <head> (use your live URL):",
      fixCode: '<link rel="canonical" href="https://your-site.com/page.html" />'
    });

    const hasOgTitle = /<meta\s+property=["']og:title["']/i.test(html);
    const hasOgImage = /<meta\s+property=["']og:image["']/i.test(html);
    const hasOg = hasOgTitle && hasOgImage;
    let ogDetail;
    if (hasOg) {
      ogDetail = "Open Graph title and image found.";
    } else if (hasOgTitle || hasOgImage) {
      ogDetail = "Open Graph is incomplete (need both og:title and og:image).";
    } else {
      ogDetail = "Missing Open Graph tags (social previews will look plain).";
    }
    results.push({
      id: "openGraph",
      label: "Open Graph tags (og:title + og:image)",
      passed: hasOg,
      weight: 10,
      detail: ogDetail,
      fix: "Add these inside <head> (use your brand + image URL):",
      fixCode: '<meta property="og:title" content="Your Website Name" />\n<meta property="og:image" content="https://your-site.com/preview.png" />'
    });

    return results;
  }

  function renderReport(score, issues) {
    scoreNumber.innerHTML = `${score}<span>/100</span>`;

    verdictBadge.classList.remove("good", "warn", "bad");
    if (score >= 80) {
      verdictBadge.textContent = "Ready to sell";
      verdictBadge.classList.add("good");
    } else if (score >= 55) {
      verdictBadge.textContent = "Almost ready — fix these first";
      verdictBadge.classList.add("warn");
    } else {
      verdictBadge.textContent = "Not ready yet";
      verdictBadge.classList.add("bad");
    }

    codeIssues.innerHTML = "";
    fixList.innerHTML = "";

    issues.forEach((issue) => {
      const li = document.createElement("li");
      li.className = issue.passed ? "check-pass" : "check-fail";
      li.textContent = `${issue.passed ? "✅" : "❌"} ${issue.label}: ${issue.detail}`;
      codeIssues.appendChild(li);
    });

    const fixes = issues.filter(i => !i.passed).sort((a, b) => b.weight - a.weight);
    if (fixes.length === 0) {
      const li = document.createElement("li");
      li.textContent = "No critical fixes needed. Review the site manually before selling.";
      fixList.appendChild(li);
    } else {
      fixes.forEach((f, idx) => {
        const li = document.createElement("li");

        const textSpan = document.createElement("span");
        textSpan.textContent = `Priority ${idx + 1}: ${f.fix} `;
        li.appendChild(textSpan);

        if (f.fixCode) {
          const pre = document.createElement("pre");
          pre.style.margin = "6px 0 0";
          pre.style.padding = "10px 12px";
          pre.style.borderRadius = "8px";
          pre.style.background = "rgba(59,130,246,0.08)";
          pre.style.border = "1px solid rgba(59,130,246,0.25)";
          pre.style.fontSize = "0.82rem";
          pre.style.whiteSpace = "pre-wrap";
          pre.textContent = f.fixCode;
          li.appendChild(pre);

          const copyBtn = document.createElement("button");
          copyBtn.type = "button";
          copyBtn.className = "btn-link";
          copyBtn.style.marginTop = "6px";
          copyBtn.textContent = "Copy fix";
          copyBtn.addEventListener("click", () => copyText(f.fixCode, copyBtn));
          li.appendChild(copyBtn);
        }

        fixList.appendChild(li);
      });
    }
  }

  // Optional Gemini AI deep check
  async function runAI(html, apiKey, score) {
    aiBlock.classList.remove("hidden");
    aiOutput.textContent = "Running AI deep check…";

    const prompt = `You are a senior web quality auditor.
Review the following website HTML. Give a short, honest, beginner-friendly report with:
1) 3 things done well
2) 3 weaknesses or risks before selling
3) 3 improvements in priority order
Keep it under 180 words, simple English. Do not exaggerate. Do not invent results.

Current rule-based score: ${score}/100.

HTML:
${html.slice(0, 8000)}`;

    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 20000);
      let res;
      try {
        res = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent?key=" + encodeURIComponent(apiKey),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }]
            }),
            signal: controller.signal
          }
        );
      } finally {
        clearTimeout(timer);
      }

      const data = await res.json();

      if (!res.ok) {
        const msg = data?.error?.message || "Invalid API key or request failed.";
        aiOutput.textContent = `AI check could not be completed: ${msg}`;
        return;
      }

      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "AI check returned no text. Please verify your Gemini API key.";

      aiOutput.textContent = text.trim();
    } catch (err) {
      aiOutput.textContent = "AI check failed. Please verify your Gemini API key and internet connection.";
    }
  }

  // Copy button support for listing items (data-copy="listingTitle" etc.)
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-copy");
      const el = document.getElementById(id);
      if (el) copyText(el.textContent.trim(), btn);
    });
  });
});
