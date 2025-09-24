# XcellenceAI - React UI (AutoML SaaS)

This repository is a ready-to-edit React + Vite + Tailwind scaffold for the AutoML SaaS UI you requested.
It integrates with the FastAPI endpoints you provided.

## Features
- Landing page and polished authentication flows (Org + User signup/login + OTP verify)
- Dataset upload (CSV), preview and simple visualizations
- AutoML training form (classification only) which calls `/automl/train`
- Uses `papaparse` to parse CSV client-side
- Uses Chart.js (react-chartjs-2) for visualizations
- Environment-driven API base URL

## Quick start
1. Unzip the project and `cd` into it.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` file in project root with:
   ```
   VITE_API_BASE_URL=https://your-fastapi-backend.example.com
   ```
   (For your domain you could use `https://www.xcellenceai.com` or the actual backend host.)
4. Run dev server:
   ```bash
   npm run dev
   ```
5. Open http://localhost:5173

## Notes
- This is a frontend scaffold. The backend must implement the endpoints described in the OpenAPI you provided.
- File upload (`/automl/train`) uses `multipart/form-data` with keys:
  - `file` (CSV)
  - `target_col` (string)
  - `n_iter` (integer, optional)
  - `scoring` (string)
  - `save_name` (string)
  - `receiver_email` (string)
- Authentication endpoints:
  - `POST /api/signup/organization` (org_register JSON)
  - `POST /api/signup/user` (user_register JSON)
  - `POST /api/login/organization` (org_login JSON)
  - `POST /api/login/user` (user_login JSON)
  - `POST /api/verify/otp` (otp_verify JSON)

Company: XcellenceAI — domain `www.xcellenceai.com`

If you want, I can:
- Add more polished UI components, animations and real charts per dataset
- Hook up OAuth or social logins
- Produce a deployable Dockerfile + nginx config

