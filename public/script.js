// 1. SELECT DOM ELEMENTS
// We grab the HTML elements we need so we can control them
const searchBtn = document.getElementById('search-btn');
const keywordInput = document.getElementById('keyword');
const locationFilter = document.getElementById('location-filter');
const jobList = document.getElementById('job-list');
const loader = document.getElementById('loader');

const applyModal = document.getElementById('apply-modal');
const closeModal = document.getElementById('close-modal');
const applicationForm = document.getElementById('application-form');
const statusMsg = document.getElementById('status-msg');

// 2. STATE (Data we need to remember)
let allFetchedJobs = []; // We store everything here for filtering
let currentSelectedJob = null;

// 3. SEARCH LOGIC
searchBtn.addEventListener('click', async () => {
    const keyword = keywordInput.value.trim();
    if (!keyword) return alert("Please enter a keyword first!");

    // Show loading state
    loader.classList.remove('hidden');
    jobList.innerHTML = '';
    locationFilter.value = ''; // Reset filter on new search

    try {
        // We call our OWN backend API
        const response = await fetch(`/api/jobs?keyword=${encodeURIComponent(keyword)}`);
        const jobs = await response.json();

        allFetchedJobs = jobs; // Save the full list!
        loader.classList.add('hidden');
        renderJobs(jobs);
    } catch (err) {
        loader.innerText = "Error searching jobs. Try again.";
    }
});

// 4. LIVE FILTER LOGIC
// This runs EVERY time you type a letter in the filter box
locationFilter.addEventListener('input', (e) => {
    const filterText = e.target.value.toLowerCase();
    
    // Filter the jobs based on the location text
    const filtered = allFetchedJobs.filter(job => {
        const jobLoc = (job.location || 'Remote').toLowerCase();
        return jobLoc.includes(filterText);
    });

    renderJobs(filtered);
});

// 4. RENDER JOBS TO THE SCREEN
function renderJobs(jobs) {
    if (!jobs || jobs.length === 0) {
        jobList.innerHTML = `<p class="glass-card" style="text-align:center">No jobs found. Try "Java" or "React".</p>`;
        return;
    }

    // We removed the slice(0, 10) to show the full list of "100s" of jobs!
    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = 'job-card glass-card';
        card.innerHTML = `
            <div class="job-info">
                <h3>${job.title}</h3>
                <p>📍 ${job.location || 'Remote'} | 🏢 ${job.company_name}</p>
            </div>
            <button class="apply-btn-trigger">Apply Now</button>
        `;

        // When "Apply Now" is clicked, open the popup (Modal)
        card.querySelector('.apply-btn-trigger').addEventListener('click', () => {
            currentSelectedJob = job;
            openModal(job);
        });

        jobList.appendChild(card);
    });
}

// 5. MODAL LOGIC
function openModal(job) {
    document.getElementById('target-title').innerText = job.title;
    document.getElementById('target-company').innerText = `at ${job.company_name}`;
    applyModal.classList.remove('hidden');
    statusMsg.innerText = '';
}

closeModal.addEventListener('click', () => {
    applyModal.classList.add('hidden');
});

// 6. APPLICATION SUBMISSION (Sending the Email)
applicationForm.addEventListener('submit', async (e) => {
    e.preventDefault(); // Stop page from refreshing!

    const recipient = document.getElementById('recipient').value;
    const resumeFile = document.getElementById('resume').files[0];

    // Validate inputs
    if (!recipient || !resumeFile) return alert("Please fill all fields!");
    
    // Validate File Type (Only PDF or DOCX)
    const fileName = resumeFile.name.toLowerCase();
    if (!fileName.endsWith('.pdf') && !fileName.endsWith('.docx')) {
        return alert("Only PDF or DOCX files please!");
    }

    // Prepare data to send (Multi-part for file upload)
    const formData = new FormData();
    formData.append('recipientEmail', recipient);
    formData.append('resume', resumeFile);
    formData.append('jobTitle', currentSelectedJob.title);
    formData.append('companyName', currentSelectedJob.company_name);

    statusMsg.innerText = "📤 Sending application via Gmail API...";
    statusMsg.style.color = "var(--accent)";

    try {
        const response = await fetch('/api/apply', {
            method: 'POST',
            body: formData // No Headers needed, FormData handles it automatically
        });

        const result = await response.json();

        if (result.success) {
            statusMsg.innerText = "✅ Success! Check your Gmail Sent folder.";
            statusMsg.style.color = "#4ade80";
            applicationForm.reset();
            // Automatically close modal after 3 seconds on success
            setTimeout(() => {
                 applyModal.classList.add('hidden');
            }, 3000);
        } else {
            statusMsg.innerText = "❌ Error: " + result.error;
            statusMsg.style.color = "#f87171";
        }
    } catch (err) {
        statusMsg.innerText = "❌ Network error. Is the server running?";
        statusMsg.style.color = "#f87171";
    }
});
