let jobs = JSON.parse(localStorage.getItem("jobs")) || [
{
id:1,
title:"Software Engineer",
company:"Google",
location:"Bangalore, India",
salary:12,
experience:"2-4 Years",
description:"We are looking for a passionate Software Engineer to design, develop and maintain scalable applications.",
requirements:["JavaScript","React","Node.js","Problem Solving Skills"],
benefits:["Health Insurance","Flexible Work Hours","Bonus","Paid Leaves"]
},
{
id:2,
title:"Data Scientist",
company:"Microsoft",
location:"Hyderabad, India",
salary:15,
experience:"3-5 Years",
description:"Analyze complex datasets and build ML models to drive business insights.",
requirements:["Python","Machine Learning","SQL","Statistics"],
benefits:["WFH Option","Stock Options","Health Insurance"]
},
{
id:3,
title:"Cloud Engineer",
company:"Amazon",
location:"Chennai, India",
salary:18,
experience:"3+ Years",
description:"Deploy, manage and monitor cloud infrastructure.",
requirements:["AWS","DevOps","Linux","CI/CD"],
benefits:["Annual Bonus","Learning Budget","Flexible Schedule"]
}
];

localStorage.setItem("jobs", JSON.stringify(jobs));
function filterJobs() {
    let searchValue = document.getElementById("searchInput").value.toLowerCase();
    let salaryValue = document.getElementById("salaryFilter").value;
    let jobs = document.querySelectorAll(".job-card");

    jobs.forEach(job => {
        let title = job.getAttribute("data-title").toLowerCase();
        let salary = parseInt(job.getAttribute("data-salary"));

        let matchTitle = title.includes(searchValue);
        let matchSalary = salaryValue === "all" || salary >= parseInt(salaryValue);

        if (matchTitle && matchSalary) {
            job.style.display = "block";
        } else {
            job.style.display = "none";
        }
    });
}
function searchCompany() {
    let input = document.getElementById("companySearch").value.toLowerCase();
    let cards = document.querySelectorAll(".company-card");

    cards.forEach(card => {
        let name = card.querySelector("h3").innerText.toLowerCase();
        card.style.display = name.includes(input) ? "block" : "none";
    });
}

function openCompany(company) {
    window.location.href = "company-details.html?name=" + company;
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
function goBack() {
    window.history.back();
}
// SIGNUP FUNCTION
function signup() {
    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields!");
        return;
    }

    const user = { name, email, password };
    localStorage.setItem("careerUser", JSON.stringify(user));

    alert("Account Created Successfully!");
    window.location.href = "login.html";
}

// LOGIN FUNCTION
function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("careerUser"));

    if (!storedUser) {
        alert("No account found! Please signup first.");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid Email or Password!");
    }
}
function loadApplications() {
    const container = document.getElementById("applicationsList");
    const applications = JSON.parse(localStorage.getItem("applications")) || [];

    container.innerHTML = "";

    if (applications.length === 0) {
        container.innerHTML = `
        <div class="empty-state">
            <h3>No Applications Yet 😕</h3>
            <p>Start applying for jobs to see them here.</p>
        </div>
        `;
        return;
    }

    applications.forEach(job => {
        container.innerHTML += `
        <div class="application-card">
            <h3>${job}</h3>
            <span class="status-badge">Under Review</span>
        </div>
        `;
    });
}

