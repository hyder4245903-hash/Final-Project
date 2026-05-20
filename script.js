// ==================== NEW AUTHENTICATION LOGIC ====================
const registerForm = document.getElementById('registerForm');
const loginForm = document.getElementById('loginForm');

if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        if (this.checkValidity()) {
            // User ka data temporary save karna (Mock Database)
            const userData = {
                userId: document.getElementById('regId').value,
                email: document.getElementById('regEmail').value,
                pass: document.getElementById('regPass').value,
                category: document.getElementById('regCategory').value
            };
            localStorage.setItem('registeredUser', JSON.stringify(userData));
            
            document.getElementById('regSuccess').classList.remove('d-none');
            this.reset();
            this.classList.remove('was-validated');
        } else {
            e.stopPropagation();
        }
        this.classList.add('was-validated');
    });
}

if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const loginUser = document.getElementById('loginUser').value;
        const loginPass = document.getElementById('loginPass').value;
        const savedUser = JSON.parse(localStorage.getItem('registeredUser'));

        const logSuccess = document.getElementById('loginSuccess');
        const logError = document.getElementById('loginError');

        if (this.checkValidity()) {
            // Check karna ke user registered hai ya nahi
            if (savedUser && (loginUser === savedUser.userId || loginUser === savedUser.email) && loginPass === savedUser.pass) {
                logSuccess.innerText = `Welcome back! Your registered category is: ${savedUser.category}`;
                logSuccess.classList.remove('d-none');
                logError.classList.add('d-none');
                this.reset();
                this.classList.remove('was-validated');
                
                // 2 seconds baad index page par bejh dena (Optional)
                setTimeout(() => { window.location.href = 'index.html'; }, 2500);
            } else {
                logError.classList.remove('d-none');
                logSuccess.classList.add('d-none');
            }
        } else {
            e.stopPropagation();
        }
        this.classList.add('was-validated');
    });
}
// ==================================================================


// Mock Data (JSON-like array) [cite: 29]
const reports = [
    { id: 1, cat: 'Infrastructure', loc: 'Main Road', status: 'Pending' },
    { id: 2, cat: 'Sanitation', loc: 'Block B Area', status: 'Resolved' },
    { id: 3, cat: 'Utilities', loc: 'Street 4, Sector 1', status: 'In Progress' }
];

// Form Validation Logic [cite: 30, 39]
const reportForm = document.getElementById('reportForm');
if (reportForm) {
    reportForm.addEventListener('submit', function(e) {
        if (!this.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        } else {
            e.preventDefault();
            document.getElementById('msg').classList.remove('d-none');
            this.reset();
            this.classList.remove('was-validated');
        }
        this.classList.add('was-validated');
    });
}

// Rendering Tracker Data [cite: 41]
function renderTracker(filter = 'all') {
    const grid = document.getElementById('trackerGrid');
    if (!grid) return;

    grid.innerHTML = '';
    const filteredData = filter === 'all' ? reports : reports.filter(r => r.status === filter);

    filteredData.forEach(item => {
        const badgeColor = item.status === 'Resolved' ? 'bg-success' : (item.status === 'In Progress' ? 'bg-info' : 'bg-warning');
        grid.innerHTML += `
            <div class="col-md-4">
                <div class="card h-100 border-0 shadow-sm">
                    <div class="card-body">
                        <span class="badge ${badgeColor} mb-2">${item.status}</span>
                        <h5 class="card-title">${item.cat}</h5>
                        <p class="card-text text-muted small">${item.loc}</p>
                        <button class="btn btn-sm btn-outline-primary">View Details</button>
                    </div>
                </div>
            </div>
        `;
    });
}

// Initial Load and Filter Event
document.getElementById('statusFilter')?.addEventListener('change', (e) => {
    renderTracker(e.target.value);
});

renderTracker();