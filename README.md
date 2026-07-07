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


Built by Aridaman singh rathore 
