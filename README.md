# Replica of https://www.primebook.in/primeos

Built deterministically from a Brahm-Scraper capture (job `034e0bf37b9ad606`): captured DOM, original style sheets and real assets. No language model was used, so text, structure, classes, images and CSS match the source.

- Pages: /, /about-us, /blog, /bulk-order, /contact-us, /faq, /primeos, /privacy-policy, /repair-and-service-center, /service-center-list, /terms-and-conditions, /warranty-policy
- Design profile for AI edits: `reference/site-profile.md`

## Run

```bash
npm install
npm run dev
npm run build
```

Not replicated: original JavaScript behaviour, form submission, server data.

<!-- pages:start -->
## Pages

- `/` Home (`src/pages/Home/index.jsx`)
- `/about-us` About Us (`src/pages/AboutUsPage/index.jsx`)
- `/blog` Blog (`src/pages/BlogPage/index.jsx`)
- `/bulk-order` Bulk Order (`src/pages/BulkOrderPage/index.jsx`)
- `/contact-us` Contact Us (`src/pages/ContactUsPage/index.jsx`)
- `/faq` Faq (`src/pages/FaqPage/index.jsx`)
- `/primeos` Primeos (`src/pages/PrimeosPage/index.jsx`)
- `/privacy-policy` Privacy Policy (`src/pages/PrivacyPolicyPage/index.jsx`)
- `/repair-and-service-center` Repair And Service Center (`src/pages/RepairAndServiceCenterPage/index.jsx`)
- `/service-center-list` Service Center List (`src/pages/ServiceCenterListPage/index.jsx`)
- `/terms-and-conditions` Terms And Conditions (`src/pages/TermsAndConditionsPage/index.jsx`)
- `/warranty-policy` Warranty Policy (`src/pages/WarrantyPolicyPage/index.jsx`)
<!-- pages:end -->
