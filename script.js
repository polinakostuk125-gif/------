document.addEventListener('DOMContentLoaded', () => {

    const questions = [
        {
            question: "1. Яка найдовша річка у світі?",
            answers: ["Амазонка", "Ніл", "Янцзи", "Міссісіпі"],
            correct: 0,
            bg: "амазонка.jpg",
            fact: "Найповноводніша річка світу. Вона переносить стільки води, що пріснює океан на відстані до 160 км від свого гирла."
        },
        {
            question: "2. Яка країна має найбільше населення у світі?",
            answers: ["Китай", "Індонезія", "США", "Індія"],
            correct: 3,
            bg: "индия.jpg",
            fact: "Країна з найбільшою кількістю населення у світі. Саме тут винайшли шахи та концепцію числа 'нуль'."
        },
        {
            question: "3. Яка столиця Австралії?",
            answers: ["Сідней", "Мельбурн", "Канберра", "Брісбен"],
            correct: 2,
            bg: "канбера.jpg",
            fact: "Місто було побудоване спеціально як компроміс між Сіднеєм та Мельбурном, які не могли вирішити, хто з них має бути столицею Австралії."
        },
        {
            question: "4. Яке море є найсолонішим у світі?",
            answers: ["Середземне море", "Балтійське море", "Чорне море", "Червоне море"],
            correct: 3,
            bg: "красное море.jpg",
            fact: "Найтепліше та найсолоніше море зі сполучених зі світовим океаном. У нього не впадає жодна річка, що забезпечує кришталеву чистоту води."
        },
        {
            question: "5. Яка пустеля є найбільшою у світі?",
            answers: ["Сахара", "Гобі", "Антарктична пустеля", "Калахарі"],
            correct: 2,
            bg: "snow.jpg",
            fact: "Найбільша пустеля на Землі. Тут зафіксовано найнижчу температуру (близько -89°C) і зосереджено 70% світових запасів прісної води у вигляді льоду."
        },
        {
            question: "6. Яке місто розташоване на двох континентах?",
            answers: ["Каїр", "Стамбул", "Париж", "Ніцца"],
            correct: 1,
            bg: "стамбул.jpg",
            fact: "Єдине місто у світі, розташоване одночасно на двох континентах — в Європі та Азії. Протягом історії воно було столицею чотирьох великих імперій."
        },
        {
            question: "7. Яка річка найдовша?",
            answers: ["Амазонка", "Янцзи", "Ніл", "Міссісіпі"],
            correct: 2,
            bg: "ніл.jpg",
            fact: "Традиційно вважався найдовшою річкою планети. Він єдиний перетинає пустелю Сахара і не пересихає завдяки витокам у тропіках."
        },
        {
            question: "8. Яка країна має форму чобота?",
            answers: ["Італія", "Греція", "Іспанія", "Португалія"],
            correct: 0,
            bg: "италия.jpg",
            fact: "Має найбільшу кількість об'єктів Всесвітньої спадщини ЮНЕСКО. Також всередині Італії розташовані дві незалежні мікродержави: Ватикан і Сан-Марино."
        },
        {
            question: "9.Яка столиця Польщі?",
            answers: ["Краків", "Познань", "Вроцлав", "Варшава"],
            correct: 3,
            bg: "польща.jpg",
            fact: " Польща має форму, яку часто порівнюють із «серцем Європи», а її столицю Варшаву після Другої світової війни було майже повністю відбудовано з руїн."
        },
        {
            question: "10. Яка річка є найбільшою в Україні?",
            answers: ["Дністер", "Дніпро", "Південний Буг", "Сіверський Донець"],
            correct: 1,
            bg: "дніпро.jpg",
            fact: "Дніпро — одна з найбільших річок Європи, через яку в давнину проходив торговий шлях «із варяг у греки»."
        }
    ];

    const startScreen = document.querySelector('#start-screen');
    const quizScreen = document.querySelector('#quiz-screen');
    const resultScreen = document.querySelector('#result-screen');
    const startBtn = document.querySelector('#start-btn');
    const restartBtn = document.querySelector('#restart-btn');
    const resultText = document.querySelector('.result-text');
    const questionText = document.querySelector('#question-text');
    const answersContainer = document.querySelector('#answers-container');
    const factModal = document.querySelector('#fact-modal');
    const factText = document.querySelector('#fact-text');
    const nextBtn = document.querySelector('#next-question-btn');
    const scoreDisplay = document.querySelector('#score-distlay');
    const timerDisplay = document.querySelector('#timer');

    let questionIndex = 0;
    let score = 0;
    let timer = 15;
    let interval;

    function showQuestion(question) {
        if (question.bg) {
            quizScreen.style.background = `url('${question.bg}') center/cover no-repeat`;
        }

        clearInterval(interval);
        startTimer();


        answersContainer.innerHTML = '';
        questionText.innerText = question.question;

        question.answers.forEach((text, i) => {
            const button = document.createElement('button');
            button.innerText = text;
            button.classList.add('answer-btn');
            button.addEventListener('click', () => checkAnswer(button, i));
            answersContainer.appendChild(button);
        });
    }

    function checkAnswer(button, i) {
        clearInterval(interval);
        const currentQuestion = questions[questionIndex];

        if (i === currentQuestion.correct) {
            score++;
            scoreDisplay.innerText = `Бали: ${score}`;
            button.classList.add('correct');
        } else {
            button.classList.add('wrong');
            const buttons = answersContainer.querySelectorAll('.answer-btn');
            buttons[currentQuestion.correct].classList.add('correct');
        }

        document.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);

        setTimeout(() => {
            factText.innerText = currentQuestion.fact;
            factModal.classList.remove('hide');
        }, 800);
    }

    function nextQuestion() {
        factModal.classList.add('hide');
        questionIndex++;
        if (questionIndex < questions.length) {
            showQuestion(questions[questionIndex]);
        } else {
            showResult();
        }
    }

    function showResult() {
        const accuracy = Math.round((score / questions.length) * 100);
        resultText.innerText = `Твій результат: ${score}/${questions.length} (${accuracy}%)`;
        quizScreen.classList.add('hide');
        resultScreen.classList.remove('hide');
    }

    function startGame() {
        startScreen.classList.add('hide');
        resultScreen.classList.add('hide');
        quizScreen.classList.remove('hide');
        questionIndex = 0;
        score = 0;
        scoreDisplay.innerText = `Бали: ${score}`;
        showQuestion(questions[questionIndex]);
    }

    function startTimer() {
        timer = 15;
        timerDisplay.innerText = `Час: ${timer}`;
        interval = setInterval(() => {
            timer--;
            timerDisplay.innerText = `Час: ${timer}`;
            if (timer <= 0) {
                clearInterval(interval);
                nextQuestion();
            }
        }, 1000);
    }

    startBtn.addEventListener('click', startGame);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', startGame);
});
