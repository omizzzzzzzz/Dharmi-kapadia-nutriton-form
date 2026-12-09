# Dharmi Kapadia — Nutrition Assessment & WhatsApp Lead Form

A health assessment funnel that qualifies leads through goal-specific questionnaires and reality-check tests before connecting them with Dt. Dharmi Kapadia on WhatsApp.

## How it works

1. **Step 1** — Name, phone number, and health goal selection
2. **Step 2** — 4-5 goal-specific questions tailored to their selection
3. **Step 3** — A reality-check assessment test with scoring
4. **Step 4** — Results display + pre-filled WhatsApp message with all data

## Health goals covered

- Weight Loss (BMI + body composition check)
- Weight Gain (underweight risk assessment)
- Teenage Nutrition (teen health habits score)
- PCOS / Hormonal Health (symptom score)
- Diabetes Management (lifestyle risk check)
- Sports Nutrition (fuelling readiness score)
- Gut Health (gut health score)
- Pregnancy / Postnatal (nutritional readiness check)

## Google Sheets backend

Every submission is logged to a Google Sheet via Apps Script.

### Setup

1. Create a new Google Sheet
2. Go to **Extensions → Apps Script**
3. Paste the contents of `appscript.js` into `Code.gs`
4. Click **Run → testSetup** (approve permissions)
5. **Deploy → New Deployment → Web App**
   - Execute as: Me
   - Who has access: Anyone
6. Copy the deployment URL
7. In `index.html`, replace `PASTE_YOUR_APPS_SCRIPT_URL_HERE` with the URL

### Sheet columns

| Timestamp | Name | Phone | Goal | Score | Result | Risk Level | Questions & Answers | Test Answers | Full Message |

## Hosting

This is a single static HTML file. Host it anywhere:
- GitHub Pages (enable in repo Settings → Pages → main branch)
- Netlify / Vercel (drag and drop)
- Any web server

## Files

- `index.html` — The complete assessment funnel (single file, no dependencies)
- `appscript.js` — Google Apps Script code for the Sheets backend
