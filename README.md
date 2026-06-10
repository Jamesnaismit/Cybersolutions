# CyberSolutionsTZ — Production Website
**Version 2.0 FINAL** | Built in Arusha, Tanzania

---

## Project Structure

```
cybersolutionstz/
├── index.html          ← Main website (all sections)
├── style.css           ← Complete stylesheet (dark/light, responsive)
├── js/
│   └── main.js         ← All JavaScript (3D, animations, forms)
└── README.md           ← This file
```

---

## Deployment Options

### Option 1 — Static Hosting (Recommended)
Works on Netlify, Vercel, GitHub Pages, Cloudflare Pages:

1. Upload the entire folder as-is
2. Set `index.html` as the root document
3. No build step required — pure HTML/CSS/JS

**Netlify (fastest):**
- Drag and drop the folder to [app.netlify.com/drop](https://app.netlify.com/drop)
- Live in 30 seconds

### Option 2 — Traditional Web Hosting (cPanel/FTP)
1. Connect via FTP to your host
2. Upload all files to `public_html/` or `www/`
3. Maintain folder structure (`js/main.js` must be in `js/` subfolder)

### Option 3 — VPS / Server
```bash
# Install nginx
sudo apt install nginx
# Copy files
sudo cp -r cybersolutionstz/* /var/www/html/
# Restart nginx
sudo systemctl restart nginx
```

---

## Contact Form Setup

The contact form currently simulates submission. To make it live, replace the `await new Promise(...)` in `js/main.js` (section 13) with a real fetch:

### Using Formspree (free):
1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form, get your endpoint URL
3. In `main.js`, replace the simulation with:
```js
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
  body: JSON.stringify(Object.fromEntries(new FormData(contactForm)))
});
```

### Using EmailJS (free tier):
- [emailjs.com](https://emailjs.com) — works directly from the browser

---

## SEO Checklist

- [x] Meta title + description
- [x] Open Graph tags
- [x] Twitter Card meta
- [x] JSON-LD structured data (Organization schema)
- [x] Semantic HTML5 landmarks
- [x] ARIA labels throughout
- [x] Mobile-first responsive
- [ ] Add your real domain to `og:url` in `<head>`
- [ ] Add an `og:image` (1200×630px) for social sharing
- [ ] Submit `sitemap.xml` to Google Search Console

---

## Performance Tips

- Three.js is loaded from CDN (cached globally)
- Fonts use `display=swap` for fast render
- Images should be converted to WebP format
- Enable gzip/brotli compression on your server
- Set `Cache-Control: max-age=31536000` for static assets

---

## Business Contact

- **Phone/WhatsApp:** +255 743 794 486
- **Email:** naimithjames@gmail.com
- **Location:** Arusha, Tanzania
- **WhatsApp Link:** https://wa.me/255743794486
