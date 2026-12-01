
# SauceDemo E2E Testing with Playwright

Repository ini berisi pengujian otomatis (End-to-End Testing) pada aplikasi [SauceDemo](https://www.saucedemo.com/) menggunakan Playwright.

Proyek ini dibuat untuk mempraktikkan automated testing, Page Object Model (POM), bug detection, dan Continuous Integration (CI) menggunakan GitHub Actions.

## Teknologi yang Digunakan

- **Playwright** — Framework untuk pengujian otomatis browser.
- **JavaScript** — Bahasa pemrograman yang digunakan.
- **Node.js & npm** — Runtime dan package manager.
- **GitHub Actions** — Menjalankan pengujian secara otomatis.
- **SauceDemo** — Aplikasi web yang menjadi objek pengujian.

## Browser yang Didukung

Pengujian dijalankan pada tiga browser:

- Chromium
- Firefox
- WebKit

## Struktur Folder

```text
.
├── .github/
│   └── workflows/
│       └── playwright.yml
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── InventoryPage.js
│   └── LoginPage.js
├── tests/
│   ├── checkout.spec.js
│   ├── fixtures.js
│   ├── login.spec.js
│   └── problem-user.spec.js
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Instalasi

Pastikan Node.js sudah terpasang.

Clone repository:

```bash
git clone https://github.com/Amri-Code404/pw-saucedemo-6304240042
```

Masuk ke folder proyek:

```bash
cd pw-saucedemo-6304240042
```

Instal dependency:

```bash
npm install
```

Instal browser Playwright:

```bash
npx playwright install
```

## Menjalankan Pengujian

Menjalankan seluruh pengujian:

```bash
npx playwright test
```

Menjalankan pengujian pada browser tertentu:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Melihat laporan HTML:

```bash
npx playwright show-report
```

## Continuous Integration

Repository ini menggunakan GitHub Actions untuk menjalankan pengujian otomatis ketika terjadi push ke branch `main` atau Pull Request.

Pengujian dijalankan menggunakan matrix pada tiga browser:

- Chromium
- Firefox
- WebKit

![Playwright Tests](https://github.com/Amri-Code404/pw-saucedemo-6304240042/actions/workflows/playwright.yml/badge.svg)

## Fitur Pengujian

Beberapa skenario yang diuji dalam proyek ini:

- Login dan validasi autentikasi.
- Menambahkan dan menghapus produk dari keranjang.
- Pengurutan produk berdasarkan nama dan harga.
- Proses checkout.
- Deteksi perilaku bermasalah pada akun `problem_user`.
- Pengujian lintas browser menggunakan Chromium, Firefox, dan WebKit.

## Catatan

Pengujian menggunakan akun bawaan SauceDemo. Temuan pada akun `problem_user` didokumentasikan sebagai bagian dari latihan identifikasi bug.
