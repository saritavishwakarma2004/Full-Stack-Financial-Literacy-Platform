// 1. QUIZ DATA (आप यहाँ अपने हिसाब से और सवाल जोड़ सकते हैं)
const quizData = {
    banking: [
        {
            question: "Which bank is known as the Banker's Bank in India?",
            options: ["State Bank of India", "Reserve Bank of India", "HDFC Bank", "ICICI Bank"],
            correct: 1
        },
        {
            question: "What does ATM stand for?",
            options: ["Any Time Money", "Automated Teller Machine", "Auto Teller Money", "Automated Transaction Machine"],
            correct: 1
        },
        {
            question: "What is the maximum period for a Fixed Deposit (FD) usually?",
            options: ["5 Years", "7 Years", "10 Years", "15 Years"],
            correct: 2
        }
    ],
    investment: [
        {
            question: "What is a diversified collection of assets managed by professionals called?",
            options: ["Stocks", "Bonds", "Mutual Funds", "Crypto"],
            correct: 2
        },
        {
            question: "In the stock market, what does a 'Bull Market' indicate?",
            options: ["Prices are falling", "Prices are stable", "Prices are rising", "Market is closed"],
            correct: 2
        }
    ],
    insurance: [
        {
            question: "What is the regular payment made to keep an insurance policy active called?",
            options: ["EMI", "Premium", "Copay", "Deductible"],
            correct: 1
        }
    ],
    loan: [
        {
            question: "What type of loan requires collateral like a house or car?",
            options: ["Unsecured Loan", "Secured Loan", "Personal Loan", "Student Loan"],
            correct: 1
        }
    ]
};

// 2. QUIZ STATE VARIABLES
let currentCategory = "";
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOptionIndex = null;
let timerInterval;
let timeLeft = 45; // हर सवाल के लिए 45 सेकंड का समय

// 3. INITIALIZATION (जब पेज लोड होगा)
window.onload = function() {
    // URL से पता करना कि यूज़र ने कौन सी केटेगरी चुनी है (जैसे: quiz.html?category=banking)
    const urlParams = new URLSearchParams(window.location.search);
    currentCategory = urlParams.get('category') || 'banking';
    
    // चुनी हुई केटेगरी के सवाल लोड करना
    questions = quizData[currentCategory] || quizData['banking'];
    
    // UI पर टाइटिल बदलना
    document.getElementById("category-title").innerText = currentCategory.toUpperCase() + " QUIZ";
    
    // पहला सवाल दिखाना
    displayQuestion();
};

// 4. DISPLAY QUESTION FUNCTION
function displayQuestion() {
    // रीसेट सिलेक्टेड ऑप्शन और टाइमर
    selectedOptionIndex = null;
    document.getElementById("next-btn").disabled = true;
    document.getElementById("next-btn").innerText = (currentQuestionIndex === questions.length - 1) ? "Finish Quiz" : "Next Question";
    
    clearInterval(timerInterval);
    timeLeft = 45;
    document.getElementById("time-left").innerText = timeLeft;
    startTimer();

    const currentQuestion = questions[currentQuestionIndex];
    
    // सवाल और प्रोग्रेस टेक्स्ट अपडेट करना
    document.getElementById("question-text").innerText = currentQuestion.question;
    document.getElementById("progress-text").innerText = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
    // ऑप्शन्स लिस्ट खाली करके नए ऑप्शन्स डालना
    const optionsContainer = document.getElementById("options-container");
    optionsContainer.innerHTML = "";
    
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "option-btn";
        button.innerText = option;
        button.onclick = () => selectOption(index, button);
        optionsContainer.appendChild(button);
    });
}

// 5. SELECT OPTION FUNCTION
function selectOption(index, clickedButton) {
    selectedOptionIndex = index;
    
    // पुराने सिलेक्टेड बटन से क्लास हटाना और नए पर लगाना
    document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));
    clickedButton.classList.add("selected");
    
    // Next बटन को एक्टिवेट करना
    document.getElementById("next-btn").disabled = false;
}

// 6. TIMER FUNCTION
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById("time-left").innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // समय खत्म होने पर ऑटोमैटिक अगले सवाल पर जाना
            nextQuestion();
        }
    }, 1000);
}

// 7. NEXT QUESTION / FINISH FUNCTION
function nextQuestion() {
    // स्कोर चेक करना (अगर सही ऑप्शन चुना है)
    if (selectedOptionIndex !== null && selectedOptionIndex === questions[currentQuestionIndex].correct) {
        score++;
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

// 8. SHOW RESULTS FUNCTION (FINAL LOGGED-IN VERSION)
function showResults() {
    clearInterval(timerInterval);
    
    document.getElementById("quiz-box").style.display = "none";
    document.getElementById("result-box").style.display = "block";
    
    document.getElementById("final-score").innerText = score;
    document.getElementById("total-questions").innerText = questions.length;
    
    // --- यहाँ से लॉगिन यूज़र के लिए सेविंग लॉजिक ---
    // चेक करें कि क्या कोई यूज़र लॉगिन है, उसी हिसाब से की (Key) तय करें
    const currentUser = localStorage.getItem('finance_current_user');
    let storageKey = currentUser ? ('finance_stats_' + currentUser) : 'finance_learn_stats';

    let financeData = JSON.parse(localStorage.getItem(storageKey)) || {
        banking_scores: [],
        investment_scores: [],
        insurance_scores: [],
        loan_scores: [],
        total_completed: 0
    };

    const currentPercentage = Math.round((score / questions.length) * 100);

    if (currentCategory === 'banking') financeData.banking_scores.push(currentPercentage);
    if (currentCategory === 'investment') financeData.investment_scores.push(currentPercentage);
    if (currentCategory === 'insurance') financeData.insurance_scores.push(currentPercentage);
    if (currentCategory === 'loan') financeData.loan_scores.push(currentPercentage);

    financeData.total_completed += 1;

    // सही यूज़र के डेटाबॉक्स में सेव करें
    localStorage.setItem(storageKey, JSON.stringify(financeData));
    // --- सेविंग लॉजिक खत्म ---

    const percentage = (score / questions.length) * 100;
    const feedbackText = document.getElementById("feedback-text");
    if (percentage >= 80) {
        feedbackText.innerText = "Excellent! You have great financial knowledge.";
    } else if (percentage >= 50) {
        feedbackText.innerText = "Good job! Keep learning to improve your score.";
    } else {
        feedbackText.innerText = "Don't worry! Try practicing again to build your skills.";
    }
}
