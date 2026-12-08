/**
 * HalalKola AI — Cloudflare Worker Landing & Download Page
 * Standalone zero-dependency Worker script.
 * Deploy directly in Cloudflare Workers Dashboard or via `npx wrangler deploy worker.js`.
 */

const HTML_PAGE = `<!doctype html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HalalKola AI | دانلود برنامه هلال‌کلاه ای‌آی</title>
  <meta name="description" content="دانلود برنامه هلال‌کلاه ای‌آی (HalalKola AI) برای اندروید، آیفون و ویندوز — اعلام قطعی برق، تعطیلی مدارس، هواشناسی و قیمت دلار و طلا." />
  <meta name="theme-color" content="#070708" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@600;700;800&family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #070708;
      --surface: #111115;
      --surface-2: #16161c;
      --text: #fafafa;
      --muted: #a1a1aa;
      --border: rgba(255, 255, 255, 0.11);
      --orange: #f97316;
      --yellow: #facc15;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    html {
      scroll-behavior: smooth;
      font-family: "Vazirmatn", system-ui, -apple-system, sans-serif;
      background: var(--bg);
      color: var(--text);
    }
    body {
      background: var(--bg);
      color: var(--text);
      overflow-x: hidden;
      line-height: 1.65;
    }
    a { color: inherit; text-decoration: none; }
    button { font-family: inherit; cursor: pointer; }
    .font-latin { font-family: "Outfit", "Vazirmatn", sans-serif; }
    .container { width: 100%; max-width: 1152px; margin: 0 auto; padding: 0 20px; }

    /* Header */
    .topbar {
      position: sticky;
      top: 0;
      z-index: 40;
      height: 64px;
      border-bottom: 1px solid var(--border);
      background: rgba(7, 7, 8, 0.86);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }
    .topbar-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }
    .brand {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 700;
      font-size: 16px;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .nav-links {
      display: none;
      align-items: center;
      gap: 28px;
      font-size: 14px;
      font-weight: 500;
      color: #d4d4d8;
    }
    .nav-links a { white-space: nowrap; transition: color 150ms ease; }
    .nav-links a:hover { color: var(--yellow); }
    @media (min-width: 768px) { .nav-links { display: flex; } }

    .btn-gradient {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-height: 44px;
      padding: 10px 20px;
      border-radius: 12px;
      border: 0;
      background: linear-gradient(to left, var(--orange), var(--yellow));
      color: #070708;
      font-weight: 700;
      font-size: 14px;
      white-space: nowrap;
      transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .btn-gradient:hover { transform: translateY(-2px); }
    .btn-gradient:active { transform: translateY(0); }

    .btn-white {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-height: 48px;
      padding: 12px 20px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.25);
      background: #ffffff;
      color: #070708;
      font-weight: 700;
      font-size: 15px;
      white-space: nowrap;
      transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1), background-color 160ms ease;
    }
    .btn-white:hover { transform: translateY(-2px); background: #fffbeb; }

    .btn-dark {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      min-height: 48px;
      padding: 12px 20px;
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: #131318;
      color: #ffffff;
      font-weight: 600;
      font-size: 15px;
      white-space: nowrap;
      transition: transform 160ms cubic-bezier(0.16, 1, 0.3, 1), border-color 160ms ease, color 160ms ease;
    }
    .btn-dark:hover { transform: translateY(-2px); border-color: rgba(250, 204, 21, 0.55); color: var(--yellow); }

    /* Hero */
    .hero {
      position: relative;
      overflow: hidden;
      border-bottom: 1px solid var(--border);
      padding: 56px 0 72px;
    }
    .hero-glow {
      position: absolute;
      top: -150px;
      left: 50%;
      transform: translateX(-50%);
      width: 700px;
      height: 400px;
      border-radius: 999px;
      background: radial-gradient(circle, rgba(249,115,22,0.24) 0%, rgba(250,204,21,0.10) 45%, transparent 72%);
      filter: blur(40px);
      pointer-events: none;
    }
    .hero-grid {
      position: relative;
      display: grid;
      grid-template-columns: 1fr;
      gap: 48px;
      align-items: center;
    }
    @media (min-width: 1024px) {
      .hero { padding: 72px 0 92px; }
      .hero-grid { grid-template-columns: 1.25fr 0.95fr; gap: 40px; }
    }
    .kicker {
      font-size: 13px;
      font-weight: 500;
      color: rgba(252, 211, 77, 0.9);
      margin-bottom: 14px;
    }
    h1 {
      font-size: clamp(2.1rem, 4.2vw, 3.5rem);
      font-weight: 800;
      line-height: 1.2;
      letter-spacing: -0.02em;
      text-wrap: balance;
    }
    .grad-text {
      background: linear-gradient(to left, #fcd34d, #fb923c, #f97316);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .hero-desc {
      margin-top: 18px;
      max-width: 560px;
      color: #d4d4d8;
      font-size: 16px;
      line-height: 1.8;
    }
    .hero-actions {
      margin-top: 28px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    @media (min-width: 640px) {
      .hero-actions { flex-direction: row; flex-wrap: wrap; align-items: center; }
    }
    .hero-meta {
      margin-top: 14px;
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 12px;
      color: var(--muted);
    }

    /* Lightweight 3D Phone Stage */
    .stage {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      perspective: 1200px;
      padding: 16px 0;
    }
    .orbit-ring {
      position: absolute;
      width: 340px;
      height: 340px;
      border-radius: 999px;
      border: 1px dashed rgba(249, 115, 22, 0.25);
      animation: orbitSpin 28s linear infinite;
      pointer-events: none;
      will-change: transform;
    }
    .phone-3d {
      position: relative;
      width: 100%;
      max-width: 332px;
      border-radius: 36px;
      border: 1px solid rgba(255, 255, 255, 0.16);
      background: #0d0d11;
      padding: 12px;
      box-shadow: 0 30px 70px -20px rgba(0,0,0,0.9), 0 0 50px -18px rgba(249,115,22,0.3);
      transform-style: preserve-3d;
      transition: transform 200ms cubic-bezier(0.16, 1, 0.3, 1);
      animation: floatPhone 7s ease-in-out infinite;
      will-change: transform;
    }
    .phone-screen {
      border-radius: 26px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: #070708;
      padding: 16px;
    }
    .screen-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--border);
      padding-bottom: 12px;
    }
    .screen-tabs {
      margin-top: 12px;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 4px;
      background: #121217;
      border: 1px solid rgba(255,255,255,0.06);
      border-radius: 12px;
      padding: 4px;
    }
    .screen-tab {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-size: 11px;
      font-weight: 600;
      padding: 7px 4px;
      border-radius: 8px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      transition: background-color 150ms ease, color 150ms ease;
    }
    .screen-tab.active {
      background: linear-gradient(to left, var(--orange), var(--yellow));
      color: #070708;
    }
    .screen-card {
      margin-top: 14px;
      border-radius: 16px;
      border: 1px solid var(--border);
      background: #121216;
      padding: 16px;
    }
    .screen-value {
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
      font-size: 20px;
      font-weight: 800;
      color: var(--orange);
    }
    .screen-rows {
      margin-top: 12px;
      border-radius: 16px;
      border: 1px solid var(--border);
      background: #0d0d11;
      padding: 0 14px;
    }
    .screen-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 0;
      font-size: 12px;
      border-bottom: 1px solid rgba(255,255,255,0.07);
    }
    .screen-row:last-child { border-bottom: 0; }

    @keyframes floatPhone {
      0%, 100% { transform: translate3d(0, 0, 0) rotateX(4deg) rotateY(-5deg); }
      50% { transform: translate3d(0, -10px, 0) rotateX(7deg) rotateY(-2deg); }
    }
    @keyframes orbitSpin {
      from { transform: rotateZ(0deg); }
      to { transform: rotateZ(360deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .phone-3d, .orbit-ring { animation: none !important; }
    }

    /* Sections */
    .section { border-bottom: 1px solid var(--border); padding: 72px 0; }
    .section-head { max-width: 660px; }
    .section-kicker { font-size: 13px; font-weight: 600; color: var(--orange); }
    .section-title { margin-top: 8px; font-size: clamp(1.5rem, 3vw, 2.2rem); font-weight: 800; line-height: 1.3; text-wrap: balance; }
    .section-sub { margin-top: 10px; font-size: 15px; color: var(--muted); }

    /* Bento Grid */
    .bento {
      margin-top: 38px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 20px;
    }
    @media (min-width: 1024px) {
      .bento { grid-template-columns: repeat(3, 1fr); }
      .span-2 { grid-column: span 2; }
    }
    .card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-radius: 18px;
      border: 1px solid var(--border);
      background: #101014;
      padding: 28px;
      transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .card:hover { transform: translateY(-4px); }
    .card.light {
      background: #ffffff;
      color: #070708;
      border-color: rgba(255,255,255,0.2);
    }
    .card-num { font-size: 14px; font-weight: 700; color: var(--orange); }
    .card h3 { margin-top: 16px; font-size: 20px; font-weight: 700; }
    .card p { margin-top: 10px; font-size: 15px; color: #d4d4d8; }
    .card.light p { color: #3f3f46; }
    .card-foot {
      margin-top: 24px;
      padding-top: 16px;
      border-top: 1px solid var(--border);
      font-size: 12px;
      color: var(--muted);
    }
    .card.light .card-foot { border-top-color: rgba(0,0,0,0.1); color: #52525b; }

    /* Download Hub */
    .dl-grid {
      margin-top: 42px;
      display: grid;
      grid-template-columns: 1fr;
      gap: 22px;
    }
    @media (min-width: 768px) { .dl-grid { grid-template-columns: repeat(3, 1fr); } }
    .dl-card {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      border-radius: 18px;
      border: 1px solid var(--border);
      background: var(--surface);
      padding: 26px;
      transition: transform 180ms cubic-bezier(0.16, 1, 0.3, 1);
    }
    .dl-card:hover { transform: translateY(-4px); }
    .dl-card.light { background: #ffffff; color: #070708; }
    .dl-card.android { border-color: rgba(249,115,22,0.4); }
    .icon-box {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .ios-warn-box {
      margin-top: 14px;
      border-radius: 12px;
      border: 1px solid rgba(249,115,22,0.35);
      background: #fff7ed;
      color: #7c2d12;
      padding: 10px 12px;
      font-size: 12px;
      font-weight: 500;
    }

    /* Guide */
    .guide-wrap { max-width: 820px; margin: 0 auto; }
    .guide-tabs {
      display: inline-flex;
      gap: 4px;
      padding: 4px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: var(--surface);
    }
    .guide-tab {
      border: 0;
      background: transparent;
      color: var(--muted);
      font-size: 13px;
      font-weight: 600;
      padding: 8px 14px;
      border-radius: 8px;
      white-space: nowrap;
    }
    .guide-tab.active {
      background: linear-gradient(to left, var(--orange), var(--yellow));
      color: #070708;
    }
    .guide-box {
      margin-top: 24px;
      border-radius: 18px;
      border: 1px solid var(--border);
      background: #101014;
      padding: 26px;
    }
    .guide-list { list-style: none; margin-top: 20px; display: grid; gap: 16px; }
    .guide-item { display: flex; align-items: flex-start; gap: 14px; font-size: 15px; color: #d4d4d8; }
    .step-num {
      width: 30px;
      height: 30px;
      border-radius: 8px;
      border: 1px solid rgba(249,115,22,0.35);
      background: rgba(249,115,22,0.1);
      color: var(--orange);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 13px;
      flex-shrink: 0;
    }

    /* Footer */
    footer {
      background: #050506;
      padding: 32px 0;
      font-size: 12px;
      color: var(--muted);
    }
    .footer-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }
    @media (min-width: 640px) { .footer-inner { flex-direction: row; } }

    /* Safari Warning Modal */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      z-index: 60;
      display: none;
      align-items: center;
      justify-content: center;
      background: rgba(0,0,0,0.82);
      backdrop-filter: blur(6px);
      padding: 16px;
    }
    .modal-backdrop.open { display: flex; }
    .modal-box {
      position: relative;
      width: 100%;
      max-width: 430px;
      border-radius: 20px;
      border: 1px solid rgba(250, 204, 21, 0.35);
      background: var(--surface);
      padding: 26px;
      box-shadow: 0 24px 60px rgba(0,0,0,0.75);
    }
    .modal-close {
      position: absolute;
      left: 16px;
      top: 16px;
      width: 34px;
      height: 34px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: transparent;
      color: var(--muted);
      font-size: 18px;
    }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="container topbar-inner">
      <a href="#top" class="brand">
        <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="hkg" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#FACC15" />
              <stop offset="55%" stop-color="#F97316" />
              <stop offset="100%" stop-color="#EA580C" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="36" height="36" rx="10" fill="#111115" stroke="url(#hkg)" stroke-width="1.5" />
          <path d="M22.5 10.5C16.977 10.5 12.5 14.977 12.5 20.5C12.5 26.023 16.977 30.5 22.5 30.5C24.83 30.5 26.975 29.703 28.675 28.368C24.85 28.11 21.825 24.928 21.825 21.04C21.825 17.152 24.85 13.97 28.675 13.712C26.975 12.377 24.83 10.5 22.5 10.5Z" fill="url(#hkg)" />
          <path d="M28.5 15.5L29.4 17.6L31.5 18.5L29.4 19.4L28.5 21.5L27.6 19.4L25.5 18.5L27.6 17.6L28.5 15.5Z" fill="#FAFAFA" />
        </svg>
        <span class="font-latin">HalalKola AI</span>
      </a>

      <nav class="nav-links" aria-label="ناوبری اصلی">
        <a href="#features">امکانات</a>
        <a href="#preview">پیش‌نمایش</a>
        <a href="#download">دانلود</a>
        <a href="#guide">راهنمای نصب</a>
      </nav>

      <a href="#download" class="btn-gradient">دانلود برنامه</a>
    </div>
  </header>

  <main>
    <section id="top" class="hero">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="container hero-grid">
        <div>
          <p class="kicker">دستیار هوشمند اطلاع‌رسانی · اندروید، آیفون و ویندوز</p>
          <h1>
            هلال‌کلاه ای‌آی؛
            <br />
            <span class="grad-text">اطلاعات حیاتی روزمره</span>
            در یک نگاه
          </h1>
          <p class="hero-desc">
            اعلام دقیق زمان قطعی برق، اطلاعیه‌های فوری تعطیلی مدارس، وضعیت لحظه‌ای هواشناسی و نرخ به‌روز دلار و طلا — طراحی‌شده برای دسترسی سریع، سبک و بدون شلوغی.
          </p>

          <div class="hero-actions">
            <a href="https://updater-halal.mohammadrezahash.workers.dev/download" class="btn-gradient" style="min-height: 48px; padding: 12px 24px; font-size: 15px;">
              دانلود نسخه اندروید
            </a>
            <button type="button" class="btn-white js-ios-trigger">
              دانلود آیفون و آیپد
            </button>
            <a href="https://halalnews.mohammadrezahash.workers.dev" target="_blank" rel="noopener noreferrer" class="btn-dark">
              نسخه ویندوز (PWA)
            </a>
          </div>

          <div class="hero-meta">
            <span>نصب سریع و رایگان</span>
            <span aria-hidden="true">·</span>
            <span>حجم سبک و کم‌مصرف</span>
            <span aria-hidden="true">·</span>
            <span>کاربران آیفون حتماً با سافاری باز کنند</span>
          </div>
        </div>

        <div id="preview" class="stage">
          <div class="orbit-ring" aria-hidden="true"></div>
          <div class="phone-3d" id="phone3d">
            <div class="phone-screen">
              <div class="screen-top">
                <strong class="font-latin" style="font-size: 14px;">HalalKola AI</strong>
                <span style="font-size: 11px; color: #a1a1aa;">پیش‌نمایش برنامه</span>
              </div>

              <div class="screen-tabs" role="tablist">
                <button type="button" class="screen-tab active" data-mod="power">قطعی برق</button>
                <button type="button" class="screen-tab" data-mod="schools">مدارس</button>
                <button type="button" class="screen-tab" data-mod="weather">هواشناسی</button>
                <button type="button" class="screen-tab" data-mod="market">دلار و طلا</button>
              </div>

              <div class="screen-card">
                <div id="mod-title" style="font-size: 15px; font-weight: 700;">برنامه خاموشی برق</div>
                <div id="mod-sub" style="font-size: 12px; color: #a1a1aa; margin-top: 2px;">نوبت بعدی خاموشی احتمالی</div>
                <div id="mod-val" class="screen-value">۱۴:۰۰ تا ۱۶:۰۰</div>
                <div id="mod-desc" style="font-size: 12px; color: #a1a1aa; margin-top: 6px;">اطلاع‌رسانی پیش از قطع برق بر اساس محدوده</div>
              </div>

              <div class="screen-rows" id="mod-rows">
                <div class="screen-row"><span style="color:#a1a1aa;">وضعیت شبکه</span><strong>پایدار · هشدار فعال</strong></div>
                <div class="screen-row"><span style="color:#a1a1aa;">بازه جایگزین</span><strong>۲۰:۰۰ تا ۲۲:۰۰</strong></div>
                <div class="screen-row"><span style="color:#a1a1aa;">یادآور هوشمند</span><strong>۳۰ دقیقه قبل از قطع</strong></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="features" class="section">
      <div class="container">
        <div class="section-head">
          <p class="section-kicker">قابلیت‌های اصلی هلال‌کلاه ای‌آی</p>
          <h2 class="section-title">چهار سرویس ضروری روزمره، یکپارچه در یک اپلیکیشن سبک</h2>
          <p class="section-sub">به‌جای گشتن در چندین کانال و سایت پراکنده، مهم‌ترین اطلاعات روزانه خود را دقیق و بدون تبلیغات مزاحم دریافت کنید.</p>
        </div>

        <div class="bento">
          <article class="card span-2">
            <div>
              <div class="card-num font-latin">01.</div>
              <h3>اعلام دقیق زمان قطعی برق</h3>
              <p>نمایش جدول زمان‌بندی خاموشی‌های احتمالی، تغییرات فوری برنامه برق و یادآوری پیش از قطع شدن برق تا کارهای روزانه شما غافلگیر نشوند.</p>
            </div>
            <div class="card-foot">تفکیک بازه‌های زمانی · اطلاع‌رسانی تغییر ساعت · نمایش ساده</div>
          </article>

          <article class="card light">
            <div>
              <div class="card-num font-latin" style="color:#ea580c;">02.</div>
              <h3>اعلام زمان تعطیلی مدارس</h3>
              <p>انتشار فوری خبر تعطیلی یا غیرحضوری شدن مدارس در روزهای آلودگی هوا، برودت یا شرایط اضطراری به تفکیک مقاطع تحصیلی.</p>
            </div>
            <div class="card-foot">اطلاعیه‌های رسمی · پوشش تمام مقاطع</div>
          </article>

          <article class="card">
            <div>
              <div class="card-num font-latin" style="color:#fcd34d;">03.</div>
              <h3>وضعیت هواشناسی و کیفیت هوا</h3>
              <p>پیش‌بینی دقیق دما، احتمال بارش، سرعت باد و شاخص آلودگی هوا در قالبی مینیمال برای برنامه‌ریزی روزانه.</p>
            </div>
            <div class="card-foot">پیش‌بینی روزانه · شاخص کیفیت هوا</div>
          </article>

          <article class="card span-2">
            <div>
              <div class="card-num font-latin" style="color:#facc15;">04.</div>
              <h3>اعلام قیمت لحظه‌ای دلار و طلا</h3>
              <p>مشاهده سریع و بی‌واسطه قیمت دلار، طلای ۱۸ عیار و سکه با به‌روزرسانی منظم؛ بدون صفحات سنگین و تبلیغات پاپ‌آپ.</p>
            </div>
            <div class="card-foot">نرخ دلار آزاد · طلای ۱۸ عیار · سکه امامی</div>
          </article>
        </div>
      </div>
    </section>

    <section id="download" class="section">
      <div class="container">
        <div style="text-align: center; max-width: 640px; margin: 0 auto;">
          <p class="section-kicker" style="color: var(--yellow);">دریافت مستقیم هلال‌کلاه ای‌آی</p>
          <h2 class="section-title">نسخه مناسب دستگاه خود را انتخاب کنید</h2>
          <p class="section-sub">تمام نسخه‌ها به صورت مستقیم و رایگان برای اندروید، آیفون/آیپد و ویندوز آماده دانلود هستند.</p>
        </div>

        <div class="dl-grid">
          <div class="dl-card android">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="icon-box" style="background: linear-gradient(135deg, #f97316, #facc15); color:#070708;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.523 15.3414C17.0229 15.3414 16.6172 14.9357 16.6172 14.4356C16.6172 13.9355 17.0229 13.5298 17.523 13.5298C18.0231 13.5298 18.4288 13.9355 18.4288 14.4356C18.4288 14.9357 18.0231 15.3414 17.523 15.3414ZM6.47705 15.3414C5.97696 15.3414 5.57129 14.9357 5.57129 14.4356C5.57129 13.9355 5.97696 13.5298 6.47705 13.5298C6.97714 13.5298 7.38281 13.9355 7.38281 14.4356C7.38281 14.9357 6.97714 15.3414 6.47705 15.3414ZM17.8562 9.48204L19.6562 6.36426C19.7717 6.16426 19.7031 5.9085 19.5031 5.79298C19.3031 5.67747 19.0474 5.74603 18.9319 5.94603L17.1079 9.10514C15.5818 8.40903 13.8442 8.01953 12 8.01953C10.1558 8.01953 8.41821 8.40903 6.89209 9.10514L5.06812 5.94603C4.95261 5.74603 4.69685 5.67747 4.49685 5.79298C4.29685 5.9085 4.22829 6.16426 4.3438 6.36426L6.1438 9.48204C3.13328 11.1243 1.07645 14.178 0.851562 17.757H23.1484C22.9235 14.178 20.8667 11.1243 17.8562 9.48204Z"/></svg>
                </span>
                <span class="font-latin" style="font-size:12px; font-weight:600; color:#fb923c;">APK · Android 8+</span>
              </div>
              <h3 style="margin-top:20px; font-size:20px; font-weight:700;">نسخه اندروید</h3>
              <p style="margin-top:8px; font-size:14px; color:#a1a1aa;">فایل نصبی مستقیم اپلیکیشن اندروید با پشتیبانی از اعلان‌های سریع و مصرف بسیار کم باتری.</p>
            </div>
            <div style="margin-top:28px;">
              <a href="https://updater-halal.mohammadrezahash.workers.dev/download" class="btn-gradient" style="width:100%;">دانلود برای اندروید</a>
              <p style="margin-top:10px; text-align:center; font-size:12px; color:#71717a;">لینک مستقیم · آپدیت خودکار</p>
            </div>
          </div>

          <div class="dl-card light">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="icon-box" style="background:#070708; color:#facc15;">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.09997 22C7.78997 22.05 6.79997 20.68 5.95997 19.47C4.24997 17 2.93997 12.45 4.69997 9.39C5.56997 7.87 7.12997 6.91 8.81997 6.88C10.1 6.86 11.32 7.75 12.1 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z"/></svg>
                </span>
                <span class="font-latin" style="font-size:12px; font-weight:600; color:#52525b;">iOS / iPadOS</span>
              </div>
              <h3 style="margin-top:20px; font-size:20px; font-weight:700;">نسخه آیفون و آیپد</h3>
              <p style="margin-top:8px; font-size:14px; color:#3f3f46;">نصب مستقیم از طریق پروفایل وب‌اپلیکیشن روی صفحه اصلی آیفون و آیپد بدون نیاز به اپ‌استور.</p>
              <div class="ios-warn-box">پیش از دانلود حتماً با مرورگر <strong>Safari</strong> وارد شوید.</div>
            </div>
            <div style="margin-top:24px;">
              <button type="button" class="btn-dark js-ios-trigger" style="width:100%; background:#070708; color:#ffffff;">دانلود برای آیفون / آیپد</button>
              <p style="margin-top:10px; text-align:center; font-size:12px; color:#52525b;">پروفایل رسمی · نیازمند سافاری</p>
            </div>
          </div>

          <div class="dl-card">
            <div>
              <div style="display:flex; align-items:center; justify-content:space-between;">
                <span class="icon-box" style="background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.14); color:#ffffff;">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 5.45L10.94 4.36V11.42H3V5.45ZM11.88 4.22L21 2.95V11.42H11.88V4.22ZM3 12.35H10.94V19.45L3 18.35V12.35ZM11.88 12.35H21V20.85L11.88 19.58V12.35Z"/></svg>
                </span>
                <span class="font-latin" style="font-size:12px; font-weight:600; color:#fcd34d;">Windows PWA</span>
              </div>
              <h3 style="margin-top:20px; font-size:20px; font-weight:700;">نسخه ویندوز (PWA)</h3>
              <p style="margin-top:8px; font-size:14px; color:#a1a1aa;">اجرای فوری در مرورگر ویندوز ۱۰ و ۱۱ با قابلیت نصب به‌صورت نرم‌افزار مستقل روی دسکتاپ.</p>
            </div>
            <div style="margin-top:28px;">
              <a href="https://halalnews.mohammadrezahash.workers.dev" target="_blank" rel="noopener noreferrer" class="btn-dark" style="width:100%; border-color:rgba(250,204,21,0.5); color:#fcd34d;">باز کردن و نصب روی ویندوز</a>
              <p style="margin-top:10px; text-align:center; font-size:12px; color:#71717a;">سازگار با Edge و Chrome</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="guide" class="section" style="border-bottom: 0;">
      <div class="container guide-wrap">
        <div style="display:flex; flex-wrap:wrap; align-items:flex-end; justify-content:space-between; gap:18px;">
          <div>
            <p class="section-kicker">نصب آسان در کمتر از یک دقیقه</p>
            <h2 class="section-title">راهنمای گام‌به‌گام نصب</h2>
          </div>
          <div class="guide-tabs" role="tablist">
            <button type="button" class="guide-tab" data-guide="android">اندروید</button>
            <button type="button" class="guide-tab active" data-guide="ios">آیفون و آیپد</button>
            <button type="button" class="guide-tab" data-guide="windows">ویندوز (PWA)</button>
          </div>
        </div>

        <div class="guide-box">
          <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; border-bottom:1px solid var(--border); padding-bottom:16px;">
            <strong id="guide-title" style="font-size:18px;">راهنمای نصب در آیفون و آیپد</strong>
            <span id="guide-note" style="font-size:13px; color:#fcd34d;">توجه مهم: لینک دانلود را حتماً با مرورگر سافاری (Safari) باز کنید</span>
          </div>
          <ol class="guide-list" id="guide-list"></ol>
        </div>
      </div>
    </section>
  </main>

  <footer>
    <div class="container footer-inner">
      <div style="display:flex; align-items:center; gap:8px;">
        <strong class="font-latin" style="color:#ffffff;">HalalKola AI</strong>
        <span>·</span>
        <span>هلال‌کلاه ای‌آی</span>
      </div>
      <div style="display:flex; gap:20px;">
        <a href="#features">امکانات</a>
        <a href="#preview">پیش‌نمایش</a>
        <a href="#download">دانلود</a>
        <a href="#guide">راهنمای نصب</a>
      </div>
      <div>© 2026 HalalKola AI</div>
    </div>
  </footer>

  <!-- Safari Warning Modal for iOS -->
  <div class="modal-backdrop" id="ios-modal" role="dialog" aria-modal="true" aria-labelledby="ios-modal-title">
    <div class="modal-box">
      <button type="button" class="modal-close" id="ios-modal-close" aria-label="بستن">×</button>
      <div style="width:46px; height:46px; border-radius:12px; background:rgba(250,204,21,0.14); border:1px solid rgba(250,204,21,0.35); color:#facc15; display:flex; align-items:center; justify-content:center; font-size:22px; font-weight:800;">!</div>
      <h3 id="ios-modal-title" style="margin-top:14px; font-size:20px; font-weight:800; color:#ffffff;">هشدار مهم پیش از دانلود نسخه آیفون و آیپد</h3>
      <p style="margin-top:10px; font-size:14px; color:#d4d4d8;">
        برای نصب صحیح پروفایل <strong>HalalKola AI</strong> روی آیفون یا آیپد، حتماً باید این صفحه را با مرورگر <strong style="color:#fcd34d;">سافاری (Safari)</strong> باز کرده باشید.
      </p>
      <div style="margin-top:12px; border-radius:12px; border:1px solid var(--border); background:#070708; padding:12px; font-size:13px; color:#a1a1aa;">
        اگر از داخل تلگرام، اینستاگرام یا مرورگر کروم وارد شده‌اید، ابتدا لینک صفحه را کپی کرده و در <strong>Safari</strong> باز کنید.
      </div>
      <div style="margin-top:18px; display:flex; flex-direction:column; gap:10px;">
        <a href="https://github.com/adsfghnmj/HalalKolaAIupdate/releases/download/updater/HalalKolaAI.mobileconfig" id="ios-confirm-link" class="btn-gradient" style="width:100%;">
          با سافاری هستم، شروع دانلود
        </a>
        <button type="button" id="ios-copy-btn" class="btn-dark" style="width:100%; font-size:13px;">
          کپی لینک صفحه برای باز کردن در Safari
        </button>
      </div>
    </div>
  </div>

  <script>
    (function () {
      var modules = {
        power: {
          title: 'برنامه خاموشی برق',
          sub: 'نوبت بعدی خاموشی احتمالی',
          val: '۱۴:۰۰ تا ۱۶:۰۰',
          color: '#fb923c',
          desc: 'اطلاع‌رسانی پیش از قطع برق بر اساس محدوده',
          rows: [
            ['وضعیت شبکه', 'پایدار · هشدار فعال'],
            ['بازه جایگزین', '۲۰:۰۰ تا ۲۲:۰۰'],
            ['یادآور هوشمند', '۳۰ دقیقه قبل از قطع']
          ]
        },
        schools: {
          title: 'وضعیت تعطیلی مدارس',
          sub: 'اطلاعیه مقطع ابتدایی و متوسطه',
          val: 'آموزش غیرحضوری',
          color: '#fcd34d',
          desc: 'پوشش فوری اطلاعیه‌های استانداری و آموزش و پرورش',
          rows: [
            ['مقطع ابتدایی', 'غیرحضوری (شاد)'],
            ['متوسطه اول و دوم', 'فعال با تأخیر ۱ ساعته'],
            ['علت اعلام‌شده', 'آلودگی و برودت هوا']
          ]
        },
        weather: {
          title: 'وضعیت آب و هوا',
          sub: 'صاف تا قسمتی ابری',
          val: '۱۴° سانتی‌گراد',
          color: '#ffffff',
          desc: 'پیش‌بینی دما، بارش و شاخص کیفیت هوا',
          rows: [
            ['کمینه / بیشینه', '۶° / ۱۷°'],
            ['کیفیت هوا (AQI)', '۹۲ · قابل قبول'],
            ['احتمال بارش شبانه', '۱۵٪']
          ]
        },
        market: {
          title: 'نرخ لحظه‌ای ارز و طلا',
          sub: 'به‌روزرسانی خودکار بدون تبلیغات',
          val: 'خلاصه بازار امروز',
          color: '#facc15',
          desc: 'نمایش خلاصه و دقیق نرخ‌های مرجع بازار',
          rows: [
            ['دلار آزاد', 'نرخ لحظه‌ای بازار'],
            ['طلای ۱۸ عیار (گرم)', 'نرخ لحظه‌ای اتحادیه'],
            ['سکه امامی', 'نرخ لحظه‌ای بازار']
          ]
        }
      };

      var guides = {
        android: {
          title: 'راهنمای نصب در اندروید',
          note: 'سازگار با اندروید ۸ به بالا · بدون نیاز به ابزار جانبی',
          steps: [
            'روی دکمه «دانلود نسخه اندروید» کلیک کنید تا فایل نصبی (APK) دریافت شود.',
            'فایل دانلود شده را باز کرده و در صورت درخواست سیستم، گزینه Allow from this source را فعال کنید.',
            'دکمه Install را بزنید و پس از اتمام نصب، هلال‌کلاه ای‌آی را اجرا کنید.'
          ]
        },
        ios: {
          title: 'راهنمای نصب در آیفون و آیپد',
          note: 'توجه مهم: لینک دانلود را حتماً با مرورگر سافاری (Safari) باز کنید',
          steps: [
            'ابتدا مطمئن شوید صفحه را در مرورگر Safari باز کرده‌اید (نه داخل تلگرام یا اینستاگرام) و دانلود پروفایل را تایید کنید.',
            'وارد تنظیمات آیفون (Settings) شوید؛ در بخش بالا یا قسمت General > VPN & Device Management گزینه Profile Downloaded را انتخاب کنید.',
            'دکمه Install را بزنید و رمز گوشی را وارد کنید تا آیکون HalalKola AI به صفحه اصلی اضافه شود.'
          ]
        },
        windows: {
          title: 'راهنمای نصب در ویندوز (PWA)',
          note: 'قابل اجرا در Chrome و Microsoft Edge روی ویندوز ۱۰ و ۱۱',
          steps: [
            'روی دکمه «باز کردن و نصب روی ویندوز» کلیک کنید تا نسخه وب‌اپلیکیشن باز شود.',
            'در نوار آدرس مرورگر (سمت راست)، روی آیکون نصب (Install App) کلیک کنید.',
            'گزینه Install را تایید کنید تا برنامه به صورت مستقل در منوی استارت و دسکتاپ شما قرار گیرد.'
          ]
        }
      };

      // Phone preview switcher
      var modTabs = document.querySelectorAll('.screen-tab');
      modTabs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-mod');
          var data = modules[key];
          if (!data) return;
          modTabs.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          document.getElementById('mod-title').textContent = data.title;
          document.getElementById('mod-sub').textContent = data.sub;
          var valEl = document.getElementById('mod-val');
          valEl.textContent = data.val;
          valEl.style.color = data.color;
          document.getElementById('mod-desc').textContent = data.desc;
          var rowsEl = document.getElementById('mod-rows');
          rowsEl.innerHTML = '';
          data.rows.forEach(function (pair) {
            var row = document.createElement('div');
            row.className = 'screen-row';
            var s = document.createElement('span');
            s.style.color = '#a1a1aa';
            s.textContent = pair[0];
            var st = document.createElement('strong');
            st.textContent = pair[1];
            row.appendChild(s);
            row.appendChild(st);
            rowsEl.appendChild(row);
          });
        });
      });

      // Lightweight desktop-only 3D tilt
      var phoneEl = document.getElementById('phone3d');
      var stageEl = document.getElementById('preview');
      if (phoneEl && stageEl && window.matchMedia('(pointer: fine)').matches) {
        stageEl.addEventListener('mousemove', function (e) {
          var r = stageEl.getBoundingClientRect();
          var rx = -((e.clientY - r.top) / r.height - 0.5) * 10;
          var ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
          phoneEl.style.animation = 'none';
          phoneEl.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateZ(8px)';
        });
        stageEl.addEventListener('mouseleave', function () {
          phoneEl.style.transform = '';
          phoneEl.style.animation = '';
        });
      }

      // Guide tabs
      function renderGuide(key) {
        var g = guides[key];
        if (!g) return;
        document.getElementById('guide-title').textContent = g.title;
        document.getElementById('guide-note').textContent = g.note;
        var list = document.getElementById('guide-list');
        list.innerHTML = '';
        g.steps.forEach(function (txt, idx) {
          var li = document.createElement('li');
          li.className = 'guide-item';
          var num = document.createElement('span');
          num.className = 'step-num font-latin';
          num.textContent = String(idx + 1);
          var p = document.createElement('p');
          p.textContent = txt;
          li.appendChild(num);
          li.appendChild(p);
          list.appendChild(li);
        });
      }
      renderGuide('ios');

      var gTabs = document.querySelectorAll('.guide-tab');
      gTabs.forEach(function (btn) {
        btn.addEventListener('click', function () {
          gTabs.forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          renderGuide(btn.getAttribute('data-guide'));
        });
      });

      // Safari warning modal
      var modal = document.getElementById('ios-modal');
      var triggers = document.querySelectorAll('.js-ios-trigger');
      var closeBtn = document.getElementById('ios-modal-close');
      var confirmLink = document.getElementById('ios-confirm-link');
      var copyBtn = document.getElementById('ios-copy-btn');

      function openModal() { modal.classList.add('open'); }
      function closeModal() { modal.classList.remove('open'); }

      triggers.forEach(function (t) { t.addEventListener('click', openModal); });
      closeBtn.addEventListener('click', closeModal);
      confirmLink.addEventListener('click', closeModal);
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeModal();
      });
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(window.location.href).then(function () {
            copyBtn.textContent = 'لینک کپی شد — در Safari باز کنید';
            setTimeout(function () {
              copyBtn.textContent = 'کپی لینک صفحه برای باز کردن در Safari';
            }, 2500);
          });
        }
      });
    })();
  </script>
</body>
</html>`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method Not Allowed', { status: 405 });
    }
    if (url.pathname === '/health') {
      return new Response('ok', { status: 200 });
    }
    return new Response(HTML_PAGE, {
      status: 200,
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'public, max-age=300',
      },
    });
  },
};
