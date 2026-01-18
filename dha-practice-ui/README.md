# 🏥 DHA NICU Mock Exam Platform

**Enterprise-style React Application (Practice & Assessment)**

---

## 📌 Overview

This repository contains a **DHA-style NICU Mock Exam Platform** built using **React + Vite**, designed to simulate the **Dubai Health Authority (DHA) licensing exam experience** for NICU nurses.

The project is intentionally built with **enterprise thinking**:

* Clean separation of concerns
* Scalable data handling
* Exam-grade logic (timing, scoring, pass/fail)
* Designed for future lift-and-shift into production environments

> ⚠️ This is a **practice and assessment tool**, not an official DHA product.

---

## 🎯 Purpose of the Application

* Simulate **real DHA exam pressure**
* Train candidates on **concept-based clinical reasoning**
* Improve **time management and decision-making**
* Provide structured self-assessment with feedback

This app avoids rote memorization and focuses on **exam patterns, safety, and best-answer logic**, which is how DHA exams are structured.

---

## 🧪 Core Features

### 🕒 Exam Engine

* 100 **randomized MCQs per attempt**
* Questions mixed across **all NICU modules**
* **120-minute countdown timer**
* Auto-submit on timeout
* Manual **“Finish Now”** option

### 📊 Evaluation Logic

* **DHA pass rule: 60%**
* Score, percentage, PASS / FAIL
* Answer review with:

  * ✅ Green = correct
  * ❌ Red = incorrect
* Review shows **only answered questions** (exam-like behavior)

### 🎲 True Randomization

* Fisher–Yates shuffle (unbiased)
* Duplicate questions eliminated per exam
* Every mock is **genuinely unique**

---

## 📚 Question Coverage

* NICU Core & Basics
* Respiratory & Ventilation
* Cardiac / PDA / Shock
* Sepsis / Infection / NEC
* Drugs / Fluids / Calculations
* Ethics / Safety / DHA Exam Pattern

Each module is stored as an independent JSON source to allow easy updates and future backend integration.

---

## 🛠 Technology Stack

| Layer      | Technology     |
| ---------- | -------------- |
| Frontend   | React          |
| Build Tool | Vite           |
| State      | React Hooks    |
| Data       | JSON (modular) |
| Styling    | CSS            |
| Backend    | ❌ Not required |

---

## 📁 Project Structure

```
src
├── App.jsx
├── Exam.jsx
├── Result.jsx
├── index.css
├── main.jsx
├── data
│   ├── NICUCoreBasics.json
│   ├── RespiratoryVentilation.json
│   ├── CardiacPDAShock.json
│   ├── SepsisInfectionNEC.json
│   ├── DrugsAndFluids.json
│   ├── EthicsSafetyDHAPattern.json
│   └── allQuestions.js
└── utils
    └── getMockExam.js
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open in browser:

```
http://localhost:5173
```

---

## 🧠 Exam Design Philosophy

> **DHA exams do not repeat questions — they repeat concepts.**

This platform focuses on decision-making patterns, prioritization, and patient safety rather than memorizing answers.

---

## 🔄 Lift-and-Shift Readiness

This application is designed to be easily migrated into a production-grade system with:

* Backend APIs (Node.js)
* Authentication & authorization
* Database-backed question banks
* Cloud hosting (AWS / Azure / GCP)

---

## ⚠️ Disclaimer

This project is intended **solely for educational and self-assessment purposes**.
It is **not affiliated with DHA** and does not guarantee exam success.

---

## 👤 Author

Built with a **production mindset** for healthcare exam preparation.
Focused on **realistic assessment, clean design, and scalability**.
