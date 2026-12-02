# ChatFolio MAX — AI Multilingual Portfolio & PDF Resume Kit

Thank you for purchasing **ChatFolio MAX**! This package transforms your existing resume into a recruiter-ready conversational portfolio with a **built-in multi-language visitor switcher** and a clean **print-to-PDF resume**—with **zero coding** and **zero monthly hosting fees**.

## Package Contents
* `START_HERE.html` — Multilingual Quickstart Console (supports 6 UI languages)
* `builder.html` — AI Multilingual Config Builder (PDF/Word import, batch AI translation, 6 industry themes, photo uploader & smart save)
* `index.html` — Main interactive portfolio & print-to-PDF resume page (with live visitor language switcher)
* `style.css` — 6-theme stylesheet & clean print-to-PDF layout
* `app.js` — Multilingual conversational engine & localized PDF resume generator
* `config.js` — Your personalized single or multi-language portfolio data
* `README.md` — This setup & deployment guide

---

## Step 1: Launch & Generate Your Portfolio (3 Minutes)
1. Unzip this folder and double-click **`START_HERE.html`** *(Chrome or Edge recommended for direct file overwriting)*. You can switch the setup interface language anytime (`English`, `繁體中文`, `简体中文`, `日本語`, `Español`, `Deutsch`) in the top-right corner.
2. Click **Edit & AI Auto-Fill Profile** to open **`builder.html`**.

3. **(Optional) 1-Click AI Resume Import & Multi-Language Generation:**
   * Select **Google Gemini** *(Auto-Fallback Fleet with free tier via Google AI Studio, no credit card required)* or **OpenAI GPT-4o-mini** *(requires prepaid OpenAI API credits, separate from ChatGPT Plus)* and paste your API key.
   * Click **Choose PDF / Word File** to upload your existing `.pdf`, `.docx`, or `.txt` resume—or paste raw career notes *(note: image-only scanned PDFs should be copied and pasted manually)*.
   * Check one or more **Portfolio Languages to Generate** *(checking 2+ languages automatically activates a live language switcher in the top bar of your portfolio for recruiters)*.
   * Click **Auto-Generate & Fill All Languages**.
   * *Privacy Guarantee:* Your uploaded documents are parsed 100% locally in your browser, and your API key is stored only in your browser's local storage—**never** exported into `config.js`.
4. **Choose Industry Theme, Headshot & Default Language:**
   * Click any of the **6 industry color theme cards** (`Navy & Gold`, `Slate & Emerald`, `Royal & Cobalt`, `Charcoal & Silver`, `Burgundy & Rose`, or `Forest & Terracotta`) to preview live.
   * Upload any JPG, PNG, or WebP photo (automatically center-cropped and compressed locally to 240x240px).
   * Check or uncheck **Include Profile Photo on Exported PDF Resume** depending on your target market *(unchecked by default for US/UK/Canada ATS compliance; check for EU/Asia)*.
5. **Review Language Tabs & Save:**
   * Use the **Editing Portfolio Language** tabs to switch between generated language versions and fine-tune any text.
   * Click **`Save & Overwrite config.js`** in the top-right bar and overwrite the existing `config.js` file in this folder. *(Note: Safari and Firefox will download a new `config.js` file—simply move it into this folder to replace the old one.)*

---

## Step 2: Preview & Test PDF Export
1. Open **`index.html`** (or click **Preview Live Portfolio** from `START_HERE.html`).
2. Test the interactive interview questions and switch between your generated languages in the top bar.
3. Click **`Export PDF`** in the top-right header to save your localized executive PDF resume.

---

## Step 3: Publish Online for Free (2 Minutes)
> **Security Note:** When deploying to a public website, upload **only** the 4 core runtime files (`index.html`, `style.css`, `app.js`, and `config.js`). Keep `START_HERE.html` and `builder.html` locally on your computer for future edits.

### Option A: Netlify Drop (Fastest — Drag & Drop)
1. Create a free account at [app.netlify.com/drop](https://app.netlify.com/drop).
2. Create a clean folder containing only the 4 core files listed above and drag it onto the upload zone.
3. Your live shareable portfolio URL is ready immediately.

### Option B: GitHub Pages or Vercel
1. Create a free repository on GitHub and upload `index.html`, `style.css`, `app.js`, and `config.js`.
2. Enable **GitHub Pages** under **Settings → Pages** (or import the repository into [vercel.com](https://vercel.com)) to publish for free.

---

## Support & Commercial License
This purchase includes a personal and commercial branding license for your own portfolio website and lifetime access to template updates.