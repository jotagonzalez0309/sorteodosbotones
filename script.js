document.addEventListener('DOMContentLoaded', () => {
    const btnRed = document.getElementById('btn-red');
    const btnBlue = document.getElementById('btn-blue');
    const btnPlayAgain = document.getElementById('btn-play-again');
    const buttonsContainer = document.getElementById('buttons-container');
    const resultArea = document.getElementById('result-area');
    const resultMessage = document.getElementById('result-message');

    function playGame() {
        const outcomes = ['¡Has ganado!', '¡Has perdido!'];
        // Selección aleatoria
        const randomOutcome = outcomes[Math.floor(Math.random() * outcomes.length)];
        
        resultMessage.textContent = randomOutcome;
        
        // Asignar clase para color (verde para ganar, rojo para perder)
        if (randomOutcome === '¡Has ganado!') {
            resultMessage.className = 'win';
        } else {
            resultMessage.className = 'lose';
        }

        // Ocultar botones y mostrar resultado
        buttonsContainer.classList.add('hidden');
        resultArea.classList.remove('hidden');
    }

    // Eventos para los botones principales
    btnRed.addEventListener('click', playGame);
    btnBlue.addEventListener('click', playGame);

    // Evento para el botón de volver a jugar
    btnPlayAgain.addEventListener('click', () => {
        resultArea.classList.add('hidden');
        buttonsContainer.classList.remove('hidden');
    });
});
