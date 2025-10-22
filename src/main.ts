// This file serves as the entry point of the application. It initializes the game engine, sets up the game loop, and handles the main game logic.

import { GameEngine } from './game/engine';
import { setupInput } from './game/input';
import { setupUI } from './game/ui';

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const engine = new GameEngine(canvas);

function main() {
    setupInput(engine);
    setupUI(engine);
    engine.start();
}

main();