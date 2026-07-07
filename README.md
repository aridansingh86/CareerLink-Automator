# CareerLink Automator 🚀

A high-end, full-stack application built to demonstrate **API Integration**, **Secure File Uploads**, and **Gmail Automation**. This project was designed for an internship assignment (Deadline: Thursday).

## 🌟 Key Features
- **Job Search**: Fetches remote roles live from the Remotive API.
- **Fail-Safe Mode**: Automatically switches to a local dataset if the external API is unreachable.
- **Secure Uploads**: Uses Multer to handle PDF/DOCX resumes with strict file-type validation.
- **Gmail Automation**: Leverages Nodemailer and Google OAuth2 to send professional job applications directly from the server.
- **Glassmorphism UI**: A premium, responsive dashboard built with modern CSS and Vanilla JS.

---

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3 (Glassmorphism), Vanilla JavaScript.
- **Backend**: Node.js, Express.
- **Automation**: Gmail API (OAuth2) + Nodemailer.
- **Utilities**: Axios, Multer, Dotenv, CORS.

---

## 🚀 Setup Guide

### 1. Installation
```bash
npm install
```

### 2. Google OAuth2 Setup
Follow the steps in the project walkthrough to get your **Client ID**, **Client Secret**, and **Refresh Token** from the Google Cloud Console and the OAuth Playground. Update the `.env` file with these values.

### 3. Usage
```bash
# Start the server in development mode
npm run dev
```

---

## 📖 API Documentation

### `GET /api/jobs`
- **Description**: Searches the Remotive database for matching roles.
- **Param**: `keyword` (The search term).
- **Fallback**: Returns a sample JSON list if the API is restricted or down.

### `POST /api/apply`
- **Description**: Receives resume and sends email via Gmail.
- **Body**: Multipart-form data containing `recipientEmail`, `jobTitle`, `companyName`, and the `resume` file.

---

## 🎓 Interview Questions & Answers

**Q: What is OAuth2 and why did you use it?**
* **A:** "OAuth2 is an authorization framework that lets applications gain limited access to user accounts without exposing their passwords. I used it for the Gmail API to ensure that even if my database were compromised, a hacker would never find a real user password."

**Q: How do you handle asynchronous operations in Node.js?**
* **A:** "I use `async/await`. It makes the code more readable and easier to debug compared to nested callbacks. I always wrap these in `try/catch` blocks to handle potential network errors gracefully."

**Q: Why use Multer instead of just reading the file on the frontend?**
* **A:** "Browsers cannot directly send email attachments. The file must first be uploaded to a secure backend server. Multer processes the file and allows the backend to then attach it to a Nodemailer message."

---

## 🛡️ License
Built by [Your Name] for [Internship Project Name].
