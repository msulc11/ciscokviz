// Quiz state
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;

// Initialize quiz
document.addEventListener('DOMContentLoaded', function() {
    loadQuestion();
    updateStats();
});

// Load current question
function loadQuestion() {
    if (!questions || questions.length === 0) {
        document.getElementById('questionText').textContent = 'Žiadne otázky nie sú k dispozícii.';
        return;
    }

    const question = questions[currentQuestionIndex];
    
    // Update question text
    document.getElementById('questionNum').textContent = currentQuestionIndex + 1;
    document.getElementById('questionText').textContent = question.question;
    
    // Clear previous options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    // Add options
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        const input = document.createElement('input');
        input.type = 'radio';
        input.name = 'answer';
        input.id = `option${index}`;
        input.value = index;
        
        const label = document.createElement('label');
        label.htmlFor = `option${index}`;
        label.textContent = option;
        label.style.cursor = 'pointer';
        label.style.flex = '1';
        
        optionDiv.appendChild(input);
        optionDiv.appendChild(label);
        
        // If user has already answered this question
        if (userAnswers[currentQuestionIndex] !== undefined) {
            const userAnswer = userAnswers[currentQuestionIndex];
            const correctAnswer = question.correct;
            
            if (index === userAnswer) {
                input.checked = true;
                optionDiv.classList.add('selected');
            }
            
            if (index === correctAnswer) {
                optionDiv.classList.add('correct');
            } else if (index === userAnswer && index !== correctAnswer) {
                optionDiv.classList.add('incorrect');
            }
            
            input.disabled = true;
            optionDiv.classList.add('disabled');
        }
        
        // Add click event
        optionDiv.addEventListener('click', function() {
            if (!input.disabled) {
                selectOption(index);
            }
        });
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Show explanation if already answered
    const explanationDiv = document.getElementById('explanation');
    if (userAnswers[currentQuestionIndex] !== undefined && question.explanation) {
        document.getElementById('explanationText').textContent = question.explanation;
        explanationDiv.style.display = 'block';
    } else {
        explanationDiv.style.display = 'none';
    }
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    document.getElementById('nextBtn').disabled = currentQuestionIndex === questions.length - 1;
    
    // Update progress bar
    updateProgressBar();
}

// Select an option
function selectOption(optionIndex) {
    if (userAnswers[currentQuestionIndex] !== undefined) {
        return; // Already answered
    }
    
    const question = questions[currentQuestionIndex];
    userAnswers[currentQuestionIndex] = optionIndex;
    
    // Check if answer is correct
    if (optionIndex === question.correct) {
        score++;
    }
    
    // Update the display
    loadQuestion();
    updateStats();
}

// Navigate to previous question
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
        updateStats();
        window.scrollTo(0, 0);
    }
}

// Navigate to next question
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
        updateStats();
        window.scrollTo(0, 0);
    }
}

// Update statistics
function updateStats() {
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('score').textContent = score;
    document.getElementById('answered').textContent = userAnswers.filter(a => a !== undefined).length;
}

// Update progress bar
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
}

// Reset quiz
function resetQuiz() {
    if (confirm('Naozaj chcete resetovať kvíz? Všetky odpovede budú stratené.')) {
        currentQuestionIndex = 0;
        userAnswers = [];
        score = 0;
        loadQuestion();
        updateStats();
        window.scrollTo(0, 0);
    }
}

// Show results modal
function showResults() {
    const answered = userAnswers.filter(a => a !== undefined).length;
    const percentage = answered > 0 ? Math.round((score / answered) * 100) : 0;
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('finalTotal').textContent = answered;
    document.getElementById('finalPercentage').textContent = percentage + '%';
    
    document.getElementById('resultsModal').style.display = 'block';
}

// Close modal
function closeModal() {
    document.getElementById('resultsModal').style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('resultsModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// Keyboard navigation
document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        previousQuestion();
    } else if (event.key === 'ArrowRight') {
        nextQuestion();
    }
});
