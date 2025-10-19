// --- DATA ---
const jobTitles = [
  "UI/UX Designer", "Frontend Developer", "Backend Engineer",
  "Product Manager", "Data Scientist", "DevOps Engineer",
  "Full Stack Developer", "Mobile Developer", "QA Engineer",
  "Product Designer", "User Experience Designer", "UI Developer",
  "User Interface Designer", "Sr. Product Designer"
];

const companies = [
  "Google", "Apple", "Microsoft", "Amazon", "Netflix",
  "Facebook", "Twitter", "Uber", "Airbnb", "Spotify",
  "Adobe", "Slack", "Zoom", "Stripe", "Shopify",
  "Tesla", "Meta", "Instagram", "WhatsApp", "LinkedIn"
];

const locations = [
  "Remote", "New York", "San Francisco", "Austin, TX",
  "London, UK", "Berlim", "Toronto", "Boston, MA",
  "Seattle, WA", "Chicago", "Londontowne"
];

const jobTypes = ["Full-Time", "Part Time", "Contract", "Internship", "Training Jobs"];
const experienceLevels = ["Junior", "Mid Level", "Senior", "Entry Level", "Student Level"];

// --- KEYWORDS / SKILLS ---
const jobSkills = {
  "UI/UX Designer": ["Wireframing", "Prototyping", "User Research", "Design Systems", "UX/UI"],
  "Frontend Developer": ["JavaScript", "React", "Vue", "HTML5", "CSS3", "Responsive Design"],
  "Backend Engineer": ["Node.js", "Python", "Java", "APIs", "Databases", "Microservices"],
  "Product Manager": ["Roadmap Planning", "User Stories", "Market Analysis", "Agile", "Stakeholder Management"],
  "Data Scientist": ["Python", "Machine Learning", "Data Visualization", "Statistics", "Big Data"],
  "DevOps Engineer": ["CI/CD", "Docker", "Kubernetes", "AWS/Azure", "Monitoring", "Infrastructure as Code"],
  "Full Stack Developer": ["Frontend", "Backend", "APIs", "React", "Node.js", "Database"],
  "Mobile Developer": ["iOS", "Android", "Swift", "Kotlin", "React Native", "Mobile Architecture"],
  "QA Engineer": ["Automated Testing", "Manual Testing", "Test Planning", "Defect Tracking", "Frameworks"],
  "default": ["Collaboration", "Problem Solving", "Agile", "Teamwork"]
};

// --- SYSTEM OF CONCISE PROCEDURAL DESCRIPTIONS ---
const descriptionComponents = {
  introductions: [
    "Seeking a talented", "Hiring an innovative", "Looking for a", 
    "Join us as a", "Opportunity for a", "We need a skilled"
  ],
  
  coreResponsibilities: {
    "UI/UX Designer": [
      "to design intuitive user interfaces and engaging experiences",
      "focused on creating seamless user journeys and prototypes",
      "skilled in wireframing, prototyping, and user research",
      "to build design systems and improve product usability"
    ],
    "Frontend Developer": [
      "to build responsive web applications with modern frameworks",
      "skilled in React, Vue, or Angular for scalable solutions",
      "to create pixel-perfect UIs and optimize performance",
      "experienced in JavaScript, HTML5, and CSS3"
    ],
    "Backend Engineer": [
      "to develop robust APIs and scalable server architecture",
      "skilled in Node.js, Python, or Java for backend systems",
      "to build secure and efficient database solutions",
      "experienced in microservices and cloud deployment"
    ],
    "Product Manager": [
      "to define product strategy and lead development teams",
      "skilled in roadmap planning and requirement gathering",
      "to analyze market trends and drive product vision",
      "experienced in agile methodologies and user stories"
    ],
    "Data Scientist": [
      "to build ML models and extract business insights from data",
      "skilled in Python, R, and data visualization tools",
      "to develop predictive algorithms and analytics dashboards",
      "experienced in statistical analysis and big data"
    ],
    "DevOps Engineer": [
      "to automate deployment and manage cloud infrastructure",
      "skilled in CI/CD, Docker, Kubernetes, and AWS/Azure",
      "to ensure system reliability and optimize performance",
      "experienced in infrastructure as code and monitoring"
    ],
    "Full Stack Developer": [
      "to work across frontend and backend technologies",
      "skilled in end-to-end web application development",
      "to architect and deploy full-stack solutions",
      "experienced in both client-side and server-side tech"
    ],
    "Mobile Developer": [
      "to build native iOS/Android applications",
      "skilled in Swift, Kotlin, or React Native",
      "to create performant mobile user experiences",
      "experienced in mobile app architecture and APIs"
    ],
    "QA Engineer": [
      "to ensure product quality through automated testing",
      "skilled in test planning and defect tracking",
      "to develop testing frameworks and processes",
      "experienced in manual and automated testing"
    ],
    "default": [
      "to deliver high-quality solutions in agile teams",
      "skilled in problem-solving and collaborative work",
      "to contribute across the development lifecycle",
      "experienced in modern development practices"
    ]
  },
  
  qualities: [
    "Strong communication skills and team collaboration.",
    "Excellent problem-solving abilities and attention to detail.",
    "Proven track record of successful project delivery.",
    "Ability to thrive in fast-paced environments.",
    "Continuous learner passionate about technology."
  ],
  
  benefits: [
    "Competitive compensation and benefits.",
    "Flexible work and growth opportunities.",
    "Great team culture and work-life balance.",
    "Professional development and mentorship.",
    "Remote flexibility and wellness programs."
  ]
};

// --- SHORT DESCRIPTION GENERATOR ---
function generateJobDescription(jobTitle, company) {
  const intro = getRandomItem(descriptionComponents.introductions);
  const responsibilities = descriptionComponents.coreResponsibilities[jobTitle] || 
                         descriptionComponents.coreResponsibilities.default;
  const responsibility = getRandomItem(responsibilities);
  const quality = getRandomItem(descriptionComponents.qualities);
  const benefit = getRandomItem(descriptionComponents.benefits);
  
  const descriptionVariations = [
    `${intro} ${jobTitle} ${responsibility}`,
    `${intro} ${jobTitle} ${responsibility} ${quality}`,
    `${intro} ${jobTitle} at ${company}. ${responsibility} ${benefit}`,
    `Join ${company} as ${jobTitle}. ${responsibility}`,
    `${jobTitle} role at ${company}. ${responsibility}`
  ];
  
  return getRandomItem(descriptionVariations);
}

// --- UTILITIES ---
const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];
const getRandomNumber = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

// --- GENERATE JOBS ---
function generateRandomJob() {
  const minSalary = getRandomNumber(40, 120);
  const maxSalary = minSalary + getRandomNumber(20, 100);
  const title = getRandomItem(jobTitles);
  const company = getRandomItem(companies);

  return {
    title: title,
    company: company,
    location: getRandomItem(locations),
    type: getRandomItem(jobTypes),
    level: getRandomItem(experienceLevels),
    salary: `$${minSalary}K - $${maxSalary}K`,
    description: generateJobDescription(title, company),
    posted: `${getRandomNumber(1, 30)}d ago`,
    applicants: getRandomNumber(1, 200),
    id: Math.random().toString(36).substr(2, 9)
  };
}

function generateRandomJobs(count = 8) {
  const jobs = Array.from({ length: count }, generateRandomJob);
  return shuffleArray(jobs);
}

// --- PICK RANDOM SKILLS ---
function getRandomSkills(jobTitle, maxCount = 5) {
  const skills = jobSkills[jobTitle] || jobSkills["default"];
  const shuffled = shuffleArray(skills);
  const count = getRandomNumber(2, Math.min(maxCount, skills.length));
  return shuffled.slice(0, count);
}

// --- COMPANY ICONS ---
function createCompanyLogo(company, index) {
  const companyLogos = {
    "Google": `
      <svg viewBox="0 0 24 24" style="background-color: #4285F4">
        <circle cx="12" cy="12" r="10" fill="#4285F4"/>
        <circle cx="12" cy="12" r="8" fill="#34A853"/>
        <circle cx="12" cy="12" r="6" fill="#FBBC05"/>
        <circle cx="12" cy="12" r="4" fill="#EA4335"/>
        <circle cx="12" cy="12" r="2" fill="white"/>
      </svg>
    `,
    "Apple": `
      <svg viewBox="0 0 24 24" style="background-color: #000000">
        <path fill="white" d="M17.05 12.04C17.05 8.35 19.68 6.6 19.78 6.53C18.39 4.61 16.28 4.33 15.61 4.32C13.87 4.11 12.18 5.36 11.27 5.36C10.34 5.36 8.92 4.34 7.5 4.36C5.48 4.38 3.63 5.41 2.62 7.12C0.58 10.63 1.92 15.59 3.94 18.43C4.93 19.76 6.08 21.25 7.5 21.2C8.89 21.15 9.39 20.28 11.1 20.28C12.8 20.28 13.26 21.2 14.71 21.16C16.18 21.13 17.19 19.81 18.15 18.47C19.32 16.94 19.82 15.44 19.85 15.33C19.81 15.32 17.07 14.35 17.05 12.04Z"/>
        <path fill="white" d="M14.74 3.5C15.36 2.7 15.82 1.6 15.67 0.5C14.68 0.55 13.5 1.2 12.84 2.02C12.27 2.73 11.71 3.87 11.87 4.93C12.96 5 14.11 4.3 14.74 3.5Z"/>
      </svg>
    `,
    "Microsoft": `
      <svg viewBox="0 0 24 24" style="background-color: #7FBA00">
        <rect x="2" y="2" width="10" height="10" fill="#F25022"/>
        <rect x="13" y="2" width="10" height="10" fill="#7FBA00"/>
        <rect x="2" y="13" width="10" height="10" fill="#00A4EF"/>
        <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
      </svg>
    `,
    "Amazon": `
      <svg viewBox="0 0 24 24" style="background-color: #FF9900">
        <path fill="white" d="M10.8 15.8L7.2 12.2 5.8 13.6 10.8 18.6 19.8 9.6 18.4 8.2z"/>
        <path fill="white" d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z"/>
      </svg>
    `,
    "Netflix": `
      <svg viewBox="0 0 24 24" style="background-color: #E50914">
        <polygon points="5,3 19,3 19,21 5,21" fill="#E50914"/>
        <polygon points="8,8 16,8 16,16 8,16" fill="white"/>
      </svg>
    `,
    "Facebook": `
      <svg viewBox="0 0 24 24" style="background-color: #1877F2">
        <circle cx="12" cy="12" r="10" fill="#1877F2"/>
        <path fill="white" d="M16 12.5h-3v5.5h-2v-5.5H8v-2h3V8.5c0-1.1.9-2 2-2h2v3h-1.5c-.3 0-.5.2-.5.5V10.5h2.5z"/>
      </svg>
    `,
    "Twitter": `
      <svg viewBox="0 0 24 24" style="background-color: #1DA1F2">
        <path fill="white" d="M23 5.1c-.8.4-1.6.6-2.5.7.9-.5 1.6-1.3 1.9-2.3-.9.5-1.8.9-2.8 1.1-.8-.9-2-1.4-3.3-1.4-2.5 0-4.5 2-4.5 4.5 0 .4 0 .7.1 1-3.7-.2-7-2-9.2-4.7-.4.7-.6 1.5-.6 2.4 0 1.6.8 3 2 3.8-.7 0-1.4-.2-2-.5v.1c0 2.2 1.6 4 3.6 4.4-.4.1-.8.2-1.2.2-.3 0-.6 0-.9-.1.6 2 2.4 3.4 4.5 3.4-1.7 1.3-3.8 2.1-6 2.1-.4 0-.8 0-1.2-.1 2 1.3 4.4 2 6.9 2 8.3 0 12.8-6.9 12.8-12.8 0-.2 0-.4 0-.6.9-.6 1.6-1.4 2.2-2.3z"/>
      </svg>
    `,
    "Uber": `
      <svg viewBox="0 0 24 24" style="background-color: #000000">
        <rect x="4" y="4" width="16" height="16" rx="2" fill="white"/>
        <circle cx="12" cy="12" r="5" fill="black"/>
        <circle cx="12" cy="12" r="3" fill="white"/>
      </svg>
    `,
    "Airbnb": `
      <svg viewBox="0 0 24 24" style="background-color: #FF5A5F">
        <path fill="white" d="M12 2C8.1 2 5 5.1 5 9c0 5.3 7 13 7 13s7-7.7 7-13c0-3.9-3.1-7-7-7zm0 9.5c-1.4 0-2.5-1.1-2.5-2.5s1.1-2.5 2.5-2.5 2.5 1.1 2.5 2.5-1.1 2.5-2.5 2.5z"/>
      </svg>
    `,
    "Spotify": `
      <svg viewBox="0 0 24 24" style="background-color: #1DB954">
        <circle cx="12" cy="12" r="11" fill="#1DB954"/>
        <circle cx="8" cy="12" r="2" fill="white"/>
        <circle cx="12" cy="12" r="2" fill="white"/>
        <circle cx="16" cy="12" r="2" fill="white"/>
      </svg>
    `,
    "Adobe": `
      <svg viewBox="0 0 24 24" style="background-color: #FF0000">
        <polygon points="3,3 21,3 21,21 3,21" fill="#FF0000"/>
        <polygon points="7,7 17,7 17,17 7,17" fill="white"/>
        <polygon points="9,9 15,9 15,15 9,15" fill="#FF0000"/>
      </svg>
    `,
    "Slack": `
      <svg viewBox="0 0 24 24" style="background-color: #4A154B">
        <circle cx="6" cy="12" r="2" fill="#E01E5A"/>
        <circle cx="12" cy="12" r="2" fill="#36C5F0"/>
        <circle cx="18" cy="12" r="2" fill="#2EB67D"/>
        <circle cx="12" cy="6" r="2" fill="#ECB22E"/>
        <circle cx="12" cy="18" r="2" fill="#E01E5A"/>
      </svg>
    `,
    "Zoom": `
      <svg viewBox="0 0 24 24" style="background-color: #2D8CFF">
        <circle cx="12" cy="12" r="10" fill="#2D8CFF"/>
        <circle cx="12" cy="12" r="6" fill="white"/>
        <circle cx="12" cy="12" r="3" fill="#2D8CFF"/>
      </svg>
    `,
    "Stripe": `
      <svg viewBox="0 0 24 24" style="background-color: #635BFF">
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#635BFF"/>
        <rect x="8" y="8" width="8" height="8" rx="1" fill="white"/>
      </svg>
    `,
    "Shopify": `
      <svg viewBox="0 0 24 24" style="background-color: #96BF48">
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#96BF48"/>
        <path fill="white" d="M8 8h8v8H8z"/>
        <circle cx="10" cy="10" r="1" fill="#96BF48"/>
        <circle cx="14" cy="10" r="1" fill="#96BF48"/>
      </svg>
    `,
    "Tesla": `
      <svg viewBox="0 0 24 24" style="background-color: #E82127">
        <path fill="white" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    `,
    "Meta": `
      <svg viewBox="0 0 24 24" style="background-color: #0668E1">
        <circle cx="12" cy="12" r="10" fill="#0668E1"/>
        <circle cx="9" cy="12" r="2" fill="white"/>
        <circle cx="15" cy="12" r="2" fill="white"/>
        <path fill="white" d="M12 18c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4z"/>
      </svg>
    `,
    "Instagram": `
      <svg viewBox="0 0 24 24" style="background-color: #E4405F">
        <rect x="4" y="4" width="16" height="16" rx="4" fill="#E4405F"/>
        <circle cx="12" cy="12" r="4" fill="white"/>
        <circle cx="16" cy="8" r="1" fill="white"/>
      </svg>
    `,
    "WhatsApp": `
      <svg viewBox="0 0 24 24" style="background-color: #25D366">
        <circle cx="12" cy="12" r="10" fill="#25D366"/>
        <path fill="white" d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4-4-1.8-4-4z"/>
        <circle cx="10" cy="12" r="1" fill="#25D366"/>
        <circle cx="14" cy="12" r="1" fill="#25D366"/>
      </svg>
    `,
    "LinkedIn": `
      <svg viewBox="0 0 24 24" style="background-color: #0A66C2">
        <rect x="4" y="4" width="16" height="16" rx="2" fill="#0A66C2"/>
        <rect x="8" y="8" width="2" height="6" fill="white"/>
        <circle cx="9" cy="7" r="1" fill="white"/>
        <path fill="white" d="M12 8h2v6h-2zM14 8h2v3h-2z"/>
      </svg>
    `
  };


  return companyLogos[company] || `
    <svg viewBox="0 0 24 24" style="background-color: #2e2882">
      <rect x="4" y="4" width="16" height="16" rx="3" fill="white"/>
      <path d="M8 8h8M8 12h8M8 16h5" stroke="#2e2882" stroke-width="2"/>
    </svg>
  `;
}

// --- CARD RENDERING ---
function createJobCard(job, index) {
  const skillButtons = getRandomSkills(job.title)
    .map(skill => `<button class="search-buttons detail-button">${skill}</button>`)
    .join("");

  return `
    <div class="job-card" data-index="${index}" data-job-id="${job.id}">
      <div class="job-card-header">
        ${createCompanyLogo(job.company, index)}
        <div class="menu-dot"></div>
      </div>
      <div class="job-card-title">${job.title}</div>
      <div class="job-card-subtitle">${job.company}</div>
      
      <div class="job-card-meta">
        <div class="job-meta-item">
          <i class="fa-regular fa-clock"></i>
          <span>${job.level}</span>
        </div>
        <div class="job-meta-item">
          <i class="fa-solid fa-briefcase"></i>
          <span>${job.type}</span>
        </div>
        <div class="job-meta-item">
          <i class="fa-solid fa-location-dot"></i>  
          <span>${job.location}</span>
        </div>
      </div>

      <div class="job-card-description">${job.description}</div>

      <div class="job-detail-buttons">
        ${skillButtons}
      </div>

      <div class="job-card-buttons">
        <button class="search-buttons card-buttons">Apply Now</button>
        <button class="search-buttons card-buttons-msg">Messages</button>
      </div>
    </div>
  `;
}

// --- JOBS UPDATE ---
function updateJobsSection() {
  const jobCardsContainer = document.querySelector('.job-cards');
  const searchedShow = document.querySelector('.searched-show');
  
  const randomJobs = generateRandomJobs(8);
  
  jobCardsContainer.innerHTML = randomJobs.map(createJobCard).join('');
  searchedShow.textContent = `Showing ${getRandomNumber(30, 80)} Jobs`;

  attachJobCardListeners();
  console.log('Jobs gerados com logos de empresas:', randomJobs.map(job => job.company));
}

// --- INTERACTION LISTENERS ---
function attachJobCardListeners() {
  const jobCards = document.querySelectorAll(".job-card");
  const wrapper = document.querySelector(".wrapper");
  const jobDetailTitle = document.querySelector(".job-explain-content .job-card-title");
  const jobBg = document.querySelector(".job-bg");
  const jobLogos = document.querySelector(".job-logos");
  const logoHome = document.querySelector(".logo");

  jobCards.forEach(card => {
    card.addEventListener("click", () => {
      const number = getRandomNumber(1, 10);
      const bgUrl = `https://unsplash.it/640/425?image=${number}`;
      const svgLogo = card.querySelector("svg");
      jobBg.src = bgUrl;
      jobBg.style.background = svgLogo.style.backgroundColor;
      jobDetailTitle.textContent = card.querySelector(".job-card-title").textContent;
      jobLogos.innerHTML = svgLogo.outerHTML;
      wrapper.classList.add("detail-page");
      wrapper.scrollTop = 0;
    });
  });

  logoHome.addEventListener("click", () => {
    wrapper.classList.remove("detail-page");
    wrapper.scrollTop = 0;
  });
}

// --- UI EVENTS ---
function setupUIEvents() {
  const wrapper = document.querySelector(".wrapper");
  const header = document.querySelector(".header");
  const toggleButton = document.querySelector(".dark-light");

  wrapper.addEventListener("scroll", (e) => {
    e.target.scrollTop > 30
      ? header.classList.add("header-shadow")
      : header.classList.remove("header-shadow");
  });

  toggleButton.addEventListener("click", () => document.body.classList.toggle("dark-mode"));
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  updateJobsSection();
  setupUIEvents();

  document.querySelectorAll('.job-style').forEach(cb =>
    cb.addEventListener('change', () => setTimeout(updateJobsSection, 300))
  );

  document.querySelector('.search-button')?.addEventListener('click', updateJobsSection);

  document.querySelectorAll('.search.item').forEach(item =>
    item.addEventListener('click', () => item.remove())
  );

  document.querySelector('.search-buttons')?.addEventListener('click', () =>
    alert('Job alert created successfully!')
  );
});