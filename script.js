/* ==========================================================================
   Muhamad Azril Noviyan — Portfolio Interactivity (Pure Vanilla JS)
   Default Language: EN | Toggle: EN / ID (no reload)
   Default Theme: Light | Toggle: Light / Dark (persisted in localStorage)
   ========================================================================== */

(function () {
  "use strict";

  const EMAIL = "m.azril.noviyan@gmail.com";

  /* Set to true when Live Demo links are verified & ready for public review */
  const SHOW_LIVE_DEMO = false;

  /* ------------------------------------------------------------------------
     1. Bilingual UI Translations (100% Verified Data)
     ------------------------------------------------------------------------ */
  const i18n = {
    en: {
      page_title: "Muhamad Azril Noviyan — Data Analyst Portfolio",
      skip_link: "Skip to main content",
      nav_about: "About",
      nav_education: "Education",
      nav_experience: "Experience",
      nav_skills: "Skills",
      nav_projects: "Projects",
      nav_certifications: "Certifications",
      nav_contact: "Contact",

      hero_role: "Data Analyst",
      hero_tagline: "Bridging operational processes & business decisions with data",
      hl_exp: "Years Ops Data",
      hl_sku: "SKUs Managed",
      hl_acc: "Reporting Accuracy",
      hl_proj: "Featured Projects",
      hl_cert: "Certifications",
      hero_cta_projects: "View Projects",
      hero_cta_cv: "View CV (PDF)",
      hero_cta_contact: "Contact Me",

      about_kicker: "Profile",
      about_title: "About Me",
      about_bio:
        "Final-year Industrial Engineering student at Universitas Banten Jaya with 2+ years of practical experience in operational administration, inventory control (5,000+ SKUs), and daily transaction reporting at 99% accuracy. Focused on Data Cleaning, Exploratory Data Analysis (EDA), Root Cause Analysis (5 Whys), interactive dashboarding, and workflow automation using Microsoft Excel, Google Sheets, SQL (PostgreSQL), AppSheet, Google Apps Script, and Gemini Opal.",
      about_mission_label: "Career Focus",
      about_mission:
        "Transforming manual operational logs and unstructured records into clean, automated data systems that support measurable business decisions.",
      meta_location_label: "Location",
      meta_location_val: "Kota Serang, Banten (Open to Jabodetabek)",
      meta_role_label: "Current Role",
      meta_role_val: "Administration Officer · PT Mulya Plastik Serang",
      meta_target_label: "Target Opportunities",
      meta_target_val: "Data Analyst / Junior / Intern (Retail, Operations, E-Commerce, Supply Chain)",

      edu_kicker: "Academic Background",
      edu_title: "Education",
      edu_degree: "Bachelor of Science (S1) in Industrial Engineering — Evening Class (Final Year)",
      edu_period: "2024 – Expected 2027",
      edu_focus: "Focus areas: Data Analytics, Operational Efficiency, and Quality Control & Assurance.",
      cw_1: "Data Analytics",
      cw_2: "Quality Control & Assurance",
      cw_3: "Logistics & Supply Chain Management",
      cw_4: "Work System Design",

      exp_kicker: "Career Journey",
      exp_title: "Experiences",
      exp1_role: "Administration Officer",
      exp1_type: "Full-time · Serang, Banten",
      exp1_period: "Dec 2024 – Present",
      exp1_b1:
        "Verified and reconciled 150+ daily sales notes and transaction reports against physical records, maintaining 99% operational and financial reporting accuracy.",
      exp1_b2:
        "Maintained ERP master data for 100+ new SKUs and streamlined product return workflows, cutting turnaround time from 7 days to 24 hours (~86% faster).",
      exp1_b3:
        "Built AppSheet apps and 1-to-Many Google Sheets relational databases (5,000+ SKU stock opname, cashier shift reports, supplier invoices, payroll slips) alongside Google Apps Script webhook logging for non-cash payments.",
      exp2_role: "Warehouse Staff & Operational Optimization",
      exp2_type: "Full-time · Serang, Banten",
      exp2_period: "Aug 2024 – Dec 2024",
      exp2_b1:
        "Managed and audited physical inventory accuracy across 5,000+ SKUs using periodic cycle counts and FIFO tracking to minimize stock variance.",
      exp2_b2:
        "Reorganized warehouse storage layout based on SKU movement frequency, improving order picking speed by 30%.",
      exp2_b3:
        "Conducted incoming Quality Control (QC) inspections to verify physical goods against shipping documents and factory standards.",

      skills_kicker: "Capabilities",
      skills_title: "Core Skills",
      skills_sub: "Practical stack across analytics, automation, operational systems, and communication — focused on real project application.",
      skills_all: "All",
      skills_discipline: "Discipline",
      skills_read_more: "Read more",
      skills_show_less: "Show less",

      proj_kicker: "Portfolio Evidence",
      proj_title: "Featured Projects",
      proj_sub: "Real case studies and operational builds. Dummy or sample datasets are clearly labeled to respect confidentiality.",
      filter_all: "All (4)",
      filter_excel: "Excel",
      filter_sql: "SQL",
      filter_auto: "AI & Automation",

      cert_kicker: "Credentials",
      cert_title: "Certifications & Training",
      cert1_status: "In Progress",
      cert1_date: "2025 – Present",
      cert1_desc: "Intensive training in End-to-End Data Analytics, problem framing, Excel data auditing, Root Cause Analysis, and PostgreSQL.",
      cert2_date: "Feb 2025",
      cert2_desc: "Competency assessment covering data cleaning, lookup/aggregation functions, Pivot Tables, dashboards, and descriptive statistics.",
      cert3_date: "Aug 2026",
      cert3_sup: "Google.org & ADB",
      cert3_desc: "Google AI Products program (1–6 Aug 2026 · 10 hours · Issued 9 Aug 2026) culminating in the Gemini Opal AI reconciliation project.",
      btn_view_cert: "View Certificate PDF",

      contact_kicker: "Get In Touch",
      contact_title: "Let’s Talk Data & Operations",
      contact_desc:
        "Open to Data Analyst roles, internships, and collaborative case studies across retail, e-commerce, operations, and supply chain. Reach out directly via email, LinkedIn, or GitHub.",
      btn_copy_email: "Copy Email",
      btn_send_email: "Send Email",
      btn_case_study: "View Case Study",
      btn_view_pdf: "View Full PDF",
      btn_live_demo: "Open Live Demo",
      btn_close: "Close",

      modal_problem: "Problem & Context",
      modal_solution: "Solution Built",
      modal_impact: "Verified Results & Impact",
      modal_tech: "Tech Stack & Tools",

      toast_copied: "Email copied to clipboard",
      toast_copy_fail: "Select the email manually to copy",
      footer_rights: "All rights reserved.",
      footer_privacy: "Sample & dummy datasets are used where required to comply with NDA and privacy standards."
    },

    id: {
      page_title: "Muhamad Azril Noviyan — Portofolio Data Analyst",
      skip_link: "Loncat ke konten utama",
      nav_about: "Tentang",
      nav_education: "Pendidikan",
      nav_experience: "Pengalaman",
      nav_skills: "Keahlian",
      nav_projects: "Proyek",
      nav_certifications: "Sertifikasi",
      nav_contact: "Kontak",

      hero_role: "Data Analyst",
      hero_tagline: "Menghubungkan proses operasional & keputusan bisnis dengan data",
      hl_exp: "Tahun Data Ops",
      hl_sku: "SKU Dikelola",
      hl_acc: "Akurasi Laporan",
      hl_proj: "Proyek Utama",
      hl_cert: "Sertifikasi",
      hero_cta_projects: "Lihat Proyek",
      hero_cta_cv: "Lihat CV (PDF)",
      hero_cta_contact: "Hubungi Saya",

      about_kicker: "Profil",
      about_title: "Tentang Saya",
      about_bio:
        "Mahasiswa semester akhir S1 Teknik Industri di Universitas Banten Jaya dengan pengalaman praktis 2+ tahun di bidang administrasi operasional, kontrol inventaris (5.000+ SKU), dan pelaporan transaksi harian berakurasi 99%. Berfokus pada Data Cleaning, Exploratory Data Analysis (EDA), Root Cause Analysis (5 Whys), dashboard interaktif, dan otomasi alur data menggunakan Microsoft Excel, Google Sheets, SQL (PostgreSQL), AppSheet, Google Apps Script, dan Gemini Opal.",
      about_mission_label: "Fokus Karier",
      about_mission:
        "Mengubah log operasional manual dan catatan tidak terstruktur menjadi sistem data yang bersih, otomatis, dan siap mendukung keputusan bisnis yang terukur.",
      meta_location_label: "Domisili",
      meta_location_val: "Kota Serang, Banten (Terbuka ke Jabodetabek)",
      meta_role_label: "Peran Saat Ini",
      meta_role_val: "Administration Officer · PT Mulya Plastik Serang",
      meta_target_label: "Peluang yang Dituju",
      meta_target_val: "Data Analyst / Junior / Magang (Retail, Operasional, E-Commerce, Supply Chain)",

      edu_kicker: "Latar Belakang Akademik",
      edu_title: "Pendidikan",
      edu_degree: "S1 Teknik Industri — Kelas Malam (Semester Akhir)",
      edu_period: "2024 – Estimasi 2027",
      edu_focus: "Fokus studi: Data Analitik, Efisiensi Operasional, serta Pengendalian & Penjaminan Mutu.",
      cw_1: "Data Analitik",
      cw_2: "Pengendalian & Penjaminan Mutu",
      cw_3: "Manajemen Logistik & Rantai Pasok",
      cw_4: "Perancangan Sistem Kerja",

      exp_kicker: "Perjalanan Karier",
      exp_title: "Pengalaman Kerja",
      exp1_role: "Administration Officer",
      exp1_type: "Purnawaktu · Serang, Banten",
      exp1_period: "Des 2024 – Sekarang",
      exp1_b1:
        "Memverifikasi dan merekonsiliasi 150+ sales note serta laporan transaksi harian terhadap dokumen fisik untuk menjaga akurasi pelaporan operasional dan keuangan sebesar 99%.",
      exp1_b2:
        "Mengelola master data sistem ERP untuk 100+ item SKU baru serta merampingkan alur verifikasi retur produk hingga memangkas waktu siklus penyelesaian dari 7 hari menjadi 24 jam (~86% lebih cepat).",
      exp1_b3:
        "Membangun aplikasi AppSheet dan database relasional 1-to-Many Google Sheets (stock opname 5.000+ SKU, laporan shift kasir, nota supplier, slip gaji) beserta webhook Google Apps Script untuk pencatatan pembayaran non-tunai.",
      exp2_role: "Staff Gudang & Optimasi Operasional",
      exp2_type: "Purnawaktu · Serang, Banten",
      exp2_period: "Agu 2024 – Des 2024",
      exp2_b1:
        "Mengelola dan mengaudit akurasi stok fisik 5.000+ SKU melalui cycle count berkala dan sistem FIFO untuk meminimalkan selisih stok.",
      exp2_b2:
        "Mengoptimalkan tata letak gudang berdasarkan frekuensi pergerakan barang sehingga kecepatan picking meningkat 30%.",
      exp2_b3:
        "Menjalankan inspeksi Quality Control (QC) barang masuk untuk memastikan kesesuaian fisik dengan dokumen pengiriman dan standar pabrik.",

      skills_kicker: "Kompetensi",
      skills_title: "Keahlian Utama",
      skills_sub: "Keahlian praktis di bidang analitik, otomasi, sistem operasional, dan komunikasi — berbasis penerapan proyek nyata.",
      skills_all: "Semua",
      skills_discipline: "Bidang",
      skills_read_more: "Lihat lainnya",
      skills_show_less: "Ringkas",

      proj_kicker: "Bukti Portofolio",
      proj_title: "Proyek Pilihan",
      proj_sub: "Studi kasus nyata dan sistem operasional. Data dummy/sampel diberi label jelas untuk menjaga kerahasiaan NDA.",
      filter_all: "Semua (4)",
      filter_excel: "Excel",
      filter_sql: "SQL",
      filter_auto: "AI & Otomasi",

      cert_kicker: "Kredensial",
      cert_title: "Sertifikasi & Pelatihan",
      cert1_status: "Sedang Berjalan",
      cert1_date: "2025 – Sekarang",
      cert1_desc: "Pelatihan intensif End-to-End Data Analytics mencakup perumusan masalah, audit data Excel, Root Cause Analysis, dan PostgreSQL.",
      cert2_date: "Feb 2025",
      cert2_desc: "Uji kompetensi analisis data menggunakan Excel meliputi data cleaning, fungsi lookup/agregasi, Pivot Table, dashboard, dan statistik deskriptif.",
      cert3_date: "Agu 2026",
      cert3_sup: "Google.org & ADB",
      cert3_desc: "Program produk Google AI (1–6 Agu 2026 · 10 jam · Terbit 9 Agu 2026) yang menghasilkan proyek akhir automasi rekonsiliasi Gemini Opal.",
      btn_view_cert: "Lihat Sertifikat PDF",

      contact_kicker: "Hubungi Saya",
      contact_title: "Mari Berdiskusi tentang Data & Operasional",
      contact_desc:
        "Terbuka untuk posisi Data Analyst, magang, maupun kolaborasi studi kasus di bidang retail, e-commerce, operasional, dan supply chain. Hubungi langsung melalui email, LinkedIn, atau GitHub.",
      btn_copy_email: "Salin Email",
      btn_send_email: "Kirim Email",
      btn_case_study: "Lihat Studi Kasus",
      btn_view_pdf: "Lihat PDF Lengkap",
      btn_live_demo: "Buka Live Demo",
      btn_close: "Tutup",

      modal_problem: "Masalah & Latar Belakang",
      modal_solution: "Solusi yang Dibangun",
      modal_impact: "Hasil & Dampak Terukur",
      modal_tech: "Tech Stack & Tools",

      toast_copied: "Email berhasil disalin",
      toast_copy_fail: "Silakan pilih email secara manual untuk menyalin",
      footer_rights: "Hak cipta dilindungi.",
      footer_privacy: "Dataset sampel/dummy digunakan pada proyek terkait NDA untuk menjaga privasi dan kerahasiaan data."
    }
  };

  /* ------------------------------------------------------------------------
     2. Core Skills Categories (Dynamic Tabs + Expandable Rows)
     ------------------------------------------------------------------------ */
  const skillCategories = [
    {
      id: "data",
      accent: "blue",
      iconPath: '<path d="M3 3v18h18"></path><rect x="7" y="10" width="3" height="7" rx="1"></rect><rect x="12" y="6" width="3" height="11" rx="1"></rect><rect x="17" y="13" width="3" height="4" rx="1"></rect>',
      en: { title: "Data & Analytics" },
      idLabel: { title: "Data & Analitik" },
      items: [
        { en: "Microsoft Excel", id: "Microsoft Excel", icon: "excel" },
        { en: "XLOOKUP / INDEX-MATCH", id: "XLOOKUP / INDEX-MATCH", icon: "formula" },
        { en: "Pivot Tables & Slicers", id: "Pivot Table & Slicers", icon: "pivot" },
        { en: "SQL (PostgreSQL)", id: "SQL (PostgreSQL)", icon: "postgresql" },
        { en: "CTE & Subqueries", id: "CTE & Subqueries", icon: "cte" },
        { en: "Google Sheets", id: "Google Sheets", icon: "sheets" },
        { en: "Data Cleaning & QA", id: "Data Cleaning & QA", icon: "cleaning" },
        { en: "Exploratory Data Analysis (EDA)", id: "Exploratory Data Analysis (EDA)", icon: "eda" },
        { en: "Descriptive Statistics", id: "Statistik Deskriptif", icon: "stats" },
        { en: "RCA (5 Whys & Issue Tree)", id: "RCA (5 Whys & Issue Tree)", icon: "rca" },
        { en: "Relational Schema (1-to-Many)", id: "Skema Relasional (1-to-Many)", icon: "schema" }
      ]
    },
    {
      id: "automation",
      accent: "teal",
      iconPath: '<path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"></path><circle cx="12" cy="12" r="3"></circle>',
      en: { title: "AI & Automation" },
      idLabel: { title: "AI & Otomasi" },
      items: [
        { en: "Gemini Opal (AI Vision OCR)", id: "Gemini Opal (AI Vision OCR)", icon: "gemini" },
        { en: "Google Apps Script", id: "Google Apps Script", icon: "apps-script" },
        { en: "Webhooks & UUID Keys", id: "Webhooks & UUID Keys", icon: "webhook" },
        { en: "AppSheet", id: "AppSheet", icon: "appsheet" },
        { en: "No-Code / Low-Code Workflows", id: "Workflow No-Code / Low-Code", icon: "workflow" },
        { en: "Automated Reconciliation", id: "Rekonsiliasi Otomatis", icon: "reconcile" }
      ]
    },
    {
      id: "tools",
      accent: "indigo",
      iconPath: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
      en: { title: "Tools & Platforms" },
      idLabel: { title: "Tools & Platform" },
      items: [
        { en: "DBeaver", id: "DBeaver", icon: "dbeaver" },
        { en: "ERP Systems", id: "Sistem ERP", icon: "erp" },
        { en: "Google Workspace", id: "Google Workspace", icon: "workspace" },
        { en: "Excalidraw", id: "Excalidraw", icon: "excalidraw" },
        { en: "GitHub", id: "GitHub", icon: "github" }
      ]
    },
    {
      id: "soft",
      accent: "amber",
      iconPath: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
      en: { title: "Soft Skills & Languages" },
      idLabel: { title: "Soft Skills & Bahasa" },
      items: [
        { en: "Structured Problem Solving", id: "Problem Solving Terstruktur", icon: "problem-solving" },
        { en: "Critical Thinking", id: "Berpikir Kritis", icon: "critical-thinking" },
        { en: "Attention to Detail", id: "Ketelitian Tinggi", icon: "detail" },
        { en: "Stakeholder Communication", id: "Komunikasi Stakeholder", icon: "communication" },
        { en: "Cross-Functional Collaboration", id: "Kolaborasi Lintas Tim", icon: "collaboration" },
        { en: "Bahasa Indonesia (Native)", id: "Bahasa Indonesia (Native)", icon: "flag-id" },
        { en: "English (Working / Technical)", id: "Bahasa Inggris (Kerja / Teknis)", icon: "english" }
      ]
    }
  ];

  const DEFAULT_VISIBLE_SKILLS = 4;
  let currentSkillFilter = "all";
  const expandedSkillCards = {};

  /* ------------------------------------------------------------------------
     3. Verified Project Data (With Real Visual Assets & PDF Links)
     ------------------------------------------------------------------------ */
  const projects = [
    {
      id: "halomart-haloshop",
      categories: ["excel", "sql"],
      image: "assets/project-halomart.jpg",
      pdfUrl: "assets/docs/PORTFOLIO_HaloShop_Muhamad_Azril_Noviyan.pdf",
      demoUrl: "",
      tools: ["Microsoft Excel", "PostgreSQL", "DBeaver", "Excalidraw"],
      gallery: [
        {
          src: "assets/project-halomart.jpg",
          en: { label: "HaloShop EDA", caption: "HaloShop exploratory check: 26 of 31 unpaid orders came from non-cash payments." },
          id: { label: "EDA HaloShop", caption: "Hasil eksplorasi HaloShop: 26 dari 31 transaksi tidak lunas berasal dari non-tunai." }
        },
        {
          src: "assets/project-haloshop-rca.jpg",
          en: { label: "5 Whys RCA", caption: "Root Cause Analysis diagram mapping payment expiry back to missing monitoring SOP." },
          id: { label: "RCA 5 Whys", caption: "Diagram akar masalah 5 Whys dari transaksi expired hingga ketiadaan SOP monitoring." }
        },
        {
          src: "assets/project-haloshop-insight.jpg",
          en: { label: "Actionable Insight", caption: "Short-term CS follow-up SOP & long-term automated payment reminder recommendation." },
          id: { label: "Insight & Saran", caption: "Rekomendasi jangka pendek SOP CS pukul 16:00 & notifikasi pengingat otomatis." }
        },
        {
          src: "assets/project-halomart-sql.png",
          en: { label: "SQL CTE Query", caption: "HaloMart H1 2026 chained PostgreSQL CTEs with deduplication, COALESCE, and CASE WHEN." },
          id: { label: "Query CTE SQL", caption: "CTE berantai PostgreSQL HaloMart Semester 1 2026 (DISTINCT, COALESCE, CASE WHEN)." }
        },
        {
          src: "assets/project-halomart-output.png",
          en: { label: "Query Output", caption: "DBeaver result: Premium tier drove 71.1% net revenue (IDR 34.45M across 35 orders)." },
          id: { label: "Output DBeaver", caption: "Hasil DBeaver: Segmen Premium menyumbang 71,1% (Rp34,45 jt dari 35 transaksi)." }
        }
      ],
      en: {
        badge: "Sample Data",
        period: "2026",
        title: "E-Commerce Transaction Audit, RCA & Revenue Segmentation",
        summary:
          "Audited HaloShop payment conversion bottlenecks in Excel and evaluated HaloMart H1 2026 net revenue share across pricing tiers using chained PostgreSQL CTEs.",
        metric: "Key finding: Premium drove 71.1% net revenue (IDR 34.45M) · Paid rate 80.4% → target ≥ 90%",
        note: "Bootcamp Case Study · Sample / Training Dataset",
        alt: "HaloShop EDA slide showing 26 of 31 unpaid transactions came from non-cash payments",
        problem:
          "HaloShop's paid transaction rate stood at only 80.4% (127 of 158 orders; 19 Pending and 12 Cancelled), leaving ~IDR 12.6M in unrealized value. Separately, HaloMart needed accurate H1 2026 (Jan–Jun 2026) net revenue figures per pricing tier before launching a 0% installment program in Semester 2.",
        solution:
          "In Excel, audited 158 raw records to remove 8 duplicates (150 unique records), flagged >15% discounts, designed a 6-branch Composite Health Score, conducted 5 Whys RCA, and proposed a daily follow-up SOP plus automated reminder experiment. In PostgreSQL (DBeaver), built chained CTEs (WITH, SELECT DISTINCT, COALESCE, CASE WHEN, correlated Subquery) to compute clean net revenue contribution by tier.",
        impact: [
          "Identified that 26 of 31 unpaid HaloShop orders (83.9%) came from expired QRIS and Bank Transfer payments; targeted saving ≥ 16 orders to reach ≥ 90% paid rate.",
          "Across 96 unique paid H1 2026 HaloMart orders (IDR 48.42M net revenue), Premium contributed 71.1% (IDR 34.45M; 35 orders; AOV IDR 984,150), Mid-tier 15.0% (IDR 7.24M; 18 orders), and Economy 13.9% (IDR 6.73M; 43 orders).",
          "Deduplication prevented an ~IDR 3.98M overestimate in Premium revenue (IDR 38.43M raw vs. IDR 34.45M actual) prior to promo budgeting."
        ]
      },
      id: {
        badge: "Data Sampel",
        period: "2026",
        title: "Audit Transaksi, RCA & Segmentasi Pendapatan E-Commerce",
        summary:
          "Mengaudit hambatan pelunasan HaloShop di Excel serta mengukur kontribusi pendapatan bersih HaloMart Semester 1 2026 per segmen harga dengan CTE PostgreSQL.",
        metric: "Temuan: Segmen Premium 71,1% pendapatan (Rp34,45 jt) · Lunas 80,4% → target ≥ 90%",
        note: "Studi Kasus Bootcamp · Dataset Latihan / Sampel",
        alt: "Slide EDA HaloShop menunjukkan 26 dari 31 transaksi tidak lunas berasal dari non-tunai",
        problem:
          "Pada HaloShop, tingkat transaksi lunas baru mencapai 80,4% (127 dari 158; 19 Pending & 12 Batal) dengan potensi tertahan/hilang ±Rp12,6 juta. Di sisi lain, HaloMart membutuhkan perhitungan pendapatan bersih Semester 1 2026 per segmen harga sebelum meluncurkan program cicilan 0% Semester 2.",
        solution:
          "Di Excel, mengaudit 158 baris mentah (eliminasi 8 duplikat → 150 unik), menandai diskon >15%, menyusun Composite Health Score 6 cabang, analisis 5 Whys, serta merancang SOP follow-up dan eksperimen pengingat pembayaran. Di PostgreSQL (DBeaver), menulis CTE berantai (WITH, SELECT DISTINCT, COALESCE, CASE WHEN, Subquery) untuk segmentasi pendapatan bersih.",
        impact: [
          "Menemukan 26 dari 31 transaksi gagal HaloShop (83,9%) berasal dari QRIS & Transfer Bank expired; target eksperimen menyelamatkan ≥ 16 transaksi agar rasio lunas mencapai ≥ 90%.",
          "Dari 96 transaksi lunas unik HaloMart Semester 1 2026 (total Rp48,42 juta), segmen Premium menyumbang 71,1% (Rp34,45 juta; 35 trx; rata-rata Rp984.150), Menengah 15,0% (Rp7,24 juta; 18 trx), dan Ekonomis 13,9% (Rp6,73 juta; 43 trx).",
          "Eliminasi duplikat mencegah bias estimasi pendapatan Premium sebesar ±Rp3,98 juta (Rp38,43 juta vs. Rp34,45 juta aktual) sebelum anggaran diajukan ke mitra."
        ]
      }
    },
    {
      id: "gemini-opal",
      categories: ["automation"],
      image: "assets/project-gemini-opal.jpg",
      pdfUrl: "assets/docs/Automasi_Rekonsiliasi_Transaksi_Kasir_AI_Gemini_Opal.pdf",
      /* Kept here for later activation when SHOW_LIVE_DEMO is toggled to true */
      demoUrl: "https://opal.google/app/1ZeSczPjvDJ-MJYoWNVUwGjC_P2FQDjQs",
      tools: ["Gemini Opal (AI Vision OCR)", "Google Sheets", "AppSheet"],
      gallery: [
        {
          src: "assets/project-gemini-opal.jpg",
          en: { label: "Opal Workflow", caption: "Actual Gemini Opal node workflow connecting Input, AI Vision OCR, and Output layers." },
          id: { label: "Workflow Opal", caption: "Alur node Gemini Opal aktual menghubungkan Input, AI Vision OCR, dan Output." }
        },
        {
          src: "assets/project-opal-sheets.jpg",
          en: { label: "Sheets & AppSheet", caption: "11-column structured output appended automatically into Google Sheets & AppSheet." },
          id: { label: "Sheets & AppSheet", caption: "Output 11 kolom terstruktur tersimpan otomatis ke Google Sheets & AppSheet." }
        },
        {
          src: "assets/project-opal-mobile.jpg",
          en: { label: "Mobile UI", caption: "Cashier mobile screen displaying instant COCOK (match), adjustment, and TIDAK COCOK alerts." },
          id: { label: "Tampilan Mobile", caption: "Antarmuka kasir menampilkan status COCOK, penyesuaian tarik tunai, dan peringatan selisih." }
        }
      ],
      en: {
        badge: "Sample Data",
        period: "Aug 2026",
        title: "AI-Powered Cashier Transaction Reconciliation",
        summary:
          "No-code AI Vision OCR workflow extracting sales receipts and bank transfer proofs into real-time MATCH / MISMATCH checks synced with Google Sheets and AppSheet.",
        metric: "Impact: Error detection reduced from 3 days–2 months to real-time · Zero extra cost",
        note: "Hacktiv8 Maju Bareng AI Final Project · Dummy sheet data shown",
        alt: "Screenshot of actual Gemini Opal AI cashier reconciliation node workflow",
        problem:
          "Cashiers previously photographed sales receipts and bank transfer proofs into WhatsApp groups for manual one-by-one review by the store manager. Failed, short, or invalid transfers went undetected for 3 days to 2 months, while operational chats were buried under receipt photos.",
        solution:
          "Built a 3-layer no-code workflow in Gemini Opal: Input Layer (sales receipt, transfer/EDC proof, optional cashier notes), Processing Layer (AI Vision OCR extraction and automated variance formula), and Output Layer (instant MATCH / MISMATCH mobile status UI plus structured 11-column rows appended to Google Sheets linked directly to the existing AppSheet cashier app).",
        impact: [
          "Cut payment discrepancy detection time from 3 days–2 months down to real-time at checkout.",
          "Blocked mismatched entries from polluting the database so cashiers could resolve issues before customers left.",
          "Decluttered team WhatsApp operational channels and deployed with zero additional software license cost."
        ]
      },
      id: {
        badge: "Data Sampel",
        period: "Agu 2026",
        title: "Automasi Rekonsiliasi Transaksi Kasir Berbasis AI",
        summary:
          "Workflow no-code AI Vision OCR yang membaca foto nota & bukti transfer menjadi status COCOK / TIDAK COCOK instan serta tersinkron ke Google Sheets dan AppSheet.",
        metric: "Dampak: Deteksi selisih 3 hari–2 bulan → real-time · Tanpa biaya lisensi baru",
        note: "Final Project Maju Bareng AI Hacktiv8 · Tampilan data simulasi",
        alt: "Tangkapan layar workflow node Gemini Opal rekonsiliasi transaksi kasir",
        problem:
          "Sebelumnya kasir memfoto nota dan bukti transfer ke grup WhatsApp lalu Kepala Toko memeriksa manual satu per satu. Kesalahan transfer gagal atau kurang nominal baru terdeteksi 3 hari hingga 2 bulan kemudian, sekaligus memenuhi grup WA operasional dengan tumpukan foto.",
        solution:
          "Membangun workflow no-code 3 lapis di Gemini Opal: Input Layer (foto nota, bukti transfer/EDC, catatan kasir opsional), Processing Layer (ekstraksi Vision OCR & rumus selisih otomatis), dan Output Layer (status mobile instan COCOK / TIDAK COCOK + 11 kolom terstruktur otomatis ke Google Sheets yang terhubung langsung ke AppSheet Laporan Kasir).",
        impact: [
          "Mempercepat deteksi selisih pembayaran dari 3 hari–2 bulan menjadi real-time saat transaksi berlangsung.",
          "Menahan data tidak cocok agar tidak mengotori database sehingga kasir dapat langsung mengonfirmasi pembeli.",
          "Membersihkan grup WA diskusi operasional toko dan berjalan tanpa biaya lisensi software tambahan (zero cost solution)."
        ]
      }
    },
    {
      id: "retail-banking",
      categories: ["excel"],
      image: "assets/project-banking-dashboard.jpg",
      pdfUrl: "",
      demoUrl: "",
      tools: ["Microsoft Excel", "Pivot Tables", "Slicers", "Data Cleaning"],
      gallery: [],
      en: {
        badge: "Sample Data",
        period: "2025",
        title: "Retail Banking Customer Profiling & Segmentation Dashboard",
        summary:
          "Cleaned 136 retail banking customer records and built an interactive multi-slicer Excel dashboard visualizing balance tiers, loyalty, and top Sharia savings.",
        metric: "Scope: 136 customers · IDR 3.9B total balance · 44.85% Grade A share",
        note: "Independent Portfolio Project · Sample Data",
        alt: "Actual interactive Excel Customer Profiling Dashboard with Month, Region, and Grade slicers",
        problem:
          "Raw customer records for 136 retail banking accounts contained inconsistent name casing and phone number formats and lacked structured segmentation across balance tiers, loyalty tenure, or regions.",
        solution:
          "Standardized names and phone numbers, extracted telecom providers from phone prefixes, engineered loyalty tenure tiers and Grade A/B/C balance segments, and built an interactive Excel dashboard equipped with Month, Region, and Customer Grade slicers.",
        impact: [
          "Monitored 4 core KPIs at a glance: 136 Customers, Average Age 37, IDR 3.9B total balance, and 44.85% Grade A share.",
          "Highlighted the top-performing Sharia savings product (Tab Umroh at IDR 46.0M) across regions."
        ]
      },
      id: {
        badge: "Data Sampel",
        period: "2025",
        title: "Dashboard Profil & Segmentasi Nasabah Perbankan Ritel",
        summary:
          "Membersihkan 136 data nasabah ritel dan merancang dashboard Excel interaktif multi-slicer untuk memetakan tier saldo, loyalitas, dan produk simpanan syariah.",
        metric: "Cakupan: 136 nasabah · Saldo Rp3,9 miliar · 44,85% segmen Grade A",
        note: "Proyek Portofolio Mandiri · Data Sampel",
        alt: "Dashboard Excel aktual profil nasabah dengan slicer Bulan, Region, dan Tipe Nasabah",
        problem:
          "136 data nasabah perbankan ritel memiliki ketidakkonsistenan format nama dan nomor telepon serta belum tersegmentasi berdasarkan saldo, masa loyalitas, maupun wilayah.",
        solution:
          "Menstandardisasi nama dan nomor telepon, mengekstrak provider telekomunikasi dari awalan nomor, membuat kategori loyalitas serta segmen Grade A/B/C, dan membangun dashboard Excel interaktif dengan slicers Bulan, Region, dan Tipe/Grade Nasabah.",
        impact: [
          "Menampilkan 4 KPI utama secara dinamis: 136 Nasabah, Rata-rata Usia 37, Saldo Rp3,9 Miliar, dan 44,85% Grade A.",
          "Memetakan kontribusi produk simpanan syariah unggulan (Tab Umroh Rp46,0 juta)."
        ]
      }
    },
    {
      id: "appsheet-ops",
      categories: ["automation"],
      image: "assets/project-appsheet-ops.png",
      pdfUrl: "",
      demoUrl: "",
      tools: ["AppSheet", "Google Sheets", "Google Apps Script (Webhooks)"],
      gallery: [],
      en: {
        badge: "Private / Sample Data",
        period: "2024 – 2026",
        title: "Operational, Inventory & Payroll Relational Data System",
        summary:
          "Digitized 5,000+ SKU stock opname, cashier shift reports, supplier invoices, and payroll logs using a 1-to-Many Sheets schema, AppSheet, and webhook validation.",
        metric: "Scale: 5,000+ SKUs digitized into structured, audit-ready tabular records",
        note: "Internal Build · Private / Sample Schema Only (NDA Compliant)",
        alt: "1-to-Many relational schema diagram connecting suppliers, inventory, cashier shifts, and payroll",
        problem:
          "Manual recording of 5,000+ SKUs, cashier shifts, supplier invoices, and non-cash transfers was error-prone, fragmented, and hard to audit or analyze downstream.",
        solution:
          "Architected a 1-to-Many relational database schema in Google Sheets paired with AppSheet (data slices, grouped views, and automated PDF payslip history) plus a Google Apps Script webhook capturing WhatsApp payment proofs with mandatory field validation, UUID primary keys, and standardized timestamps.",
        impact: [
          "Digitized daily operational logging across 5,000+ SKUs into consistent, analysis-ready tabular records.",
          "Improved traceability of supplier payables, cashier shift balances, and employee installment records without exposing confidential data publicly."
        ]
      },
      id: {
        badge: "Privat / Data Sampel",
        period: "2024 – 2026",
        title: "Sistem Data Relasional Operasional, Inventaris & Payroll",
        summary:
          "Mendigitalisasi stock opname 5.000+ SKU, laporan shift kasir, nota supplier, dan payroll melalui skema 1-to-Many Google Sheets, AppSheet, dan webhook Apps Script.",
        metric: "Skala: 5.000+ SKU terdokumentasi rapi dalam tabel siap analisis",
        note: "Sistem Internal · Skema Sampel / Privat (Sesuai NDA)",
        alt: "Diagram skema relasional 1-to-Many untuk supplier, inventaris, shift kasir, dan payroll",
        problem:
          "Pencatatan manual stok 5.000+ SKU, laporan shift kasir, nota supplier, dan bukti non-tunai rawan tidak konsisten serta sulit diaudit atau diolah menjadi laporan analisis.",
        solution:
          "Merancang database relasional 1-to-Many di Google Sheets dan AppSheet (data slice, grouped views, serta riwayat slip gaji PDF otomatis) dilengkapi webhook Google Apps Script untuk menangkap bukti bayar WA dengan validasi kolom wajib, generator UUID primary key, dan standardisasi timestamp.",
        impact: [
          "Mendigitalisasi alur pencatatan harian 5.000+ SKU menjadi format tabular yang konsisten dan siap dianalisis.",
          "Memudahkan pelacakan tagihan supplier, saldo kas shift kasir, serta riwayat cicilan karyawan."
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------------
     4. State & DOM References
     ------------------------------------------------------------------------ */
  let currentLang = "en";
  let currentFilter = "all";
  let lastFocusedEl = null;

  try {
    const savedLang = localStorage.getItem("portfolio_lang");
    if (savedLang === "id" || savedLang === "en") currentLang = savedLang;
  } catch (e) {}

  const skillFilterBar = document.getElementById("skill-filter-bar");
  const skillsGrid = document.getElementById("skills-grid");
  const projectsGrid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const langButtons = document.querySelectorAll(".lang-btn");
  const themeToggle = document.getElementById("theme-toggle");
  const metaThemeColor = document.getElementById("meta-theme-color");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const toastEl = document.getElementById("toast");

  const modalBackdrop = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDoneBtn = document.getElementById("modal-done-btn");
  const modalBadge = document.getElementById("modal-badge");
  const modalPeriod = document.getElementById("modal-period");
  const modalTitle = document.getElementById("modal-title");
  const modalImg = document.getElementById("modal-img");
  const modalCaptionBar = document.getElementById("modal-caption-bar");
  const modalCaption = document.getElementById("modal-caption");
  const modalCounter = document.getElementById("modal-counter");
  const modalGallery = document.getElementById("modal-gallery");
  const modalProblem = document.getElementById("modal-problem");
  const modalSolution = document.getElementById("modal-solution");
  const modalImpact = document.getElementById("modal-impact");
  const modalTech = document.getElementById("modal-tech");
  const modalNote = document.getElementById("modal-note");
  const modalPdfLink = document.getElementById("modal-pdf-link");
  const modalDemoLink = document.getElementById("modal-demo-link");

  /* ------------------------------------------------------------------------
     5. Avatar Fallback Handler
     ------------------------------------------------------------------------ */
  const avatarFrame = document.getElementById("avatar-frame");
  const avatarImg = document.getElementById("avatar-img");
  if (avatarImg && avatarFrame) {
    avatarImg.addEventListener("error", function () {
      avatarFrame.classList.add("is-fallback");
    });
    if (avatarImg.complete && avatarImg.naturalWidth === 0) {
      avatarFrame.classList.add("is-fallback");
    }
  }

  /* ------------------------------------------------------------------------
     6. Theme Switcher (Light / Dark, Default Light)
     ------------------------------------------------------------------------ */
  function syncThemeMeta(theme) {
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", theme === "dark" ? "#0B1220" : "#0B3B6E");
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  syncThemeMeta(document.documentElement.getAttribute("data-theme") || "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      syncThemeMeta(next);
      try {
        localStorage.setItem("portfolio_theme", next);
      } catch (e) {}
    });
  }

  /* ------------------------------------------------------------------------
     7. SVG Helper (Trusted Static Icons Only)
     ------------------------------------------------------------------------ */
  function makeSvg(pathMarkup, size, strokeWidth) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size || 20));
    svg.setAttribute("height", String(size || 20));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", String(strokeWidth || 2));
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = pathMarkup;
    return svg;
  }

  /* ------------------------------------------------------------------------
     7b. Skill Row Icons & Brand Marks (All 29 Items, Zero 404 Errors)
     ------------------------------------------------------------------------ */
  const OPTIONAL_LOGO_FILES = {
    // Jika nanti menaruh file logo resmi di folder assets/icons/, hapus tanda "//":
    // excel: { src: "assets/icons/excel.svg", lightBg: false },
    // postgresql: { src: "assets/icons/postgresql.svg", lightBg: false },
    // sheets: { src: "assets/icons/google-sheets.svg", lightBg: false },
    // gemini: { src: "assets/icons/gemini.svg", lightBg: false },
    // "apps-script": { src: "assets/icons/apps-script.svg", lightBg: false },
    // appsheet: { src: "assets/icons/appsheet.svg", lightBg: false },
    // dbeaver: { src: "assets/icons/dbeaver.svg", lightBg: true },
    // workspace: { src: "assets/icons/google-workspace.svg", lightBg: true },
    // excalidraw: { src: "assets/icons/excalidraw.svg", lightBg: true },
    // github: { src: "assets/icons/github.svg", lightBg: true }
  };

  const SKILL_ICONS = {
    // --- Data & Analytics (11) ---
    excel: {
      brand: true,
      svg: '<rect x="8" y="3" width="13" height="18" rx="2" fill="#21A366" stroke="none"></rect><path d="M8 9h13M8 15h13M14.5 3v18" stroke="#FFFFFF" stroke-opacity="0.38" stroke-width="1.2"></path><rect x="2.5" y="6" width="11.5" height="12" rx="2" fill="#107C41" stroke="none"></rect><path d="M6.1 9.4l4.3 5.2M10.4 9.4l-4.3 5.2" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"></path>'
    },
    formula: {
      svg: '<text x="12" y="12.5" text-anchor="middle" dominant-baseline="central" font-size="14" font-style="italic" font-weight="800" fill="currentColor" stroke="none">fx</text>'
    },
    pivot: {
      svg: '<rect x="3" y="3" width="18" height="18" rx="2.5"></rect><path d="M3 9h18M9 21V9"></path><path d="M13 15h5M16 12.8l2.2 2.2-2.2 2.2"></path>'
    },
    postgresql: {
      brand: true,
      svg: '<ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#336791" stroke="none"></ellipse><path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" fill="#336791" stroke="none"></path><ellipse cx="12" cy="6" rx="7.5" ry="3" fill="none" stroke="#93C5FD" stroke-width="1.35"></ellipse><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" fill="none" stroke="#DBEAFE" stroke-width="1.35" stroke-opacity="0.85"></path><path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" fill="none" stroke="#93C5FD" stroke-width="1.35"></path>'
    },
    cte: {
      svg: '<rect x="3" y="4" width="18" height="5" rx="1.4"></rect><path d="M7 9v7h3"></path><rect x="10" y="13" width="11" height="6" rx="1.4"></rect>'
    },
    sheets: {
      brand: true,
      svg: '<path d="M6 2.5h8.2L19.5 7.8V20a1.8 1.8 0 0 1-1.8 1.8H6A1.8 1.8 0 0 1 4.2 20V4.3A1.8 1.8 0 0 1 6 2.5Z" fill="#0F9D58" stroke="none"></path><path d="M14.2 2.5v5.3h5.3Z" fill="#87CEAC" stroke="none"></path><rect x="7.4" y="11" width="9.2" height="7" rx="0.8" fill="none" stroke="#FFFFFF" stroke-width="1.45"></rect><path d="M7.4 14.5h9.2M12 11v7" stroke="#FFFFFF" stroke-width="1.35"></path>'
    },
    cleaning: {
      svg: '<path d="M3 5h18l-7 7.8v5.2l-4 2v-7.2L3 5Z"></path>'
    },
    eda: {
      svg: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4M8.2 13v-2M11 13V8.8M13.8 13v-3.2"></path>'
    },
    stats: {
      svg: '<path d="M3 19h18"></path><path d="M3.5 17.5c3.5 0 4.5-11 8.5-11s5 11 8.5 11"></path>'
    },
    rca: {
      svg: '<rect x="9.5" y="3" width="5" height="4.5" rx="1"></rect><rect x="3" y="16.5" width="5" height="4.5" rx="1"></rect><rect x="16" y="16.5" width="5" height="4.5" rx="1"></rect><path d="M12 7.5v4.5M5.5 16.5V12h13v4.5"></path>'
    },
    schema: {
      svg: '<circle cx="5.5" cy="12" r="2.6"></circle><circle cx="18.5" cy="6.5" r="2.4"></circle><circle cx="18.5" cy="17.5" r="2.4"></circle><path d="M8.1 11.1L16.1 7.4M8.1 12.9l8 3.7"></path>'
    },

    // --- AI & Automation (6) ---
    gemini: {
      brand: true,
      svg: '<defs><linearGradient id="sk-gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="#4285F4"></stop><stop offset="55%" stop-color="#9B72CB"></stop><stop offset="100%" stop-color="#38BDF8"></stop></linearGradient></defs><path d="M12 2.2c.9 5.2 4.6 8.9 9.8 9.8-5.2.9-8.9 4.6-9.8 9.8-.9-5.2-4.6-8.9-9.8-9.8 5.2-.9 8.9-4.6 9.8-9.8Z" fill="url(#sk-gemini-grad)" stroke="none"></path>'
    },
    "apps-script": {
      brand: true,
      svg: '<rect x="2.5" y="4" width="19" height="16" rx="4" fill="#4285F4" stroke="none"></rect><path d="M9.2 8.7L5.8 12l3.4 3.3M14.8 8.7l3.4 3.3-3.4 3.3M13.1 7.8l-2.2 8.4" stroke="#FFFFFF" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" fill="none"></path>'
    },
    webhook: {
      svg: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>'
    },
    appsheet: {
      brand: true,
      svg: '<rect x="3" y="3" width="18" height="18" rx="4.5" fill="#1A73E8" stroke="none"></rect><rect x="6.5" y="6.5" width="4.6" height="4.6" rx="1.1" fill="#FFFFFF" stroke="none"></rect><rect x="12.9" y="6.5" width="4.6" height="4.6" rx="1.1" fill="#BFDBFE" stroke="none"></rect><rect x="6.5" y="12.9" width="4.6" height="4.6" rx="1.1" fill="#BFDBFE" stroke="none"></rect><rect x="12.9" y="12.9" width="4.6" height="4.6" rx="1.1" fill="#FFFFFF" stroke="none"></rect>'
    },
    workflow: {
      svg: '<rect x="3" y="4" width="6.5" height="5.5" rx="1.4"></rect><rect x="14.5" y="14.5" width="6.5" height="5.5" rx="1.4"></rect><path d="M9.5 6.8H14a2 2 0 0 1 2 2v5.7"></path><path d="m14 12.6 2 2 2-2"></path>'
    },
    reconcile: {
      svg: '<path d="M21 12a9 9 0 0 0-15.4-6.4L3 8"></path><path d="M3 3v5h5"></path><path d="M3 12a9 9 0 0 0 15.4 6.4L21 16"></path><path d="M16 16h5v5"></path><path d="m9.2 12.2 1.9 1.9 3.7-3.9"></path>'
    },

    // --- Tools & Platforms (5) ---
    dbeaver: {
      brand: true,
      svg: '<rect x="2.5" y="3.5" width="19" height="17" rx="3.2" fill="#8C5A3C" stroke="none"></rect><path d="M6.8 9l3.3 3-3.3 3M12 15h5" stroke="#FEF3C7" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" fill="none"></path>'
    },
    erp: {
      svg: '<rect x="3" y="3" width="6.5" height="6.5" rx="1.4"></rect><rect x="14.5" y="3" width="6.5" height="6.5" rx="1.4"></rect><rect x="8.75" y="14.5" width="6.5" height="6.5" rx="1.4"></rect><path d="M6.25 9.5v2.5h11.5V9.5M12 12v2.5"></path>'
    },
    workspace: {
      brand: true,
      svg: '<rect x="4" y="4" width="7" height="7" rx="2.2" fill="#4285F4" stroke="none"></rect><rect x="13" y="4" width="7" height="7" rx="2.2" fill="#EA4335" stroke="none"></rect><rect x="4" y="13" width="7" height="7" rx="2.2" fill="#FBBC05" stroke="none"></rect><rect x="13" y="13" width="7" height="7" rx="2.2" fill="#34A853" stroke="none"></rect>'
    },
    excalidraw: {
      brand: true,
      svg: '<rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#6965DB" stroke="none"></rect><path d="M15.4 6.6a1.9 1.9 0 0 1 2.7 2.7l-7.7 7.7-3.4.9.9-3.4Z" fill="none" stroke="#FFFFFF" stroke-width="1.75" stroke-linejoin="round"></path><path d="M13.8 8.2l2.6 2.6" stroke="#FFFFFF" stroke-width="1.6"></path>'
    },
    github: {
      brand: true,
      svg: '<path fill="currentColor" stroke="none" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"></path>'
    },

    // --- Soft Skills & Languages (7) ---
    "problem-solving": {
      svg: '<circle cx="12" cy="12" r="9"></circle><circle cx="12" cy="12" r="5"></circle><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"></circle>'
    },
    "critical-thinking": {
      svg: '<path d="M9 18h6M10 21h4"></path><path d="M12 3a6 6 0 0 0-3.9 10.6c.6.6.9 1.3.9 2.1V16h6v-.3c0-.8.3-1.5.9-2.1A6 6 0 0 0 12 3Z"></path>'
    },
    detail: {
      svg: '<circle cx="11" cy="11" r="7"></circle><path d="m20 20-4-4M8.2 11.2l1.8 1.8 3.6-3.8"></path>'
    },
    communication: {
      svg: '<path d="M21 12a8 8 0 0 1-8 8c-1.4 0-2.7-.3-3.9-1L3 20.5l1.6-4.7A7.9 7.9 0 0 1 4 12a8 8 0 0 1 17 0Z"></path><path d="M8.5 11h7M8.5 14h4.5"></path>'
    },
    collaboration: {
      svg: '<path d="M16 20v-1.8a3.8 3.8 0 0 0-3.8-3.8H6.8A3.8 3.8 0 0 0 3 18.2V20"></path><circle cx="9.5" cy="7.5" r="3.4"></circle><path d="M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5M15.8 4.2a3.4 3.4 0 0 1 0 6.6"></path>'
    },
    "flag-id": {
      brand: true,
      svg: '<defs><clipPath id="sk-id-flag-clip"><rect x="2.5" y="5" width="19" height="14" rx="2.5"></rect></clipPath></defs><g clip-path="url(#sk-id-flag-clip)"><rect x="2.5" y="5" width="19" height="7" fill="#CE1126" stroke="none"></rect><rect x="2.5" y="12" width="19" height="7" fill="#FFFFFF" stroke="none"></rect></g><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="#94A3B8" stroke-opacity="0.55" stroke-width="1"></rect>'
    },
    english: {
      svg: '<circle cx="12" cy="12" r="9"></circle><path d="M3.2 12h17.6"></path><ellipse cx="12" cy="12" rx="3.8" ry="9"></ellipse>'
    }
  };

  function makeSkillBullet(iconKey) {
    const bullet = document.createElement("span");
    bullet.className = "skill-bullet";
    bullet.setAttribute("aria-hidden", "true");

    const spec = SKILL_ICONS[iconKey];
    const renderFallback = function () {
      if (spec) {
        if (spec.brand) bullet.classList.add("is-brand");
        bullet.appendChild(makeSvg(spec.svg, 20, 1.9));
      } else {
        bullet.appendChild(makeSvg('<polyline points="20 6 9 17 4 12"></polyline>', 13, 2.5));
      }
    };

    const customLogo = OPTIONAL_LOGO_FILES[iconKey];
    if (customLogo && customLogo.src) {
      bullet.classList.add("is-brand");
      if (customLogo.lightBg) bullet.classList.add("is-logo-light");
      const img = document.createElement("img");
      img.src = customLogo.src;
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", function () {
        bullet.classList.remove("is-brand", "is-logo-light");
        bullet.textContent = "";
        renderFallback();
      });
      bullet.appendChild(img);
    } else {
      renderFallback();
    }

    return bullet;
  }

  /* ------------------------------------------------------------------------
     8. Render Core Skills (Filter Tabs + Top-Accent Expandable Cards)
     ------------------------------------------------------------------------ */
  function renderSkills() {
    if (!skillFilterBar || !skillsGrid) return;
    const t = i18n[currentLang];

    // Filter tabs
    skillFilterBar.textContent = "";
    const allTab = document.createElement("button");
    allTab.type = "button";
    allTab.className = "skill-tab" + (currentSkillFilter === "all" ? " active" : "");
    allTab.setAttribute("role", "tab");
    allTab.setAttribute("aria-selected", String(currentSkillFilter === "all"));
    allTab.appendChild(makeSvg('<rect x="3" y="3" width="7" height="7" rx="1"></rect><rect x="14" y="3" width="7" height="7" rx="1"></rect><rect x="3" y="14" width="7" height="7" rx="1"></rect><rect x="14" y="14" width="7" height="7" rx="1"></rect>', 15, 2));
    const allText = document.createElement("span");
    allText.textContent = t.skills_all;
    allTab.appendChild(allText);
    const allCount = document.createElement("span");
    allCount.className = "skill-tab-count";
    allCount.textContent = String(skillCategories.length);
    allTab.appendChild(allCount);
    allTab.addEventListener("click", function () {
      currentSkillFilter = "all";
      renderSkills();
    });
    skillFilterBar.appendChild(allTab);

    skillCategories.forEach(function (cat) {
      const label = currentLang === "id" ? cat.idLabel.title : cat.en.title;
      const btn = document.createElement("button");
      btn.type = "button";
      const active = currentSkillFilter === cat.id;
      btn.className = "skill-tab" + (active ? " active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(active));
      btn.appendChild(makeSvg(cat.iconPath, 15, 2));
      const span = document.createElement("span");
      span.textContent = label;
      btn.appendChild(span);
      const count = document.createElement("span");
      count.className = "skill-tab-count";
      count.textContent = String(cat.items.length);
      btn.appendChild(count);
      btn.addEventListener("click", function () {
        currentSkillFilter = cat.id;
        renderSkills();
      });
      skillFilterBar.appendChild(btn);
    });

    // Cards
    skillsGrid.textContent = "";
    const visibleCats = skillCategories.filter(function (c) {
      return currentSkillFilter === "all" || c.id === currentSkillFilter;
    });

    visibleCats.forEach(function (cat) {
      const card = document.createElement("article");
      card.className = "card skill-card";
      card.setAttribute("data-accent", cat.accent);

      const head = document.createElement("div");
      head.className = "skill-card-head";

      const iconBox = document.createElement("div");
      iconBox.className = "skill-icon-box";
      iconBox.appendChild(makeSvg(cat.iconPath, 22, 2));

      const headMeta = document.createElement("div");
      const kicker = document.createElement("span");
      kicker.className = "skill-kicker";
      kicker.textContent = t.skills_discipline;
      const title = document.createElement("h3");
      title.className = "skill-title";
      title.textContent = currentLang === "id" ? cat.idLabel.title : cat.en.title;
      headMeta.appendChild(kicker);
      headMeta.appendChild(title);

      head.appendChild(iconBox);
      head.appendChild(headMeta);
      card.appendChild(head);

      // Show all when single-category filtered or explicitly expanded
      const isExpanded = currentSkillFilter !== "all" || Boolean(expandedSkillCards[cat.id]);
      const itemsToShow = isExpanded ? cat.items : cat.items.slice(0, DEFAULT_VISIBLE_SKILLS);

      const list = document.createElement("ul");
      list.className = "skill-list";
      itemsToShow.forEach(function (item) {
        const li = document.createElement("li");
        li.className = "skill-item";
        const bullet = makeSkillBullet(item.icon);
        const text = document.createElement("span");
        text.textContent = currentLang === "id" ? item.id : item.en;
        li.appendChild(bullet);
        li.appendChild(text);
        list.appendChild(li);
      });
      card.appendChild(list);

      if (currentSkillFilter === "all" && cat.items.length > DEFAULT_VISIBLE_SKILLS) {
        const remaining = cat.items.length - DEFAULT_VISIBLE_SKILLS;
        const wrap = document.createElement("div");
        wrap.className = "skill-expand-wrap";
        const expBtn = document.createElement("button");
        expBtn.type = "button";
        expBtn.className = "skill-expand-btn";
        expBtn.setAttribute("aria-expanded", String(isExpanded));
        const lbl = document.createElement("span");
        lbl.textContent = isExpanded
          ? t.skills_show_less
          : t.skills_read_more + " (+" + remaining + ")";
        expBtn.appendChild(lbl);
        expBtn.appendChild(makeSvg('<polyline points="6 9 12 15 18 9"></polyline>', 14, 2.4));
        expBtn.addEventListener("click", function () {
          expandedSkillCards[cat.id] = !isExpanded;
          renderSkills();
        });
        wrap.appendChild(expBtn);
        card.appendChild(wrap);
      }

      skillsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     9. Render Projects (Safe DOM Creation)
     ------------------------------------------------------------------------ */
  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.textContent = "";

    const filtered = projects.filter(function (p) {
      return currentFilter === "all" || p.categories.indexOf(currentFilter) !== -1;
    });

    const t = i18n[currentLang];

    filtered.forEach(function (project) {
      const content = project[currentLang];

      const card = document.createElement("article");
      card.className = "card project-card";

      const thumb = document.createElement("div");
      thumb.className = "project-thumb";
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = content.alt;
      img.loading = "lazy";
      img.decoding = "async";
      img.width = 960;
      img.height = 540;
      thumb.appendChild(img);

      const body = document.createElement("div");
      body.className = "project-body";

      const meta = document.createElement("div");
      meta.className = "project-meta";
      const badge = document.createElement("span");
      badge.className = "data-badge";
      badge.textContent = content.badge;
      const period = document.createElement("span");
      period.className = "project-period";
      period.textContent = content.period;
      meta.appendChild(badge);
      meta.appendChild(period);

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = content.title;

      const summary = document.createElement("p");
      summary.className = "project-summary";
      summary.textContent = content.summary;

      const metric = document.createElement("div");
      metric.className = "project-metric";
      metric.textContent = content.metric;

      const tags = document.createElement("div");
      tags.className = "tag-row";
      project.tools.forEach(function (tool) {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = tool;
        tags.appendChild(tag);
      });

      const footer = document.createElement("div");
      footer.className = "project-footer";

      const detailBtn = document.createElement("button");
      detailBtn.type = "button";
      detailBtn.className = "btn btn-primary btn-sm";
      detailBtn.textContent = t.btn_case_study;
      detailBtn.addEventListener("click", function () {
        openModal(project, detailBtn);
      });
      footer.appendChild(detailBtn);

      if (project.pdfUrl) {
        const pdfLink = document.createElement("a");
        pdfLink.href = project.pdfUrl;
        pdfLink.target = "_blank";
        pdfLink.rel = "noopener noreferrer";
        pdfLink.className = "btn btn-secondary btn-sm";
        pdfLink.textContent = t.btn_view_pdf;
        footer.appendChild(pdfLink);
      }

      if (SHOW_LIVE_DEMO && project.demoUrl) {
        const demoLink = document.createElement("a");
        demoLink.href = project.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        demoLink.className = "btn btn-secondary btn-sm";
        demoLink.textContent = t.btn_live_demo;
        footer.appendChild(demoLink);
      }

      body.appendChild(meta);
      body.appendChild(title);
      body.appendChild(summary);
      body.appendChild(metric);
      body.appendChild(tags);
      body.appendChild(footer);

      card.appendChild(thumb);
      card.appendChild(body);
      projectsGrid.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------------
     10. Language Switcher (EN / ID, Default EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    currentLang = lang === "id" ? "id" : "en";
    const dict = i18n[currentLang];

    document.documentElement.setAttribute("lang", currentLang);
    document.title = dict.page_title;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    try {
      localStorage.setItem("portfolio_lang", currentLang);
    } catch (e) {}

    renderSkills();
    renderProjects();
  }

  langButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const selected = btn.getAttribute("data-lang");
      if (selected !== currentLang) {
        applyLanguage(selected);
      }
    });
  });

  /* ------------------------------------------------------------------------
     11. Project Category Filter
     ------------------------------------------------------------------------ */
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentFilter = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderProjects();
    });
  });

  /* ------------------------------------------------------------------------
     12. Accessible Case Study Modal + Evidence Gallery
     ------------------------------------------------------------------------ */
  function setModalGalleryImage(gallery, idx) {
    const item = gallery[idx];
    if (!item) return;
    const text = item[currentLang] || item.en;
    modalImg.src = item.src;
    modalImg.alt = text.caption;
    modalCaption.textContent = text.caption;
    modalCounter.textContent = (idx + 1) + " / " + gallery.length;
    modalGallery.querySelectorAll(".gallery-tab").forEach(function (btn, bIdx) {
      btn.classList.toggle("active", bIdx === idx);
      btn.setAttribute("aria-pressed", String(bIdx === idx));
    });
  }

  function openModal(project, triggerEl) {
    if (!modalBackdrop) return;
    lastFocusedEl = triggerEl || document.activeElement;
    const content = project[currentLang];

    modalBadge.textContent = content.badge;
    modalPeriod.textContent = content.period;
    modalTitle.textContent = content.title;
    modalProblem.textContent = content.problem;
    modalSolution.textContent = content.solution;
    modalNote.textContent = content.note;

    modalGallery.textContent = "";
    if (project.gallery && project.gallery.length > 1) {
      modalCaptionBar.hidden = false;
      modalGallery.hidden = false;
      project.gallery.forEach(function (gItem, idx) {
        const gText = gItem[currentLang] || gItem.en;
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = "gallery-tab" + (idx === 0 ? " active" : "");
        tab.textContent = gText.label;
        tab.setAttribute("aria-pressed", String(idx === 0));
        tab.addEventListener("click", function () {
          setModalGalleryImage(project.gallery, idx);
        });
        modalGallery.appendChild(tab);
      });
      setModalGalleryImage(project.gallery, 0);
    } else {
      modalCaptionBar.hidden = true;
      modalGallery.hidden = true;
      modalImg.src = project.image;
      modalImg.alt = content.alt;
    }

    modalImpact.textContent = "";
    content.impact.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      modalImpact.appendChild(li);
    });

    modalTech.textContent = "";
    project.tools.forEach(function (tool) {
      const tag = document.createElement("span");
      tag.className = "tag";
      tag.textContent = tool;
      modalTech.appendChild(tag);
    });

    if (project.pdfUrl) {
      modalPdfLink.href = project.pdfUrl;
      modalPdfLink.hidden = false;
    } else {
      modalPdfLink.href = "#";
      modalPdfLink.hidden = true;
    }

    if (SHOW_LIVE_DEMO && project.demoUrl) {
      modalDemoLink.href = project.demoUrl;
      modalDemoLink.hidden = false;
    } else {
      modalDemoLink.href = "#";
      modalDemoLink.hidden = true;
    }

    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");
    modalCloseBtn.focus();
  }

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalDoneBtn) modalDoneBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", function (e) {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeModal();
      }
      if (mobileNav && !mobileNav.hidden) {
        toggleMobileMenu(false);
      }
    }
  });

  /* ------------------------------------------------------------------------
     13. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function toggleMobileMenu(forceState) {
    if (!menuToggle || !mobileNav) return;
    const shouldOpen = typeof forceState === "boolean" ? forceState : mobileNav.hidden;
    mobileNav.hidden = !shouldOpen;
    menuToggle.setAttribute("aria-expanded", String(shouldOpen));
    menuToggle.setAttribute("aria-label", shouldOpen ? "Close navigation menu" : "Open navigation menu");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      toggleMobileMenu();
    });
  }

  document.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      toggleMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     14. Active Scroll Spy for Sticky Header Links
     ------------------------------------------------------------------------ */
  const sectionIds = ["about", "education", "experience", "skills", "projects", "certifications", "contact"];
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = "#" + entry.target.id;
            navLinks.forEach(function (link) {
              link.classList.toggle("active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     15. Copy Email + Toast Notification
     ------------------------------------------------------------------------ */
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2400);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", function () {
      const dict = i18n[currentLang];
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(EMAIL).then(
          function () { showToast(dict.toast_copied); },
          function () { fallbackCopy(dict); }
        );
      } else {
        fallbackCopy(dict);
      }
    });
  }

  function fallbackCopy(dict) {
    try {
      const ta = document.createElement("textarea");
      ta.value = EMAIL;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(dict.toast_copied);
    } catch (e) {
      showToast(dict.toast_copy_fail);
    }
  }

  /* ------------------------------------------------------------------------
     16. Initialize
     ------------------------------------------------------------------------ */
  applyLanguage(currentLang);
})();
