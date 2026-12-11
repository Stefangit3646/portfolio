# JJ STEFANEO — Internship Portfolio

A responsive personal portfolio for a Computer Science and Engineering student seeking software development, AI/ML, or data science internships. It is built with HTML, CSS, and vanilla JavaScript, with a Vercel serverless contact endpoint.

## Portfolio contents

- Education, skills, internship interests, and location
- Academic Generative AI and machine learning projects
- Research presentation, certifications, and competition entries
- Downloadable résumé at `assets/resume.pdf`
- Email, phone, GitHub, and LinkedIn contact links
- Contact form that delivers messages by email through Resend

## Design and attribution

The site adapts the Hudson HTML template by [StyleShout](https://styleshout.com/). The original sample content has been replaced with portfolio information. The attribution link is retained in the site footer in accordance with the template terms.

## Project structure

```text
├── index.html
├── api/
│   └── contact.js
├── css/
│   ├── portfolio.css
│   ├── styles.css
│   └── vendor.css
├── js/
│   ├── main.js
│   └── plugins.js
├── images/
│   ├── intro-bg.jpg
│   └── icons/
├── assets/
│   ├── favicon.ico
│   ├── profile.jpg
│   └── resume.pdf
└── README.md
```

## Preview locally

The static pages can be previewed without a build step or package installation. From the project root, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

The Python preview serves only static files; the contact endpoint requires Vercel. To test the complete site locally, install the Vercel CLI and run `vercel dev`.

## Contact form setup and deployment

The `/api/contact` Vercel Function sends form submissions through the Resend API. Before deployment:

1. Create a Resend API key and verify a sender domain/address with Resend.
2. Deploy this repository to Vercel.
3. Add these environment variables in the Vercel project settings:
   - `RESEND_API_KEY`: the secret API key from Resend.
   - `RESEND_FROM_EMAIL`: a sender address verified with Resend.
   - `CONTACT_EMAIL`: the inbox that should receive messages (`stefaneojohn0@gmail.com`).
4. Redeploy after setting the variables.

GitHub Pages can still host the static site, but it cannot run the contact API; deploy the site to Vercel for the form to work.

## Contact

- **Email:** [stefaneojohn46@gmail.com](mailto:stefaneojohn46@gmail.com)
- **GitHub:** [stefaneojohn](https://github.com/stefaneojohn)
- **LinkedIn:** [stefaneoaroan](https://www.linkedin.com/in/stefaneoaroan)
