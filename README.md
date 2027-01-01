# KostKu

[![Version](https://img.shields.io/badge/version-v1.1.0-38BDF8?style=flat-square)](https://github.com/renartacayle/kostku/releases/tag/v1.1.0)
[![Live Demo](https://img.shields.io/badge/live-kostku.riuph.me-10B981?style=flat-square)](https://kostku.riuph.me)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

Multi-property boarding-house (kost/kontrakan) management and booking platform with interactive 2D SVG floor plans, 360° virtual tours, QRIS dynamic payments, e-signature, and a hyperlocal UMKM ecosystem.

---

## Architecture Overview

```mermaid
flowchart TD
    subgraph Client["Multi-Platform Client (Web / Android APK / Electron)"]
        TN["Tenant (Search, Tour, Check-in, Orders)"]
        OW["Owner (Property, Rooms, Billing, Wallet)"]
    end
    subgraph Core["Backend & Services"]
        API["Node.js Backend (backend/server.js)"]
        DB["Firebase (Auth, Firestore, Storage, Functions)"]
        PAY["QRIS Dynamic API (Midtrans / Xendit)"]
    end
    subgraph Local["Hyperlocal UMKM"]
        MT["Partner Merchants (Water, Laundry, Catering)"]
    end
    TN & OW --> API & DB
    API --> PAY
    TN --> MT
    MT --> OW
```

## Key Features
- **Zero-Commission Room Management**: Room inventory, bookings, billing, and tenant KTP check-in verification.
- **Interactive Visualization**: 2D SVG floor plans and Three.js / 360° virtual tour views.
- **Hyperlocal UMKM & Unified Wallet**: Fixed platform fee settlement (`Rp500/tx`) routed through the owner's unified wallet.
- **Multi-Platform Builds**: Web (Vite), Windows/Linux Desktop (Electron), Android APK (Capacitor), and Docker.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev          # Frontend (Vite)
npm run start        # Backend server (backend/server.js)
```

## Build & Test Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run build` | Production web build (`dist/`) |
| `npm run lint` | ESLint strict check (`--max-warnings 0`) |
| `npm run test:security` | Run `tests/security_and_qris_stress_test.cjs` |
| `npm run build:exe` | Build Windows x64 Electron executable |
| `npm run build:linux` | Build Linux AppImage |
| `npm run cap:build:apk` | Sync and assemble Android debug APK |

## License

MIT — see [LICENSE](LICENSE).
