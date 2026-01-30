/* === GLOBAL INITIALIZATION === */
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. PRELOADER LOGIC
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if(preloader) {
            preloader.style.transform = 'translateY(-100%)';
        }
    }, 2000);

    // 2. NAVBAR SCROLL EFFECT
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. LOGO HOVER EFFECT (Updated for Image)
    const logo = document.querySelector('.logo-img');
    if(logo) {
        logo.addEventListener('mouseover', () => {
            logo.style.filter = "drop-shadow(0 0 10px #F5B932)"; // Gold Glow
            logo.style.transition = "0.3s";
        });
        logo.addEventListener('mouseout', () => {
            logo.style.filter = "none";
        });
    }
});


/* === AUTHENTICATION LOGIC === */

function openLogin() {
    const overlay = document.getElementById('auth-overlay');
    overlay.classList.remove('hidden');
    switchAuth('login');
}

function closeAuth() {
    document.getElementById('auth-overlay').classList.add('hidden');
}

function switchAuth(type) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    
    const buttons = document.querySelectorAll('.tab-btn');
    if(type === 'login') buttons[0].classList.add('active');
    else buttons[1].classList.add('active');

    document.querySelectorAll('.auth-view').forEach(view => view.classList.remove('active'));
    document.getElementById(`view-${type}`).classList.add('active');
}

function toggleFields() {
    const category = document.getElementById('member-category').value;
    const licenseField = document.getElementById('license-field');

    if (category === 'mining' || category === 'exploration') {
        licenseField.classList.add('show-field');
    } else {
        licenseField.classList.remove('show-field');
    }
}

// LOGIN HANDLER (The Bridge to the Dashboard)
function handleLogin(e) {
    e.preventDefault(); 
    
    const form = e.target;
    const btn = form.querySelector('button');
    const skeleton = document.getElementById('login-skeleton');
    
    // 1. UI State: Loading
    const originalText = btn.innerHTML;
    btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> AUTHENTICATING...';
    btn.style.opacity = '0.7';
    
    // 2. Hide Form, Show Skeleton (Simulate Data Fetch)
    setTimeout(() => {
        // Hide inputs, show loading skeleton
        Array.from(form.children).forEach(child => {
            if (child.tagName !== 'BUTTON' && !child.classList.contains('skeleton-wrapper')) {
                child.style.display = 'none';
            }
        });
        skeleton.classList.remove('hidden');
    }, 800);

    // 3. Success -> Redirect to Dashboard
    setTimeout(() => {
        closeAuth(); 
        
        const dashboard = document.getElementById('dashboard-section');
        dashboard.classList.remove('hidden'); 
        
        initDashboard(); 
        
        btn.innerHTML = originalText;
        btn.style.opacity = '1';
    }, 2500);
}

// Registration Handler
function handleRegister(e) {
    e.preventDefault();
    alert("Application submitted to GCM Membership Committee for review.");
    closeAuth();
}


/* === DASHBOARD LOGIC & VISUALIZATION === */

function initDashboard() {
    console.log("Dashboard Initialized");

    // 1. ANIMATE PROGRESS RING (The Circle)
    setTimeout(() => {
        const ring = document.getElementById('progress-ring');
        // Calculate circumference: 2 * PI * 70 ≈ 440
        // We want 75% filled -> 440 - (440 * 0.75) = 110 offset
        if(ring) ring.style.strokeDashoffset = '110'; 
        
        // Count up animation for Revenue
        animateValue("revenue-count", 0, 8.2, 2000, "B", "$");
    }, 500);

    // 2. INIT CHART.JS
    initMainChart();

    // 3. INIT 3D TILT EFFECT
    initTiltEffect();
}

function initMainChart() {
    const ctx = document.getElementById('mainDashChart');
    if(!ctx) return;
    
    const context = ctx.getContext('2d');

    // Create Gradient (Gold to Transparent)
    const gradient = context.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, 'rgba(245, 185, 50, 0.4)');
    gradient.addColorStop(1, 'rgba(245, 185, 50, 0)');

    new Chart(context, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'Gold Output',
                    data: [12, 19, 15, 25, 22, 30, 28],
                    borderColor: '#F5B932', 
                    backgroundColor: gradient,
                    borderWidth: 3,
                    tension: 0.4, 
                    pointRadius: 4,
                    pointBackgroundColor: '#1D1D1B',
                    pointBorderColor: '#F5B932',
                    fill: true
                },
                {
                    label: 'Local Content',
                    data: [8, 12, 10, 18, 15, 20, 18],
                    borderColor: '#00f3ff', // Cyan for contrast
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    tension: 0.4,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                y: { 
                    grid: { color: 'rgba(255,255,255,0.05)' },
                    ticks: { color: '#666' }
                },
                x: { 
                    grid: { display: false },
                    ticks: { color: '#666' }
                }
            },
            interaction: {
                mode: 'index',
                intersect: false,
            }
        }
    });
}

// === THE 3D TILT PHYSICS (Interactive Cards) ===
function initTiltEffect() {
    const cards = document.querySelectorAll('.tilt-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Invert Y
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
        });
    });
}

// Number Counter Animation Helper
function animateValue(id, start, end, duration, suffix = "", prefix = "") {
    const obj = document.getElementById(id);
    if(!obj) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        let val = (progress * (end - start) + start).toFixed(1);
        obj.innerHTML = `${prefix}${val}${suffix}`;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Logout Function
function logout() {
    if(confirm("Secure Logout: Terminate Session?")) {
        location.reload(); 
    }
}