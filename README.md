# Vitality — Healthcare & Human Welfare Platform

A responsive, frontend-first **Healthcare & Human Welfare** web application built with **React**, **Vite**, **Tailwind CSS**, and **Lucide Icons**. Vitality unifies doctor discovery, 1-hour appointment coordination, blood and medicine assistance, community volunteer support, and simulated patient emergency alerts in one accessible interface.

> **Demo Disclaimer:** This application runs entirely on simulated sample data stored locally in browser `localStorage` (`vitality_health_demo_v4`). It coordinates information and demo workflows only—it does **not** diagnose conditions, provide medical advice, or connect to live government, UIDAI, hospital, or emergency dispatch servers. For real emergencies in India, dial **108 / 112**.

---

## Key Features

### 1. Healthcare Services, Nearest Hospital Finder & 1-Hour Slots
- **Hospitals, Clinics & Doctor Directory:** Browse 6 sample facilities and 18 sample doctors across 16 medical specializations (`General Medicine`, `Cardiology`, `Pediatrics`, `Orthopedics`, `Gynecology`, `Dermatology`, `Neurology`, `ENT (Ear, Nose & Throat)`, `Ophthalmology`, `Psychiatry & Mental Health`, `Pulmonology`, `Endocrinology & Diabetes`, `Gastroenterology`, `Nephrology`, `Oncology`, and `Dentistry`) across 5 cities (`Pune`, `Mumbai`, `Bengaluru`, `Delhi`, `Hyderabad`).
- **Smart Specialist & Nearest Hospital Finder:** Choose a specialization and use browser GPS or city selection to rank the nearest matching hospitals and suggested doctors by distance.
- **1-Hour Appointment Slots & Lunch Breaks:** Compact 1-hour booking slots automatically exclude the doctor's configured lunch break, with an optional checkbox to create a linked volunteer hospital transport task.

### 2. Doctor Hub, Verification & 30-Minute Approval SLA
- **Doctor-Only Login & Credential Verification:** Located inside the Doctor section, capturing doctor name, email, simulated mobile OTP verification, simulated 12-digit Aadhaar format verification, medical certificate number validation, and real local certificate file upload (`PDF`/`PNG`/`JPG`) with client-side SHA-256 hash verification.
- **Doctor Availability & Lunch Break Builder:** Configure shift start/end hours, lunch break hours, and toggle individual 1-hour slots Available or Unavailable.
- **30-Minute Appointment Approval Panel:** Live countdown queue allowing doctors to **Accept** or **Reject** incoming patient requests within 30 minutes before automatic expiry. Patient booking actions are disabled while in **Doctor View**.

### 3. Blood Requests & Medical Assistance
- Submit urgent blood requests with automatic donor matching by blood group and city, register new blood donors, filter the donor directory, submit medicine/equipment aid requests, and track statuses (`Pending` → `Matched` → `Dispatched` → `Fulfilled`).

### 4. Community Support & Volunteer Operations
- Request **Hospital Transportation**, **Medical Supplies**, or **Elderly Care**, register as a community volunteer, accept open tasks, and update task progress through completion on the **Volunteer Dashboard**.

### 5. Patient Emergency SOS & Multilingual Support
- **Patient Emergency SOS:** Collects the patient's emergency relative contact during Patient login/registration and provides a Patient-section **Emergency / SOS** trigger that logs simulated alert notifications to **Ambulance (`108`)**, **Police (`112`)**, and the **Patient's Registered Relative**.
- **Multilingual Interface:** Instant top-bar language switcher supporting **English**, **Hindi (`हिन्दी`)**, and **Marathi (`मराठी`)**.
- **UI & Opening Intro:** Full-screen opening intro video (`public/intro.mp4`) and animated ECG heartbeat & ventilator waveforms rendered beneath frosted matte-glass panels.

---

## Tech Stack

- **Framework:** React 19 (`react`, `react-dom`)
- **Build Tool:** Vite 6 (`vite`, `@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`

---

## Project Structure

```text
health/
├── public/
│   ├── intro.mp4                  # Full-screen opening intro video
│   └── logo.png                   # Vitality brand emblem & favicon
├── src/
│   ├── components/                # Navbar, Footer, BrandLogo, DoctorLoginCard, DoctorApprovalPanel, EmergencySosModal, VitalityWaveformBg, etc.
│   ├── data/
│   │   └── mockData.js            # Sample hospitals, doctors, donors, providers, appointments & tasks
│   ├── hooks/
│   │   └── useHealthStore.jsx     # Centralized demo state & localStorage persistence
│   ├── i18n/
│   │   └── translations.js        # English, Hindi, and Marathi translation dictionary
│   ├── layouts/
│   │   └── MainLayout.jsx
│   ├── pages/                     # Home, Services, Hospitals, FindDoctor, DoctorProfile, BookAppointment, Blood/Medical Aid, Community, Dashboards, Contact, Auth
│   ├── styles/
│   │   └── index.css              # Tailwind v4 setup, matte-glass tokens & waveform keyframes
│   ├── utils/
│   │   ├── geoDistance.js         # Haversine distance & city coordinates
│   │   └── slotGenerator.js       # 1-hour slot & lunch break generator
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

---

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```
