export function updateUI(mana: number, health: number, spellSequence: string) {
    const manaDisplay = document.getElementById('mana-display');
    const healthDisplay = document.getElementById('health-display');
    const spellSequenceDisplay = document.getElementById('spell-sequence-display');

    if (manaDisplay) {
        manaDisplay.textContent = `Mana: ${mana}`;
    }

    if (healthDisplay) {
        healthDisplay.textContent = `Health: ${health}`;
    }

    if (spellSequenceDisplay) {
        spellSequenceDisplay.textContent = `Spell Sequence: ${spellSequence}`;
    }
}

export function showGameOver(winner: string) {
    const gameOverDisplay = document.getElementById('game-over-display');
    if (gameOverDisplay) {
        gameOverDisplay.textContent = `${winner} wins! Game Over.`;
        gameOverDisplay.style.display = 'block';
    }
}

export function hideGameOver() {
    const gameOverDisplay = document.getElementById('game-over-display');
    if (gameOverDisplay) {
        gameOverDisplay.style.display = 'none';
    }
}