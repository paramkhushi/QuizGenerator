// Online Quiz Generator JavaScript
class QuizGenerator {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.customQuizzes = [];
        this.currentCategory = null;
        this.questionCount = 0;
        
        // Sample quiz questions for different categories
        this.sampleQuizzes = {
            general: [
                {
                    question: "What is the capital of France?",
                    options: ["London", "Berlin", "Paris", "Madrid"],
                    correct: 2
                },
                {
                    question: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1
                },
                {
                    question: "Who painted the Mona Lisa?",
                    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                    correct: 2
                },
                {
                    question: "What is the largest ocean on Earth?",
                    options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                    correct: 3
                },
                {
                    question: "In which year did World War II end?",
                    options: ["1943", "1944", "1945", "1946"],
                    correct: 2
                }
            ],
            computer: [
                {
                    question: "What does CPU stand for?",
                    options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Unit", "Computer Processing Unit"],
                    correct: 0
                },
                {
                    question: "Which programming language is known as the 'language of the web'?",
                    options: ["Python", "Java", "JavaScript", "C++"],
                    correct: 2
                },
                {
                    question: "What does HTML stand for?",
                    options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language"],
                    correct: 0
                },
                {
                    question: "Which company developed the Android operating system?",
                    options: ["Apple", "Microsoft", "Google", "Samsung"],
                    correct: 2
                },
                {
                    question: "What is the purpose of an algorithm in programming?",
                    options: ["To store data", "To solve a problem step by step", "To design user interfaces", "To connect to the internet"],
                    correct: 1
                }
            ],
            mathematics: [
                {
                    question: "What is the value of π (pi) to two decimal places?",
                    options: ["3.12", "3.14", "3.16", "3.18"],
                    correct: 1
                },
                {
                    question: "What is the square root of 144?",
                    options: ["10", "11", "12", "13"],
                    correct: 2
                },
                {
                    question: "What is 15% of 200?",
                    options: ["25", "30", "35", "40"],
                    correct: 1
                },
                {
                    question: "What is the next number in the sequence: 2, 4, 8, 16, ?",
                    options: ["24", "28", "32", "36"],
                    correct: 2
                },
                {
                    question: "What is the area of a circle with radius 5 units?",
                    options: ["25π", "50π", "75π", "100π"],
                    correct: 0
                }
            ],
            science: [
                {
                    question: "What is the chemical symbol for water?",
                    options: ["H2O", "CO2", "O2", "N2"],
                    correct: 0
                },
                {
                    question: "Which gas do plants absorb from the atmosphere?",
                    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
                    correct: 2
                },
                {
                    question: "What is the speed of light in vacuum?",
                    options: ["299,792 km/s", "199,792 km/s", "399,792 km/s", "499,792 km/s"],
                    correct: 0
                },
                {
                    question: "Which organ in the human body pumps blood?",
                    options: ["Liver", "Lungs", "Heart", "Brain"],
                    correct: 2
                },
                {
                    question: "What is the smallest unit of matter?",
                    options: ["Molecule", "Atom", "Electron", "Proton"],
                    correct: 1
                }
            ],
            technology: [
                {
                    question: "What does 'AI' stand for?",
                    options: ["Automated Intelligence", "Artificial Intelligence", "Advanced Interface", "Analytical Information"],
                    correct: 1
                },
                {
                    question: "Which company developed the iPhone?",
                    options: ["Samsung", "Apple", "Google", "Microsoft"],
                    correct: 1
                },
                {
                    question: "What is the purpose of a firewall in computer networks?",
                    options: ["To speed up internet", "To block unauthorized access", "To store data", "To connect devices"],
                    correct: 1
                },
                {
                    question: "What does 'URL' stand for?",
                    options: ["Universal Resource Locator", "Uniform Resource Locator", "Universal Reference Link", "Uniform Reference Locator"],
                    correct: 1
                },
                {
                    question: "Which technology is used for wireless charging?",
                    options: ["Bluetooth", "Wi-Fi", "Inductive charging", "NFC"],
                    correct: 2
                }
            ]
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadCustomQuizzes();
    }
    
    setupEventListeners() {
        // Navigation smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });
        
        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            const navbar = document.querySelector('.navbar');
            if (window.scrollY > 100) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        });
        
        // Quiz creation form
        document.getElementById('quizForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveCustomQuiz();
        });
        
        // Add question button
        document.getElementById('addQuestion').addEventListener('click', () => {
            this.addQuestionField();
        });
        
        // Category quiz start buttons
        document.querySelectorAll('.start-category-quiz').forEach(button => {
            button.addEventListener('click', (e) => {
                const category = e.target.dataset.category;
                this.startCategoryQuiz(category);
            });
        });
        
        // Quiz navigation buttons
        document.getElementById('nextQuestion').addEventListener('click', () => {
            this.nextQuestion();
        });
        
        document.getElementById('prevQuestion').addEventListener('click', () => {
            this.previousQuestion();
        });
        
        document.getElementById('submitQuiz').addEventListener('click', () => {
            this.submitQuiz();
        });
        
        document.getElementById('restartQuiz').addEventListener('click', () => {
            this.restartQuiz();
        });
        
        // Question options click handling
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('quiz-option')) {
                this.selectOption(e.target);
            }
        });
        
        // Remove question buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.remove-question')) {
                this.removeQuestion(e.target.closest('.question-item'));
            }
        });
    }
    
    addQuestionField() {
        const container = document.getElementById('questionsContainer');
        const questionCount = container.children.length + 1;
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-item mb-4 p-3 border rounded fade-in';
        questionDiv.innerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-3">
                <h5 class="mb-0">Question ${questionCount}</h5>
                <button type="button" class="btn btn-sm btn-outline-danger remove-question">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            
            <div class="mb-3">
                <label class="form-label">Question</label>
                <textarea class="form-control question-text" rows="2" placeholder="Enter your question" required></textarea>
            </div>
            
            <div class="row">
                <div class="col-md-6 mb-2">
                    <label class="form-label">Option A</label>
                    <input type="text" class="form-control option-a" placeholder="Option A" required>
                </div>
                <div class="col-md-6 mb-2">
                    <label class="form-label">Option B</label>
                    <input type="text" class="form-control option-b" placeholder="Option B" required>
                </div>
                <div class="col-md-6 mb-2">
                    <label class="form-label">Option C</label>
                    <input type="text" class="form-control option-c" placeholder="Option C" required>
                </div>
                <div class="col-md-6 mb-2">
                    <label class="form-label">Option D</label>
                    <input type="text" class="form-control option-d" placeholder="Option D" required>
                </div>
            </div>
            
            <div class="mt-3">
                <label class="form-label">Correct Answer</label>
                <select class="form-select correct-answer" required>
                    <option value="">Select correct answer...</option>
                    <option value="a">Option A</option>
                    <option value="b">Option B</option>
                    <option value="c">Option C</option>
                    <option value="d">Option D</option>
                </select>
            </div>
        `;
        
        container.appendChild(questionDiv);
        this.updateRemoveButtons();
    }
    
    removeQuestion(questionElement) {
        const container = document.getElementById('questionsContainer');
        if (container.children.length > 1) {
            questionElement.remove();
            this.updateQuestionNumbers();
            this.updateRemoveButtons();
        }
    }
    
    updateQuestionNumbers() {
        const container = document.getElementById('questionsContainer');
        Array.from(container.children).forEach((question, index) => {
            question.querySelector('h5').textContent = `Question ${index + 1}`;
        });
    }
    
    updateRemoveButtons() {
        const container = document.getElementById('questionsContainer');
        const removeButtons = container.querySelectorAll('.remove-question');
        removeButtons.forEach(button => {
            button.style.display = container.children.length > 1 ? 'block' : 'none';
        });
    }
    
    saveCustomQuiz() {
        const title = document.getElementById('quizTitle').value;
        const category = document.getElementById('quizCategory').value;
        const questions = [];
        
        document.querySelectorAll('.question-item').forEach(item => {
            const questionText = item.querySelector('.question-text').value;
            const optionA = item.querySelector('.option-a').value;
            const optionB = item.querySelector('.option-b').value;
            const optionC = item.querySelector('.option-c').value;
            const optionD = item.querySelector('.option-d').value;
            const correctAnswer = item.querySelector('.correct-answer').value;
            
            if (questionText && optionA && optionB && optionC && optionD && correctAnswer) {
                questions.push({
                    question: questionText,
                    options: [optionA, optionB, optionC, optionD],
                    correct: ['a', 'b', 'c', 'd'].indexOf(correctAnswer)
                });
            }
        });
        
        if (questions.length > 0) {
            const quiz = {
                id: Date.now(),
                title,
                category,
                questions,
                createdAt: new Date().toISOString()
            };
            
            this.customQuizzes.push(quiz);
            this.saveCustomQuizzes();
            this.displayCreatedQuiz(quiz);
            this.showNotification('Quiz created successfully!', 'success');
            
            // Reset form
            document.getElementById('quizForm').reset();
            document.getElementById('questionsContainer').innerHTML = this.getInitialQuestionHTML();
        }
    }
    
    getInitialQuestionHTML() {
        return `
            <div class="question-item mb-4 p-3 border rounded">
                <div class="d-flex justify-content-between align-items-center mb-3">
                    <h5 class="mb-0">Question 1</h5>
                    <button type="button" class="btn btn-sm btn-outline-danger remove-question" style="display:none;">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                
                <div class="mb-3">
                    <label class="form-label">Question</label>
                    <textarea class="form-control question-text" rows="2" placeholder="Enter your question" required></textarea>
                </div>
                
                <div class="row">
                    <div class="col-md-6 mb-2">
                        <label class="form-label">Option A</label>
                        <input type="text" class="form-control option-a" placeholder="Option A" required>
                    </div>
                    <div class="col-md-6 mb-2">
                        <label class="form-label">Option B</label>
                        <input type="text" class="form-control option-b" placeholder="Option B" required>
                    </div>
                    <div class="col-md-6 mb-2">
                        <label class="form-label">Option C</label>
                        <input type="text" class="form-control option-c" placeholder="Option C" required>
                    </div>
                    <div class="col-md-6 mb-2">
                        <label class="form-label">Option D</label>
                        <input type="text" class="form-control option-d" placeholder="Option D" required>
                    </div>
                </div>
                
                <div class="mt-3">
                    <label class="form-label">Correct Answer</label>
                    <select class="form-select correct-answer" required>
                        <option value="">Select correct answer...</option>
                        <option value="a">Option A</option>
                        <option value="b">Option B</option>
                        <option value="c">Option C</option>
                        <option value="d">Option D</option>
                    </select>
                </div>
            </div>
        `;
    }
    
    displayCreatedQuiz(quiz) {
        const displayDiv = document.getElementById('createdQuizDisplay');
        const questionsList = document.getElementById('quizQuestionsList');
        
        displayDiv.classList.remove('d-none');
        
        let questionsHTML = `
            <div class="card-header bg-gradient text-white">
                <h5 class="mb-0">${quiz.title} - ${quiz.category}</h5>
            </div>
            <div class="card-body">
        `;
        
        quiz.questions.forEach((q, index) => {
            questionsHTML += `
                <div class="mb-3 p-3 border rounded">
                    <h6>Question ${index + 1}: ${q.question}</h6>
                    <div class="row mt-2">
                        <div class="col-6">A) ${q.options[0]}</div>
                        <div class="col-6">B) ${q.options[1]}</div>
                        <div class="col-6">C) ${q.options[2]}</div>
                        <div class="col-6">D) ${q.options[3]}</div>
                    </div>
                    <div class="mt-2">
                        <strong>Correct Answer: ${['A', 'B', 'C', 'D'][q.correct]}</strong>
                    </div>
                </div>
            `;
        });
        
        questionsHTML += `
            </div>
            <div class="card-footer">
                <button class="btn btn-gradient take-custom-quiz" data-quiz-id="${quiz.id}">
                    <i class="fas fa-play me-2"></i>Take This Quiz
                </button>
            </div>
        `;
        
        questionsList.innerHTML = questionsHTML;
        
        // Add event listener for taking custom quiz
        questionsList.querySelector('.take-custom-quiz').addEventListener('click', (e) => {
            const quizId = parseInt(e.target.dataset.quizId);
            this.startCustomQuiz(quizId);
        });
    }
    
    startCategoryQuiz(category) {
        if (this.sampleQuizzes[category]) {
            this.currentQuiz = {
                title: this.getCategoryTitle(category),
                category,
                questions: this.sampleQuizzes[category]
            };
            this.currentCategory = category;
            this.startQuiz();
        }
    }
    
    startCustomQuiz(quizId) {
        const quiz = this.customQuizzes.find(q => q.id === quizId);
        if (quiz) {
            this.currentQuiz = quiz;
            this.currentCategory = 'custom';
            this.startQuiz();
        }
    }
    
    getCategoryTitle(category) {
        const titles = {
            general: 'General Knowledge',
            computer: 'Computer Science',
            mathematics: 'Mathematics',
            science: 'Science',
            technology: 'Technology',
            custom: 'Custom Quiz'
        };
        return titles[category] || 'Quiz';
    }
    
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.questionCount = this.currentQuiz.questions.length;
        
        // Hide other sections and show quiz section
        this.hideAllSections();
        document.getElementById('take-quiz').classList.remove('d-none');
        
        // Update quiz title
        document.getElementById('quizTitleDisplay').textContent = this.currentQuiz.title;
        
        // Load first question
        this.loadQuestion();
        
        // Scroll to quiz section
        document.getElementById('take-quiz').scrollIntoView({ behavior: 'smooth' });
    }
    
    loadQuestion() {
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        
        // Update question counter
        document.getElementById('questionCounter').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questionCount}`;
        
        // Update progress bar
        const progress = ((this.currentQuestionIndex + 1) / this.questionCount) * 100;
        document.getElementById('quizProgress').style.width = `${progress}%`;
        
        // Update question text
        document.getElementById('questionText').textContent = question.question;
        
        // Update options
        const optionsContainer = document.getElementById('quizOptions');
        optionsContainer.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'quiz-option';
            optionDiv.textContent = `${String.fromCharCode(65 + index)}) ${option}`;
            optionDiv.dataset.index = index;
            optionsContainer.appendChild(optionDiv);
        });
        
        // Restore previous answer if exists
        if (this.userAnswers[this.currentQuestionIndex] !== undefined) {
            const selectedOption = optionsContainer.querySelector(`[data-index="${this.userAnswers[this.currentQuestionIndex]}"]`);
            if (selectedOption) {
                selectedOption.classList.add('selected');
            }
        }
        
        // Update navigation buttons
        this.updateNavigationButtons();
    }
    
    selectOption(optionElement) {
        // Remove previous selection
        document.querySelectorAll('.quiz-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selection to clicked option
        optionElement.classList.add('selected');
        
        // Store answer
        const index = parseInt(optionElement.dataset.index);
        this.userAnswers[this.currentQuestionIndex] = index;
    }
    
    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevQuestion');
        const nextBtn = document.getElementById('nextQuestion');
        const submitBtn = document.getElementById('submitQuiz');
        
        // Previous button
        prevBtn.disabled = this.currentQuestionIndex === 0;
        
        // Next/Submit button
        if (this.currentQuestionIndex === this.questionCount - 1) {
            nextBtn.classList.add('d-none');
            submitBtn.classList.remove('d-none');
        } else {
            nextBtn.classList.remove('d-none');
            submitBtn.classList.add('d-none');
        }
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex < this.questionCount - 1) {
            this.currentQuestionIndex++;
            this.loadQuestion();
        }
    }
    
    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.loadQuestion();
        }
    }
    
    submitQuiz() {
        // Ensure current question answer is saved
        const selectedOption = document.querySelector('.quiz-option.selected');
        if (selectedOption) {
            this.userAnswers[this.currentQuestionIndex] = parseInt(selectedOption.dataset.index);
        }
        
        // Calculate results
        const results = this.calculateResults();
        
        // Show results
        this.showResults(results);
    }
    
    calculateResults() {
        let correct = 0;
        
        this.currentQuiz.questions.forEach((question, index) => {
            if (this.userAnswers[index] === question.correct) {
                correct++;
            }
        });
        
        return {
            total: this.questionCount,
            correct,
            percentage: Math.round((correct / this.questionCount) * 100)
        };
    }
    
    showResults(results) {
        // Hide quiz section and show results
        document.getElementById('take-quiz').classList.add('d-none');
        document.getElementById('results').classList.remove('d-none');
        
        // Update result display
        document.getElementById('totalQuestions').textContent = results.total;
        document.getElementById('correctAnswers').textContent = results.correct;
        document.getElementById('percentageScore').textContent = `${results.percentage}%`;
        
        // Update progress bar
        document.getElementById('scoreProgressBar').style.width = `${results.percentage}%`;
        document.getElementById('scoreProgressText').textContent = `${results.percentage}%`;
        
        // Update result message
        const messageDiv = document.getElementById('resultMessage');
        let message = '';
        let messageClass = '';
        
        if (results.percentage >= 80) {
            message = 'Excellent work! You\'re a quiz master! 🏆';
            messageClass = 'text-success';
        } else if (results.percentage >= 60) {
            message = 'Good job! Keep practicing! 👍';
            messageClass = 'text-info';
        } else if (results.percentage >= 40) {
            message = 'Nice effort! Room for improvement! 📚';
            messageClass = 'text-warning';
        } else {
            message = 'Keep learning! You\'ll do better next time! 💪';
            messageClass = 'text-danger';
        }
        
        messageDiv.innerHTML = `<h4 class="${messageClass}">${message}</h4>`;
        
        // Scroll to results
        document.getElementById('results').scrollIntoView({ behavior: 'smooth' });
    }
    
    restartQuiz() {
        this.startQuiz();
    }
    
    hideAllSections() {
        const sections = ['take-quiz', 'results'];
        sections.forEach(sectionId => {
            document.getElementById(sectionId).classList.add('d-none');
        });
    }
    
    saveCustomQuizzes() {
        localStorage.setItem('customQuizzes', JSON.stringify(this.customQuizzes));
    }
    
    loadCustomQuizzes() {
        const saved = localStorage.getItem('customQuizzes');
        if (saved) {
            this.customQuizzes = JSON.parse(saved);
        }
    }
    
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed top-0 start-50 translate-middle-x mt-3`;
        notification.style.zIndex = '9999';
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
}

// Initialize the quiz generator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuizGenerator();
});

// Additional utility functions
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (document.getElementById('take-quiz').classList.contains('d-none')) return;
    
    if (e.key >= '1' && e.key <= '4') {
        const index = parseInt(e.key) - 1;
        const option = document.querySelector(`.quiz-option[data-index="${index}"]`);
        if (option) {
            option.click();
        }
    } else if (e.key === 'ArrowRight' && !document.getElementById('nextQuestion').disabled) {
        document.getElementById('nextQuestion').click();
    } else if (e.key === 'ArrowLeft' && !document.getElementById('prevQuestion').disabled) {
        document.getElementById('prevQuestion').click();
    } else if (e.key === 'Enter' && !document.getElementById('submitQuiz').classList.contains('d-none')) {
        document.getElementById('submitQuiz').click();
    }
});

// Print results functionality
function printResults() {
    window.print();
}

// Export results functionality
function exportResults() {
    const results = {
        quizTitle: document.getElementById('quizTitleDisplay').textContent,
        totalQuestions: document.getElementById('totalQuestions').textContent,
        correctAnswers: document.getElementById('correctAnswers').textContent,
        percentage: document.getElementById('percentageScore').textContent,
        date: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `quiz-results-${Date.now()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}
