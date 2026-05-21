// ==========================================
// 1. QUIZ START & TABS LOGIC
// ==========================================
function startQuiz(categoryName) {
    window.location.href = "quiz.html?category=" + categoryName;
}

document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelector('.tab.active').classList.remove('active');
        this.classList.add('active');
        const level = this.innerText;
        console.log("Filtering quizzes for level: " + level);
    });
});

// ==========================================
// 2. AUTH MODALS OPEN/CLOSE LOGIC
// ==========================================
function openAuthModal(type) {
    if (type === 'login') document.getElementById('loginModal').style.display = 'flex';
    if (type === 'signup') document.getElementById('signupModal').style.display = 'flex';
}

function closeAuthModal(type) {
    if (type === 'login') {
        document.getElementById('loginModal').style.display = 'none';
        document.getElementById('loginError').style.display = 'none';
        document.getElementById('loginForm').reset();
    }
    if (type === 'signup') {
        document.getElementById('signupModal').style.display = 'none';
        document.getElementById('signupError').style.display = 'none';
        document.getElementById('signupForm').reset();
    }
}

function switchModal(from, to) {
    closeAuthModal(from);
    openAuthModal(to);
}

// ==========================================
// 3. SIGNUP & LOGIN HANDLERS
// ==========================================
function handleSignup(event) {
    event.preventDefault();
    const user = document.getElementById('signupUser').value.trim();
    const pass = document.getElementById('signupPass').value;
    const errorEl = document.getElementById('signupError');

    // यूज़र्स की लिस्ट लोकल स्टोरेज से लाना
    let allUsers = JSON.parse(localStorage.getItem('finance_users')) || {};

    if (allUsers[user]) {
        errorEl.innerText = "Username already exists! Try another one.";
        errorEl.style.display = 'block';
        return;
    }

    // नया यूज़र रजिस्टर करना
    allUsers[user] = pass;
    localStorage.setItem('finance_users', JSON.stringify(allUsers));

    // इस नए यूज़र के लिए खाली क्विज़ स्टेट्स (Stats) भी बना देते हैं
    const defaultStats = {
        banking_scores: [],
        investment_scores: [],
        insurance_scores: [],
        loan_scores: [],
        total_completed: 0
    };
    localStorage.setItem('finance_stats_' + user, JSON.stringify(defaultStats));

    alert("Account created successfully! Please login.");
    switchModal('signup', 'login');
}

function handleLogin(event) {
    event.preventDefault();
    const user = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value;
    const errorEl = document.getElementById('loginError');

    let allUsers = JSON.parse(localStorage.getItem('finance_users')) || {};

    // क्रेडेंशियल्स मैच करना
    if (allUsers[user] && allUsers[user] === pass) {
        localStorage.setItem('finance_current_user', user); // सेशन सेट करना
        closeAuthModal('login');
        loadDashboardStats(); // डैशबोर्ड रीलोड करना नए यूज़र डेटा के साथ
    } else {
        errorEl.innerText = "Invalid username or password!";
        errorEl.style.display = 'block';
    }
}

function handleLogout() {
    localStorage.removeItem('finance_current_user'); // सेशन डिलीट करना
    loadDashboardStats(); // वापस डिफ़ॉल्ट/गेस्ट मोड पर लाना
}

// ==========================================
// 4. DYNAMIC DASHBOARD DATA LOAD FUNCTION
// ==========================================
function loadDashboardStats() {
    // चेक करना कि क्या कोई यूज़र लॉगिन है
    const currentUser = localStorage.getItem('finance_current_user');
    
    // यूज़र प्रोफाइल कार्ड (साइडबार) को अपडेट करना
    const profileNameEl = document.querySelector('.card-header-profile h3');
    const profileSubEl = document.querySelector('.card-header-profile .sub-text');
    const navAuthSection = document.getElementById('navAuthSection');

    let storageKey = 'finance_learn_stats'; // डिफ़ॉल्ट चाबी (अगर कोई लॉगिन नहीं है)

    if (currentUser) {
        storageKey = 'finance_stats_' + currentUser; // लॉगिन यूज़र की स्पेसिफिक चाबी
        
        // साइडबार में यूज़र का नाम और लॉगआउट बटन दिखाना
        if (profileNameEl) {
            profileNameEl.innerHTML = `${currentUser} <br> <button class="btn-logout" onclick="handleLogout()">Logout</button>`;
        }
        if (profileSubEl) profileSubEl.innerText = "Active Member · Student";

        // ऊपर Navbar से Login/Signup बटन्स हटाकर "Welcome, User" दिखाना
        if (navAuthSection) {
            navAuthSection.innerHTML = `<button class="btn-lang">EN <i class="fa-solid fa-chevron-down"></i></button>
                                        <span style="font-weight:600; color:#1e293b; margin-left:10px;">Hi, ${currentUser}!</span>`;
        }
    } else {
        // अगर कोई लॉगिन नहीं है (Guest Mode)
        if (profileNameEl) profileNameEl.innerText = "Guest User";
        if (profileSubEl) profileSubEl.innerText = "Login to save your progress";
        
        // Navbar को वापस पुराना जैसा करना
        if (navAuthSection) {
            navAuthSection.innerHTML = `<button class="btn-lang">EN <i class="fa-solid fa-chevron-down"></i></button>
                                        <button class="btn-login" onclick="openAuthModal('login')">Login</button>
                                        <button class="btn-signup" onclick="openAuthModal('signup')">Sign Up</button>`;
        }
    }

    // उस स्पेसिफिक यूज़र का डेटा लोड करना
    let financeData = JSON.parse(localStorage.getItem(storageKey));

    // अगर कोई डेटा नहीं है, तो खाली या शुरुआती डमी ऑब्जेक्ट सेट करना
    if (!financeData) {
        financeData = {
            banking_scores: currentUser ? [] : [75, 85, 90], // गेस्ट को डमी दिखेगा, नए यूज़र को 0 से दिखेगा
            investment_scores: currentUser ? [] : [65, 88],
            insurance_scores: currentUser ? [] : [92],
            loan_scores: currentUser ? [] : [73],
            total_completed: currentUser ? 0 : 7
        };
        localStorage.setItem(storageKey, JSON.stringify(financeData));
    }

    // 1. एवरेज स्कोर निकालना
    let allScores = [
        ...financeData.banking_scores,
        ...financeData.investment_scores,
        ...financeData.insurance_scores,
        ...financeData.loan_scores
    ];

    let totalQuizzes = allScores.length;
    let averageScore = 0;

    if (totalQuizzes > 0) {
        let sum = allScores.reduce((a, b) => a + b, 0);
        averageScore = Math.round(sum / totalQuizzes);
    }

    // 2. UI एलिमेंट्स को टेक्स्ट से अपडेट करना
    const completedQuizElement = document.querySelector('.stat-box .color-green');
    if (completedQuizElement) completedQuizElement.innerText = totalQuizzes;

    const avgScoreElement = document.querySelector('.stat-box .color-blue');
    if (avgScoreElement) avgScoreElement.innerText = averageScore + "%";

    // 3. साइडबार प्रोग्रेस बार
    let targetQuizzes = 10; 
    let progressPercentage = Math.min(Math.round((totalQuizzes / targetQuizzes) * 100), 100);

    const progressTextElement = document.querySelector('.progress-text span:last-child');
    if (progressTextElement) progressTextElement.innerText = progressPercentage + "%";

    const progressFillElement = document.querySelector('.progress-fill');
    if (progressFillElement) progressFillElement.style.width = progressPercentage + "%";

    // 4. CATEGORY PERFORMANCE (DONUT CHART)
    let bCount = financeData.banking_scores.length;
    let iCount = financeData.investment_scores.length;
    let insCount = financeData.insurance_scores.length;
    let lCount = financeData.loan_scores.length;
    let totalCount = bCount + iCount + insCount + lCount;

    const donutChart = document.querySelector('.donut-chart');
    if (donutChart) {
        if (totalCount > 0) {
            let bDeg = (bCount / totalCount) * 360;
            let iDeg = (iCount / totalCount) * 360;
            let insDeg = (insCount / totalCount) * 360;

            donutChart.style.background = `conic-gradient(
                #22c55e 0deg ${bDeg}deg, 
                #3b82f6 ${bDeg}deg ${bDeg + iDeg}deg, 
                #eab308 ${bDeg + iDeg}deg ${bDeg + iDeg + insDeg}deg,
                #ef4444 ${bDeg + iDeg + insDeg}deg 360deg
            )`;
        } else {
            donutChart.style.background = `#cbd5e1`; // अगर कोई टेस्ट नहीं दिया तो ग्रे कलर
        }
    }

    // 5. SCORE TRENDS (LINE CHART)
    const ctx = document.getElementById('scoreTrendsChart');
    if (ctx) {
        if (window.myLineChart) {
            window.myLineChart.destroy(); // पुराने चार्ट को साफ़ करना
        }

        let recentScores = allScores.slice(-6); 
        let labels = recentScores.map((_, index) => `Quiz ${index + 1}`);

        // अगर कोई भी स्कोर नहीं है, तो एक खाली मेसेज जैसी फील देने के लिए खाली ग्राफ दिखाएंगे
        if (recentScores.length === 0) {
            recentScores = [0];
            labels = ["No Data"];
        }

        window.myLineChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Quiz Scores (%)',
                    data: recentScores,
                    borderColor: '#3b82f6',
                    backgroundColor: 'rgba(59, 130, 246, 0.1)',
                    borderWidth: 3,
                    tension: 0.3,
                    fill: true,
                    pointBackgroundColor: '#3b82f6',
                    pointRadius: recentScores[0] === 0 && labels[0] === "No Data" ? 0 : 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, max: 100, grid: { color: '#f1f5f9' } },
                    x: { grid: { display: false } }
                },
                plugins: { legend: { display: false } }
            }
        });
    }
}

// पेज लोड होने पर स्टेट्स रन करें
document.addEventListener('DOMContentLoaded', loadDashboardStats);