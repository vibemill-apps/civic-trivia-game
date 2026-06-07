// Civic Trivia Game - Static JS

const questions = [
    {
        question: "What is the primary source of revenue for most city governments?",
        answers: ["Property taxes", "Income taxes", "Sales taxes", "Federal grants"],
        correct: 0
    },
    {
        question: "Who is typically the chief executive of a city?",
        answers: ["City Council President", "Mayor", "City Manager", "Governor"],
        correct: 1
    },
    {
        question: "What does a zoning ordinance regulate?",
        answers: ["Speed limits", "Land use and building types", "Noise levels", "Parking fees"],
        correct: 1
    },
    {
        question: "Which local government body is responsible for passing the city budget?",
        answers: ["The Mayor's office", "The City Council", "The Planning Commission", "The School Board"],
        correct: 1
    },
    {
        question: "What is a 'public hearing'?",
        answers: ["A court trial", "A meeting where citizens can comment on proposed actions", "A closed-door session", "A press conference"],
        correct: 1
    },
    {
        question: "How often are municipal elections typically held?",
        answers: ["Every year", "Every two years", "Every four years", "Varies by city"],
        correct: 3
    },
    {
        question: "What does 'accountability' mean in local government?",
        answers: ["Officials can do whatever they want", "Officials are answerable to the public for their actions", "Only the mayor is responsible", "Citizens have no say"],
        correct: 1
    },
    {
        question: "Which department handles garbage collection and street cleaning?",
        answers: ["Public Works", "Parks and Recreation", "Police", "Finance"],
        correct: 0
    },
    {
        question: "What is a 'city charter'?",
        answers: ["A document that grants a city its governing authority", "A list of city parks", "A contract with a construction company", "A type of tax"],
        correct: 0
    },
    {
        question: "Who appoints members to city boards and commissions?",
        answers: ["The Governor", "The Mayor (often with council approval)", "The State Legislature", "The President"],
        correct: 1
    },
    {
        question: "What is the role of a city manager?",
        answers: ["To manage day-to-day operations of the city", "To pass laws", "To judge court cases", "To represent the city in foreign affairs"],
        correct: 0
    },
    {
        question: "Which level of government is responsible for public schools?",
        answers: ["Federal", "State", "Local school district", "City council"],
        correct: 2
    },
    {
        question: "What does 'transparency' in government mean?",
        answers: ["Government operations are hidden", "Government operations are open to public scrutiny", "Only officials can see records", "Meetings are never recorded"],
        correct: 1
    },
    {
        question: "What is a 'mill levy'?",
        answers: ["A type of tax rate used to calculate property taxes", "A voting method", "A city park", "A type of bond"],
        correct: 0
    },
    {
        question: "How can citizens influence local government decisions?",
        answers: ["Only by voting", "By attending meetings, contacting officials, and voting", "They cannot influence decisions", "By filing lawsuits only"],
        correct: 1
    },
    {
        question: "What does 'home rule' mean?",
        answers: ["Cities have no autonomy", "Cities have the authority to govern themselves within state limits", "The state controls everything", "Citizens rule their homes"],
        correct: 1
    },
    {
        question: "Which branch of local government enforces laws?",
        answers: ["Legislative (City Council)", "Executive (Mayor/City Manager)", "Judicial (Courts)", "All of the above"],
        correct: 1
    },
    {
        question: "What is a 'special district'?",
        answers: ["A separate government unit providing specific services (e.g., water, fire)", "A voting district", "A school zone", "A police precinct"],
        correct: 0
    },
    {
        question: "How can a citizen file a complaint about a local government service?",
        answers: ["Call 911", "Contact the relevant department or city ombudsman", "Post on social media only", "Write to the state governor"],
        correct: 1
    },
    {
        question: "What is the purpose of a 'budget hearing'?",
        answers: ["To approve the budget without public input", "To allow citizens to review and comment on the proposed budget", "To fire city employees", "To raise taxes automatically"],
        correct: 1
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timer = 20;
let timerInterval = null;
let isGameOver = false;
let isAnswering = false;

const gameArea = document.getElementById('game-area');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const leaderboardList = document.getElementById('leaderboard-list');

function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

let shuffledQuestions = shuffleArray([...questions]);

function startGame() {
    currentQuestionIndex = 0;
    score = 0;
    isGameOver = false;
    isAnswering = false;
    shuffledQuestions = shuffleArray([...questions]);
    updateScore();
    showQuestion();
    loadLeaderboard();
}

function updateScore() {
    scoreDisplay.textContent = score;
}

function showQuestion() {
    if (currentQuestionIndex >= shuffledQuestions.length) {
        endGame();
        return;
    }
    const q = shuffledQuestions[currentQuestionIndex];
    gameArea.innerHTML = '';
    
    const questionText = document.createElement('p');
    questionText.id = 'question-text';
    questionText.textContent = q.question;
    gameArea.appendChild(questionText);
    
    const answersDiv = document.createElement('div');
    answersDiv.style.width = '100%';
    
    q.answers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        btn.dataset.index = index;
        btn.addEventListener('click', () => handleAnswer(index));
        answersDiv.appendChild(btn);
    });
    
    gameArea.appendChild(answersDiv);
    
    // Start timer
    clearInterval(timerInterval);
    timer = 20;
    timerDisplay.textContent = timer;
    timerInterval = setInterval(() => {
        timer--;
        timerDisplay.textContent = timer;
        if (timer <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
    
    isAnswering = true;
}

function handleAnswer(index) {
    if (!isAnswering || isGameOver) return;
    isAnswering = false;
    clearInterval(timerInterval);
    
    const q = shuffledQuestions[currentQuestionIndex];
    const buttons = gameArea.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) {
            btn.classList.add('correct');
        } else if (i === index && index !== q.correct) {
            btn.classList.add('wrong');
        }
    });
    
    if (index === q.correct) {
        score += 10;
        updateScore();
    }
    
    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 1000);
}

function handleTimeout() {
    if (!isAnswering || isGameOver) return;
    isAnswering = false;
    
    const q = shuffledQuestions[currentQuestionIndex];
    const buttons = gameArea.querySelectorAll('.answer-btn');
    buttons.forEach((btn, i) => {
        btn.disabled = true;
        if (i === q.correct) {
            btn.classList.add('correct');
        }
    });
    
    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 1000);
}

function endGame() {
    isGameOver = true;
    clearInterval(timerInterval);
    
    gameArea.innerHTML = `
        <div id="game-over" class="active">
            <h2>Game Over!</h2>
            <p>Your score: ${score}</p>
            <label for="initials-input">Enter your initials:</label>
            <input type="text" id="initials-input" maxlength="3" placeholder="AAA">
            <button id="save-score-btn">Save Score</button>
            <button id="restart-btn">Play Again</button>
        </div>
    `;
    
    document.getElementById('save-score-btn').addEventListener('click', saveScore);
    document.getElementById('restart-btn').addEventListener('click', startGame);
    document.getElementById('initials-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') saveScore();
    });
}

async function saveScore() {
    const initialsInput = document.getElementById('initials-input');
    const initials = initialsInput.value.trim().toUpperCase().slice(0, 3);
    if (!initials) {
        alert('Please enter your initials.');
        return;
    }
    try {
        const response = await fetch('/score', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ initials, score })
        });
        if (response.ok) {
            alert('Score saved!');
            loadLeaderboard();
            document.getElementById('save-score-btn').disabled = true;
        } else {
            alert('Failed to save score.');
        }
    } catch (err) {
        console.error(err);
        alert('Network error.');
    }
}

async function loadLeaderboard() {
    try {
        const response = await fetch('/leaderboard');
        const data = await response.json();
        leaderboardList.innerHTML = '';
        data.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = `${entry.initials} - ${entry.score}`;
            leaderboardList.appendChild(li);
        });
    } catch (err) {
        console.error('Failed to load leaderboard:', err);
    }
}

// Initialize game on page load
document.addEventListener('DOMContentLoaded', () => {
    startGame();
});
