export function handleInput(event: KeyboardEvent): void {
    const key = event.key;
    if (isArrowKey(key)) {
        // Capture the input sequence for spell casting
        captureInputSequence(key);
    }
}

function isArrowKey(key: string): boolean {
    return ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key);
}

let inputSequence: string[] = [];

function captureInputSequence(key: string): void {
    if (inputSequence.length < 7) {
        inputSequence.push(key);
    }
    if (inputSequence.length >= 3) {
        // Process the spell casting when enough inputs are captured
        processSpellCasting(inputSequence);
        inputSequence = []; // Reset after casting
    }
}

function processSpellCasting(sequence: string[]): void {
    // Logic to determine the spell type and execute it based on the input sequence
    const spellType = determineSpellType(sequence.length);
    executeSpell(spellType);
}

function determineSpellType(length: number): string {
    if (length >= 3 && length <= 7) {
        return 'spell'; // Placeholder for actual spell type determination logic
    }
    return 'none';
}

function executeSpell(spellType: string): void {
    // Logic to execute the spell based on the determined type
    console.log(`Executing ${spellType}`);
}

window.addEventListener('keydown', handleInput);