# Mahavir Seat Industries — Website

A responsive static website for Mahavir Seat Industries, Dehradun. Built with HTML, CSS and vanilla JavaScript; no build step or framework required.

## Run locally

Open `index.html` in a browser, or run a local static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Included

- Home, About, Products & Services, and Contact pages
- Responsive white / charcoal / racing-red automotive visual theme
- Product catalogue PDF (`assets/mahavir-product-catalogue.pdf`)
- Previous-work gallery grouped by vehicle model; filter buttons are generated from `assets/work-gallery.json`
- Three outlet cards with supplied outlet photos and Google Maps search links
- Google review excerpts transcribed from supplied screenshots
- WhatsApp CTAs with pre-written messages; contact form opens WhatsApp with the visitor's entered details
- SEO page titles, descriptions, canonical tags, JSON-LD, `robots.txt`, and `sitemap.xml`

## Before publishing — important business checks

1. Confirm the final public domain and replace `https://www.mahavirseatindustries.com/` in canonical tags, JSON-LD, `robots.txt`, and `sitemap.xml` with that domain.
2. Confirm the exact Google Maps share links / place pins for all three outlets. The current FRI and Bhaniawala links use Google Maps search queries because exact branch URLs were not included in the supplied materials. The Prince Chowk address is based on the public listing.
3. Confirm that `+91 99276 62233` is the correct WhatsApp number and that `gulatimalini24@gmail.com` is the correct public email.
4. Confirm the displayed Google score/review count before launch; it was read from a current public listing at build time. Review excerpts are from screenshots supplied by the client.
5. Check the vehicle labels, especially folder names such as `Citron`, `3xO`, `New Balino`, and `Hy Rider`, and correct them if the intended model names differ.
6. Add exact FRI and Bhaniawala street addresses and opening hours if the business wants them displayed.

## HTTPS / SSL

An SSL certificate is configured by the hosting provider when the domain is connected. Deploy to a host such as Vercel or Netlify and enable its automatic HTTPS; do not upload a manually generated certificate into this static project.

## Deployment

Upload the complete folder to a static host (Vercel, Netlify, GitHub Pages or any HTTPS-enabled web host). Keep the `assets` folder and the HTML files in the same relative structure. No environment variables are required.
