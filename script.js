// Quiz Questions - 25 questions covering HTML, CSS, JavaScript, and React Native
const quizQuestions = [
    // HTML Questions
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink and Text Markup Language",
            "Home Tool Markup Language"
        ],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: [
            "<css>",
            "<script>",
            "<style>",
            "<link>"
        ],
        correctAnswer: "<style>"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "styles",
            "font",
            "style"
        ],
        correctAnswer: "style"
    },
    {
        question: "Which HTML element is used to specify a header for a document or section?",
        options: [
            "<head>",
            "<header>",
            "<top>",
            "<section>"
        ],
        correctAnswer: "<header>"
    },
    {
        question: "In HTML, which attribute is used to specify that an input field must be filled out?",
        options: [
            "validate",
            "placeholder",
            "required",
            "important"
        ],
        correctAnswer: "required"
    },
    // CSS Questions
    {
        question: "What does CSS stand for?",
        options: [
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        correctAnswer: "Cascading Style Sheets"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correctAnswer: "color"
    },
    {
        question: "Which CSS property controls the text size?",
        options: [
            "text-size",
            "font-style",
            "text-style",
            "font-size"
        ],
        correctAnswer: "font-size"
    },
    {
        question: "What is the correct CSS syntax for making all the <p> elements bold?",
        options: [
            "p {font-weight: bold;}",
            "p {text-size: bold;}",
            "<p style='font-size: bold;'>",
            "p.all {font-weight: bold;}"
        ],
        correctAnswer: "p {font-weight: bold;}"
    },
    {
        question: "Which property is used to create space between elements in CSS?",
        options: [
            "spacing",
            "margin",
            "padding",
            "border"
        ],
        correctAnswer: "margin"
    },
    // JavaScript Questions
    {
        question: "Inside which HTML element do we put the JavaScript?",
        options: [
            "<javascript>",
            "<scripting>",
            "<js>",
            "<script>"
        ],
        correctAnswer: "<script>"
    },
    {
        question: "How do you create a function in JavaScript?",
        options: [
            "function myFunction()",
            "function = myFunction()",
            "function:myFunction()",
            "create myFunction()"
        ],
        correctAnswer: "function myFunction()"
    },
    {
        question: "How do you call a function named 'myFunction'?",
        options: [
            "call myFunction()",
            "myFunction()",
            "call function myFunction()",
            "execute myFunction()"
        ],
        correctAnswer: "myFunction()"
    },
    {
        question: "How to write an IF statement in JavaScript?",
        options: [
            "if i = 5 then",
            "if i == 5 then",
            "if (i == 5)",
            "if i = 5"
        ],
        correctAnswer: "if (i == 5)"
    },
    {
        question: "What is the correct way to write a JavaScript array?",
        options: [
            "var colors = 'red', 'green', 'blue'",
            "var colors = (1:'red', 2:'green', 3:'blue')",
            "var colors = ['red', 'green', 'blue']",
            "var colors = 1 = ('red'), 2 = ('green'), 3 = ('blue')"
        ],
        correctAnswer: "var colors = ['red', 'green', 'blue']"
    },
    {
        question: "How do you round the number 7.25, to the nearest integer?",
        options: [
            "Math.round(7.25)",
            "round(7.25)",
            "Math.rnd(7.25)",
            "rnd(7.25)"
        ],
        correctAnswer: "Math.round(7.25)"
    },
    {
        question: "Which event occurs when the user clicks on an HTML element?",
        options: [
            "onmouseover",
            "onchange",
            "onclick",
            "onmouseclick"
        ],
        correctAnswer: "onclick"
    },
    {
        question: "What is the correct JavaScript syntax to change the content of the HTML element with id 'demo'?",
        options: [
            "document.getElementById('demo').innerHTML = 'Hello World!';",
            "#demo.innerHTML = 'Hello World!';",
            "document.getElement('demo').innerHTML = 'Hello World!';",
            "document.getElementByName('demo').innerHTML = 'Hello World!';"
        ],
        correctAnswer: "document.getElementById('demo').innerHTML = 'Hello World!';"
    },
    {
        question: "What is the correct syntax for referring to an external script called 'xxx.js'?",
        options: [
            "<script href='xxx.js'>",
            "<script name='xxx.js'>",
            "<script src='xxx.js'>",
            "<script file='xxx.js'>"
        ],
        correctAnswer: "<script src='xxx.js'>"
    },
    // React Native Questions
    {
        question: "What is React Native?",
        options: [
            "A programming language",
            "A framework for building native mobile apps using JavaScript and React",
            "A database management system",
            "A web browser"
        ],
        correctAnswer: "A framework for building native mobile apps using JavaScript and React"
    },
    {
        question: "Which company developed React Native?",
        options: [
            "Google",
            "Microsoft",
            "Apple",
            "Facebook (Meta)"
        ],
        correctAnswer: "Facebook (Meta)"
    },
    {
        question: "What is the main advantage of React Native over other mobile development frameworks?",
        options: [
            "It uses Swift as its programming language",
            "It allows code sharing between iOS and Android platforms",
            "It doesn't require any programming knowledge",
            "It's the only framework that can access device hardware"
        ],
        correctAnswer: "It allows code sharing between iOS and Android platforms"
    },
    {
        question: "Which of the following is NOT a core component in React Native?",
        options: [
            "View",
            "Text",
            "Div",
            "Image"
        ],
        correctAnswer: "Div"
    },
    {
        question: "How do you handle user input in React Native?",
        options: [
            "Using the <input> tag",
            "Using the <TextInput> component",
            "Using the <form> element",
            "Using the <userInput> component"
        ],
        correctAnswer: "Using the <TextInput> component"
    },
    {
        question: "What is the purpose of the 'StyleSheet' API in React Native?",
        options: [
            "To connect to external CSS files",
            "To create and manage styles with better performance",
            "To download style templates from the internet",
            "To convert HTML styles to mobile styles"
        ],
        correctAnswer: "To create and manage styles with better performance"
    }
];

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const prevBtn = document.getElementById('prev-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionA = document.getElementById('option-a');
const optionB = document.getElementById('option-b');
const optionC = document.getElementById('option-c');
const optionD = document.getElementById('option-d');
const optionAText = document.getElementById('option-a-text');
const optionBText = document.getElementById('option-b-text');
const optionCText = document.getElementById('option-c-text');
const optionDText = document.getElementById('option-d-text');
const currentQuestionEl = document.getElementById('current-question');
const totalQuestionsEl = document.getElementById('total-questions');
const timeDisplay = document.getElementById('time-display');
const scoreDisplay = document.getElementById('score-display');
const correctCount = document.getElementById('correct-count');
const incorrectCount = document.getElementById('incorrect-count');
const percentageScore = document.getElementById('percentage-score');
const resultMessage = document.getElementById('result-message');
const answersList = document.getElementById('answers-list');

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];
let timerInterval;
let timeLeft = 90 * 60; // 1 hour 30 minutes in seconds

// Initialize the quiz
function initQuiz() {
    // Shuffle questions
    shuffleArray(quizQuestions);
    
    // Set total questions
    totalQuestionsEl.textContent = quizQuestions.length;
    
    // Reset state
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    timeLeft = 90 * 60;
    
    // Clear any existing timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    // Update timer display
    updateTimerDisplay();
    
    // Disable previous button at the start
    prevBtn.disabled = true;
    prevBtn.classList.add('disabled');
    
    // Load first question
    loadQuestion();
}

// Shuffle array (Fisher-Yates algorithm)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Load question
function loadQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    
    // Update question number
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    
    // Set question text
    questionText.textContent = question.question;
    
    // Set options
    optionAText.textContent = question.options[0];
    optionBText.textContent = question.options[1];
    optionCText.textContent = question.options[2];
    optionDText.textContent = question.options[3];
    
    // Clear selection
    clearSelection();
    
    // Disable next button until an option is selected
    nextBtn.disabled = true;
    nextBtn.classList.add('disabled');
    
    // Update previous button state
    if (currentQuestionIndex === 0) {
        prevBtn.disabled = true;
        prevBtn.classList.add('disabled');
    } else {
        prevBtn.disabled = false;
        prevBtn.classList.remove('disabled');
    }
    
    // Check if there's a saved answer for this question
    const savedAnswer = userAnswers.find(answer => answer.question === question.question);
    if (savedAnswer) {
        // Select the saved answer
        const options = [optionA, optionB, optionC, optionD];
        const optionTexts = [optionAText, optionBText, optionCText, optionDText];
        
        for (let i = 0; i < optionTexts.length; i++) {
            if (optionTexts[i].textContent === savedAnswer.userAnswer) {
                options[i].checked = true;
                nextBtn.disabled = false;
                nextBtn.classList.remove('disabled');
                break;
            }
        }
    }
}

// Clear radio button selection
function clearSelection() {
    optionA.checked = false;
    optionB.checked = false;
    optionC.checked = false;
    optionD.checked = false;
}

// Check answer
function checkAnswer() {
    const selectedOption = document.querySelector('input[name="option"]:checked');
    
    if (!selectedOption) return false;
    
    const answer = selectedOption.nextElementSibling.textContent;
    const correct = answer === quizQuestions[currentQuestionIndex].correctAnswer;
    
    // Check if we already have an answer for this question
    const existingAnswerIndex = userAnswers.findIndex(item => 
        item.question === quizQuestions[currentQuestionIndex].question);
    
    if (existingAnswerIndex !== -1) {
        // Update existing answer
        const previousCorrect = userAnswers[existingAnswerIndex].isCorrect;
        userAnswers[existingAnswerIndex].userAnswer = answer;
        userAnswers[existingAnswerIndex].isCorrect = correct;
        
        // Update score if needed
        if (previousCorrect !== correct) {
            if (correct) {
                score++;
            } else {
                score--;
            }
        }
    } else {
        // Store user's answer
        userAnswers.push({
            question: quizQuestions[currentQuestionIndex].question,
            userAnswer: answer,
            correctAnswer: quizQuestions[currentQuestionIndex].correctAnswer,
            isCorrect: correct
        });
        
        if (correct) {
            score++;
        }
    }
    
    return true;
}

// Next question
function nextQuestion() {
    if (!checkAnswer()) return;
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

// Previous question
function previousQuestion() {
    // Save current answer if one is selected
    const selectedOption = document.querySelector('input[name="option"]:checked');
    if (selectedOption) {
        const answer = selectedOption.nextElementSibling.textContent;
        const correct = answer === quizQuestions[currentQuestionIndex].correctAnswer;
        
        // Check if we already have an answer for this question
        const existingAnswerIndex = userAnswers.findIndex(item => 
            item.question === quizQuestions[currentQuestionIndex].question);
        
        if (existingAnswerIndex !== -1) {
            // Update existing answer
            userAnswers[existingAnswerIndex].userAnswer = answer;
            userAnswers[existingAnswerIndex].isCorrect = correct;
            
            // Update score if needed
            if (userAnswers[existingAnswerIndex].isCorrect !== correct) {
                if (correct) {
                    score++;
                } else {
                    score--;
                }
            }
        } else {
            // Add new answer
            userAnswers.push({
                question: quizQuestions[currentQuestionIndex].question,
                userAnswer: answer,
                correctAnswer: quizQuestions[currentQuestionIndex].correctAnswer,
                isCorrect: correct
            });
            
            if (correct) {
                score++;
            }
        }
    }
    
    // Go to previous question
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion();
    }
}

// Show results
function showResults() {
    // Stop timer
    clearInterval(timerInterval);
    
    // Hide quiz screen, show results screen
    quizScreen.classList.add('hidden');
    resultsScreen.classList.remove('hidden');
    
    // Calculate percentage
    const percentage = (score / quizQuestions.length) * 100;
    const roundedPercentage = Math.round(percentage * 10) / 10; // Round to 1 decimal place
    
    // Update score
    scoreDisplay.textContent = score;
    correctCount.textContent = score;
    incorrectCount.textContent = quizQuestions.length - score;
    percentageScore.textContent = `${roundedPercentage}%`;
    
    // Display message based on score
    if (percentage >= 80) {
        resultMessage.textContent = "Congratulations! You are now a Programmer";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good job! You're on your way to becoming a Programmer";
    } else {
        resultMessage.textContent = "Keep practicing! You'll be a Programmer soon";
    }
    
    // Display correct answers
    displayCorrectAnswers();
}

// Display correct answers
function displayCorrectAnswers() {
    answersList.innerHTML = '';
    
    userAnswers.forEach((item, index) => {
        const answerItem = document.createElement('div');
        answerItem.classList.add('answer-item');
        
        const questionHeading = document.createElement('h4');
        questionHeading.textContent = `${index + 1}. ${item.question}`;
        
        const correctAnswer = document.createElement('p');
        correctAnswer.textContent = `Correct Answer: ${item.correctAnswer}`;
        
        answerItem.appendChild(questionHeading);
        answerItem.appendChild(correctAnswer);
        
        answersList.appendChild(answerItem);
    });
}

// Update timer display
function updateTimerDisplay() {
    const hours = Math.floor(timeLeft / 3600);
    const minutes = Math.floor((timeLeft % 3600) / 60);
    const seconds = timeLeft % 60;
    
    timeDisplay.textContent = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

// Start timer
function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            alert('Time is up!');
            restartQuiz();
        }
    }, 1000);
}

// Restart quiz
function restartQuiz() {
    // Reset screens
    resultsScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
    
    // Reset quiz state
    initQuiz();
}

// Event Listeners
startBtn.addEventListener('click', () => {
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    initQuiz();
    startTimer();
});

nextBtn.addEventListener('click', nextQuestion);
prevBtn.addEventListener('click', previousQuestion);

restartBtn.addEventListener('click', restartQuiz);

// Enable next button when an option is selected
document.querySelectorAll('.option-input').forEach(input => {
    input.addEventListener('change', () => {
        nextBtn.disabled = false;
        nextBtn.classList.remove('disabled');
    });
});