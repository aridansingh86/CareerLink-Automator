---
name: careerlink-automator
description: Find remote job opportunities, analyze job descriptions against a candidate's profile, prepare personalized job applications, and assist with sending applications via Gmail. Use when searching for remote jobs, matching skills to job requirements, drafting application emails, or automating job application workflows.
---

# CareerLink Automator

CareerLink Automator helps job seekers discover remote jobs and streamline the job application process. It fetches job listings, helps identify suitable roles, and prepares applications with resumes and personalized emails.

## Capabilities

- Fetch remote job listings from the Remotive API.
- Filter jobs based on role, skills, keywords, and preferences.
- Review job descriptions and assess candidate suitability.
- Prepare personalized application emails.
- Attach the candidate's resume to application emails.
- Send emails through Gmail integration using Nodemailer.
- Reduce repetitive manual effort in job searching and applications.

## Workflow

### 1. Understand the user's preferences

Ask for or use the available information:

- Target job role
- Skills and technologies
- Experience level
- Preferred job type
- Resume
- Relevant projects
- Job search preferences

### 2. Find suitable jobs

Fetch job listings using the Remotive API.

Prioritize jobs based on:
- Relevance to the candidate's skills
- Job title
- Required technologies
- Experience requirements
- Description of responsibilities
- Eligibility and location restrictions

Do not invent job listings or company details.

### 3. Evaluate job suitability

Compare the candidate's profile with the job description.

Identify:
- Matching skills
- Missing requirements
- Relevant projects
- Experience compatibility

Provide a concise explanation of why the job is a good or poor match.

### 4. Prepare the application

For suitable jobs:

- Draft a personalized email.
- Mention relevant skills and projects.
- Keep the message professional and concise.
- Use the candidate's actual qualifications.
- Attach the correct resume.

Never invent degrees, experience, skills, internships, or achievements.

### 5. Send the application

Use the Gmail/Nodemailer integration to send the application if the necessary configuration is available.

Before sending, show the user:
- Company name
- Job title
- Recipient email
- Email subject
- Email body
- Resume attachment

Obtain the user's approval before sending any application email.

### 6. Track the application

Where tracking functionality is available, record:

- Company
- Job title
- Job listing URL
- Application date
- Recipient
- Application status

Suggested statuses:
- Saved
- Ready to Apply
- Applied
- Rejected
- Interview
- Offer

## Safety and Privacy

- Never send applications without user approval.
- Never fabricate candidate information.
- Never expose Gmail credentials, OAuth tokens, API keys, or environment variables.
- Do not send duplicate applications to the same role.
- Respect job platform policies and rate limits.
- Only use personal information and resumes with the user's permission.
- Never claim an application was sent unless sending was confirmed successful.

## Expected Outcome

Help users spend less time searching and applying manually by making remote job discovery, job matching, email preparation, and application submission faster and more organized.
