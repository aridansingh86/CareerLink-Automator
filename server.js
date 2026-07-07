// 1. LIBRARIES & IMPORTS
const express = require('express');        
const axios = require('axios');            
const multer = require('multer');          
const nodemailer = require('nodemailer');  
const { google } = require('googleapis');  
const dotenv = require('dotenv');          
const cors = require('cors');              
const path = require('path');              
const fs = require('fs');                  

// 2. CONFIGURATION
dotenv.config();                           
const app = express();
const PORT = process.env.PORT || 3000;

console.log("--- ENV CHECK ---");
console.log(`GOOGLE_CLIENT_ID: ${process.env.GOOGLE_CLIENT_ID ? '✅ FOUND' : '❌ NOT FOUND'}`);
console.log(`GOOGLE_CLIENT_SECRET: ${process.env.GOOGLE_CLIENT_SECRET ? '✅ FOUND' : '❌ NOT FOUND'}`);
console.log(`GOOGLE_REFRESH_TOKEN: ${process.env.GOOGLE_REFRESH_TOKEN ? '✅ FOUND' : '❌ NOT FOUND'}`);
console.log(`EMAIL_USER: ${process.env.EMAIL_USER || '❌ NOT FOUND'}`);
console.log("-----------------");

app.use(cors());
app.use(express.json());                   
app.use(express.static('public'));         

// 3. MULTER SETUP
const storage = multer.diskStorage({
  destination: 'uploads/',                 
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    const filetypes = /pdf|docx|msword/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (extname) return cb(null, true);
    cb(new Error('Error: Only .pdf and .docx files are allowed!'));
  }
});

// 5. JOB FALLBACK DATA
const SAMPLE_JOBS = [
  { id: 1, title: "Java Developer (Sample)", company_name: "Tech Corp", location: "Remote", url: "#" },
  { id: 2, title: "Full Stack Intern (Sample)", company_name: "Startup AI", location: "USA", url: "#" }
];

// 6. ROUTES
app.get('/api/jobs', async (req, res) => {
  try {
    const { keyword } = req.query; 
    console.log(`Searching Arbeitnow for: ${keyword}`);
    const response = await axios.get(`https://www.arbeitnow.com/api/job-board-api`);
    const allJobs = response.data.data;
    const filteredJobs = allJobs.filter(job => 
        job.title.toLowerCase().includes(keyword.toLowerCase()) ||
        job.company_name.toLowerCase().includes(keyword.toLowerCase())
    );
    const results = filteredJobs.length > 0 ? filteredJobs : allJobs;
    res.json(results);
  } catch (error) {
    console.warn("API unavailable. Using fallback data.");
    res.json(SAMPLE_JOBS);
  }
});

app.post('/api/apply', upload.single('resume'), async (req, res) => {
  try {
    const { recipientEmail, jobTitle, companyName } = req.body;
    const resumeFile = req.file;

    if (!recipientEmail || !resumeFile) {
      return res.status(400).json({ error: "Missing email or resume!" });
    }

    // STEP 1: CLEAN AND VERIFY KEYS
    const userEmail = process.env.EMAIL_USER.trim();
    const clientID = process.env.GOOGLE_CLIENT_ID.trim();
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET.trim();
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN.trim();

    console.log(`--- HANDSHAKE START FOR: [${userEmail}] ---`);
    
    // STEP 2: MANUALLY GET PERMISSION FROM GOOGLE
    const OAuth2 = google.auth.OAuth2;
    const oauthClient = new OAuth2(
        clientID,
        clientSecret,
        "https://developers.google.com/oauthplayground"
    );
    oauthClient.setCredentials({ refresh_token: refreshToken });

    // This line will fail LOUDLY if the keys are wrong
    const accessToken = await oauthClient.getAccessToken();
    console.log("✅ Handshake Success!");

    // STEP 3: SETUP NODEMAILER WITH VERBOSE LOGGING
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        type: 'OAuth2',
        user: userEmail,
        clientId: clientID,
        clientSecret: clientSecret,
        refreshToken: refreshToken,
        accessToken: accessToken.token
      },
      debug: true, // Show me the conversation!
      logger: true // Log it to the terminal!
    });

    const mailOptions = {
      from: userEmail,
      to: recipientEmail,
      subject: `Application for ${jobTitle} at ${companyName}`,
      text: `Hello,\n\nI am applying for the ${jobTitle} position at ${companyName}.\nPlease find my resume attached.\n\nBest regards.`,
      attachments: [{ filename: resumeFile.originalname, path: resumeFile.path }]
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Email Sent!");

    fs.unlinkSync(resumeFile.path);
    res.json({ success: true, message: "Application sent successfully!" });

  } catch (error) {
    console.error("--- DEBUG ERROR ---");
    console.error(error.message || error);
    console.error("-------------------");
    res.status(500).json({ error: "Gmail Error. See Terminal." });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Mentor Server live at http://localhost:${PORT}`);
});
