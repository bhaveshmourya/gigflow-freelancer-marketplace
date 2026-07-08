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

/**
 * Functional Route Guard Emulator Simulation Utility
 */
function handleAuthPipelineSubmission(event, destinationUrl) {
    event.preventDefault();
    const activeForm = event.target;
    const submitBtn = activeForm.querySelector('button[type="submit"]');
    
    if (submitBtn) {
        const nativeOriginalText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="shimmer-loader" style="display:inline-block; animation: shimmer 1s infinite linear;">Verifying Integrity Secure Keys...</span>`;
        
        setTimeout(() => {
            window.location.href = destinationUrl;
        }, 1200);
    }
}