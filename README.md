# PMS Electrical Solution website

A responsive static website for PMS Electrical Solution, based in Lalitpur, Nepal.

## Files
- `index.html` — website content and sections
- `styles.css` — responsive layout and styling
- `script.js` — mobile navigation and enquiry form behaviour
- `nepal-technicians.png` — generated Nepal-context fieldwork image used in the homepage hero

## Local preview
Open `index.html` in a browser, or run a local static server from this folder:

```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages
1. Create a new Cloudflare Pages project.
2. Choose **Direct Upload** and upload this folder's contents, or connect the project to a Git repository.
3. No build command is required for this static HTML/CSS/JS site.
4. Set the output directory to `/` if prompted for a build output directory.
5. Deploy using the generated `pages.dev` address. A custom domain can be connected later.

## Before publishing
- Confirm the phone, WhatsApp, email, address and Google Business Profile link are correct.
- The Google rating/review count shown in the page is a dated snapshot; check it against the live Google profile before publishing. Individual reviews are not copied into this site.
- The enquiry form opens WhatsApp with a pre-filled message; it does not send automatically. The visitor must press Send in WhatsApp.
- Confirm the actual service area and availability with the company before making broader coverage claims.


## Official logo and social links
- The supplied PMS Electrical Solution logo is included as `pms-logo.png` and is used in the header and footer.
- Official Facebook, Instagram and TikTok links are configured in `script.js` using the profile URLs supplied by the company.
- The Google Maps buttons open the company-provided Google share link. The embedded map uses a business-name/location search and should be checked against the exact pin before publishing.
- The contact form opens WhatsApp with the visitor’s name, phone number, selected service and project details pre-filled. The visitor must review and press Send in WhatsApp.


Branding update: the supplied transparent PMS Electrical Solution logo artwork is used as provided. A white backing is applied only in the header/footer so the original navy and teal artwork remains legible on the dark site theme.


## Visual polish update
- Refined responsive layout, spacing, cards, buttons, forms and map panel.
- Added subtle hover interactions, animated background details and scroll-reveal transitions.
- Added consistent inline SVG line icons for services, contact details, social platforms and WhatsApp.
- Respects the visitor's reduced-motion accessibility preference.
- Retains the supplied PMS logo, Nepal-focused imagery, WhatsApp enquiry flow, Google Maps link and official social links.
