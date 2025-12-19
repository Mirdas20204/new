const cells = document.querySelectorAll('.cell');
const messageElement = document.getElementById('message');
let currentPlayer = 'X';
let gameOver = false;

// Массив всех выигрышных комбинаций
const winCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener('click', () => {
        if (gameOver) return; // Если игра завершена, больше нельзя ходить
        if (!cell.classList.contains('x') && !cell.classList.contains('o') && currentPlayer === 'X') {
            cell.classList.add('x');
            cell.textContent = 'X';
            if (checkWinner()) {
                messageElement.textContent = `Игрок ${currentPlayer} победил!`;
                gameOver = true;
            } else if (isBoardFull()) {
                messageElement.textContent = 'Ничья!';
                gameOver = true;
            } else {
                currentPlayer = 'O';
                if (!gameOver) aiMove();
            }
        }
    });
});

// Функция для проверки победителя
function checkWinner() {
    return winCombinations.some(combination => {
        const [a, b, c] = combination;
        if (cells[a].textContent && cells[a].textContent === cells[b].textContent && cells[a].textContent === cells[c].textContent) {
            return true;
        }
        return false;
    });
}

// Добавляем обработчик для сброса игры
const resetButton = document.querySelector('.reset-btn');

resetButton.addEventListener('click', () => {
    // Очищаем все клетки
    cells.forEach(cell => {
        cell.classList.remove('x', 'o');
        cell.textContent = '';
    });

    // Сбрасываем текущего игрока на 'X'
    currentPlayer = 'X';
    gameOver = false;
    messageElement.textContent = ''; // Убираем сообщение о победе или ничьей
});

// Алгоритм Минимакс для выбора лучшего хода ИИ
function aiMove() {
    let bestScore = -Infinity;
    let bestMove;

    // Ищем лучший ход для ИИ
    for (let i = 0; i < cells.length; i++) {
        if (!cells[i].classList.contains('x') && !cells[i].classList.contains('o')) {
            cells[i].classList.add('o');
            cells[i].textContent = 'O';
            let score = minimax(false);  // Считаем оценку после этого хода
            cells[i].classList.remove('o');
            cells[i].textContent = '';
            if (score > bestScore) {
                bestScore = score;
                bestMove = i;
            }
        }
    }

    // ИИ делает ход
    cells[bestMove].classList.add('o');
    cells[bestMove].textContent = 'O';

    if (checkWinner()) {
        messageElement.textContent = `Игрок ${currentPlayer} победил!`;
        gameOver = true;
    } else if (isBoardFull()) {
        messageElement.textContent = 'Ничья!';
        gameOver = true;
    } else {
        currentPlayer = 'X';
    }
}

// Функция Минимакс для оценки хода
function minimax(isMaximizing) {
    const winner = checkGameStatus();
    if (winner === 'O') return 1;
    if (winner === 'X') return -1;
    if (isBoardFull()) return 0;

    let bestScore = isMaximizing ? -Infinity : Infinity;

    for (let i = 0; i < cells.length; i++) {
        if (!cells[i].classList.contains('x') && !cells[i].classList.contains('o')) {
            cells[i].classList.add(isMaximizing ? 'o' : 'x');
            cells[i].textContent = isMaximizing ? 'O' : 'X';
            let score = minimax(!isMaximizing);
            cells[i].classList.remove(isMaximizing ? 'o' : 'x');
            cells[i].textContent = '';
            bestScore = isMaximizing ? Math.max(score, bestScore) : Math.min(score, bestScore);
        }
    }

    return bestScore;
}

// Функция для проверки текущего состояния игры
function checkGameStatus() {
    for (let combo of winCombinations) {
        const [a, b, c] = combo;
        if (cells[a].textContent && cells[a].textContent === cells[b].textContent && cells[a].textContent === cells[c].textContent) {
            return cells[a].textContent;
        }
    }
    return null; // Если нет победителя
}

// Функция для проверки, заполнено ли поле
function isBoardFull() {
    return [...cells].every(cell => cell.classList.contains('x') || cell.classList.contains('o'));
}
