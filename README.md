# BizPilot — Smart Business Management Platform

A responsive, static website prototype for the AI for BBA (UG) Advanced website build-and-deploy assessment.

## Features
- Responsive sidebar navigation and mobile menu
- Business overview dashboard with sample KPIs and charts
- Inventory search, stock filters, and add-product modal
- Sales table, search, and record-sale modal
- Expense overview and add-expense modal
- Customer directory, search, and add-customer modal
- Reports page with downloadable sample CSV report
- Rule-based demo business assistant with suggested prompts

## Run locally
No build tools or package installation are required.

1. Download and extract the project ZIP.
2. Open the `bizpilot-website` folder.
3. Double-click `index.html`, or use VS Code Live Server for local preview.

## Deploy with GitHub and Cloudflare Pages

### 1. Create a GitHub repository
1. Sign in to https://github.com
2. Click **New repository**.
3. Name it `bizpilot-website`.
4. Choose **Public** (or Private if your instructor allows Cloudflare access).
5. Create the repository.

### 2. Upload the website files
1. Open the new repository.
2. Choose **Add file → Upload files**.
3. Upload `index.html`, `styles.css`, `script.js`, and `README.md` from this folder (upload the files, not the ZIP).
4. Use the commit message: `Add BizPilot responsive business website`.
5. Click **Commit changes**.

### 3. Deploy on Cloudflare Pages
1. Sign in to https://dash.cloudflare.com
2. Open **Workers & Pages**.
3. Choose **Create application → Pages → Connect to Git** (the wording may vary slightly).
4. Authorize GitHub and select `bizpilot-website`.
5. For a plain HTML/CSS/JavaScript project, set:
   - Framework preset: **None**
   - Build command: leave blank
   - Build output directory: `/` or `.` (choose the root directory option offered by the dashboard)
   - Root directory: `/` (if shown)
6. Click **Save and Deploy**.

### 4. Verify the live website
1. Wait for the deployment to show **Success**.
2. Open the generated `https://....pages.dev` URL.
3. Open the URL in an incognito/private window.
4. Test navigation, search fields, add-product, record-sale, add-expense, add-customer, AI demo prompts, and CSV report download.
5. Keep the GitHub repository and Cloudflare Pages project connected. New commits to the production branch will trigger redeployment.

## Important project note
This is a front-end educational prototype. It uses sample data stored in JavaScript, and its AI Assistant is a rule-based demonstration—not a live AI API. It does not provide authentication, a database, payment processing, or real business records. Do not enter confidential or real customer information.

## Suggested commit messages
- `Add BizPilot responsive website layout`
- `Build dashboard and navigation`
- `Add inventory and sales interactions`
- `Add expense, customer and AI demo sections`
- `Polish mobile layout and documentation`
## Student Details

- **Name:** Himanshu
- **Roll Number:** 2405301035
- **Website Name:** BizPilot
- **GitHub Repository:** https://github.com/mothshrahimanshu4-source/bizpilot-website
- **Live Website:** [Paste your Cloudflare Production URL here]
- **Hosting Platform:** Cloudflare Workers
