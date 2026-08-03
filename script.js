/**
 * ==========================================================================
 * GIGFLOW NATIVE PLATFORM CLIENT BEHAVIOR ENGINE
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    initializeCoreMicroInteractions();
    initializeLiveMetricsCounter();
    initializeInteractiveFilters();
});

/**
 * Hardware-Accelerated 3D Parallax Mouse Tracking Card Effect
 */
function initializeCoreMicroInteractions() {
    const card3D = document.querySelector('.interactive-card-3d');
    if (!card3D) return;

    const frameContainer = document.querySelector('.hero-canvas-3d');
    
    frameContainer.addEventListener('mousemove', (e) => {
        const rect = frameContainer.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        
        // Calculate normalized rotation mapping matrix values (-15deg to +15deg)
        const rotateX = -1 * (((mouseY / rect.height) * 30) - 15);
        const rotateY = ((mouseX / rect.width) * 30) - 15;
        
        card3D.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        card3D.style.animation = 'none';
    });

    frameContainer.addEventListener('mouseleave', () => {
        card3D.style.transform = `rotateX(10deg) rotateY(-10deg) scale3d(1, 1, 1)`;
        card3D.style.animation = 'float3D 6s ease-in-out infinite';
    });
}

/**
 * Non-Blocking Decimal Counting Animation Pipeline
 */
function initializeLiveMetricsCounter() {
    const metricNodes = document.querySelectorAll('.metric-number[data-target]');
    if (metricNodes.length === 0) return;

    const observerOptions = { threshold: 0.1, rootMargin: '0px' };

    const countingObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const targetNode = entry.target;
                const finalTargetVal = parseFloat(targetNode.getAttribute('data-target'));
                const duration = 2000; // Total count duration in ms
                const frameRate = 1000 / 60;
                const totalFrames = Math.round(duration / frameRate);
                let currentFrame = 0;

                const counterInterval = setInterval(() => {
                    currentFrame++;
                    // Ease-out execution formula mapping
                    const progressRatio = currentFrame / totalFrames;
                    const easeOutProgress = 1 - Math.pow(1 - progressRatio, 3);
                    const currentVal = easeOutProgress * finalTargetVal;

                    if (finalTargetVal >= 1000000) {
                        targetNode.textContent = (currentVal / 1000000).toFixed(1) + 'M+';
                    } else if (finalTargetVal >= 1000) {
                        targetNode.textContent = (currentVal / 1000).toFixed(1) + 'K+';
                    } else {
                        targetNode.textContent = Math.floor(currentVal).toString();
                    }

                    if (currentFrame >= totalFrames) {
                        // Ensure layout mirrors exact criteria
                        targetNode.textContent = targetNode.getAttribute('data-display-raw');
                        clearInterval(counterInterval);
                    }
                }, frameRate);

                observer.unobserve(targetNode);
            }
        });
    }, observerOptions);

    metricNodes.forEach(node => countingObserver.observe(node));
}

/**
 * Filter Management State Engine
 */
function initializeInteractiveFilters() {
    const chipNodes = document.querySelectorAll('.category-chip-node');
    const profilesGrid = document.getElementById('freelancerShowcaseGrid');
    if (!chipNodes.length || !profilesGrid) return;

    // Database Mock Matrix Configuration
    const talentDataset = [
        { name: 'Arjun Mehta', title: 'Full-Stack Developer', rating: '4.9', reviews: '312', rate: '$85', skills: ['React', 'Node.js', 'AWS'], cat: 'web-dev' },
        { name: 'Sarah Chen', title: 'UI/UX Lead Architect', rating: '5.0', reviews: '187', rate: '$70', skills: ['Figma', 'Prototyping', 'Motion'], cat: 'design' },
        { name: 'Marcus Reid', title: 'Senior Data Scientist', rating: '4.8', reviews: '243', rate: '$95', skills: ['Python', 'ML', 'SQL'], cat: 'data' },
        { name: 'Priya Nair', title: 'Mobile Developer', rating: '4.9', reviews: '156', rate: '$80', skills: ['Flutter', 'Swift', 'Kotlin'], cat: 'mobile' }
    ];

    chipNodes.forEach(chip => {
        chip.addEventListener('click', () => {
            chipNodes.forEach(node => node.classList.remove('active'));
            chip.classList.add('active');

            const criteriaFilter = chip.getAttribute('data-filter');
            
            // Apply fluid viewport transform exit transitions
            profilesGrid.style.opacity = '0';
            profilesGrid.style.transform = 'translateY(10px)';
            profilesGrid.style.transition = 'all 0.3s ease-in-out';

            setTimeout(() => {
                profilesGrid.innerHTML = '';
                
                const filteredOutput = criteriaFilter === 'all' 
                    ? talentDataset 
                    : talentDataset.filter(item => item.cat === criteriaFilter);

                if(filteredOutput.length === 0) {
                    profilesGrid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; color:var(--text-muted); padding:40px;">No expert match profiles found in this selection segment.</div>`;
                } else {
                    filteredOutput.forEach(profile => {
                        const profileCardHtml = `
                            <div class="profile-card-pod" style="animation: slideInUp 0.5s ease forward;">
                                <div class="card-top-identity">
                                    <div class="avatar-mock">${profile.name.split(' ').map(n => n[0]).join('')}</div>
                                    <div class="identity-meta">
                                        <h4>${profile.name}</h4>
                                        <p>${profile.title}</p>
                                    </div>
                                </div>
                                <div class="rating-row">
                                    ★ ${profile.rating} <span>(${profile.reviews} reviews)</span>
                                </div>
                                <div class="skill-pill-stack">
                                    ${profile.skills.map(s => `<span class="skill-micro-badge">${s}</span>`).join('')}
                                </div>
                                <div class="card-action-footer">
                                    <div class="rate-display">${profile.rate}<span>/hr</span></div>
                                    <button class="btn btn-secondary" style="padding: 8px 16px; font-size:13px;" onclick="window.location.href='login.html'">Hire</button>
                                </div>
                            </div>
                        `;
                        profilesGrid.insertAdjacentHTML('beforeend', profileCardHtml);
                    });
                }
                profilesGrid.style.opacity = '1';
                profilesGrid.style.transform = 'translateY(0)';
            }, 300);
        });
    });
}

async function handleAuthPipelineSubmission(event, destinationUrl) {

    event.preventDefault();

    const form = event.target;

    const fullName =
        form.querySelector('input[type="text"]')?.value || "";

    const email =
        form.querySelector('input[type="email"]').value;

    const password =
        form.querySelector('input[type="password"]').value;

    const role =
        typeof operationalContextRole !== "undefined"
            ? operationalContextRole
            : "freelancer";

    const submitBtn = form.querySelector("button[type='submit']");

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Creating Account...";

    try {

        const response = await fetch("http://localhost:5000/api/auth/signup", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                fullName,
                email,
                password,
                role

            })

        });

        const data = await response.json();

        if (data.success) {

            alert("Account Created Successfully ✅");

            window.location.href = "login.html";

        } else {

            alert(data.message);

        }

    } catch (err) {

        console.log(err);

        alert("Backend Connection Error");

    }

    submitBtn.disabled = false;

    submitBtn.innerHTML = "Create Account";

}
// ===============================
// LOGIN FUNCTION
// ===============================

async function handleLogin(event) {

    event.preventDefault();

    const form = event.target;

    const email = form.querySelector('input[type="email"]').value.trim();
    const password = form.querySelector('input[type="password"]').value;

    const submitBtn = form.querySelector("button[type='submit']");

    submitBtn.disabled = true;
    submitBtn.innerHTML = "Signing In...";

    try {

        const response = await fetch("http://localhost:5000/api/auth/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        if (data.success) {

            // Save Token
            localStorage.setItem("token", data.token);

            // Save User
            localStorage.setItem("user", JSON.stringify(data.user));

            alert("Login Successful ✅");

            // Redirect according to role
            if (data.user.role === "client") {

                window.location.href = "client-dashboard.html";

            } else if (data.user.role === "admin") {

                window.location.href = "admin-dashboard.html";

            } else {

                window.location.href = "freelancer-dashboard.html";

            }

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.error(error);
        alert("Backend Connection Error");

    }

    submitBtn.disabled = false;
    submitBtn.innerHTML = "Sign in securely";

}
// ====================================
// LOAD USER DATA ON DASHBOARD
// ====================================

function loadUserData() {

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) return;

    // Sidebar Name
    const sidebarName = document.getElementById("sidebarUserName");
    if (sidebarName) {
        sidebarName.innerText = user.fullName;
    }

    // Sidebar Role
    const sidebarRole = document.getElementById("sidebarUserRole");
    if (sidebarRole) {
        sidebarRole.innerText = user.role;
    }

    // Top Right Name
    const topUser = document.getElementById("topUserName");
    if (topUser) {
        topUser.innerText = user.fullName;
    }

    // Profile Image
    const profile = document.getElementById("profileImage");

    if (profile) {

        if (user.profileImage && user.profileImage !== "") {
            profile.src = user.profileImage;
        } else {
            profile.src =
                "https://ui-avatars.com/api/?name=" +
                encodeURIComponent(user.fullName) +
                "&background=ff4b2b&color=fff";
        }

    }

}

document.addEventListener("DOMContentLoaded", loadUserData);
// =====================================
// HOME PAGE LIVE DATA
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    if (document.getElementById("freelancerShowcaseGrid")) {
        loadHomeData();
    }

});

async function loadHomeData() {

    try {

        const res = await fetch("http://localhost:5000/api/home");

        const data = await res.json();

        if (!data.success) return;

        // Metrics
        const metrics = document.querySelectorAll(".metric-number");

        if (metrics.length >= 3) {

            metrics[0].innerText = data.stats.totalFreelancers;
            metrics[1].innerText = data.stats.totalProjects;
            metrics[2].innerText = data.stats.completedProjects;

        }

        // ==========================
        // Freelancers
        // ==========================

        const grid = document.getElementById("freelancerShowcaseGrid");

        grid.innerHTML = "";

        data.freelancers.forEach(user => {

            const initials = user.fullName
                .split(" ")
                .map(x => x[0])
                .join("")
                .toUpperCase();

            const skills = (user.skills || []).slice(0,3);

            grid.innerHTML += `

<div class="profile-card-pod">

    <div class="card-top-identity">

        <div class="avatar-mock">

            ${initials}

        </div>

        <div class="identity-meta">

            <h4>${user.fullName}</h4>

            <p>Freelancer</p>

        </div>

    </div>

    <div class="rating-row">

        ★ 5.0 <span>(Verified)</span>

    </div>

    <div class="skill-pill-stack">

        ${skills.map(skill=>`
        <span class="skill-micro-badge">
            ${skill}
        </span>
        `).join("")}

    </div>

    <div class="card-action-footer">

        <div class="rate-display">
            Available
        </div>

        <button
        class="btn btn-secondary"
        onclick="window.location.href='login.html'">

        Hire

        </button>

    </div>

</div>

`;

        });

        // ==========================
        // Latest Projects
        // ==========================

        const projectBox =
            document.getElementById("latestProjects");

        if (projectBox) {

            projectBox.innerHTML = "";

            data.projects.forEach(project => {

                projectBox.innerHTML += `

<div class="profile-card-pod">

<h3>${project.title}</h3>

<p style="margin:10px 0;">
${project.description}
</p>

<p>
<strong>Budget:</strong>
$${project.budget}
</p>

<p>
<strong>Category:</strong>
${project.category}
</p>

<p>
<strong>Client:</strong>
${project.client.fullName}
</p>

<button
class="btn btn-primary"
onclick="window.location.href='login.html'">

Apply Now

</button>

</div>

`;

            });

        }

    } catch(err){

        console.log(err);

    }

}
// ==============================
// Home Page Live Data
// ==============================

async function loadHomeData() {

    try {

        const res = await fetch("http://localhost:5000/api/home");

        const data = await res.json();

        if (!data.success) return;

        document.getElementById("totalFreelancers").innerText =
            data.stats.totalFreelancers;

        document.getElementById("totalProjects").innerText =
            data.stats.totalProjects;

        document.getElementById("completedProjects").innerText =
            data.stats.completedProjects;

    } catch (err) {

        console.log(err);

    }

}

document.addEventListener("DOMContentLoaded", loadHomeData);
// ===============================
// HOME PAGE DATA
// ===============================

document.addEventListener("DOMContentLoaded", loadHomePage);

async function loadHomePage() {

    if (!window.location.pathname.includes("index.html") &&
        window.location.pathname !== "/") {
        return;
    }

    try {

        const res = await fetch("http://localhost:5000/api/home");

        const data = await res.json();

        if (!data.success) return;

        // =====================
        // Metrics
        // =====================

        document.getElementById("totalFreelancers").innerText =
            data.stats.totalFreelancers;

        document.getElementById("totalProjects").innerText =
            data.stats.totalProjects;

        document.getElementById("completedProjects").innerText =
            data.stats.completedProjects;

        // =====================
        // Freelancers
        // =====================

        const freelancerGrid =
            document.getElementById("freelancerShowcaseGrid");

        freelancerGrid.innerHTML = "";

        data.freelancers.forEach(user => {

            freelancerGrid.innerHTML += `

<div class="profile-card-pod">

<div class="card-top-identity">

<div class="avatar-mock">
${user.fullName.charAt(0)}
</div>

<div class="identity-meta">

<h4>${user.fullName}</h4>

<p>Freelancer</p>

</div>

</div>

<div class="skill-pill-stack">

${(user.skills || []).map(skill => `
<span class="skill-micro-badge">
${skill}
</span>
`).join("")}

</div>

<div class="card-action-footer">

<button
class="btn btn-secondary"
onclick="window.location.href='login.html'">

Hire

</button>

</div>

</div>

`;

        });

        // =====================
        // Latest Projects
        // =====================

        const latest =
            document.getElementById("latestProjects");

        latest.innerHTML = "";

        data.projects.forEach(project => {

            latest.innerHTML += `

<div class="profile-card-pod">

<h3>${project.title}</h3>

<p>${project.description}</p>

<p>
<strong>Budget:</strong>
$${project.budget}
</p>

<p>
<strong>Category:</strong>
${project.category}
</p>

<p>
<strong>Client:</strong>
${project.client.fullName}
</p>

<button
class="btn btn-primary"
onclick="window.location.href='login.html'">

Apply Now

</button>

</div>

`;

        });

    }

    catch(err){

        console.log(err);

    }

}