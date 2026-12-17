const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Update CSS variables and rules
const oldCssStart = html.indexOf('<style>');
const oldCssEnd = html.indexOf('</style>');

if (oldCssStart !== -1 && oldCssEnd !== -1) {
  const newStyle = `<style>
    :root {
      --bg-main: #f5f2eb;
      --bg-surface: #ffffff;
      --bg-slide: #ffffff url('assets/slide_bg.png') no-repeat center center / cover;
      --bg-card: rgba(255, 255, 255, 0.94);
      --bg-card-hover: #fffdf7;
      --border-color: rgba(217, 119, 6, 0.22);
      --border-accent: rgba(217, 119, 6, 0.55);
      --text-main: #1c1917;
      --text-muted: #44403c;
      --text-dim: #78716c;
      --primary: #d97706;
      --primary-dark: #b45309;
      --primary-glow: rgba(245, 158, 11, 0.25);
      --secondary: #ea580c;
      --accent: #f59e0b;
      --accent-glow: rgba(245, 158, 11, 0.25);
      --success: #15803d;
      --danger: #dc2626;
      --font-heading: 'Kanit', sans-serif;
      --font-body: 'Sarabun', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
      --radius-sm: 8px;
      --radius-md: 14px;
      --radius-lg: 20px;
      --shadow-card: 0 12px 35px -5px rgba(180, 83, 9, 0.12), 0 4px 6px -2px rgba(0, 0, 0, 0.04);
      --shadow-glow: 0 0 35px -5px var(--primary-glow);
    }

    [data-theme="dark"] {
      --bg-main: #141210;
      --bg-surface: #1c1917;
      --bg-slide: #1c1917 linear-gradient(135deg, rgba(217, 119, 6, 0.15) 0%, transparent 40%, rgba(234, 88, 12, 0.18) 100%);
      --bg-card: #292524;
      --bg-card-hover: #352f2c;
      --border-color: rgba(245, 158, 11, 0.2);
      --border-accent: rgba(245, 158, 11, 0.5);
      --text-main: #fef3c7;
      --text-muted: #d6d3d1;
      --text-dim: #a8a29e;
      --primary: #fbbf24;
      --primary-dark: #f59e0b;
      --primary-glow: rgba(251, 191, 36, 0.25);
      --secondary: #fb923c;
      --accent: #f59e0b;
      --accent-glow: rgba(245, 158, 11, 0.25);
      --shadow-card: 0 12px 28px -5px rgba(0, 0, 0, 0.65);
      --shadow-glow: 0 0 35px -5px var(--primary-glow);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--bg-main);
      color: var(--text-main);
      font-family: var(--font-body);
      font-size: 16px;
      line-height: 1.6;
      overflow: hidden;
      width: 100vw;
      height: 100vh;
      user-select: none;
      transition: background-color 0.3s ease, color 0.3s ease;
    }

    /* Top Progress Bar */
    .progress-bar-container {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 5px;
      background: rgba(217, 119, 6, 0.1);
      z-index: 100;
    }

    .progress-bar {
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, #c2410c, #d97706, #fbbf24);
      box-shadow: 0 0 10px rgba(245, 158, 11, 0.5);
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Header Nav */
    .header-bar {
      position: fixed;
      top: 5px;
      left: 0;
      width: 100%;
      height: 55px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border-color);
      box-shadow: 0 2px 10px rgba(180, 83, 9, 0.05);
      z-index: 90;
    }

    [data-theme="dark"] .header-bar {
      background: rgba(28, 25, 23, 0.92);
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .brand-badge {
      background: linear-gradient(135deg, #d97706, #b45309);
      color: #fff;
      font-family: var(--font-heading);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.5px;
      padding: 3px 8px;
      border-radius: 6px;
      text-transform: uppercase;
      box-shadow: 0 2px 8px rgba(180, 83, 9, 0.35);
    }

    .brand-title {
      font-family: var(--font-heading);
      font-size: 15px;
      font-weight: 600;
      color: var(--text-main);
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .brand-title span.sub {
      color: var(--text-muted);
      font-size: 13px;
      font-weight: 400;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .btn-icon {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      color: var(--text-muted);
      padding: 7px 12px;
      border-radius: var(--radius-sm);
      cursor: pointer;
      font-size: 13px;
      font-family: var(--font-heading);
      display: flex;
      align-items: center;
      gap: 6px;
      transition: all 0.2s ease;
    }

    .btn-icon:hover {
      background: #fef3c7;
      color: #92400e;
      border-color: var(--primary);
    }

    .slide-counter {
      font-family: var(--font-mono);
      font-size: 13px;
      font-weight: 600;
      background: #fef3c7;
      color: #92400e;
      padding: 4px 10px;
      border-radius: 6px;
      border: 1px solid #fde68a;
    }

    /* Main Stage */
    .deck-container {
      width: 100vw;
      height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 75px 24px 75px 24px;
      position: relative;
    }

    .slide {
      position: absolute;
      width: calc(100% - 48px);
      max-width: 1400px;
      height: calc(100vh - 150px);
      background: var(--bg-slide);
      border-radius: var(--radius-lg);
      border: 1px solid var(--border-color);
      box-shadow: var(--shadow-card);
      padding: 36px 48px;
      display: flex;
      flex-direction: column;
      opacity: 0;
      visibility: hidden;
      transform: scale(0.97) translateY(10px);
      transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1), transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.4s;
      overflow-y: auto;
      pointer-events: none;
    }

    .slide.active {
      opacity: 1;
      visibility: visible;
      transform: scale(1) translateY(0);
      pointer-events: auto;
      z-index: 10;
    }

    /* Slide Header */
    .slide-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 16px;
      flex-shrink: 0;
    }

    .slide-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: var(--primary);
      margin-bottom: 6px;
      font-family: var(--font-heading);
    }

    .slide-tag::before {
      content: '';
      display: inline-block;
      width: 8px;
      height: 8px;
      background: var(--primary);
      border-radius: 50%;
      box-shadow: 0 0 8px var(--primary);
    }

    .slide-title {
      font-family: var(--font-heading);
      font-size: 28px;
      font-weight: 700;
      color: var(--text-main);
      line-height: 1.3;
    }

    .slide-subtitle {
      font-size: 14px;
      color: var(--text-muted);
      margin-top: 4px;
    }

    .slide-badge-category {
      background: #fef3c7;
      border: 1px solid #fde68a;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 13px;
      color: #92400e;
      font-weight: 600;
      font-family: var(--font-heading);
    }

    /* Slide Body Layouts */
    .slide-body {
      flex: 1;
      display: flex;
      gap: 32px;
      min-height: 0;
    }

    .col-left {
      flex: 1.2;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .col-right {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 16px;
    }

    .grid-2col {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
      width: 100%;
    }

    .grid-3col {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 18px;
      width: 100%;
    }

    .grid-4col {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 16px;
      width: 100%;
    }

    /* Visual Components */
    .card {
      background: var(--bg-card);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      padding: 20px;
      box-shadow: 0 4px 15px rgba(180, 83, 9, 0.05);
      transition: transform 0.2s ease, border-color 0.2s ease;
    }

    .card:hover {
      transform: translateY(-2px);
      border-color: var(--border-accent);
      box-shadow: 0 8px 24px rgba(180, 83, 9, 0.1);
    }

    .card-accent {
      border-left: 4px solid var(--primary);
    }

    .card-title {
      font-family: var(--font-heading);
      font-size: 18px;
      font-weight: 600;
      color: var(--text-main);
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 10px;
    }

    .card-icon {
      font-size: 20px;
      color: var(--primary);
    }

    .card-text {
      color: var(--text-muted);
      font-size: 15px;
      line-height: 1.6;
    }

    .list-steps {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .step-item {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      background: var(--bg-card);
      padding: 14px 18px;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border-color);
    }

    .step-num {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: #fef3c7;
      color: #b45309;
      border: 1.5px solid #d97706;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-mono);
      font-weight: 700;
      font-size: 13px;
      flex-shrink: 0;
      margin-top: 2px;
    }

    .step-content strong {
      display: block;
      color: var(--text-main);
      font-family: var(--font-heading);
      font-size: 15px;
      margin-bottom: 2px;
    }

    .step-content p {
      color: var(--text-muted);
      font-size: 14px;
      margin: 0;
    }

    /* Image Display Frame */
    .img-box {
      width: 100%;
      background: #ffffff;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-color);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      box-shadow: 0 8px 24px rgba(180, 83, 9, 0.08);
      position: relative;
    }

    .img-box img {
      max-width: 100%;
      max-height: 380px;
      object-fit: contain;
      cursor: zoom-in;
      transition: transform 0.3s ease;
      background: #ffffff;
    }

    .img-box img:hover {
      transform: scale(1.02);
    }

    .img-caption {
      width: 100%;
      background: #fffbeb;
      color: #78350f;
      padding: 8px 14px;
      font-size: 13px;
      text-align: center;
      border-top: 1px solid var(--border-color);
      font-family: var(--font-heading);
      font-weight: 500;
    }

    /* Key Badge */
    .kbd {
      display: inline-block;
      background: #fffbeb;
      color: #92400e;
      border: 1px solid #f59e0b;
      border-radius: 4px;
      padding: 2px 7px;
      font-family: var(--font-mono);
      font-size: 13px;
      font-weight: 600;
      box-shadow: 0 2px 0 #d97706;
    }

    .tag-pill {
      display: inline-block;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 600;
      font-family: var(--font-heading);
    }
    .pill-blue, .pill-amber { background: #fef3c7; color: #92400e; border: 1px solid #fde68a; }
    .pill-orange { background: #ffedd5; color: #9a3412; border: 1px solid #fed7aa; }
    .pill-green { background: #dcfce7; color: #166534; border: 1px solid #bbf7d0; }
    .pill-red { background: #fee2e2; color: #991b1b; border: 1px solid #fecaca; }

    /* Tables */
    .tech-table {
      width: 100%;
      border-collapse: collapse;
      border-radius: var(--radius-sm);
      overflow: hidden;
      background: var(--bg-card);
      font-size: 14px;
    }

    .tech-table th {
      background: #fef3c7;
      color: #92400e;
      padding: 10px 14px;
      font-family: var(--font-heading);
      text-align: left;
      font-weight: 700;
      border-bottom: 2px solid #f59e0b;
    }

    [data-theme="dark"] .tech-table th {
      background: rgba(180, 83, 9, 0.3);
      color: #fde68a;
      border-bottom-color: #d97706;
    }

    .tech-table td {
      padding: 10px 14px;
      border-bottom: 1px solid var(--border-color);
      color: var(--text-main);
    }

    .tech-table tr:hover td {
      background: rgba(245, 158, 11, 0.08);
      color: var(--text-main);
    }

    /* Hero Title Slide */
    .slide-hero {
      justify-content: center;
      align-items: center;
      text-align: center;
      background: var(--bg-slide);
      padding: 40px 60px;
    }

    .hero-badge-row {
      display: flex;
      gap: 12px;
      margin-bottom: 24px;
    }

    .hero-title {
      font-family: var(--font-heading);
      font-size: 44px;
      font-weight: 700;
      color: var(--text-main);
      line-height: 1.25;
      margin-bottom: 16px;
    }

    .hero-title .gradient-text {
      background: linear-gradient(135deg, #b45309 0%, #d97706 45%, #f59e0b 90%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .hero-desc {
      font-size: 18px;
      color: var(--text-muted);
      max-width: 840px;
      margin-bottom: 32px;
      line-height: 1.6;
    }

    .hero-meta {
      display: flex;
      gap: 30px;
      padding: 16px 28px;
      background: rgba(255, 255, 255, 0.94);
      border: 1px solid var(--border-color);
      border-radius: var(--radius-md);
      box-shadow: 0 4px 15px rgba(180, 83, 9, 0.08);
      backdrop-filter: blur(8px);
    }

    [data-theme="dark"] .hero-meta {
      background: rgba(41, 37, 36, 0.9);
    }

    .meta-item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
    }

    .meta-item .label {
      font-size: 11px;
      color: var(--text-dim);
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .meta-item .val {
      font-family: var(--font-heading);
      font-size: 15px;
      font-weight: 600;
      color: var(--primary);
    }

    /* Bottom Control Bar */
    .bottom-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 24px;
      background: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      border-top: 1px solid var(--border-color);
      box-shadow: 0 -2px 10px rgba(180, 83, 9, 0.05);
      z-index: 90;
    }

    [data-theme="dark"] .bottom-bar {
      background: rgba(28, 25, 23, 0.92);
    }

    .nav-hints {
      display: flex;
      align-items: center;
      gap: 16px;
      color: var(--text-dim);
      font-size: 13px;
    }

    .nav-hints span {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .controls-group {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .btn-nav {
      background: linear-gradient(135deg, #d97706, #b45309);
      color: #fff;
      border: none;
      padding: 10px 20px;
      border-radius: var(--radius-sm);
      font-family: var(--font-heading);
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s ease;
      box-shadow: 0 2px 10px rgba(180, 83, 9, 0.35);
    }

    .btn-nav:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 4px 15px rgba(180, 83, 9, 0.5);
    }

    .btn-nav:disabled {
      opacity: 0.35;
      cursor: not-allowed;
      box-shadow: none;
    }

    .btn-nav.btn-prev {
      background: var(--bg-card);
      color: var(--text-main);
      border: 1px solid var(--border-color);
      box-shadow: none;
    }

    .btn-nav.btn-prev:hover:not(:disabled) {
      background: var(--bg-card-hover);
      border-color: var(--primary);
    }

    /* Modal Lightbox for Images */
    .lightbox-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(28, 25, 23, 0.92);
      backdrop-filter: blur(8px);
      z-index: 200;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 40px;
      flex-direction: column;
    }

    .lightbox-modal.active {
      display: flex;
    }

    .lightbox-img {
      max-width: 90vw;
      max-height: 80vh;
      object-fit: contain;
      border-radius: var(--radius-md);
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.8);
      border: 1px solid var(--border-color);
      background: #fff;
    }

    .lightbox-caption {
      margin-top: 16px;
      color: #fff;
      font-family: var(--font-heading);
      font-size: 16px;
      background: rgba(28, 25, 23, 0.8);
      padding: 8px 20px;
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }

    .lightbox-close {
      position: absolute;
      top: 20px;
      right: 25px;
      background: rgba(255, 255, 255, 0.1);
      border: 1px solid rgba(255, 255, 255, 0.2);
      color: #fff;
      font-size: 24px;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.2s;
    }

    .lightbox-close:hover {
      background: var(--danger);
    }

    /* Overview Grid Modal */
    .overview-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(28, 25, 23, 0.88);
      backdrop-filter: blur(12px);
      z-index: 150;
      display: none;
      flex-direction: column;
      padding: 30px 40px;
    }

    .overview-modal.active {
      display: flex;
    }

    .overview-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.15);
      padding-bottom: 16px;
    }

    .overview-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 16px;
      overflow-y: auto;
      padding-right: 10px;
    }

    .overview-item {
      background: #292524;
      border: 1px solid rgba(245, 158, 11, 0.2);
      border-radius: var(--radius-sm);
      padding: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .overview-item:hover,
    .overview-item.current {
      border-color: var(--primary);
      background: #352f2c;
      transform: translateY(-2px);
    }

    .overview-item.current {
      box-shadow: 0 0 15px var(--primary-glow);
    }

    .overview-num {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--primary);
      font-weight: 700;
    }

    .overview-item-title {
      font-family: var(--font-heading);
      font-size: 13px;
      font-weight: 600;
      color: #fef3c7;
      line-height: 1.4;
    }

    /* Speaker Notes Pane */
    .notes-pane {
      position: fixed;
      bottom: 60px;
      right: 20px;
      width: 380px;
      max-height: 250px;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(10px);
      border: 1px solid var(--border-accent);
      border-radius: var(--radius-md);
      padding: 16px;
      z-index: 80;
      display: none;
      box-shadow: 0 10px 30px rgba(180, 83, 9, 0.15);
      overflow-y: auto;
    }

    [data-theme="dark"] .notes-pane {
      background: rgba(28, 25, 23, 0.95);
    }

    .notes-title {
      font-family: var(--font-heading);
      font-size: 13px;
      font-weight: 600;
      color: var(--accent);
      margin-bottom: 6px;
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .notes-content {
      font-size: 13px;
      color: var(--text-muted);
      line-height: 1.5;
    }

    /* Print styles */
    @media print {
      body {
        overflow: visible;
        background: #fff;
        color: #000;
      }

      .header-bar,
      .bottom-bar,
      .progress-bar-container,
      .notes-pane {
        display: none !important;
      }

      .deck-container {
        padding: 0;
        display: block;
        width: 100%;
        height: auto;
      }

      .slide {
        position: relative;
        opacity: 1 !important;
        visibility: visible !important;
        transform: none !important;
        width: 100% !important;
        max-width: 100% !important;
        height: 100vh !important;
        page-break-after: always;
        break-after: page;
        border: none;
        box-shadow: none;
        padding: 40px;
        background: #fff !important;
        color: #000 !important;
      }

      .card,
      .step-item {
        background: #fdfaf5 !important;
        border: 1px solid #fed7aa !important;
        color: #000 !important;
      }

      .card-text,
      .step-content p,
      .slide-subtitle {
        color: #334155 !important;
      }
    }
  </style>`;

  html = html.substring(0, oldCssStart) + newStyle + html.substring(oldCssEnd + 8);
  console.log('CSS updated successfully.');
}

// 2. Change <body data-theme="dark"> to <body data-theme="amber">
html = html.replace('<body data-theme="dark">', '<body data-theme="amber">');

// 3. Update any residual inline blue gradients or styles
html = html.replace(/#0284c7/g, '#d97706');
html = html.replace(/#2563eb/g, '#b45309');
html = html.replace(/#38bdf8/g, '#f59e0b');
html = html.replace(/#818cf8/g, '#ea580c');

// 4. Update Theme toggle script in JS to toggle between 'amber' and 'dark'
html = html.replace(
  "const newTheme = currentTheme === 'dark' ? 'light' : 'dark';",
  "const newTheme = currentTheme === 'dark' ? 'amber' : 'dark';"
);

fs.writeFileSync('index.html', html, 'utf8');
console.log('index.html updated successfully with the new amber/gold/white template theme!');
