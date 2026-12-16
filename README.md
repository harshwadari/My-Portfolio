# 🚀 Harsh Wadari Portfolio

A modern developer portfolio showcasing my projects, technical skills, coding profiles, and experience in Software Development, Machine Learning, and Full-Stack Development.

## 🌐 Live Demo

🔗 Portfolio: https://my-portfolio-harsh-34.vercel.app/

## 📌 About

I'm Harsh Wadari, a Computer Engineering student passionate about Software Development, Machine Learning, Artificial Intelligence, and Problem Solving.

This portfolio highlights:

* Featured Projects
* Technical Skills
* Coding Profiles
* Education
* Contact Information

## 🛠 Tech Stack

### Frontend

* Next.js
* React.js
* TypeScript
* Tailwind CSS

### UI & Styling

* Lucide React Icons
* Responsive Design
* Dark Mode Support

### Deployment

* Vercel

## ✨ Features

* Responsive Design
* Dark/Light Theme
* Project Showcase
* Coding Profiles Section
* GitHub & LeetCode Statistics
* Contact Section
* Modern UI/UX

## 📂 Featured Projects

### 🤖 PrepWise AI

AI-powered interview preparation platform that analyzes resumes and job descriptions to generate personalized interview reports, skill-gap insights, interview questions, and preparation roadmaps.

### 💰 Personal Finance Tracker

Full-stack finance management platform with budget tracking, income management, analytics dashboards, and AI-powered financial summaries.

### 🌱 Plant Disease Classifier

Machine learning application for tomato leaf disease detection using computer vision and image processing techniques.

### 📊 Feature Engineering Using Pandas

Data preprocessing and feature engineering project demonstrating transformation of raw datasets into machine learning-ready features.

## 💻 Coding Profiles

* LeetCode: https://leetcode.com/u/harshwadari/
* GitHub: https://github.com/harshwadari
* Codolio: https://codolio.com/profile/harshwadari

## 📧 Contact

Feel free to connect with me:

* LinkedIn: https://linkedin.com/in/YOUR_LINKEDIN_USERNAME
* GitHub: https://github.com/harshwadari
* Email: [harshwadari@gmail.com](mailto:harshwadari@gmail.com)

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/harshwadari/portfolio.git
```

Navigate to the project:

```bash
cd portfolio
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## 📜 License

This project is open source and available under the MIT License.

---

⭐ If you like this project, consider giving it a star.

## Contact form

The form opens a Gmail draft by default. For direct delivery, set all four variables in .env.local or the deployment environment before building.

- `RESEND_API_KEY` is the server-side Resend key.
- `CONTACT_FROM` is a sender address on your verified Resend domain.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` is the public Cloudflare Turnstile widget key for the portfolio hostname.
- `TURNSTILE_SECRET_KEY` is the matching server-side verification key.

Rebuild after changing these settings. The route verifies Turnstile before sending to the fixed portfolio inbox. The visitor's address is used for replies. Failed delivery keeps form values available for a Gmail draft.
