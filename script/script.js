



let currentTab = "all";

// jobs data
let jobs = [
    {
        id: 1,
        company: "TechNova Solutions",
        position: "Frontend Developer",
        location: "Remote",
        type: "Full-time",
        salary: "$70,000 - $90,000",
        description: "Build responsive user interfaces for web applications.",
        status: "all"
    },
    {
        id: 2,
        company: "DataBridge Analytics",
        position: "Data Analyst",
        location: "New York",
        type: "Full-time",
        salary: "$65,000 - $85,000",
        description: "Analyze business data and generate reports.",
        status: "all"
    },
    {
        id: 3,
        company: "CloudNet Systems",
        position: "Backend Engineer",
        location: "San Francisco",
        type: "Full-time",
        salary: "$95,000 - $120,000",
        description: "Develop scalable server-side applications.",
        status: "all"
    },
    {
        id: 4,
        company: "Creative Pulse",
        position: "UI Designer",
        location: "Los Angeles",
        type: "Contract",
        salary: "$50/hr",
        description: "Design clean and user-friendly interfaces.",
        status: "all"
    },
    {
        id: 5,
        company: "FinEdge Corp",
        position: "Software Engineer",
        location: "Chicago",
        type: "Full-time",
        salary: "$80,000 - $100,000",
        description: "Develop fintech solutions.",
        status: "all"
    },
    {
        id: 6,
        company: "HealthSync",
        position: "AI Engineer",
        location: "Boston",
        type: "Full-time",
        salary: "$110,000 - $140,000",
        description: "Build AI models for healthcare systems.",
        status: "all"
    },
    {
        id: 7,
        company: "EduCore Labs",
        position: "Full Stack Developer",
        location: "Austin",
        type: "Full-time",
        salary: "$85,000 - $105,000",
        description: "Develop education platforms.",
        status: "all"
    },
    {
        id: 8,
        company: "SecureWave",
        position: "Security Analyst",
        location: "Seattle",
        type: "Full-time",
        salary: "$75,000 - $95,000",
        description: "Monitor cybersecurity systems.",
        status: "all"
    }
];


// show jobs
function renderJobs() {

    let container = document.getElementById("jobsContainer");
    let noJobs = document.getElementById("noJobs");

    container.innerHTML = "";

    let filteredJobs;

    if (currentTab === "all") {
        filteredJobs = jobs; 
    } else {
        filteredJobs = jobs.filter(function(job) {
            return job.status === currentTab;
        });
    }

    document.getElementById("tabCount").innerText = filteredJobs.length + " Jobs";

    if (filteredJobs.length === 0) {
        noJobs.classList.remove("hidden");
    } else {
        noJobs.classList.add("hidden");
    }

    filteredJobs.forEach(function(job) {

        let badge = "";

        if (job.status === "interview") {
            badge = `<span class="badge badge-success badge-outline">Interview</span>`;
        }

        if (job.status === "rejected") {
            badge = `<span class="badge badge-error badge-outline">Rejected</span>`;
        }

        let card = document.createElement("div");
        card.className = "card bg-base-200 shadow p-5";

        card.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="font-bold">${job.company}</h3>
                    
                </div>



                <button onclick="deleteJob(${job.id})" class="text-error">
                    <i class="fa-regular fa-trash-can"></i>
                </button>
            </div>

            <p class="font-semibold text-neutral/50 mt-2">${job.position}</p>
            <p class="text-sm mt-2 text-neutral/50">${job.location} • ${job.type} • ${job.salary}</p>
            <div class="mt-2">${badge}</div>
            <p class="text-sm mt-2 text-neutral/50">${job.description}</p>



            <div class="mt-4 flex gap-2">
                <button onclick="setStatus(${job.id}, 'interview')" class="btn btn-success btn-outline btn-sm">
                    Interview
                </button>

                <button onclick="setStatus(${job.id}, 'rejected')" class="btn btn-error btn-outline btn-sm">
                    Rejected
                </button>
            </div>
        `;

        container.appendChild(card);
    });

    updateDashboard();
}


// set status
function setStatus(id, newStatus) {

    let job = jobs.find(function(item) {
        return item.id === id;
    });

    job.status = newStatus;

    

    renderJobs();
}


// delete job
function deleteJob(id) {

    jobs = jobs.filter(function(job) {
        return job.id !== id;
    });

    renderJobs();
}


// update dashboard
function updateDashboard() {

    document.getElementById("totalCount").innerText = jobs.length;

    let interviewCount = jobs.filter(function(job) {
        return job.status === "interview";
    }).length;

    let rejectedCount = jobs.filter(function(job) {
        return job.status === "rejected";
    }).length;

    document.getElementById("interviewCount").innerText = interviewCount;
    document.getElementById("rejectedCount").innerText = rejectedCount;
}


// tab buttons
document.getElementById("allTab").addEventListener("click", function() {
    currentTab = "all";
    activateCorrectTab();
    renderJobs();
});

document.getElementById("interviewTab").addEventListener("click", function() {
    currentTab = "interview";
    activateCorrectTab();
    renderJobs();
});

document.getElementById("rejectedTab").addEventListener("click", function() {
    currentTab = "rejected";
    activateCorrectTab();
    renderJobs();
});


// make tab blue
function activateCorrectTab() {

    // select all tab buttons
    let buttons = document.querySelectorAll(".tab-btn");

    // remove blue style from all
    buttons.forEach(function(btn) {
        btn.classList.remove("bg-blue-600", "text-white");
        btn.classList.add("bg-gray-200");
    });

    // add blue style to active one
    if (currentTab === "all") {
        document.getElementById("allTab").classList.remove("bg-gray-200");
        document.getElementById("allTab").classList.add("bg-blue-600", "text-white");
    }

    if (currentTab === "interview") {
        document.getElementById("interviewTab").classList.remove("bg-gray-200");
        document.getElementById("interviewTab").classList.add("bg-blue-600", "text-white");
    }

    if (currentTab === "rejected") {
        document.getElementById("rejectedTab").classList.remove("bg-gray-200");
        document.getElementById("rejectedTab").classList.add("bg-blue-600", "text-white");
    }
}
// first load
renderJobs();