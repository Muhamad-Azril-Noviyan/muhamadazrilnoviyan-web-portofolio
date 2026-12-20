# Muhamad Azril Noviyan — Data Analyst Portfolio

Personal web portfolio built with pure HTML5, native CSS3, and vanilla JavaScript. Designed to be fast, accessible, responsive, and easy to deploy on GitHub Pages with zero build step.

**Live Site:** https://muhamad-azril-noviyan.github.io/muhamadazrilnoviyan-web-portofolio/

## Features

- **Bilingual (EN / ID):** Instant language toggle without page reload (persisted in `localStorage`).
- **Light / Dark Theme:** Ocean Blue palette with accessible contrast in both modes.
- **Interactive Core Skills:** Domain filter tabs (`Data & Analytics`, `AI & Automation`, `Tools & Platforms`, `Soft Skills & Languages`) with expandable skill lists.
- **Featured Projects & Evidence Gallery:** Category filtering plus an accessible Case Study modal featuring uncropped screenshots, interactive gallery tabs, and direct PDF links.
- **Verified Credentials & Public-Safe CV:** Preview thumbnails and direct PDF access for certificates and the public-safe CV (without phone number).

## Featured Projects

| Project | Domain / Stack | Documentation |
| --- | --- | --- |
| E-Commerce Transaction Audit, RCA & Revenue Segmentation (HaloShop & HaloMart) | Excel, PostgreSQL, DBeaver, Excalidraw | [Case Study PDF](assets/docs/PORTFOLIO_HaloShop_Muhamad_Azril_Noviyan.pdf) |
| AI-Powered Cashier Transaction Reconciliation (Gemini Opal) | Gemini Opal (AI Vision OCR), Google Sheets, AppSheet | [Project PDF](assets/docs/Automasi_Rekonsiliasi_Transaksi_Kasir_AI_Gemini_Opal.pdf) |
| Retail Banking Customer Profiling & Segmentation Dashboard | Microsoft Excel, Pivot Tables, Slicers | Interactive Excel dashboard preview in modal |
| Operational, Inventory & Payroll Relational Data System | AppSheet, Google Sheets, Google Apps Script | Sample relational schema (NDA-compliant) |

## Certifications & Training

| Credential | Issuer | Period / ID |
| --- | --- | --- |
| Data Analyst Bootcamp (HaloCamp) | HaloTech Academy | 2025 – Present (In Progress) |
| Certified Data Analysis Using Excel | HaloTech Academy | Feb 2025 · `HTA26-DAME7-017` ([PDF](assets/docs/Sertifikat_Data_Analysis_Using_Excel_HaloTech_2025.pdf)) |
| Maju Bareng AI: AI for Work & Career Readiness | Hacktiv8 Indonesia · Google.org & ADB | Aug 2026 · `09828/H8/CSR/MBA2/VIII/2026` ([PDF](assets/docs/Sertifikat_Maju_Bareng_AI_Hacktiv8_2026.pdf)) |

## Repository Structure

```text
├── index.html                  # Main semantic page structure
├── style.css                   # Responsive Light/Dark theme & component styles
├── script.js                   # Bilingual content, filters, skills UI & modal gallery
├── manifest.json               # Web app metadata & portrait icons
├── README.md                   # Repository documentation
└── assets/
    ├── profile.jpg             # Hero avatar portrait
    ├── favicon-32.png          # Browser tab icon
    ├── apple-touch-icon.png    # iOS home screen icon
    ├── icon-192.png            # PWA icon (192x192)
    ├── icon-512.png            # PWA icon (512x512)
    ├── project-*.jpg / .png    # Project visuals & modal evidence gallery
    ├── cert-*.jpg              # Rendered certificate preview thumbnails
    └── docs/                   # Public-safe CV, case studies & certificate PDFs
```

## Notes

- **Live Demo button toggle:** The `Open Live Demo` link for Gemini Opal is temporarily hidden via `SHOW_LIVE_DEMO = false` in `script.js` during draft review and can be re-enabled anytime by flipping it to `true`.
- **Privacy & NDA:** Sample and dummy datasets are used where required to comply with confidentiality standards. The bundled CV PDF excludes personal phone numbers.

## Contact

- Email: `m.azril.noviyan@gmail.com`
- LinkedIn: https://www.linkedin.com/in/muhamad-azril-noviyan
- GitHub: https://github.com/Muhamad-Azril-Noviyan
