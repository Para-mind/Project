/**
 * Interactive Quiz Website - JavaScript Logic
 * Features: Registration validation, quiz logic, timer, scoring, and page navigation
 */

// ===== GLOBAL VARIABLES AND STATE =====
let currentUser = null;
let currentQuiz = {
    difficulty: 'easy',
    questions: [],
    currentQuestionIndex: 0,
    answers: [],
    startTime: null,
    timer: null
};

// ===== QUIZ QUESTIONS DATABASE =====
const quizQuestions = {
    easy: [
        {
            question: "What is the capital of France?",
            options: ["London", "Berlin", "Paris", "Madrid"],
            correct: 2
        },
        {
            question: "How many sides does a triangle have?",
            options: ["2", "3", "4", "5"],
            correct: 1
        },
        {
            question: "What color do you get when you mix red and white?",
            options: ["Purple", "Pink", "Orange", "Brown"],
            correct: 1
        },
        {
            question: "Which animal is known as the King of the Jungle?",
            options: ["Tiger", "Elephant", "Lion", "Leopard"],
            correct: 2
        },
        {
            question: "How many days are there in a week?",
            options: ["5", "6", "7", "8"],
            correct: 2
        }
    ],
    medium: [
        {
            question: "What is the largest planet in our solar system?",
            options: ["Earth", "Mars", "Jupiter", "Saturn"],
            correct: 2
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Van Gogh", "Picasso", "Leonardo da Vinci", "Michelangelo"],
            correct: 2
        },
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2
        },
        {
            question: "In which year did World War II end?",
            options: ["1944", "1945", "1946", "1947"],
            correct: 1
        },
        {
            question: "What is the smallest prime number?",
            options: ["0", "1", "2", "3"],
            correct: 2
        },
        {
            question: "Which continent is known as the 'Dark Continent'?",
            options: ["Asia", "Africa", "South America", "Australia"],
            correct: 1
        },
        {
            question: "What is the hardest natural substance?",
            options: ["Gold", "Iron", "Diamond", "Silver"],
            correct: 2
        }
    ],
    hard: [
        {
            question: "What is the speed of light in vacuum?",
            options: ["299,792,458 m/s", "300,000,000 m/s", "299,000,000 m/s", "298,792,458 m/s"],
            correct: 0
        },
        {
            question: "Who developed the theory of relativity?",
            options: ["Newton", "Einstein", "Galileo", "Hawking"],
            correct: 1
        },
        {
            question: "What is the molecular formula for glucose?",
            options: ["C6H12O6", "C12H22O11", "CH4", "H2O"],
            correct: 0
        },
        {
            question: "Which programming language was developed by Guido van Rossum?",
            options: ["Java", "C++", "Python", "JavaScript"],
            correct: 2
        },
        {
            question: "What is the capital of Kazakhstan?",
            options: ["Almaty", "Astana", "Bishkek", "Tashkent"],
            correct: 1
        },
        {
            question: "In quantum mechanics, what principle states that you cannot precisely determine both position and momentum?",
            options: ["Pauli Exclusion", "Heisenberg Uncertainty", "Schrödinger's Cat", "Wave-Particle Duality"],
            correct: 1
        },
        {
            question: "What is the time complexity of binary search?",
            options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
            correct: 1
        },
        {
            question: "Which ancient wonder of the world was located in Alexandria?",
            options: ["Hanging Gardens", "Colossus of Rhodes", "Lighthouse of Alexandria", "Temple of Artemis"],
            correct: 2
        },
        {
            question: "What is the derivative of sin(x)?",
            options: ["cos(x)", "-cos(x)", "tan(x)", "-sin(x)"],
            correct: 0
        },
        {
            question: "Which Nobel Prize did Marie Curie win first?",
            options: ["Chemistry", "Physics", "Medicine", "Peace"],
            correct: 1
        }
    ]
};

// ===== MOTIVATIONAL QUOTES =====
const motivationalQuotes = [
    "\"Success is not final, failure is not fatal: it is the courage to continue that counts.\" - Winston Churchill",
    "\"The only way to do great work is to love what you do.\" - Steve Jobs",
    "\"Believe you can and you're halfway there.\" - Theodore Roosevelt",
    "\"It does not matter how slowly you go as long as you do not stop.\" - Confucius",
    "\"The future belongs to those who believe in the beauty of their dreams.\" - Eleanor Roosevelt"
];

// ===== UTILITY FUNCTIONS =====
/**
 * Display error message for form validation
 */
function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Hide error message
 */
function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.classList.remove('show');
    }
}

/**
 * Validate email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Navigate between pages with smooth transition
 */
function navigateToPage(targetPageId) {
    // Hide current active page
    const currentPage = document.querySelector('.page.active');
    if (currentPage) {
        currentPage.classList.remove('active');
    }
    
    // Show target page with a slight delay for smooth transition
    setTimeout(() => {
        const targetPage = document.getElementById(targetPageId);
        if (targetPage) {
            targetPage.classList.add('active');
        }
    }, 100);
}

/**
 * Show loading overlay
 */
function showLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.add('show');
    }
}

/**
 * Hide loading overlay
 */
function hideLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
        loadingOverlay.classList.remove('show');
    }
}

/**
 * Format time in MM:SS format
 */
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// ===== REGISTRATION AND VALIDATION =====
/**
 * Validate registration form
 */
function validateRegistrationForm() {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    let isValid = true;
    
    // Clear previous errors
    hideError('name-error');
    hideError('email-error');
    hideError('password-error');
    
    // Validate name
    if (name.length === 0) {
        showError('name-error', 'Please enter your full name');
        isValid = false;
    } else if (name.length < 2) {
        showError('name-error', 'Name must be at least 2 characters long');
        isValid = false;
    }
    
    // Validate email
    if (email.length === 0) {
        showError('email-error', 'Please enter your email address');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('email-error', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate password
    if (password.length === 0) {
        showError('password-error', 'Please enter a password');
        isValid = false;
    } else if (password.length < 6) {
        showError('password-error', 'Password must be at least 6 characters long');
        isValid = false;
    }
    
    return isValid;
}

/**
 * Handle registration form submission
 */
function handleRegistration(event) {
    event.preventDefault();
    
    if (validateRegistrationForm()) {
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        
        // Store user data
        currentUser = {
            name: name,
            email: email
        };
        
        // Show loading
        showLoading();
        
        // Simulate API call delay
        setTimeout(() => {
            hideLoading();
            
            // Update welcome message
            const userNameDisplay = document.getElementById('user-name-display');
            if (userNameDisplay) {
                userNameDisplay.textContent = name;
            }
            
            // Navigate to setup page
            navigateToPage('setup-page');
        }, 1000);
    }
}

// ===== QUIZ SETUP AND MANAGEMENT =====
/**
 * Initialize quiz based on selected difficulty
 */
function initializeQuiz() {
    const selectedDifficulty = document.querySelector('input[name="difficulty"]:checked').value;
    currentQuiz.difficulty = selectedDifficulty;
    currentQuiz.questions = [...quizQuestions[selectedDifficulty]];
    currentQuiz.currentQuestionIndex = 0;
    currentQuiz.answers = [];
    currentQuiz.startTime = new Date();
    
    // Show loading
    showLoading();
    
    // Simulate quiz preparation
    setTimeout(() => {
        hideLoading();
        startTimer();
        loadCurrentQuestion();
        navigateToPage('quiz-page');
    }, 1500);
}

/**
 * Start the quiz timer
 */
function startTimer() {
    let seconds = 0;
    currentQuiz.timer = setInterval(() => {
        seconds++;
        const timerDisplay = document.getElementById('timer-display');
        if (timerDisplay) {
            timerDisplay.textContent = formatTime(seconds);
        }
    }, 1000);
}

/**
 * Stop the quiz timer
 */
function stopTimer() {
    if (currentQuiz.timer) {
        clearInterval(currentQuiz.timer);
        currentQuiz.timer = null;
    }
}

/**
 * Load current question into the quiz interface
 */
function loadCurrentQuestion() {
    const question = currentQuiz.questions[currentQuiz.currentQuestionIndex];
    const totalQuestions = currentQuiz.questions.length;
    const currentIndex = currentQuiz.currentQuestionIndex + 1;
    
    // Update question counter
    const questionCounter = document.getElementById('question-counter');
    if (questionCounter) {
        questionCounter.textContent = `Question ${currentIndex} of ${totalQuestions}`;
    }
    
    // Update progress bar
    const progressFill = document.getElementById('progress-fill');
    if (progressFill) {
        const progress = (currentIndex / totalQuestions) * 100;
        progressFill.style.width = `${progress}%`;
    }
    
    // Load question text
    const questionText = document.getElementById('question-text');
    if (questionText) {
        questionText.textContent = question.question;
        questionText.classList.add('fade-in');
    }
    
    // Load options
    const optionsContainer = document.getElementById('quiz-options');
    if (optionsContainer) {
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option-item';
            optionElement.innerHTML = `
                <input type="radio" name="quiz-option" value="${index}" id="option-${index}">
                <span class="option-text">${option}</span>
            `;
            
            // Add click handler
            optionElement.addEventListener('click', () => selectOption(index));
            
            optionsContainer.appendChild(optionElement);
        });
        
        optionsContainer.classList.add('slide-up');
    }
    
    // Reset next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.disabled = true;
        nextBtn.querySelector('.btn-text').textContent = 
            currentIndex === totalQuestions ? 'Finish Quiz' : 'Next Question';
    }
}

/**
 * Handle option selection
 */
function selectOption(optionIndex) {
    // Remove previous selections
    document.querySelectorAll('.option-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Add selection to clicked option
    const selectedOption = document.querySelector(`#option-${optionIndex}`).parentElement;
    selectedOption.classList.add('selected');
    
    // Check the radio button
    document.getElementById(`option-${optionIndex}`).checked = true;
    
    // Enable next button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.disabled = false;
    }
}

/**
 * Handle next question or finish quiz
 */
function handleNextQuestion() {
    const selectedOption = document.querySelector('input[name="quiz-option"]:checked');
    
    if (!selectedOption) {
        return; // Should not happen as button is disabled when no selection
    }
    
    // Store answer
    currentQuiz.answers.push(parseInt(selectedOption.value));
    
    // Move to next question or finish quiz
    currentQuiz.currentQuestionIndex++;
    
    if (currentQuiz.currentQuestionIndex < currentQuiz.questions.length) {
        // Load next question
        loadCurrentQuestion();
    } else {
        // Finish quiz
        finishQuiz();
    }
}

/**
 * Calculate and display quiz results
 */
function finishQuiz() {
    stopTimer();
    
    // Calculate score
    let correctAnswers = 0;
    currentQuiz.answers.forEach((answer, index) => {
        if (answer === currentQuiz.questions[index].correct) {
            correctAnswers++;
        }
    });
    
    const totalQuestions = currentQuiz.questions.length;
    const scorePercentage = Math.round((correctAnswers / totalQuestions) * 100);
    const wrongAnswers = totalQuestions - correctAnswers;
    
    // Calculate time taken
    const endTime = new Date();
    const timeTaken = Math.floor((endTime - currentQuiz.startTime) / 1000);
    
    // Show loading before results
    showLoading();
    
    setTimeout(() => {
        hideLoading();
        displayResults(scorePercentage, correctAnswers, wrongAnswers, timeTaken);
        navigateToPage('results-page');
    }, 1000);
}

/**
 * Display quiz results
 */
function displayResults(scorePercentage, correctAnswers, wrongAnswers, timeTaken) {
    // Update score circle
    const scorePercentageElement = document.getElementById('score-percentage');
    if (scorePercentageElement) {
        scorePercentageElement.textContent = `${scorePercentage}%`;
    }
    
    // Update stats
    const correctAnswersElement = document.getElementById('correct-answers');
    const wrongAnswersElement = document.getElementById('wrong-answers');
    const totalTimeElement = document.getElementById('total-time');
    
    if (correctAnswersElement) correctAnswersElement.textContent = correctAnswers;
    if (wrongAnswersElement) wrongAnswersElement.textContent = wrongAnswers;
    if (totalTimeElement) totalTimeElement.textContent = formatTime(timeTaken);
    
    // Generate feedback message
    let feedbackMessage = '';
    if (scorePercentage >= 80) {
        feedbackMessage = "🎉 Excellent work, keep it up!";
    } else if (scorePercentage >= 50) {
        feedbackMessage = "👍 Good job, but there's room for improvement.";
    } else {
        feedbackMessage = "💪 Don't give up, keep practicing and try again.";
    }
    
    const feedbackElement = document.getElementById('feedback-message');
    if (feedbackElement) {
        feedbackElement.textContent = feedbackMessage;
    }
    
    // Add motivational quote
    const randomQuote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    const quoteElement = document.getElementById('quote-text');
    if (quoteElement) {
        quoteElement.textContent = randomQuote;
    }
}

/**
 * Reset quiz for retry
 */
function retryQuiz() {
    // Reset quiz state
    currentQuiz = {
        difficulty: currentQuiz.difficulty,
        questions: [],
        currentQuestionIndex: 0,
        answers: [],
        startTime: null,
        timer: null
    };
    
    // Navigate to setup page
    navigateToPage('setup-page');
}

/**
 * Go back to home page
 */
function goHome() {
    // Reset all state
    currentUser = null;
    currentQuiz = {
        difficulty: 'easy',
        questions: [],
        currentQuestionIndex: 0,
        answers: [],
        startTime: null,
        timer: null
    };
    
    // Clear form
    document.getElementById('registration-form').reset();
    
    // Clear errors
    hideError('name-error');
    hideError('email-error');
    hideError('password-error');
    
    // Navigate to landing page
    navigateToPage('landing-page');
}

// ===== EVENT LISTENERS =====
/**
 * Initialize all event listeners when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Registration form submission
    const registrationForm = document.getElementById('registration-form');
    if (registrationForm) {
        registrationForm.addEventListener('submit', handleRegistration);
    }
    
    // Start quiz button
    const startQuizBtn = document.getElementById('start-quiz-btn');
    if (startQuizBtn) {
        startQuizBtn.addEventListener('click', initializeQuiz);
    }
    
    // Next question button
    const nextBtn = document.getElementById('next-btn');
    if (nextBtn) {
        nextBtn.addEventListener('click', handleNextQuestion);
    }
    
    // Retry quiz button
    const retryBtn = document.getElementById('retry-btn');
    if (retryBtn) {
        retryBtn.addEventListener('click', retryQuiz);
    }
    
    // Home button
    const homeBtn = document.getElementById('home-btn');
    if (homeBtn) {
        homeBtn.addEventListener('click', goHome);
    }
    
    // Form input validation on blur
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    if (nameInput) {
        nameInput.addEventListener('blur', function() {
            if (this.value.trim().length > 0 && this.value.trim().length < 2) {
                showError('name-error', 'Name must be at least 2 characters long');
            } else {
                hideError('name-error');
            }
        });
    }
    
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            if (this.value.trim().length > 0 && !isValidEmail(this.value.trim())) {
                showError('email-error', 'Please enter a valid email address');
            } else {
                hideError('email-error');
            }
        });
    }
    
    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            if (this.value.length > 0 && this.value.length < 6) {
                showError('password-error', 'Password must be at least 6 characters long');
            } else {
                hideError('password-error');
            }
        });
    }
    
    // Difficulty option change animation
    document.querySelectorAll('input[name="difficulty"]').forEach(radio => {
        radio.addEventListener('change', function() {
            // Add a subtle animation to the selected option
            document.querySelectorAll('.option-card').forEach(card => {
                card.style.transform = 'scale(1)';
            });
            
            const selectedCard = this.nextElementSibling;
            selectedCard.style.transform = 'scale(1.05)';
        });
    });
    
    console.log('🧠 QuizMaster initialized successfully!');
});

// ===== ADDITIONAL FEATURES =====
/**
 * Handle keyboard shortcuts
 */
document.addEventListener('keydown', function(event) {
    // Enter key for form submission and navigation
    if (event.key === 'Enter') {
        const activeElement = document.activeElement;
        
        // If in quiz and option is selected, trigger next button
        if (document.getElementById('quiz-page').classList.contains('active')) {
            const nextBtn = document.getElementById('next-btn');
            if (nextBtn && !nextBtn.disabled) {
                event.preventDefault();
                nextBtn.click();
            }
        }
    }
    
    // Number keys for option selection in quiz
    if (document.getElementById('quiz-page').classList.contains('active')) {
        const keyNumber = parseInt(event.key);
        if (keyNumber >= 1 && keyNumber <= 4) {
            const optionIndex = keyNumber - 1;
            const option = document.getElementById(`option-${optionIndex}`);
            if (option) {
                event.preventDefault();
                selectOption(optionIndex);
            }
        }
    }
});

/**
 * Add smooth scrolling for better user experience
 */
window.addEventListener('scroll', function() {
    // Add any scroll-based animations here if needed
});

/**
 * Handle visibility change (tab switching)
 */
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause timer if quiz is active and tab is hidden
        if (currentQuiz.timer && document.getElementById('quiz-page').classList.contains('active')) {
            // Note: We don't actually pause the timer to maintain quiz integrity
            console.log('Tab switched - Quiz continues running');
        }
    }
});

// ===== BROWSER COMPATIBILITY AND ERROR HANDLING =====
/**
 * Global error handler
 */
window.addEventListener('error', function(event) {
    console.error('QuizMaster Error:', event.error);
    // In a production app, you might want to send this to an error reporting service
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled Promise Rejection:', event.reason);
    event.preventDefault();
});

console.log('🎯 QuizMaster script loaded successfully!');